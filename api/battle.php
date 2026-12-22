<?php
/**
 * api/battle.php — BATTLE D'APPRENDRE (18/12/2026)
 * © 2024-2026 Jacques Miterand TAKOU (Mythe Errant). Tous droits réservés.
 *
 * Une battle par classe et par semaine, sous pseudo. Tout le monde joue ; seul
 * un compte CLIENT connecté peut primer (règles : api/_battle_lib.php, « QUI
 * PEUT GAGNER »). Fonctions et stockage : api/_battle_lib.php. POST JSON {action, …}. Refus ordinaires en
 * 200 {ok:false, raison} : une salle entière partage une IP et LWS la bannit à
 * 6 réponses 401/403/429 par minute.
 *
 * ÉLÈVE    resume {classe, code?, token?} · commencer {classe, pseudo, code?, token?} · remettre {pid, code, reponses[]}
 *          connexion {login, password} → {token, client} (même jeton que api/apprendre.php)
 * ÉQUIPE   gagnants {semaine?} · verifier {code}   (clé serveur, Authorization: Bearer)
 */
declare(strict_types=1);
require_once __DIR__ . '/_json_boot.php';
ob_start();
require_once __DIR__ . '/config_sync.php';   // CORS (allowlist) + préflight OPTIONS + requireAuth
require_once __DIR__ . '/_auth_lib.php';
require_once __DIR__ . '/_evaluer_lib.php';
require_once __DIR__ . '/_evaluer_interro.php';
require_once __DIR__ . '/_battle_lib.php';

header('Cache-Control: private, no-store');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');

