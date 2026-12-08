<?php
/**
 * api/evaluer.php — ÉVALUATION PAR LIEN (03/12/2026)
 * © 2024-2026 Jacques Miterand TAKOU (Mythe Errant). Tous droits réservés.
 *
 * L'enseignant choisit une épreuve VÉRITAS (séquentielle, examen blanc, annale),
 * la publie en lien /e/<jeton>, et ses élèves composent — en classe ou de chez
 * eux — SANS COMPTE (nom, matricule, code de reprise) ou connectés. Chronomètre
 * tenu par le serveur, sauvegarde continue, photos de la copie, reprise sur un
 * autre appareil, correction par exercice avec le corrigé VÉRITAS en regard.
 * Bibliothèque et stockage : api/_evaluer_lib.php.
 *
 * POST JSON {action, …}. Refus ordinaires en 200 {ok:false, raison} : une salle
 * entière partage une IP et LWS la bannit à 6 réponses 401/403/429 par minute.
 *
 * ENSEIGNANT (token d'un compte à formule Prof, de l'équipe, ou « enseignant » à l'essai)
 *   droits · catalogue · apercu · creer · liste · suivi · copie · photo_voir · noter
 *   corriger_ia (lot 2 : note PROPOSÉE par Ambassa, photos comprises — _evaluer_ia.php)
 *   erratum · clore · rouvrir · supprimer · exporter
 *   classe_creer · classe_liste · classe_modifier
 * ÉLÈVE (jeton du lien ; token facultatif — le lien sans compte reste TOUJOURS ouvert)
 *   ouvrir · commencer · reprendre · sauver · photo · photo_voir · remettre · bilan
 * COMPTE
 *   connexion {login, password} → token · classe_rejoindre {token, code}
 */
declare(strict_types=1);
require_once __DIR__ . '/_json_boot.php';
ob_start();
require_once __DIR__ . '/config_sync.php';   // CORS (allowlist) + préflight OPTIONS
require_once __DIR__ . '/_auth_lib.php';
require_once __DIR__ . '/_evaluer_lib.php';
require_once __DIR__ . '/_evaluer_ia.php';

header('Cache-Control: private, no-store');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');

function ev_rep(array $r, int $code = 200): void {
    while (ob_get_level() > 0) { ob_end_clean(); }
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($r, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}
function ev_refus(string $raison, array $plus = []): void { ev_rep(['ok' => false, 'raison' => $raison] + $plus); }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') ev_rep(['ok' => false, 'error' => 'Méthode non autorisée'], 405);
$brut = (string) file_get_contents('php://input');
if (strlen($brut) > 1200000) ev_refus('trop_lourd');
$in = json_decode($brut, true);
if (!is_array($in)) ev_rep(['ok' => false, 'error' => 'Requête illisible'], 400);
$action = (string) ($in['action'] ?? '');

/* ── Connexion d'un compte (élève ou enseignant) ───────────────────────────── */
function ev_compte(array $in, ?array $db): ?array {
    $t = (string) ($in['token'] ?? '');
    if ($t === '' || !is_array($db)) return null;
    $r = vrt_verify_token($t, $db);
    return $r ? $r['acc'] : null;
}
function ev_enseignant(array $in, array $db): array {
    $acc = ev_compte($in, $db);
    if ($acc === null) ev_refus('connexion');
    $dr = ev_droits_enseignant($acc, $db);
    if ($dr === null) ev_refus('formule');
    return [$acc, $dr];
}
function ev_index_ens(string $accId): array {
    $i = ev_lire(ev_dir() . '/ens_' . substr(hash('sha256', $accId), 0, 24) . '.json');
    return is_array($i) ? $i : ['evals' => [], 'essai_utilise' => 0];
}
function ev_index_ens_ecrire(string $accId, array $i): bool {
    return ev_ecrire(ev_dir() . '/ens_' . substr(hash('sha256', $accId), 0, 24) . '.json', $i);
}
/** L'évaluation demandée, et seulement si elle appartient à ce compte. */
function ev_mienne(array $in, array $acc): array {
    $ev = ev_charger((string) ($in['jeton'] ?? ''));
    if ($ev === null) ev_refus('introuvable');
    if ((string) $ev['proprio'] !== ev_acc_id($acc) && !vrt_compte_equipe($acc)) ev_refus('introuvable');
    return $ev;
}
/** Publications du mois en cours (quota des formules Prof). */
function ev_publiees_mois(array $idx): int {
    $m = date('Y-m'); $n = 0;
    foreach ((array) $idx['evals'] as $e) { if (date('Y-m', (int) ($e['cree'] ?? 0)) === $m) $n++; }
    return $n;
}
/** Copies préparées par Ambassa ce mois-ci (quota « ia » de la formule) : « jeton:cid » → 1. */
function ev_ia_mois(array $idx): array {
    return (array) ($idx['ia'][date('Y-m')] ?? []);
}
function ev_ia_restant(array $idx, array $droits): int {
    return (int) $droits['ia'] < 0 ? -1 : max(0, (int) $droits['ia'] - count(ev_ia_mois($idx)));
}
function ev_lien(string $jeton): string {
    $h = (string) ($_SERVER['HTTP_HOST'] ?? 'veritas-school.com');
    $sch = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || $h === 'veritas-school.com' ? 'https' : 'http';
    return $sch . '://' . $h . '/e/' . $jeton;
}
/** Résumé public d'une évaluation (fiche « Avant de commencer », carte du forum). */
function ev_public(array $ev): array {
    return [
        'jeton' => $ev['jeton'], 'titre' => $ev['titre'], 'matiere' => $ev['matiere'], 'classe' => $ev['classe'],
        'groupes' => $ev['groupes'], 'duree' => (int) $ev['duree'], 'ouverture' => (int) $ev['ouverture'],
        'echeance' => (int) $ev['echeance'], 'consignes' => (string) ($ev['consignes'] ?? ''),
        'enseignant' => $ev['proprioNom'], 'matricule' => !empty($ev['matricule']),
        'etat' => ev_etat($ev), 'nbSujets' => count((array) $ev['epreuves']),
        'corrigePublic' => !empty($ev['corrigePublic']), 'erratums' => array_values((array) ($ev['erratums'] ?? [])),
        'classeForum' => (string) ($ev['classeId'] ?? '') !== '', 'maintenant' => time(),
    ];
}

/* ══════════════════════════════════════════════════════════════════════════
   COMPTE
   ══════════════════════════════════════════════════════════════════════════ */
if ($action === 'connexion') {
    if (ev_debit('cx_' . vrt_client_ip(), 30)) ev_refus('debit');
    $db = vrt_load_db();
    if (!is_array($db)) ev_refus('indisponible');
    $login = trim((string) ($in['login'] ?? '')); $pass = (string) ($in['password'] ?? '');
    $found = $login !== '' ? vrt_find_account($db, $login) : null;
    $need = false;
    if ($found === null || $pass === '' || !vrt_verify_password($pass, (string) ($found['acc']['pwd'] ?? ''), (string) $found['acc']['user'], $need)) {
        @file_put_contents(__DIR__ . '/data/_security_log.txt', date('c') . ' [EVALUER_AUTH_FAIL] ip=' . vrt_client_ip() . "\n", FILE_APPEND);
        ev_refus('identifiants');
    }
    $acc = $found['acc'];
    ev_rep(['ok' => true, 'token' => vrt_issue_token($acc, (string) $found['type']), 'nom' => ev_acc_nom($acc),
            'enseignant' => ev_droits_enseignant($acc, $db) !== null]);
}

if ($action === 'classe_rejoindre') {
    if (ev_debit('rj_' . vrt_client_ip(), 60)) ev_refus('debit');
    $db = vrt_load_db();
    $acc = ev_compte($in, $db);
    if ($acc === null) ev_refus('connexion');
    $cl = ev_cl_par_code((string) ($in['code'] ?? ''));
    if ($cl === null) ev_refus('code_inconnu');
    $a = ev_acc_id($acc); $nomA = ev_acc_nom($acc); $pleine = false;
    $cl = ev_cl_modifier((string) $cl['id'], function (array &$cl) use ($a, $nomA, &$pleine) {
        if (in_array($a, (array) $cl['membres'], true) || (string) $cl['proprio'] === $a) return false;
        if (count((array) $cl['membres']) >= 300) { $pleine = true; return false; }
        $cl['membres'][] = $a;
        $cl['entrees'][$a] = ['nom' => $nomA, 't' => time()];
    });
    if ($pleine) ev_refus('classe_pleine');
    if ($cl === null) ev_refus('indisponible');
    ev_rep(['ok' => true, 'classe' => ['id' => $cl['id'], 'nom' => $cl['nom'], 'enseignant' => $cl['proprioNom']]]);
}

/* ══════════════════════════════════════════════════════════════════════════
   ÉLÈVE — le lien suffit ; le compte, s'il y en a un, fixe l'identité.
   ══════════════════════════════════════════════════════════════════════════ */
$actionsEleve = ['ouvrir', 'commencer', 'reprendre', 'sauver', 'photo', 'remettre', 'bilan'];
if (in_array($action, $actionsEleve, true) || ($action === 'photo_voir' && isset($in['code']))) {
    $jeton = (string) ($in['jeton'] ?? '');
    if (!ev_jeton_ok($jeton)) ev_refus('lien_invalide');
    $ev = ev_charger($jeton);
    if ($ev === null || !empty($ev['supprimee'])) ev_refus('lien_invalide');
    if (ev_debit('ev_' . $jeton, 1500)) ev_refus('debit');
    $etat = ev_etat($ev);

    if ($action === 'ouvrir') ev_rep(['ok' => true, 'evaluation' => ev_public($ev)]);

    /* La copie désignée par cid + code de reprise (le code n'est gardé qu'en empreinte). */
    $copieAuth = function () use ($in, $jeton): array {
        $cid = (string) ($in['cid'] ?? '');
        if (!ev_cid_ok($cid) || !is_file(ev_copie_fichier($jeton, $cid))) ev_refus('copie_inconnue');
        if (ev_debit('cp_' . $jeton . $cid, 90)) ev_refus('debit');
        $c = ev_lire(ev_copie_fichier($jeton, $cid));
        if ($c === null || !hash_equals((string) $c['code_h'], hash('sha256', $jeton . ev_code_norm((string) ($in['code'] ?? ''))))) ev_refus('copie_inconnue');
        return $c;
    };
    /* Ce que reçoit l'élève qui compose : le sujet découpé, jamais le corrigé. */
    $paquet = function (array $c, array $ev, ?string $code = null): array {
        $s = ev_sujet_fige((string) $ev['jeton'], (string) $c['sujet']);
        $r = ['ok' => true, 'cid' => $c['cid'], 'fin' => (int) $c['fin'], 'maintenant' => time(),
              'etat' => ev_etat_copie($c), 'remise' => (int) ($c['remise'] ?? 0),
              'eleve' => ['nom' => $c['nom'], 'pre' => $c['pre'], 'groupe' => $c['groupe']],
              'intro' => $s['intro'] ?? '', 'zones' => array_map(function ($z) { return ['k' => $z['k'], 'label' => $z['label'], 'pts' => $z['pts'], 'html' => $z['html']]; }, (array) ($s['zones'] ?? [])),
              'reponses' => (object) ($c['reponses'] ?? []), 'photos' => (object) ($c['photos'] ?? []),
              'sujetLettre' => $c['sujetLettre'] ?? '', 'evaluation' => ev_public($ev)];
        if ($code !== null) $r['code'] = $code;
        return $r;
    };

    if ($action === 'commencer') {
        if ($etat === 'a_venir') ev_refus('pas_ouverte', ['ouverture' => (int) $ev['ouverture'], 'maintenant' => time()]);
        if ($etat === 'close') ev_refus('close');
        $db = null; $acc = null;
        if ((string) ($in['token'] ?? '') !== '') { $db = vrt_load_db(); $acc = ev_compte($in, $db); }
        $nom = ev_coupe((string) ($in['nom'] ?? ''), 60); $pre = ev_coupe((string) ($in['pre'] ?? ''), 60);
        if ($acc !== null && $nom === '' && $pre === '') { $nom = ev_coupe((string) ($acc['nom'] ?? ''), 60); $pre = ev_coupe((string) ($acc['pre'] ?? $acc['prenom'] ?? ''), 60); }
        $mat = ev_coupe((string) ($in['matricule'] ?? ''), 30);
        $groupe = ev_coupe((string) ($in['groupe'] ?? ''), 40);
        if (ev_norm($nom) === '' || ev_norm($pre) === '') ev_refus('identite');
        if (!empty($ev['matricule']) && ev_norm($mat) === '') ev_refus('matricule');
        if ($ev['groupes'] && !in_array($groupe, (array) $ev['groupes'], true)) ev_refus('groupe');
        /* Une copie par élève : par compte s'il est connecté, sinon par nom + prénom + matricule. */
        $ident = $acc !== null ? 'a:' . ev_acc_id($acc) : 'n:' . ev_norm($nom) . '|' . ev_norm($pre) . '|' . ev_norm($mat);
        /* « Déjà commencé » dit qu'un nom a composé : on ne laisse pas sonder une
           classe nom par nom. Au-delà de 20 refus par minute (60 par heure)
           depuis une adresse, plus aucune réponse, avant même de chercher. */
        $cleDj = $jeton . '|' . vrt_client_ip();
        if (ev_debit('dj_' . $cleDj, 20, false) || ev_debit('djh_' . $cleDj, 60, false, 3600)) ev_refus('debit');
        $res = ev_verrou('ev_' . $jeton, function () use ($ev, $jeton, $ident, $nom, $pre, $mat, $groupe, $acc) {
            $fIds = ev_dir() . '/ev_' . $jeton . '/_ids.json';
            $ids = ev_lire($fIds);
            if ($ids === null) {
                if (is_file($fIds)) return ['erreur' => true];   // illisible : ne surtout pas repartir de zéro
                $ids = [];
            }
            $h = hash('sha256', $ident);
            if (isset($ids[$h])) return ['deja' => true, 'cid' => (string) ($ids[$h]['cid'] ?? '')];
            if (count($ids) >= (int) $ev['maxCopies']) return ['complet' => true];
            $cid = ev_rand(9);
            $code = ev_code();
            /* Sujets A, B, C d'une même période : tirage au hasard, réparti également. */
            $eps = array_values((array) $ev['epreuves']);
            $parSujet = array_fill(0, count($eps), 0);
            foreach ($ids as $v) { $k = (int) ($v['s'] ?? 0); if (isset($parSujet[$k])) $parSujet[$k]++; }
            $min = min($parSujet); $cands = array_keys(array_filter($parSujet, function ($n) use ($min) { return $n === $min; }));
            $s = (int) $cands[random_int(0, count($cands) - 1)];
            $t = time();
            $c = ['cid' => $cid, 'code_h' => hash('sha256', $jeton . $code), 'nom' => $nom, 'pre' => $pre, 'matricule' => $mat,
                  'groupe' => $groupe, 'compte' => $acc !== null ? ev_acc_id($acc) : '', 'sujet' => $eps[$s],
                  'sujetLettre' => count($eps) > 1 ? chr(65 + $s) : '', 'debut' => $t,
                  /* Durée individuelle, jamais au-delà de l'échéance de l'évaluation. */
                  'fin' => min($t + 60 * (int) $ev['duree'], (int) $ev['echeance'] > 0 ? (int) $ev['echeance'] : PHP_INT_MAX),
                  'reponses' => [], 'photos' => [], 'sorties' => 0, 'remise' => 0, 'remiseMode' => '', 'points' => [],
                  'commentaires' => [], 'valide' => false, 'appareils' => 1];
            if (!ev_ecrire(ev_copie_fichier($jeton, $cid), $c)) return ['erreur' => true];
            $ids[$h] = ['cid' => $cid, 's' => $s];
            if (!ev_ecrire($fIds, $ids)) { @unlink(ev_copie_fichier($jeton, $cid)); return ['erreur' => true]; }
            return ['copie' => $c, 'code' => $code];
        });
        if (!empty($res['deja'])) {
            ev_debit('dj_' . $cleDj, 20); ev_debit('djh_' . $cleDj, 60, true, 3600);
            /* L'enseignant voit, sur la copie, qu'on a tenté de l'ouvrir de nouveau
               à ce nom (l'élève sur un autre appareil, ou quelqu'un d'autre). */
            if (ev_cid_ok((string) $res['cid'])) {
                /* Empreinte salée : l'adresse ne se retrouve pas en essayant les 4 milliards d'IPv4. */
                $empreinte = substr(hash_hmac('sha256', vrt_client_ip(), defined('VRT_HMAC_KEY') ? (string) VRT_HMAC_KEY : __FILE__), 0, 8);
                ev_copie_modifier($jeton, (string) $res['cid'], function (array &$c) use ($empreinte) {
                    $c['refusN'] = (int) ($c['refusN'] ?? 0) + 1;
                    $l = (array) ($c['refus'] ?? []); $l[] = ['t' => time(), 'ip' => $empreinte];
                    $c['refus'] = array_slice($l, -20);
                });
            }
            ev_refus('deja_commence');
        }
        if (!empty($res['complet'])) ev_refus('complet');
        if (empty($res['copie'])) ev_refus('indisponible');
        /* Élève connecté : le lien circule (groupes WhatsApp), il n'ouvre donc
           la classe — son forum, ses annonces — qu'à un élève de la liste
           d'appel, reconnu au nom DE SON COMPTE (pas au nom tapé) ET au
           matricule saisi, qui doit figurer sur sa ligne. Le nom d'un compte se
           déclare librement : sans matricule sur la liste, pas d'entrée seule,
           l'élève fait une demande. Un élève que l'enseignant a retiré ne rentre
           pas seul. Les autres composent et attendent son accord. */
        if ($acc !== null && (string) ($ev['classeId'] ?? '') !== '') {
            $a = ev_acc_id($acc); $nomA = ev_acc_nom($acc);
            $an = ev_norm((string) ($acc['nom'] ?? '')); $ap = ev_norm((string) ($acc['pre'] ?? $acc['prenom'] ?? ''));
            $mn = ev_norm($mat);
            ev_cl_modifier((string) $ev['classeId'], function (array &$cl) use ($a, $nomA, $an, $ap, $mn) {
                if (in_array($a, (array) $cl['membres'], true) || (string) $cl['proprio'] === $a) return false;
                $surListe = false;
                if ($an !== '' && $ap !== '' && !isset($cl['retires'][$a])) {
                    foreach ((array) ($cl['liste'] ?? []) as $e) {
                        $ne = ev_norm((string) ($e['n'] ?? ''));
                        $me = ev_norm((string) ($e['m'] ?? ''));
                        if ($ne !== '' && ($ne === trim($an . ' ' . $ap) || $ne === trim($ap . ' ' . $an))
                            && $me !== '' && $me === $mn) { $surListe = true; break; }
                    }
                }
                if ($surListe && count((array) $cl['membres']) < 300) {
                    $cl['membres'][] = $a;
                    $cl['entrees'][$a] = ['nom' => $nomA, 't' => time()];
                    unset($cl['demandes'][$a]);
                    return;
                }
                if (isset($cl['demandes'][$a])) return false;
                /* 300 demandes au plus : la plus ancienne cède sa place (des comptes
                   inventés ne bloquent pas les vraies demandes). */
                while (count((array) ($cl['demandes'] ?? [])) >= 300) {
                    $vieux = null; $tv = PHP_INT_MAX;
                    foreach ($cl['demandes'] as $x => $d) { if ((int) ($d['t'] ?? 0) < $tv) { $tv = (int) ($d['t'] ?? 0); $vieux = $x; } }
                    unset($cl['demandes'][$vieux]);
                }
                $cl['demandes'][$a] = ['nom' => $nomA, 't' => time()];
            });
        }
        ev_rep($paquet($res['copie'], $ev, $res['code']));
    }

    if ($action === 'reprendre') {
        $nom = (string) ($in['nom'] ?? ''); $pre = (string) ($in['pre'] ?? ''); $mat = (string) ($in['matricule'] ?? '');
        $acc = null;
        if ((string) ($in['token'] ?? '') !== '') $acc = ev_compte($in, vrt_load_db());
        /* Débit par appareil AVANT la recherche : sans lui, on sondait librement
           qui a composé (« copie inconnue » ou non) avec la liste de la classe. */
        if (ev_debit('rpi_' . $jeton . vrt_client_ip(), 150)) ev_refus('debit');   // une salle entière, une adresse, après une coupure ; le code reste gardé par copie (12/min)
        $ident = $acc !== null ? 'a:' . ev_acc_id($acc) : 'n:' . ev_norm($nom) . '|' . ev_norm($pre) . '|' . ev_norm($mat);
        $ids = ev_lire(ev_dir() . '/ev_' . $jeton . '/_ids.json') ?? [];
        $e = $ids[hash('sha256', $ident)] ?? null;
        if ($e === null) ev_refus('copie_inconnue');
        if (ev_debit('rp_' . $jeton . $e['cid'], 12)) ev_refus('debit');
        $c = ev_lire(ev_copie_fichier($jeton, (string) $e['cid']));
        if ($c === null) ev_refus('copie_inconnue');
        /* Connecté au même compte : pas besoin du code. Sinon, le code est exigé. */
        if (!($acc !== null && (string) $c['compte'] === ev_acc_id($acc))
            && !hash_equals((string) $c['code_h'], hash('sha256', $jeton . ev_code_norm((string) ($in['code'] ?? ''))))) ev_refus('copie_inconnue');   // même réponse qu'un nom inconnu : rien ne dit qui a composé
        $c2 = ev_copie_modifier($jeton, (string) $c['cid'], function (array &$c) { $c['appareils'] = (int) ($c['appareils'] ?? 1) + 1; });
        ev_rep($paquet($c2 ?? $c, $ev));
    }

    if ($action === 'sauver' || $action === 'remettre') {
        $c0 = $copieAuth();
        $t = time();
        $refus = null;
        $s = ev_sujet_fige($jeton, (string) $c0['sujet']);
        $zonesOk = [];
        foreach ((array) ($s['zones'] ?? []) as $z) $zonesOk[$z['k']] = true;
        /* Le corrigé est-il déjà lisible (clôture + corrigé public) ? Alors une
           remise tardive ne peut plus changer les réponses : seulement l'heure. */
        $corrigeVisible = !empty($ev['corrigePublic']) && $etat === 'close';
        $c = ev_copie_modifier($jeton, (string) $c0['cid'], function (array &$c) use ($action, $in, $ev, $t, $zonesOk, $corrigeVisible, &$refus) {
            if (!empty($c['remise'])) { $refus = ['deja_remise', ['remise' => (int) $c['remise']]]; return false; }
            $retard = $t - (int) $c['fin'];
            /* Après la fin + 2 min, plus de sauvegarde ; une remise reste reçue, marquée
               « différée » (réseau coupé) — l'enseignant décide. 24 h après l'échéance, tout est clos. */
            $limite = max((int) $c['fin'], (int) $ev['echeance']) + 86400;
            if ($t > $limite) { $refus = ['close', []]; return false; }
            if ($action === 'sauver' && $retard > 120) { $refus = ['temps_ecoule', ['fin' => (int) $c['fin']]]; return false; }
            if (!($retard > 120 && $corrigeVisible)) {
                foreach ((array) ($in['reponses'] ?? []) as $k => $v) {
                    if (isset($zonesOk[$k]) && is_string($v)) $c['reponses'][$k] = ev_coupe($v, 20000);
                }
            }
            $c['sorties'] = max((int) $c['sorties'], min(999, (int) ($in['sorties'] ?? 0)));
            $c['maj'] = $t;
            if ($action === 'remettre') {
                $c['remise'] = $t;
                $c['remiseMode'] = $retard > 120 ? 'differee' : (!empty($in['auto']) ? 'auto' : 'eleve');
                if ($retard > 120) $c['remiseLocale'] = (int) ($in['remiseLocale'] ?? 0);
            }
        });
        if ($refus !== null) ev_refus($refus[0], $refus[1]);
        if ($c === null) ev_refus('indisponible');
        $r = ['ok' => true, 'fin' => (int) $c['fin'], 'maintenant' => $t, 'erratums' => array_values((array) ($ev['erratums'] ?? []))];
        if ($action === 'remettre') {
            $ids = ev_lire(ev_dir() . '/ev_' . $jeton . '/_ids.json') ?? [];
            $r['numero'] = (int) (array_search($c['cid'], array_column(array_values($ids), 'cid'), true)) + 1;
            $r['remise'] = $t; $r['mode'] = $c['remiseMode'];
        }
        ev_rep($r);
    }

    if ($action === 'photo') {
        $c = $copieAuth();
        if (!empty($c['remise'])) ev_refus('deja_remise');
        if (time() > (int) $c['fin'] + 900) ev_refus('temps_ecoule');   // 15 min de grâce : photographier la copie après le temps
        $k = (string) ($in['k'] ?? '');
        $s = ev_sujet_fige($jeton, (string) $c['sujet']);
        if (!in_array($k, array_column((array) ($s['zones'] ?? []), 'k'), true)) ev_refus('zone');
        $bin = base64_decode((string) preg_replace('/^data:image\/[a-z]+;base64,/', '', (string) ($in['data'] ?? '')), true);
        if ($bin === false || strlen($bin) < 200 || strlen($bin) > 800000) ev_refus('photo_taille');
        $ext = substr($bin, 0, 3) === "\xFF\xD8\xFF" ? 'jpg' : (substr($bin, 0, 8) === "\x89PNG\r\n\x1A\n" ? 'png' : '');
        if ($ext === '') ev_refus('photo_format');
        $deja = (array) ($c['photos'][$k] ?? []);
        $total = 0; foreach ((array) $c['photos'] as $l) $total += count((array) $l);
        if (count($deja) >= 6 || $total >= 25) ev_refus('photo_nombre');
        /* Volume : quiconque a le lien peut ouvrir autant de copies que la
           formule en permet (≈ 6 Go à 25 photos de 800 Ko). Deux plafonds :
           12 Mo par copie (une copie ne vide pas celui de la classe) et, pour
           l'évaluation, 10 Mo par copie permise (500 Mo à 3 Go), réservé SOUS
           VERROU avant l'écriture. Le disque garde 500 Mo de marge. */
        $taille = strlen($bin);
        if ((int) ($c['photoOctets'] ?? 0) + $taille > 12582912) ev_refus('photo_volume');
        $libre = @disk_free_space(ev_dir());
        if ($libre !== false && $libre < 524288000) {
            @file_put_contents(__DIR__ . '/data/_security_log.txt', date('c') . ' [EVALUER_DISQUE] photo refusée, ' . (int) ($libre / 1048576) . " Mo libres\n", FILE_APPEND);
            ev_refus('photo_stockage');
        }
        if (!ev_photos_reserver($jeton, $taille, ev_photos_plafond($ev))) ev_refus('photo_stockage');
        $dir = ev_photos_dir() . '/' . $jeton . '/' . $c['cid'];
        if (!is_dir($dir)) @mkdir($dir, 0750, true);
        $nomF = $k . '_' . ev_rand(6) . '.' . $ext;
        if (@file_put_contents($dir . '/' . $nomF, $bin) === false) { ev_photos_reserver($jeton, -$taille, PHP_INT_MAX); ev_refus('indisponible'); }
        $trop = false;
        $c = ev_copie_modifier($jeton, (string) $c['cid'], function (array &$c) use ($k, $nomF, $taille, &$trop) {
            $total = 0; foreach ((array) $c['photos'] as $l) $total += count((array) $l);
            if (!empty($c['remise']) || count((array) ($c['photos'][$k] ?? [])) >= 6 || $total >= 25
                || (int) ($c['photoOctets'] ?? 0) + $taille > 12582912) { $trop = true; return false; }
            $c['photos'][$k][] = $nomF;
            $c['photoOctets'] = (int) ($c['photoOctets'] ?? 0) + $taille;
        });
        if ($trop || $c === null) { @unlink($dir . '/' . $nomF); ev_photos_reserver($jeton, -$taille, PHP_INT_MAX); ev_refus($trop ? 'photo_nombre' : 'indisponible'); }
        ev_rep(['ok' => true, 'f' => $nomF, 'photos' => $c['photos']]);
    }

    if ($action === 'photo_voir') {   // l'élève revoit sa propre photo (autre appareil)
        $c = $copieAuth();
        $f = (string) ($in['f'] ?? '');
        $tous = []; foreach ((array) $c['photos'] as $l) $tous = array_merge($tous, (array) $l);
        if (!in_array($f, $tous, true)) ev_refus('photo_inconnue');
        $p = ev_photos_dir() . '/' . $jeton . '/' . $c['cid'] . '/' . $f;
        if (!is_file($p)) ev_refus('photo_inconnue');
        while (ob_get_level() > 0) ob_end_clean();
        header('Content-Type: ' . (substr($f, -3) === 'png' ? 'image/png' : 'image/jpeg'));
        header('Content-Length: ' . filesize($p));
        readfile($p); exit;
    }

    if ($action === 'bilan') {
        $c = $copieAuth();
        $s = ev_sujet_fige($jeton, (string) $c['sujet']);
        $r = ['ok' => true, 'etat' => ev_etat_copie($c), 'remise' => (int) ($c['remise'] ?? 0), 'evaluation' => ev_public($ev)];
        if (!empty($c['valide'])) {
            $r['note'] = ev_note20($c, (array) ($s['zones'] ?? []), (float) $ev['bareme']);
            $r['points'] = $c['points']; $r['commentaires'] = $c['commentaires'];
            $r['zones'] = array_map(function ($z) { return ['k' => $z['k'], 'label' => $z['label'], 'pts' => $z['pts']]; }, (array) ($s['zones'] ?? []));
            $r['lecons'] = (array) (ev_catalogue()[$c['sujet']]['l'] ?? []);
            $r['matiere'] = (string) (ev_catalogue()[$c['sujet']]['ms'] ?? '');
            $r['classeCat'] = (string) (ev_catalogue()[$c['sujet']]['c'] ?? '');
        }
        /* Corrigé : seulement si l'enseignant l'a permis, et seulement l'évaluation close. */
        /* …et jamais à une copie encore en cours (clôture manuelle avant la fin de son temps). */
        if (!empty($ev['corrigePublic']) && $etat === 'close' && ev_etat_copie($c) !== 'en_cours') $r['corrige'] = (string) ($s['corrige'] ?? '');
        ev_rep($r);
    }
}

/* ══════════════════════════════════════════════════════════════════════════
   ENSEIGNANT
   ══════════════════════════════════════════════════════════════════════════ */
if (ev_debit('ens_' . vrt_client_ip() . (string) ($in['token'] ?? ''), 240)) ev_refus('debit');
$db = vrt_load_db();
if (!is_array($db)) ev_refus('indisponible');
[$acc, $droits] = ev_enseignant($in, $db);
$moi = ev_acc_id($acc);
$idx = ev_index_ens($moi);

if ($action === 'droits') {
    $pub = ev_publiees_mois($idx);
    $drC = ev_droits_matieres($acc, $db);
    ev_rep(['ok' => true, 'nom' => ev_acc_nom($acc), 'droits' => $droits,
            'restant' => $droits['essai'] ? max(0, 2 - (int) $idx['essai_utilise']) : ($droits['evals'] < 0 ? -1 : max(0, $droits['evals'] - $pub)),
            'publieesMois' => $pub, 'iaRestant' => ev_ia_restant($idx, $droits),
            'matieres' => array_keys(vrt_matieres_compte($acc)), 'maxMatieres' => (int) ($drC['matieres'] ?? 0)]);
}

if ($action === 'catalogue') {
    /* Prof 1 / 2 matières (08/12/2026) : une épreuve d'une autre matière est
       verrouillée quand les places de matière sont toutes prises. */
    $drC = ev_droits_matieres($acc, $db);
    $maC = (int) ($drC['matieres'] ?? 0);
    $retC = $maC > 0 ? array_keys(vrt_matieres_compte($acc)) : [];
    $l = [];
    foreach (ev_catalogue() as $id => $f) {
        $horsMat = $maC > 0 && count($retC) >= $maC
                && !vrt_matiere_couvre($retC, vrt_matiere_famille((string) $f['ms']));
        $l[] = ['id' => $id, 't' => $f['t'], 'ti' => $f['ti'], 'c' => $f['c'], 'cc' => $f['cc'] ?? [$f['c']], 'm' => $f['m'], 'ms' => $f['ms'],
                's' => $f['s'], 'tr' => $f['tr'], 'n' => $f['n'], 'min' => $f['min'], 'pub' => (bool) $f['pub'],
                'an' => $f['an'] ?? 0, 'ex' => $f['ex'] ?? '', 'u' => $f['u'], 'nl' => count((array) $f['l']),
                'verrou' => ($droits['essai'] && empty($f['pub'])) || $horsMat, 'horsMatiere' => $horsMat];
    }
    ev_rep(['ok' => true, 'epreuves' => $l]);
}

if ($action === 'apercu') {
    $id = (string) ($in['id'] ?? '');
    /* Essai : le rôle « enseignant » se déclare librement à l'inscription. Les
       épreuves séquentielles et les blancs (suite et corrigé payants) restent
       aux formules Prof ; l'essai porte sur les annales, au corrigé déjà public. */
    if ($droits['essai'] && empty(ev_catalogue()[$id]['pub'])) ev_refus('formule_prof');
    /* L'aperçu montre le sujet ET le corrigé : il n'est servi que pour une matière
       DÉJÀ ouverte. Une matière encore libre se retient d'abord (confirmation côté
       client, puis renvoi avec retenir + matiere), sinon un Prof 1 matière lirait
       les corrigés de toutes les matières tant que sa place reste libre. */
    if (isset(ev_catalogue()[$id])) {
        $e = ev_matiere_ouverte($acc, $db, ev_catalogue()[$id], !empty($in['retenir']), (string) ($in['matiere'] ?? ''));
        if ($e['etat'] === 'complet')
            ev_refus('matiere_hors_formule', ['matieres' => array_keys(vrt_matieres_compte($acc))]);
        if ($e['etat'] === 'a_choisir')
            ev_refus('matiere_a_retenir', ['id' => $id, 'matiere' => vrt_matiere_famille((string) (ev_catalogue()[$id]['ms'] ?? '')),
                                           'options' => $e['options'], 'matieres' => array_keys(vrt_matieres_compte($acc)),
                                           'maxMatieres' => (int) ev_droits_matieres($acc, $db)['matieres']]);
    }
    $a = ev_assembler($id);
    if (isset($a['erreur'])) ev_refus($a['erreur']);
    $p = ev_parties($a['sujet']); $pc = ev_parties($a['corrige']);
    $tot = 0.0; foreach ($p['zones'] as $z) $tot += $z['pts'];
    ev_rep(['ok' => true, 'fiche' => ev_catalogue()[$id], 'intro' => $p['intro'],
            'zones' => array_map(function ($z) { return ['k' => $z['k'], 'label' => $z['label'], 'pts' => $z['pts'], 'html' => $z['html']]; }, $p['zones']),
            'baremeDetecte' => $tot, 'corrige' => $a['corrige'], 'zonesCorrige' => count($pc['zones'])]);
}

if ($action === 'classe_creer' || $action === 'classe_modifier') {
    $nom = ev_coupe((string) ($in['nom'] ?? ''), 80);
    if ($action === 'classe_creer') {
        if (trim($nom) === '') ev_refus('nom');
        if (count(ev_cl_du_compte($moi)) >= 30) ev_refus('trop_de_classes');
        $idx2 = ev_cl_index(); $code = ev_code(); while (isset($idx2['codes'][$code])) $code = ev_code();
        $cl = ['id' => 'clp_' . substr(bin2hex(random_bytes(8)), 0, 10), 'nom' => $nom, 'niveau' => ev_coupe((string) ($in['niveau'] ?? ''), 20),
               'etab' => ev_coupe((string) ($in['etab'] ?? ''), 80), 'proprio' => $moi, 'proprioNom' => ev_acc_nom($acc),
               'code' => $code, 'membres' => [], 'entrees' => [], 'liste' => [], 'cree' => time()];
    }
    /* Liste d'appel collée depuis Excel ou WhatsApp : « NOM Prénom ; matricule » par ligne. */
    $liste = null;
    if (isset($in['liste']) && is_string($in['liste'])) {
        $liste = [];
        foreach (preg_split('/\r?\n/', $in['liste']) as $ligne) {
            $p = array_map('trim', preg_split('/[;\t,]/', $ligne));
            if (($p[0] ?? '') === '') continue;
            $liste[] = ['n' => ev_coupe($p[0], 90), 'm' => ev_coupe($p[1] ?? '', 30)];
            if (count($liste) >= 300) break;
        }
    }
    if ($action === 'classe_creer') {
        if ($liste !== null) $cl['liste'] = $liste;
        if (!ev_cl_ecrire($cl)) ev_refus('indisponible');
        ev_rep(['ok' => true, 'classe' => $cl]);
    }
    /* Modification SOUS VERROU : un élève qui rejoint la classe pendant que
       l'enseignant enregistre sa liste n'est plus effacé. */
    $id = (string) ($in['id'] ?? '');
    $cl0 = ev_cl_lire($id);
    if ($cl0 === null || (string) $cl0['proprio'] !== $moi) ev_refus('introuvable');
    $plein = false;
    $cl = ev_cl_modifier($id, function (array &$cl) use ($in, $nom, $liste, &$plein) {
        if (trim($nom) !== '') $cl['nom'] = $nom;
        if (isset($in['etab'])) $cl['etab'] = ev_coupe((string) $in['etab'], 80);
        if (!empty($in['archiver'])) $cl['archivee'] = true;
        if (!empty($in['nouveauCode'])) { $idx2 = ev_cl_index(); $code = ev_code(); while (isset($idx2['codes'][$code])) $code = ev_code(); $cl['code'] = $code; }
        if (isset($in['retirer'])) {
            $cl['membres'] = array_values(array_diff((array) $cl['membres'], [(string) $in['retirer']]));
            $cl['retires'][(string) $in['retirer']] = time();   // ne rentre plus seul par un lien d'évaluation
        }
        /* Demande d'entrée venue d'un lien d'évaluation : l'enseignant tranche. */
        if (isset($in['accepter']) && isset($cl['demandes'][(string) $in['accepter']])) {
            $a = (string) $in['accepter'];
            if (count((array) $cl['membres']) >= 300) { $plein = true; return false; }
            if (!in_array($a, (array) $cl['membres'], true)) $cl['membres'][] = $a;
            $cl['entrees'][$a] = ['nom' => (string) $cl['demandes'][$a]['nom'], 't' => time()];
            unset($cl['demandes'][$a], $cl['retires'][$a]);
        }
        if (isset($in['refuser'])) unset($cl['demandes'][(string) $in['refuser']]);
        if ($liste !== null) $cl['liste'] = $liste;
    });
    if ($plein) ev_refus('classe_pleine');
    if ($cl === null) ev_refus('indisponible');
    ev_rep(['ok' => true, 'classe' => $cl]);
}

if ($action === 'classe_liste') {
    $l = [];
    foreach (ev_cl_du_compte($moi) as $cl) {
        if ((string) $cl['proprio'] !== $moi) continue;
        $cl['nbMembres'] = count((array) $cl['membres']);
        $cl['membresNoms'] = array_values(array_map(function ($a) use ($cl) { return ['id' => $a, 'nom' => (string) ($cl['entrees'][$a]['nom'] ?? $a)]; }, (array) $cl['membres']));
        $cl['demandesNoms'] = [];
        foreach ((array) ($cl['demandes'] ?? []) as $a => $d) $cl['demandesNoms'][] = ['id' => (string) $a, 'nom' => (string) ($d['nom'] ?? $a), 't' => (int) ($d['t'] ?? 0)];
        $l[] = $cl;
    }
    ev_rep(['ok' => true, 'classes' => $l]);
}

if ($action === 'creer') {
    /* Quota de la formule (décision du 03/12/2026 : inclus dans les formules Prof). */
    $pub = ev_publiees_mois($idx);
    if ($droits['essai'] && (int) $idx['essai_utilise'] >= 2) ev_refus('quota', ['formule' => 'essai']);
    if (!$droits['essai'] && $droits['evals'] >= 0 && $pub >= $droits['evals']) ev_refus('quota', ['formule' => $droits['formule']]);
    $eps = array_values(array_unique(array_filter(array_map('strval', (array) ($in['epreuves'] ?? [])))));
    if (!$eps || count($eps) > 3) ev_refus('epreuves');
    $cat = ev_catalogue();
    $figes = [];
    foreach ($eps as $id) {
        if (!isset($cat[$id])) ev_refus('epreuve_inconnue', ['id' => $id]);
        if ($droits['essai'] && empty($cat[$id]['pub'])) ev_refus('formule_prof', ['id' => $id]);
        $a = ev_assembler($id);
        if (isset($a['erreur'])) ev_refus($a['erreur'], ['id' => $id]);
        $p = ev_parties($a['sujet']); $pc = ev_parties($a['corrige']);
        $figes[$id] = ['intro' => $p['intro'], 'zones' => $p['zones'], 'corrige' => $a['corrige'],
                       'corrigeZones' => ev_apparier($p['zones'], $pc['zones'])];
    }
    /* MATIÈRES (08/12/2026) : Prof 1 / 2 matières ne publient que dans leurs
       matières. Tout est vérifié AVANT de retenir quoi que ce soit : une
       publication refusée ne doit pas consommer une place de matière. */
    $choixM = (string) ($in['matiere'] ?? '');
    $nouv = [];
    foreach ($eps as $id) {
        $e = ev_matiere_ouverte($acc, $db, $cat[$id], false, $choixM);
        if ($e['etat'] === 'complet') ev_refus('matiere_hors_formule', ['id' => $id, 'matieres' => array_keys(vrt_matieres_compte($acc))]);
        if ($e['etat'] === 'a_choisir') $nouv[vrt_matiere_famille((string) $cat[$id]['ms'])] = $id;
    }
    if ($nouv) {
        $libres = (int) ev_droits_matieres($acc, $db)['matieres'] - count(vrt_matieres_compte($acc));
        if (count($nouv) > $libres) ev_refus('matiere_hors_formule', ['matieres' => array_keys(vrt_matieres_compte($acc))]);
        foreach ($nouv as $id) {
            $e = ev_matiere_ouverte($acc, $db, $cat[$id], true, $choixM);
            if ($e['etat'] !== 'ok') ev_refus($e['etat'] === 'a_choisir' ? 'matiere_a_choisir' : 'matiere_hors_formule', ['id' => $id, 'options' => $e['options']]);
        }
    }
    $f0 = $cat[$eps[0]];
    $t = time();
    $ouverture = (int) round(((float) ($in['ouverture'] ?? 0)) / 1000);
    if ($ouverture < $t) $ouverture = $t;
    $echeance = (int) round(((float) ($in['echeance'] ?? 0)) / 1000);
    $duree = max(5, min(480, (int) ($in['duree'] ?? $f0['min'])));
    if ($echeance <= $ouverture) $echeance = $ouverture + 60 * $duree + 7 * 86400;
    $echeance = min($echeance, $t + 120 * 86400);
    $classeId = (string) ($in['classeId'] ?? '');
    $cl = null;
    if ($classeId !== '') { $cl = ev_cl_lire($classeId); if ($cl === null || (string) $cl['proprio'] !== $moi) ev_refus('classe_inconnue'); }
    $bareme = (float) ($in['bareme'] ?? 0);
    if ($bareme <= 0 || $bareme > 200) $bareme = 20.0;
    $groupes = array_values(array_filter(array_map(function ($g) { return ev_coupe(trim((string) $g), 40); }, explode(',', (string) ($in['groupes'] ?? '')))));
    $jeton = ev_rand(12);
    while (is_file(ev_fichier($jeton))) $jeton = ev_rand(12);
    $ev = ['jeton' => $jeton, 'proprio' => $moi, 'proprioNom' => ev_coupe((string) ($in['signature'] ?? '') ?: ev_acc_nom($acc), 80),
           'epreuves' => $eps, 'titre' => ev_coupe((string) ($in['titre'] ?? '') ?: (string) $f0['ti'], 150),
           'matiere' => (string) $f0['m'], 'classe' => ev_coupe((string) ($in['classe'] ?? '') ?: ($cl['nom'] ?? (string) $f0['c']), 60),
           'classeId' => $classeId, 'groupes' => array_slice($groupes, 0, 30), 'duree' => $duree,
           'ouverture' => $ouverture, 'echeance' => $echeance, 'matricule' => !empty($in['matricule']),
           'corrigePublic' => !empty($in['corrigePublic']), 'consignes' => ev_coupe((string) ($in['consignes'] ?? ''), 1500),
           'bareme' => $bareme, 'maxCopies' => (int) $droits['copies'], 'cree' => $t, 'close' => false,
           'erratums' => [], 'annale' => (bool) $f0['pub'], 'postId' => ''];
    foreach ($figes as $id => $sj) { if (!ev_ecrire(ev_dir() . '/ev_' . $jeton . '/sujet_' . $id . '.json', $sj)) ev_refus('indisponible'); }
    /* Quota décompté SOUS VERROU : deux publications simultanées ne le dépassent pas. */
    $quota = ev_verrou('ens_' . substr(hash('sha256', $moi), 0, 24), function () use ($moi, $droits, $jeton, $t) {
        $idx = ev_index_ens($moi);
        if ($droits['essai'] && (int) $idx['essai_utilise'] >= 2) return 'quota';
        if (!$droits['essai'] && $droits['evals'] >= 0 && ev_publiees_mois($idx) >= $droits['evals']) return 'quota';
        $idx['evals'][] = ['jeton' => $jeton, 'cree' => $t];
        if ($droits['essai']) $idx['essai_utilise'] = (int) $idx['essai_utilise'] + 1;
        ev_index_ens_ecrire($moi, $idx);
        return is_file(ev_dir() . '/ens_' . substr(hash('sha256', $moi), 0, 24) . '.json') ? 'ok' : 'indisponible';
    });
    if ($quota !== 'ok') ev_refus($quota, ['formule' => $droits['formule']]);
    if ($cl !== null) $ev['postId'] = (string) (ev_forum_carte($ev, $cl) ?? '');
    if (!ev_ecrire(ev_fichier($jeton), $ev)) ev_refus('indisponible');
    ev_rep(['ok' => true, 'jeton' => $jeton, 'lien' => ev_lien($jeton), 'evaluation' => ev_public($ev), 'forum' => $ev['postId'] !== '']);
}

if ($action === 'liste') {
    $l = [];
    foreach (array_reverse((array) $idx['evals']) as $e) {
        $ev = ev_charger((string) $e['jeton']);
        if ($ev === null || !empty($ev['supprimee'])) continue;
        $copies = ev_copies((string) $ev['jeton']);
        $remises = 0; $enCours = 0; $notees = 0;
        foreach ($copies as $c) { $st = ev_etat_copie($c); if ($st === 'en_cours') $enCours++; else $remises++; if (!empty($c['valide'])) $notees++; }
        $l[] = ev_public($ev) + ['lien' => ev_lien((string) $ev['jeton']), 'copies' => count($copies), 'remises' => $remises,
            'enCours' => $enCours, 'notees' => $notees, 'cree' => (int) $ev['cree'], 'epreuves' => $ev['epreuves'],
            'annale' => !empty($ev['annale']), 'classeId' => (string) $ev['classeId'], 'maxCopies' => (int) $ev['maxCopies']];
    }
    ev_rep(['ok' => true, 'evaluations' => $l]);
}

$ev = ev_mienne($in, $acc);
$jeton = (string) $ev['jeton'];

if ($action === 'suivi') {
    $t = time();
    $l = [];
    $copies = ev_copies($jeton);
    foreach ($copies as $c) {
        $s = ev_sujet_fige($jeton, (string) $c['sujet']);
        $l[] = ['cid' => $c['cid'], 'nom' => $c['nom'], 'pre' => $c['pre'], 'matricule' => $c['matricule'], 'groupe' => $c['groupe'],
                'compte' => $c['compte'] !== '', 'etat' => ev_etat_copie($c, $t), 'debut' => (int) $c['debut'], 'fin' => (int) $c['fin'],
                'remise' => (int) $c['remise'], 'mode' => (string) $c['remiseMode'], 'sorties' => (int) $c['sorties'],
                'appareils' => (int) ($c['appareils'] ?? 1), 'maj' => (int) ($c['maj'] ?? 0), 'sujet' => $c['sujetLettre'],
                'refus' => (int) ($c['refusN'] ?? 0),
                'repondues' => count(array_filter((array) $c['reponses'], function ($v) { return trim((string) $v) !== ''; })),
                'photos' => array_sum(array_map('count', array_map(function ($x) { return (array) $x; }, (array) $c['photos']))),
                'note' => ev_note20($c, (array) ($s['zones'] ?? []), (float) $ev['bareme']), 'valide' => !empty($c['valide']),
                'ia' => count((array) ($c['ia'] ?? [])), 'nbZones' => count((array) ($s['zones'] ?? []))];
    }
    /* Liste d'appel de la classe : qui n'a pas composé (absent ou non commencé). */
    $absents = [];
    if ((string) $ev['classeId'] !== '') {
        $cl = ev_cl_lire((string) $ev['classeId']);
        foreach ((array) ($cl['liste'] ?? []) as $e) {
            $trouve = false;
            foreach ($copies as $c) {
                $nc = ev_norm($c['nom'] . ' ' . $c['pre']); $nr = ev_norm($c['pre'] . ' ' . $c['nom']); $ne = ev_norm((string) $e['n']);
                if (($e['m'] !== '' && ev_norm($e['m']) === ev_norm((string) $c['matricule'])) || $ne === $nc || $ne === $nr) { $trouve = true; break; }
            }
            if (!$trouve) $absents[] = $e;
        }
    }
    ev_rep(['ok' => true, 'evaluation' => ev_public($ev) + ['lien' => ev_lien($jeton), 'bareme' => (float) $ev['bareme'],
            'epreuves' => $ev['epreuves'], 'annale' => !empty($ev['annale']), 'maxCopies' => (int) $ev['maxCopies']],
            'copies' => $l, 'absents' => $absents, 'maintenant' => $t]);
}

if ($action === 'copie') {
    if (!ev_cid_ok((string) ($in['cid'] ?? ''))) ev_refus('copie_inconnue');
    $c = ev_lire(ev_copie_fichier($jeton, (string) $in['cid']));
    if ($c === null) ev_refus('copie_inconnue');
    $s = ev_sujet_fige($jeton, (string) $c['sujet']) ?? [];
    unset($c['code_h']);
    ev_rep(['ok' => true, 'copie' => $c, 'intro' => $s['intro'] ?? '', 'zones' => $s['zones'] ?? [], 'corrige' => $s['corrige'] ?? '',
            'corrigeZones' => (object) ($s['corrigeZones'] ?? []), 'bareme' => (float) $ev['bareme'],
            'note' => ev_note20($c, (array) ($s['zones'] ?? []), (float) $ev['bareme']), 'etat' => ev_etat_copie($c)]);
}

if ($action === 'photo_voir') {
    $cid = (string) ($in['cid'] ?? ''); $f = (string) ($in['f'] ?? '');
    if (!ev_cid_ok($cid) || !preg_match('/^z\d{1,2}_[A-Za-z0-9_-]{8}\.(jpg|png)$/', $f)) ev_refus('photo_inconnue');
    $p = ev_photos_dir() . '/' . $jeton . '/' . $cid . '/' . $f;
    if (!is_file($p)) ev_refus('photo_inconnue');
    while (ob_get_level() > 0) ob_end_clean();
    header('Content-Type: ' . (substr($f, -3) === 'png' ? 'image/png' : 'image/jpeg'));
    header('Content-Length: ' . filesize($p));
    readfile($p); exit;
}

if ($action === 'noter') {
    $cid = (string) ($in['cid'] ?? '');
    if (!ev_cid_ok($cid)) ev_refus('copie_inconnue');
    $c0 = ev_lire(ev_copie_fichier($jeton, $cid));
    if ($c0 === null) ev_refus('copie_inconnue');
    $s = ev_sujet_fige($jeton, (string) $c0['sujet']) ?? [];
    $ks = array_column((array) ($s['zones'] ?? []), 'k');
    $c = ev_copie_modifier($jeton, $cid, function (array &$c) use ($in, $ks) {
        foreach ((array) ($in['points'] ?? []) as $k => $v) {
            if ($v === null || $v === '') { unset($c['points'][$k]); continue; }
            if (!is_scalar($v)) continue;
            if (in_array($k, $ks, true) || $k === '_total') $c['points'][$k] = round(max(0.0, min(200.0, (float) str_replace(',', '.', (string) $v))), 2);
        }
        foreach ((array) ($in['commentaires'] ?? []) as $k => $v) {
            if (is_scalar($v) && (in_array($k, $ks, true) || $k === '_general')) $c['commentaires'][$k] = ev_coupe((string) $v, 1500);
        }
        if (isset($in['valider'])) $c['valide'] = (bool) $in['valider'];
        if (!empty($in['remettre']) && empty($c['remise'])) { $c['remise'] = time(); $c['remiseMode'] = 'enseignant'; }
    });
    if ($c === null) ev_refus('indisponible');
    ev_rep(['ok' => true, 'note' => ev_note20($c, (array) ($s['zones'] ?? []), (float) $ev['bareme']), 'valide' => !empty($c['valide'])]);
}

if ($action === 'corriger_ia') {
    /* LOT 2 — Ambassa PRÉPARE la correction d'une partie (texte et photos) :
       la proposition va dans $c['ia'][k], jamais dans les points. L'enseignant
       la reprend, la corrige, puis valide. Une partie par appel : une copie de
       maths en photos vaut plusieurs appels de vision, chacun sous 60 s. */
    $cid = (string) ($in['cid'] ?? ''); $k = (string) ($in['k'] ?? '');
    if (!ev_cid_ok($cid)) ev_refus('copie_inconnue');
    $c0 = ev_lire(ev_copie_fichier($jeton, $cid));
    if ($c0 === null) ev_refus('copie_inconnue');
    if (ev_etat_copie($c0) === 'en_cours') ev_refus('copie_en_cours');
    $s = ev_sujet_fige($jeton, (string) $c0['sujet']) ?? [];
    $zones = (array) ($s['zones'] ?? []);
    $z = null;
    foreach ($zones as $x) { if ((string) $x['k'] === $k) { $z = $x; break; } }
    if ($z === null) ev_refus('zone');
    /* Partie sans barème : seule la copie d'un seul tenant (dissertation, sujet
       sans exercices) se note globalement, sur le barème de l'évaluation. */
    $max = (float) $z['pts']; $cible = $k;
    if ($max <= 0) {
        if (count($zones) !== 1) ev_refus('bareme_zone');
        $max = (float) $ev['bareme']; $cible = '_total';
    }
    $rep = (string) (((array) ($c0['reponses'] ?? []))[$k] ?? '');
    $listees = (array) (((array) ($c0['photos'] ?? []))[$k] ?? []);
    $fichiers = [];
    foreach ($listees as $f) {
        if (!preg_match('/^z\d{1,2}_[A-Za-z0-9_-]{8}\.(jpg|png)$/', (string) $f)) continue;
        $p = ev_photos_dir() . '/' . $jeton . '/' . $cid . '/' . $f;
        if (is_file($p)) $fichiers[] = $p;
    }
    /* Photos inscrites sur la copie mais absentes du disque : ce n'est pas
       « aucune réponse » — l'enseignant doit le savoir, pas lire un 0 sûr. */
    if ($listees && !$fichiers && trim($rep) === '') ev_refus('photos_absentes');
    $cleQ = $jeton . ':' . $cid;
    $rendre = null;
    if (trim($rep) === '' && !$fichiers) {
        /* Rien à lire : pas d'appel, pas de quota. */
        $prop = ['points' => 0.0, 'max' => $max, 'detail' => [], 'lu' => '', 'commentaire' => 'Aucune réponse pour cette partie.',
                 'confiance' => 'haute', 'illisible' => false, 'photos' => 0, 'modele' => '', 't' => time(), 'vide' => true];
    } else {
        $hE = substr(hash('sha256', $moi), 0, 24);
        if (ev_debit('ia_' . $hE, 20)) ev_refus('debit');
        /* UN appel à la fois par enseignant : chaque appel de vision garde un
           processus PHP jusqu'à une minute ; vingt en parallèle satureraient
           l'hébergement. Verrou non bloquant, libéré à la fin du script. */
        $verrouIA = @fopen(ev_dir() . '/ia_' . $hE . '.lock', 'c');
        if ($verrouIA && !flock($verrouIA, LOCK_EX | LOCK_NB)) ev_refus('occupe');
        /* Quota RÉSERVÉ sous verrou AVANT l'appel (relu dans le verrou : deux
           requêtes simultanées ne passent pas toutes deux), rendu si l'appel
           échoue. Compté par COPIE : une partie de plus ou un second avis sur
           une copie déjà préparée ce mois-ci ne coûte pas une copie, mais reste
           plafonné (2 appels par partie + 2) : pas de dépense sans fin. */
        $plafondCopie = 2 * count($zones) + 2;
        $res = ev_verrou('ens_' . $hE, function () use ($moi, $cleQ, $droits, $plafondCopie) {
            $i = ev_index_ens($moi);
            $m = date('Y-m');
            $i['ia'] = [$m => (array) ($i['ia'][$m] ?? [])];   // les mois passés ne servent plus
            $n = (int) ($i['ia'][$m][$cleQ] ?? 0);
            if ($n === 0 && ev_ia_restant($i, $droits) === 0) return 'quota_ia';
            if ($n >= $plafondCopie) return 'quota_copie';
            $i['ia'][$m][$cleQ] = $n + 1;
            return ev_index_ens_ecrire($moi, $i) ? $i : 'indisponible';
        });
        if (!is_array($res)) ev_refus((string) $res, ['formule' => $droits['formule']]);
        $idx = $res;
        $rendre = function () use ($moi, $cleQ, $hE, &$idx) {
            $i2 = ev_verrou('ens_' . $hE, function () use ($moi, $cleQ) {
                $i = ev_index_ens($moi); $m = date('Y-m');
                $n = (int) ($i['ia'][$m][$cleQ] ?? 0) - 1;
                if ($n > 0) $i['ia'][$m][$cleQ] = $n; else unset($i['ia'][$m][$cleQ]);
                ev_index_ens_ecrire($moi, $i);
                return $i;
            });
            if (is_array($i2)) $idx = $i2;
        };
        $r = evia_corriger(['titre' => (string) $ev['titre'], 'matiere' => (string) $ev['matiere'], 'classe' => (string) $ev['classe'],
                            'intro' => (string) ($s['intro'] ?? ''), 'corrigeZone' => (string) (((array) ($s['corrigeZones'] ?? []))[$k] ?? ''),
                            'corrige' => (string) ($s['corrige'] ?? '')], $z, $max, $rep, $fichiers);
        if (!$r['ok']) {
            $rendre();
            $dr = __DIR__ . '/data/_rate';
            if (!is_dir($dr)) @mkdir($dr, 0750, true);
            @file_put_contents($dr . '/evia_erreurs_' . date('Y-m') . '.log', date('c') . ' ' . $r['raison'] . ' ' . str_replace(["\r", "\n"], ' ', (string) ($r['detail'] ?? '')) . "\n", FILE_APPEND | LOCK_EX);
            ev_refus((string) $r['raison']);
        }
        $prop = $r['proposition'];
    }
    $prop['cible'] = $cible;
    $c = ev_copie_modifier($jeton, $cid, function (array &$c) use ($k, $prop) { $c['ia'][$k] = $prop; });
    if ($c === null) { if ($rendre) $rendre(); ev_refus('indisponible'); }
    ev_rep(['ok' => true, 'k' => $k, 'proposition' => $prop, 'iaRestant' => ev_ia_restant($idx, $droits)]);
}

if ($action === 'copie_supprimer') {
    /* Un camarade a ouvert une copie au nom d'un autre, ou une copie de test :
       l'enseignant la retire ; l'élève peut alors recommencer sous son nom. */
    $cid = (string) ($in['cid'] ?? '');
    if (!ev_cid_ok($cid) || !is_file(ev_copie_fichier($jeton, $cid))) ev_refus('copie_inconnue');
    $ok = ev_verrou('ev_' . $jeton, function () use ($jeton, $cid) {
        $fIds = ev_dir() . '/ev_' . $jeton . '/_ids.json';
        $ids = ev_lire($fIds);
        if (!is_array($ids)) return false;
        foreach ($ids as $h => $v) { if ((string) ($v['cid'] ?? '') === $cid) unset($ids[$h]); }
        if (!ev_ecrire($fIds, $ids)) return false;
        @unlink(ev_copie_fichier($jeton, $cid));
        foreach ((array) glob(ev_photos_dir() . '/' . $jeton . '/' . $cid . '/*') as $ph) @unlink($ph);
        ev_photos_recompter($jeton);
        @rmdir(ev_photos_dir() . '/' . $jeton . '/' . $cid);
        return true;
    });
    if (!$ok) ev_refus('indisponible');
    ev_rep(['ok' => true]);
}

if ($action === 'erratum') {
    $txt = ev_coupe((string) ($in['texte'] ?? ''), 600);
    if (trim($txt) === '') ev_refus('texte');
    $ev['erratums'][] = ['t' => time(), 'texte' => $txt];
    ev_ecrire(ev_fichier($jeton), $ev);
    ev_forum_repondre((string) $ev['postId'], $moi, (string) $ev['proprioNom'], 'Erratum : ' . $txt);
    ev_rep(['ok' => true, 'erratums' => $ev['erratums']]);
}

if ($action === 'clore' || $action === 'rouvrir') {
    $ev['close'] = $action === 'clore';
    if ($action === 'rouvrir' && (int) $ev['echeance'] <= time()) $ev['echeance'] = time() + 3600 * max(1, min(240, (int) ($in['heures'] ?? 24)));
    ev_ecrire(ev_fichier($jeton), $ev);
    if ($action === 'clore') {
        $copies = ev_copies($jeton); $n = 0; foreach ($copies as $c) if (ev_etat_copie($c) !== 'en_cours') $n++;
        ev_forum_repondre((string) $ev['postId'], $moi, (string) $ev['proprioNom'], 'Évaluation close : ' . $n . ' copie(s) reçue(s). Les notes arrivent après correction.');
    }
    ev_rep(['ok' => true, 'evaluation' => ev_public($ev)]);
}

if ($action === 'publier_resultats') {
    /* La moyenne de la classe dans le fil ; chaque note reste privée (bilan de l'élève). */
    $copies = ev_copies($jeton); $notes = [];
    foreach ($copies as $c) {
        if (empty($c['valide'])) continue;
        $s = ev_sujet_fige($jeton, (string) $c['sujet']) ?? [];
        $n = ev_note20($c, (array) ($s['zones'] ?? []), (float) $ev['bareme']);
        if ($n !== null) $notes[] = $n;
    }
    if (!$notes) ev_refus('aucune_note');
    $moy = round(array_sum($notes) / count($notes), 2);
    $reussite = count(array_filter($notes, function ($n) { return $n >= 10; }));
    $txt = 'Résultats : moyenne de la classe ' . str_replace('.', ',', (string) $moy) . '/20 · ' . $reussite . ' élève(s) sur ' . count($notes) . ' à 10 ou plus.'
         . (!empty($ev['corrigePublic']) ? ' Le corrigé est disponible dans votre bilan (même lien, même code).' : ' Chacun retrouve sa note et ses leçons à revoir avec le même lien et son code.');
    ev_forum_repondre((string) $ev['postId'], $moi, (string) $ev['proprioNom'], $txt);
    ev_rep(['ok' => true, 'moyenne' => $moy, 'notees' => count($notes), 'forum' => (string) $ev['postId'] !== '']);
}

if ($action === 'supprimer') {
    $ev['supprimee'] = true; $ev['close'] = true;
    ev_ecrire(ev_fichier($jeton), $ev);
    ev_rep(['ok' => true]);
}

if ($action === 'exporter') {
    $lignes = [['Nom', 'Prénom', 'Matricule', 'Groupe', 'Sujet', 'Début', 'Remise', 'Mode', 'Sorties d\'onglet', 'Note /20', 'Validée']];
    foreach (ev_copies($jeton) as $c) {
        $s = ev_sujet_fige($jeton, (string) $c['sujet']) ?? [];
        $n = ev_note20($c, (array) ($s['zones'] ?? []), (float) $ev['bareme']);
        $lignes[] = [$c['nom'], $c['pre'], $c['matricule'], $c['groupe'], $c['sujetLettre'], date('d/m/Y H:i', (int) $c['debut']),
                     $c['remise'] ? date('d/m/Y H:i', (int) $c['remise']) : '', $c['remiseMode'] ?: ev_etat_copie($c), (int) $c['sorties'],
                     $n === null ? '' : str_replace('.', ',', (string) $n), !empty($c['valide']) ? 'oui' : 'non'];
    }
    $csv = "\xEF\xBB\xBF";
    foreach ($lignes as $l) $csv .= implode(';', array_map(function ($v) { return '"' . str_replace('"', '""', (string) $v) . '"'; }, $l)) . "\r\n";
    ev_rep(['ok' => true, 'csv' => $csv, 'fichier' => 'notes-' . preg_replace('/[^a-z0-9]+/', '-', ev_norm((string) $ev['titre'])) . '.csv']);
}

ev_rep(['ok' => false, 'error' => 'Action inconnue'], 400);