function bt_rep(array $r, int $code = 200): void {
    while (ob_get_level() > 0) { ob_end_clean(); }
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($r, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}
function bt_refus(string $raison, array $plus = []): void { bt_rep(['ok' => false, 'raison' => $raison] + $plus); }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') bt_rep(['ok' => false, 'error' => 'Méthode non autorisée'], 405);
$brut = (string) file_get_contents('php://input');
if (strlen($brut) > 20000) bt_refus('trop_lourd');
$in = json_decode($brut, true);
if (!is_array($in)) bt_rep(['ok' => false, 'error' => 'Requête illisible'], 400);
$action = (string) ($in['action'] ?? '');
$t = defined('VRT_BATTLE_MAINTENANT') ? (int) VRT_BATTLE_MAINTENANT : time();
$tms = defined('VRT_BATTLE_MAINTENANT') ? $t * 1000 : (int) round(microtime(true) * 1000);   // le temps se départage à la milliseconde
$ip = vrt_client_ip();

$code = ev_code_norm((string) ($in['code'] ?? ''));
$moi = strlen($code) === 10 ? bt_empreinte($code) : '';
if ($moi !== '' && !is_file(bt_fichier_joueur($moi))) $moi = '';

/* Le compte VÉRITAS derrière la partie, s'il y en a un : jeton signé, compte rechargé
   de la base (droits frais). Sans jeton valide, on joue, mais on ne prime pas. */
function bt_compte_jeton(array $in): ?array {
    $tok = (string) ($in['token'] ?? '');
    if ($tok === '' || strlen($tok) > 2000) return null;
    $db = vrt_load_db();
    if (!is_array($db)) return null;
    $res = vrt_verify_token($tok, $db);
    if ($res === null || (string) ($res['acc']['id'] ?? '') === '') return null;
    return ['acc' => $res['acc'], 'db' => $db];
}
function bt_statut(array $cpt): array {
    $hors = bt_hors_concours($cpt['acc'], $cpt['db']);
    $client = !$hors && bt_client($cpt['acc'], $cpt['db']);
    return ['connecte' => true, 'client' => $client, 'raison' => $hors ? 'hors_concours' : ($client ? '' : 'client')];
}

/* ── Connexion : le jeton d'Apprendre, pour pouvoir primer ───────────── */
if ($action === 'connexion') {
    if (vrt_rate_exceeded('battle_login', 12)) bt_refus('debit');
    $login = trim((string) ($in['login'] ?? '')); $pass = (string) ($in['password'] ?? '');
    $db = vrt_load_db();
    $found = ($login !== '' && $pass !== '' && is_array($db)) ? vrt_find_account($db, $login) : null;
    $need = false;
    if ($found === null || !vrt_verify_password($pass, (string) ($found['acc']['pwd'] ?? ''), (string) $found['acc']['user'], $need)) {
        @file_put_contents(__DIR__ . '/data/_security_log.txt', date('c') . ' [BATTLE_AUTH_FAIL] ip=' . $ip . "\n", FILE_APPEND);
        bt_refus('identifiants');
    }
    $tok = vrt_issue_token($found['acc'], (string) $found['type']);
    bt_rep(['ok' => true, 'token' => $tok] + bt_statut(['acc' => $found['acc'], 'db' => $db]));
}

/* ── Le tableau de la classe ─────────────────────────────────────────── */
if ($action === 'resume') {
    if (ev_debit('btr_' . $ip, 120)) bt_refus('debit');
    $c = (string) ($in['classe'] ?? '');
    if (!bt_classe_ok($c)) bt_refus('classe', ['classes' => bt_classes()]);
    $r = bt_resume($c, $moi, $t);
    $cpt = bt_compte_jeton($in);
    $r['compte'] = $cpt ? bt_statut($cpt) : ['connecte' => false, 'client' => false, 'raison' => 'connexion'];
    bt_rep($r);
}

/* ── Commencer (ou reprendre) la battle de la semaine ────────────────── */
if ($action === 'commencer') {
    if (ev_debit('btc_' . $ip, 40)) bt_refus('debit');
    $c = (string) ($in['classe'] ?? '');
    if (!bt_classe_ok($c)) bt_refus('classe');
    $neuf = '';
    if ($moi === '') {
        if ($code !== '') bt_refus('code');                       // code saisi mais inconnu : on ne crée pas un second joueur en silence
        $pseudo = bt_pseudo((string) ($in['pseudo'] ?? ''));
        if ($pseudo === null) bt_refus('pseudo');
        if (ev_debit('btj_' . $ip, 30, true, 3600)) bt_refus('debit');
        $neuf = ev_code(10); $moi = bt_empreinte($neuf);
        ev_ecrire(bt_fichier_joueur($moi), ['pseudo' => $pseudo, 'classe' => $c, 'cree' => $t, 'sem' => []]);
    }
    $joueur = ev_lire(bt_fichier_joueur($moi)) ?? [];
    $sem = bt_semaine($t); $mois = bt_mois($sem);
    /* Un joueur (un code) : une partie par semaine, toutes classes confondues. */
    $ailleurs = (string) (((array) ($joueur['semc'] ?? []))[$sem] ?? '');
    if ($ailleurs !== '' && $ailleurs !== $c) bt_refus('deja', ['classe' => $ailleurs]);
    $cpt = bt_compte_jeton($in);
    $aid = $cpt ? (string) $cpt['acc']['id'] : '';
    $st = $cpt ? bt_statut($cpt) : ['client' => false, 'raison' => 'connexion'];
    $faire = function () use ($sem, $mois, $c, $t, $tms, $moi, $joueur, $aid, $st) {
        /* Un compte : une partie par semaine (tous appareils, tous pseudos), une classe par mois. */
        if ($aid !== '') {
            $as = ev_lire(bt_fichier_compte_sem($sem, $aid));
            if (is_array($as) && (string) ($as['j'] ?? '') !== $moi) return ['compte_deja' => true];
            $am = ev_lire(bt_fichier_compte_mois($mois, $aid));
            if (is_array($am) && (string) ($am['c'] ?? '') !== $c) return ['classe_compte' => (string) $am['c']];
        }
        return ev_verrou('battle_' . $sem . '_' . bt_slug($c), function () use ($sem, $mois, $c, $t, $tms, $moi, $joueur, $aid, $st) {
        $b = bt_ouvrir($sem, $c, $t);
        foreach ((array) $b['parts'] as $pid => $p) {
            if (($p['j'] ?? '') !== $moi) continue;
            if (isset($p['fin'])) return ['deja' => true];
            /* Reprise : mêmes questions, le temps court toujours. Une partie lancée sans compte
               peut s'y rattacher en cours de route, jamais changer de compte. */
            if ($aid !== '' && (string) ($p['aid'] ?? '') === '') {
                $p['aid'] = $aid; $p['v'] = $st['client']; $p['r'] = $st['raison'];
                $b['parts'][$pid] = $p; ev_ecrire(bt_fichier($sem, $c), $b);
                ev_ecrire(bt_fichier_compte_sem($sem, $aid), ['j' => $moi, 'c' => $c, 'pid' => (string) $pid]);
                ev_ecrire(bt_fichier_compte_mois($mois, $aid), ['c' => $c]);
            }
            return ['pid' => (string) $pid, 'p' => $p, 'b' => $b];
        }
        if (count($b['reserve']) < BT_NQ) return ['vide' => true];
        $ix = array_keys($b['reserve']); shuffle($ix); $ix = array_slice($ix, 0, BT_NQ);
        $qs = [];
        foreach ($ix as $i) {
            $q = bt_question($b['reserve'][$i]);
            if (!$q) continue;
            $o = array_keys($q['r']); shuffle($o);
            $qs[] = ['k' => $i, 'o' => $o];
        }
        if (count($qs) < BT_NQ) return ['vide' => true];
        $pid = ev_rand(9);
        $p = ['j' => $moi, 'pseudo' => (string) ($joueur['pseudo'] ?? 'Élève'), 'debut' => $t, 'dm' => $tms, 'qs' => $qs,
              'aid' => $aid, 'v' => $st['client'], 'r' => $st['raison']];
        $b['parts'][$pid] = $p;
        ev_ecrire(bt_fichier($sem, $c), $b);
        if ($aid !== '') {
            ev_ecrire(bt_fichier_compte_sem($sem, $aid), ['j' => $moi, 'c' => $c, 'pid' => $pid]);
            ev_ecrire(bt_fichier_compte_mois($mois, $aid), ['c' => $c]);
        }
        return ['pid' => $pid, 'p' => $p, 'b' => $b];
        });
    };
    $r = $aid !== '' ? ev_verrou('battle_acc_' . bt_cle_compte($aid), $faire) : $faire();
    if (!empty($r['compte_deja'])) bt_refus('compte_deja');
    if (!empty($r['classe_compte'])) bt_refus('classe_compte', ['classe' => $r['classe_compte']]);
    if (!empty($r['deja'])) bt_refus('deja');
    $jf = bt_fichier_joueur($moi); $jx = ev_lire($jf) ?? [];
    $jx['semc'] = array_slice((array) ($jx['semc'] ?? []), -10, null, true); $jx['semc'][$sem] = $c;
    ev_ecrire($jf, $jx);
    if (!empty($r['vide'])) bt_refus('indisponible');
    $questions = [];
    foreach ($r['p']['qs'] as $x) {
        $q = bt_question($r['b']['reserve'][$x['k']]);
        $questions[] = ['q' => $q['q'], 'r' => array_map(function ($i) use ($q) { return $q['r'][$i]; }, $x['o'])];
    }
    bt_rep(['ok' => true, 'pid' => $r['pid'], 'code' => $neuf, 'pseudo' => $r['p']['pseudo'], 'questions' => $questions,
            'debut' => (int) $r['p']['debut'], 'maintenant' => $t, 'tempsMax' => BT_TEMPS_MAX / 1000,
            'prime' => !empty($r['p']['v']), 'raison' => bt_raison($r['p'])]);
}

/* ── Remettre : le serveur corrige et classe ─────────────────────────── */
if ($action === 'remettre') {
    if (ev_debit('btm_' . $ip, 40)) bt_refus('debit');
    if ($moi === '') bt_refus('code');
    $pid = (string) ($in['pid'] ?? '');
    $c = (string) ($in['classe'] ?? '');
    if (!bt_classe_ok($c) || !preg_match('/^[A-Za-z0-9_-]{12}$/', $pid)) bt_refus('introuvable');
    $rep = array_values((array) ($in['reponses'] ?? []));
    $sem = bt_semaine($t);
    $r = ev_verrou('battle_' . $sem . '_' . bt_slug($c), function () use ($sem, $c, $t, $tms, $moi, $pid, $rep) {
        $b = bt_charger($sem, $c);
        $p = $b['parts'][$pid] ?? null;
        if (!is_array($p) || ($p['j'] ?? '') !== $moi) return ['introuvable' => true];
        if (isset($p['fin'])) return ['deja' => true];
        $s = 0; $corr = [];
        foreach ($p['qs'] as $n => $x) {
            $q = bt_question($b['reserve'][$x['k']]);
            $choix = isset($rep[$n]) && is_numeric($rep[$n]) ? (int) $rep[$n] : -1;
            $orig = ($choix >= 0 && $choix < count($x['o'])) ? (int) $x['o'][$choix] : -1;
            $juste = $q !== null && $orig === (int) $q['b'];
            if ($juste) $s++;
            $corr[] = ['q' => $q['q'] ?? '', 'ok' => $juste, 'tienne' => $orig >= 0 ? (string) $q['r'][$orig] : '',
                       'bonne' => (string) ($q['r'][(int) ($q['b'] ?? 0)] ?? ''), 'e' => (string) ($q['e'] ?? ''), 'l' => (string) $b['reserve'][$x['k']]['l']];
        }
        $p['fin'] = $t; $p['s'] = $s; $p['t'] = min(BT_TEMPS_MAX, max(1000, $tms - (int) ($p['dm'] ?? $p['debut'] * 1000)));
        $b['parts'][$pid] = $p;
        ev_ecrire(bt_fichier($sem, $c), $b);
        return ['s' => $s, 't' => $p['t'], 'corr' => $corr];
    });
    if (!empty($r['introuvable'])) bt_refus('introuvable');
    if (!empty($r['deja'])) bt_refus('deja');
    $jf = bt_fichier_joueur($moi); $j = ev_lire($jf) ?? [];
    $j['sem'] = (array) ($j['sem'] ?? []); $j['sem'][$sem] = ['s' => $r['s'], 'c' => $c];
    ev_ecrire($jf, $j);
    $titres = [];
    foreach ($r['corr'] as $x) { $f = evi_lecon($x['l']); $titres[$x['l']] = (string) ($f['t'] ?? ''); }
    bt_rep(['ok' => true, 'score' => $r['s'], 'temps' => (int) round($r['t'] / 1000), 'correction' => $r['corr'], 'lecons' => $titres] + ['tableau' => bt_resume($c, $moi, $t)]);
}

/* ── Équipe : les gagnants à récompenser, et la vérification d'un code ─ */
if ($action === 'gagnants' || $action === 'verifier') {
    requireAuth();
    $db = vrt_load_db() ?? [];
    if ($action === 'verifier') {
        $e = strlen($code) === 10 ? bt_empreinte($code) : '';
        $j = $e !== '' ? ev_lire(bt_fichier_joueur($e)) : null;
        if (!is_array($j)) bt_rep(['ok' => true, 'trouve' => false]);
        $gains = [];
        foreach ((array) ($j['sem'] ?? []) as $sem => $x) {
            $b = bt_charger((string) $sem, (string) ($x['c'] ?? ''));
            if (!$b) continue;
            foreach (bt_podium(bt_classement($b)) as $k => $y) if ($y['j'] === $e) $gains[] = ['type' => 'semaine', 'periode' => $sem, 'rang' => $k + 1,
                'prix' => bt_prix($b['classe'])['semaine'][$k], 'compte' => bt_compte_vue($db, $y['aid'])];
        }
        /* Le mois : premier de sa classe, au moins BT_SEMAINES_MOIS semaines, mois terminé */
        $vus = [];
        foreach ((array) ($j['sem'] ?? []) as $sem => $x) {
            $mo = bt_mois((string) $sem); $c = (string) ($x['c'] ?? '');
            if (isset($vus[$mo . $c]) || $mo >= bt_date($t)->format('Y-m') || !bt_classe_ok($c)) continue;
            $vus[$mo . $c] = 1;
            $lau = bt_mois_laureat(bt_mois_classement($c, $mo));
            if ($lau && $lau['j'] === $e) $gains[] = ['type' => 'mois', 'periode' => bt_mois_nom($mo), 'rang' => 1, 'prix' => bt_prix($c)['mois'], 'compte' => bt_compte_vue($db, $lau['aid'])];
        }
        bt_rep(['ok' => true, 'trouve' => true, 'pseudo' => $j['pseudo'] ?? '', 'classe' => $j['classe'] ?? '', 'gains' => $gains]);
    }
    $sem = (string) ($in['semaine'] ?? '');
    if (!preg_match('/^\d{4}-W\d{2}$/', $sem)) $sem = bt_sem_prec(bt_semaine($t));
    $out = [];
    foreach (bt_classes() as $c) {
        $b = bt_charger($sem, $c);
        $cl = $b ? bt_classement($b) : [];
        $prix = bt_prix($c);
        $mois = bt_mois($sem);
        $lau = bt_mois_laureat(bt_mois_classement($c, $mois));
        if (!$cl && !$lau) continue;
        $podium = [];
        foreach (bt_podium($cl) as $k => $x) $podium[] = ['rang' => $k + 1, 'pseudo' => $x['pseudo'], 's' => $x['s'], 't' => (int) round($x['t'] / 1000),
            'prix' => $prix['semaine'][$k], 'compte' => bt_compte_vue($db, $x['aid'])];
        $out[] = ['classe' => $c, 'participants' => count($cl), 'primables' => count(array_filter($cl, function ($x) { return !empty($x['v']); })), 'podium' => $podium,
            'mois' => ['nom' => bt_mois_nom($mois), 'premier' => $lau ? ['pseudo' => $lau['pseudo'], 'pts' => $lau['pv'], 'n' => $lau['nv'], 'prix' => $prix['mois'],
                'compte' => bt_compte_vue($db, $lau['aid'])] : null]];
    }
    bt_rep(['ok' => true, 'semaine' => $sem, 'classes' => $out]);
}

bt_refus('action');
