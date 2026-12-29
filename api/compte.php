<?php
/**
 * api/compte.php — CRÉATION ET REMONTÉE DES COMPTES VISITEURS (serveur)
 * © 2024-2026 Jacques Miterand TAKOU (Mythe Errant). Tous droits réservés.
 * Œuvre protégée — Loi camerounaise n° 2000/011 + Convention de Berne.
 *
 * POURQUOI CE FICHIER EXISTE
 *   L'inscription sur veritas-school.com ne quittait JAMAIS le navigateur.
 *   `doRegister()` poussait le compte dans `DB.visitorAccounts`, appelait
 *   `save()` → localStorage, et s'arrêtait là : `_fbFetch` court-circuite
 *   api/db.php pour tout ce qui n'est pas admin/enseignant (v2.9.17), donc
 *   aucune requête ne partait. Le compte n'existait que sur CET appareil,
 *   dans CE navigateur.
 *
 *   Conséquences mesurées en production le 28/08/2026 :
 *     1. L'Atelier de Français (plateforme/) interroge `plateforme.php?
 *        action=session`, qui lit `data/veritas_db.json` côté SERVEUR. Le
 *        compte n'y étant pas, la réponse était « Identifiants invalides »
 *        pour un inscrit muni du BON mot de passe. La promesse affichée
 *        (« inscrivez-vous sur veritas-school.com puis revenez ici ») ne
 *        pouvait donc être tenue par personne.
 *     2. Changer d'appareil, de navigateur, ou vider le cache effaçait le
 *        compte définitivement — sans avertissement.
 *     3. Deux visiteurs sur deux appareils pouvaient prendre le MÊME
 *        identifiant : l'unicité n'était vérifiée que dans le localStorage
 *        de celui qui s'inscrivait.
 *
 *   Le correctif du 28/08 sur le hachage (S256 au lieu du clair) était
 *   nécessaire mais ne suffisait pas : un hash correct dans une base que le
 *   serveur ne voit pas reste invisible.
 *
 * FRONTIÈRE DE CONFIANCE
 *   Endpoint PUBLIC (une inscription précède, par définition, tout compte).
 *   Le client ne décide donc QUE de son identité déclarative. Le serveur
 *   fixe lui-même tout ce qui a une valeur : identifiant interne, hash du
 *   mot de passe, droits (`plans` toujours vide), statut de paiement,
 *   horodatage. Un client qui envoie `plans:['premium']` est ignoré.
 *
 * MOT DE PASSE
 *   Reçu en clair sur TLS — comme `plateforme.php?action=session`, qui le
 *   compare lui aussi en clair avant hachage — puis stocké en bcrypt (coût
 *   12) : le format préféré de `vrt_verify_password()`. Le navigateur, lui,
 *   garde sa copie locale en S256 ; les deux formats se vérifient.
 *
 * ACTION UNIQUE ET IDEMPOTENTE
 *   `?action=inscription` sert les deux besoins :
 *     • identifiant libre        → le compte est créé (201) ;
 *     • identifiant pris + bon mot de passe → le compte est DÉJÀ le sien,
 *       on répond 200 `existe:true` (c'est la remontée des comptes nés
 *       avant ce correctif, rejouée à chaque connexion réussie) ;
 *     • identifiant pris + mauvais mot de passe → 409, sans rien révéler
 *       d'autre que ce que tout formulaire d'inscription révèle.
 */
declare(strict_types=1);
require_once __DIR__ . '/_json_boot.php';   // display_errors=0 + purge avant le JSON
require_once __DIR__ . '/config_sync.php';  // CORS allowlist + préflight OPTIONS
require_once __DIR__ . '/_auth_lib.php';    // vrt_load_db, vrt_hash_bcrypt, vrt_verify_password

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('X-Content-Type-Options: nosniff');
header('Vary: Origin');

/* La MÊME base que vrt_load_db() lit juste en dessous. Ce chemin était écrit en
   dur : un banc qui substituait la base (VRT_DB_FICHIER) contrôlait l'unicité
   sur la sienne et écrivait le compte dans la vraie. En production, identique. */
$DB_FILE  = vrt_db_file();
$DATA_DIR = dirname($DB_FILE);

function cpt_out(array $payload, int $code = 200): void {
    http_response_code($code);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

$action = (string) ($_GET['action'] ?? '');
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

/* ─────────────────────────────────────────────────────────────────────────
   PROFIL — ce que le compte porte d'un appareil à l'autre
   ─────────────────────────────────────────────────────────────────────────
   Les matières enseignées ne vivaient qu'en localStorage : cochées sur
   l'ordinateur, elles étaient inconnues du téléphone, où l'enseignant
   retrouvait les épreuves de génie civil mêlées aux siennes. Un réglage qu'il
   faut refaire sur chaque appareil n'est pas un réglage.

   AUTHENTIFICATION par le jeton de compte (Bearer) déjà émis par
   student_data.php à la connexion — jamais par un identifiant passé dans la
   requête : sinon n'importe qui réécrirait le profil de n'importe qui. Le
   serveur lit le propriétaire DANS le jeton, jamais dans le corps du message.
   ───────────────────────────────────────────────────────────────────────── */
if ($action === 'profil' && $method === 'POST') {
    if (vrt_rate_exceeded('compte_profil', 20)) {
        cpt_out(['ok' => false, 'error' => 'Trop de requêtes — patientez'], 429);
    }
    $hdr = '';
    if (function_exists('getallheaders')) {
        foreach (getallheaders() as $k => $v) { if (strtolower($k) === 'authorization') { $hdr = (string) $v; break; } }
    }
    if ($hdr === '') $hdr = (string) ($_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '');
    $jeton = trim(str_ireplace('bearer', '', $hdr));
    if ($jeton === '') cpt_out(['ok' => false, 'error' => 'Authentification requise'], 401);

    $dbp = vrt_load_db();
    if (!is_array($dbp)) cpt_out(['ok' => false, 'error' => 'Base indisponible'], 503);
    $ident = vrt_verify_token($jeton, $dbp);
    if (!$ident) cpt_out(['ok' => false, 'error' => 'Session expirée — reconnectez-vous'], 401);

    $rawp = (string) file_get_contents('php://input');
    if ($rawp === '' || strlen($rawp) > 8192) cpt_out(['ok' => false, 'error' => 'Requête invalide'], 400);
    $inp = json_decode($rawp, true);
    if (!is_array($inp)) cpt_out(['ok' => false, 'error' => 'JSON invalide'], 400);
    if (!array_key_exists('matieres', $inp)) {
        cpt_out(['ok' => false, 'error' => 'Rien à enregistrer'], 400);
    }
    /* Liste bornée et assainie. Une matière est un libellé court : 40 caractères
       suffisent au plus long de la nomenclature officielle, et 40 entrées
       dépassent déjà ce que quiconque enseigne. */
    $mats = [];
    foreach ((array) $inp['matieres'] as $m) {
        if (!is_string($m)) continue;
        $m = trim($m);
        if ($m === '') continue;
        $mats[] = mb_substr($m, 0, 40);
        if (count($mats) >= 40) break;
    }

    /* Le propriétaire vient du JETON. `vrt_verify_token` rend l'identifiant du
       compte : on écrit sur celui-là et sur aucun autre. */
    $cible = strtolower((string) ($ident['acc']['user'] ?? ''));
    if ($cible === '') cpt_out(['ok' => false, 'error' => 'Compte introuvable'], 401);

    $fpp = @fopen($DB_FILE, 'c+');
    if (!$fpp) cpt_out(['ok' => false, 'error' => 'Base indisponible'], 503);
    if (!flock($fpp, LOCK_EX)) { fclose($fpp); cpt_out(['ok' => false, 'error' => 'Base occupée — réessayez'], 503); }
    if (($fpp = vrt_db_suivre($fpp, $DB_FILE)) === false) cpt_out(['ok' => false, 'error' => 'Base occupée — réessayez'], 503);
    $curp = stream_get_contents($fpp);
    $cdbp = json_decode((string) $curp, true);
    if (!is_array($cdbp)) { flock($fpp, LOCK_UN); fclose($fpp); cpt_out(['ok' => false, 'error' => 'Base illisible'], 503); }

    $touche = false;
    foreach (['visitorAccounts', 'studentAccounts'] as $coll) {
        if (!isset($cdbp[$coll]) || !is_array($cdbp[$coll])) continue;
        foreach ($cdbp[$coll] as &$a) {
            if (is_array($a) && strtolower((string) ($a['user'] ?? '')) === $cible) {
                $a['matieres'] = $mats;
                $touche = true;
                break 2;
            }
        }
        unset($a);
    }
    if (!$touche) { flock($fpp, LOCK_UN); fclose($fpp); cpt_out(['ok' => false, 'error' => 'Compte introuvable'], 404); }

    $cdbp['lastModified'] = (int) round(microtime(true) * 1000);
    $encp = json_encode($cdbp, JSON_UNESCAPED_UNICODE);
    if ($encp === false) { flock($fpp, LOCK_UN); fclose($fpp); cpt_out(['ok' => false, 'error' => 'Encodage échoué'], 500); }
    ftruncate($fpp, 0); rewind($fpp); fwrite($fpp, $encp); fflush($fpp);
    flock($fpp, LOCK_UN); fclose($fpp);

    cpt_out(['ok' => true, 'matieres' => $mats]);
}

/* ──────────────────────────────────────────────────────────────
   LE COMPTE COMMUN (28/12/2026) — Apprendre, l'Atelier et l'App
   ──────────────────────────────────────────────────────────────
   Une seule porte légère pour les trois espaces (page /compte/, script
   assets/compte.js). Le jeton rendu est CELUI de student_data.php et de
   plateforme.php (vrt_issue_token) : chaque espace sait déjà le vérifier.

     POST ?action=connexion   {login, password}      → jeton + profil + droits
     POST ?action=moi         {token}                → jeton renouvelé + profil + droits
     POST ?action=progression {token, donnees?}      → progression fusionnée d'Apprendre

   ⚠️ UN REFUS ORDINAIRE REPOND 200 AVEC ok:false. L'hébergeur bannit une
   adresse à six réponses 401/403/429 par minute, et un lycée entier sort par
   une seule adresse : trois fautes de frappe ne doivent pas fermer le site. */
function cpt_profil(array $acc, string $type, array $db): array {
    /* DEUX ABONNEMENTS DISTINCTS (Jacques, 28/12/2026) : une formule d'Apprendre
       n'ouvre pas l'Atelier de Français, et inversement. Mêmes identifiants que
       plat_plans_atelier() (api/plateforme.php) ; banc_compte_commun.cjs le vérifie. */
    $atelier = ['ens_mois' => 'Enseignant, au mois', 'ens' => 'Enseignant', 'etab' => 'Collège', 'pro' => 'Bassin'];
    $noms = $atelier;
    foreach (vrt_plans_catalogue_code() as $id => $p) $noms[(string) $id] = (string) ($p['nom'] ?? $id);
    foreach ((array) ($db['elearning']['plans'] ?? []) as $p) {
        if (is_array($p) && !empty($p['id']) && !empty($p['nom'])) $noms[(string) $p['id']] = (string) $p['nom'];
    }
    $plans = [];
    foreach (vrt_account_active_plans($acc, $db) as $id) {
        if (is_string($id) && $id !== '') $plans[] = ['id' => $id, 'nom' => $atelier[$id] ?? $noms[$id] ?? $id, 'espace' => isset($atelier[$id]) ? 'atelier' : 'apprendre'];
    }
    $eleve = null;
    if ($type === 'eleve') {
        $eid = (string) ($acc['eid'] ?? '');
        foreach ((array) ($db['students'] ?? []) as $s) {
            if (is_array($s) && $eid !== '' && (string) ($s['id'] ?? '') === $eid) { $eleve = $s; break; }
        }
    }
    $role = strtolower((string) ($acc['role'] ?? ''));
    if ($role === '') $role = !empty($acc['isParent']) ? 'parent' : (!empty($acc['isTeacher']) ? 'enseignant' : (!empty($acc['isPartner']) ? 'partenaire' : 'eleve'));
    return [
        'id'      => (string) ($acc['id'] ?? ''),
        'user'    => (string) ($acc['user'] ?? ''),
        'type'    => $type,
        'role'    => $role,
        'nom'     => (string) ($acc['nom'] ?? ($eleve['nom'] ?? '')),
        'pre'     => (string) ($acc['pre'] ?? ($eleve['pre'] ?? '')),
        'cls'     => (string) ($acc['cls'] ?? ($eleve['cls'] ?? '')),
        'serie'   => (string) ($acc['serie'] ?? ($eleve['serie'] ?? '')),
        'tel'     => (string) ($acc['tel'] ?? ''),
        'attente' => (($acc['statut'] ?? '') === 'en_attente_paiement'),
        'plans'   => $plans,
        'classes' => array_keys(vrt_classes_compte($acc)),
    ];
}

/** Corps JSON borné ; un corps illisible arrête la requête. */
function cpt_corps(int $max): array {
    $r = (string) file_get_contents('php://input');
    $j = ($r === '' || strlen($r) > $max) ? null : json_decode($r, true);
    if (!is_array($j)) cpt_out(['ok' => false, 'raison' => 'requete', 'error' => 'Requête invalide'], 400);
    return $j;
}

/* PROGRESSION D'APPRENDRE — ce qui se partage d'un appareil à l'autre, et
   RIEN d'autre : la liste est fermée. Les notes personnelles (« Mes notes »),
   les réponses de labo, les codes de cahier et de battle restent sur
   l'appareil, comme la page le promet à l'élève. */
const CPT_PROG_MAX = ['lus', 'xp_lecons', 'xp_jours', 'xp_quiz', 'badges'];   // id → nombre : le plus grand gagne
const CPT_PROG_NB  = ['xp', 'defi_ok'];                                       // un nombre : le plus grand gagne
const CPT_PROG_SCO = ['quiz', 'labos'];                                       // id → [bonnes, total] : le meilleur gagne
const CPT_PROG_REC = ['classe', 'niveau', 'edt', 'edtFait', 'objectif', 'derniere']; // {v, t} : le plus récent gagne

function cpt_prog_cle($k): bool { return is_string($k) || is_int($k) ? (bool) preg_match('/^[\p{L}\p{N} _.:|\/-]{1,120}$/u', (string) $k) : false; }

function cpt_prog_fusion(array $a, array $b): array {
    $o = [];
    foreach (CPT_PROG_MAX as $c) {
        $m = [];
        foreach ([$a[$c] ?? [], $b[$c] ?? []] as $src) {
            if (!is_array($src)) continue;
            foreach ($src as $k => $v) {
                if ($v === true) $v = 1;
                if (!cpt_prog_cle($k) || !is_numeric($v)) continue;
                $v = max(0, min(4e12, $v + 0));
                if (!isset($m[$k]) || $v > $m[$k]) $m[$k] = $v;
            }
        }
        if ($m) $o[$c] = array_slice($m, 0, 4000, true);
    }
    foreach (CPT_PROG_NB as $c) {
        $v = max(is_numeric($a[$c] ?? null) ? $a[$c] : 0, is_numeric($b[$c] ?? null) ? $b[$c] : 0);
        if ($v > 0) $o[$c] = (int) min(10000000, $v);
    }
    foreach (CPT_PROG_SCO as $c) {
        $m = [];
        foreach ([$a[$c] ?? [], $b[$c] ?? []] as $src) {
            if (!is_array($src)) continue;
            foreach ($src as $k => $v) {
                if (!cpt_prog_cle($k) || !is_array($v) || !is_numeric($v[0] ?? null) || !is_numeric($v[1] ?? null)) continue;
                $n = [max(0, min(500, (int) $v[0])), max(1, min(500, (int) $v[1]))];
                if (!isset($m[$k]) || $n[0] / $n[1] > $m[$k][0] / $m[$k][1]) $m[$k] = $n;
            }
        }
        if ($m) $o[$c] = array_slice($m, 0, 4000, true);
    }
    // Interrogations de la semaine : la meilleure note, avec sa date.
    $m = [];
    foreach ([$a['evalSem'] ?? [], $b['evalSem'] ?? []] as $src) {
        if (!is_array($src)) continue;
        foreach ($src as $k => $v) {
            if (!cpt_prog_cle($k) || !is_array($v) || !is_numeric($v['n'] ?? null)) continue;
            $n = ['n' => max(0, min(20, $v['n'] + 0)), 'b' => (int) ($v['b'] ?? 0), 't' => (int) ($v['t'] ?? 0),
                  'd' => preg_match('/^\d{4}-\d{2}-\d{2}$/', (string) ($v['d'] ?? '')) ? (string) $v['d'] : ''];
            if (!isset($m[$k]) || $n['n'] > $m[$k]['n']) $m[$k] = $n;
        }
    }
    if ($m) $o['evalSem'] = array_slice($m, 0, 2000, true);
    // Jours de travail : la réunion, les soixante derniers.
    $j = [];
    foreach ([$a['jours'] ?? [], $b['jours'] ?? []] as $src) {
        foreach ((array) $src as $d) if (is_string($d) && preg_match('/^\d{4}-\d{2}-\d{2}$/', $d)) $j[$d] = 1;
    }
    if ($j) { ksort($j); $o['jours'] = array_slice(array_keys($j), -60); }
    $plafond = (int) round(microtime(true) * 1000) + 60000;   // une horloge en avance ne gagne pas à vie
    foreach (CPT_PROG_REC as $c) {
        $x = null;
        foreach ([$a[$c] ?? null, $b[$c] ?? null] as $v) {
            if (!is_array($v) || !array_key_exists('v', $v) || !is_numeric($v['t'] ?? null)) continue;
            if (strlen((string) json_encode($v['v'])) > 20000) continue;
            $v = ['v' => $v['v'], 't' => (int) min($plafond, $v['t'])];
            if ($x === null || $v['t'] > $x['t']) $x = $v;
        }
        if ($x !== null) $o[$c] = $x;
    }
    return $o;
}

if (in_array($action, ['connexion', 'moi', 'progression'], true) && $method === 'POST') {
    if (vrt_rate_exceeded('compte_' . $action, $action === 'connexion' ? 40 : 240)) {
        cpt_out(['ok' => false, 'raison' => 'debit', 'error' => 'Trop de demandes depuis cette connexion : réessayez dans une minute.']);
    }
    $in = cpt_corps($action === 'progression' ? 400000 : 4096);
    $db = vrt_load_db();
    if (!is_array($db)) cpt_out(['ok' => false, 'raison' => 'base', 'error' => 'Service momentanément indisponible'], 503);

    if ($action === 'connexion') {
        $login = trim((string) ($in['login'] ?? ''));
        $mdp   = (string) ($in['password'] ?? '');
        $t = ($login !== '' && $mdp !== '' && strlen($login) <= 64 && strlen($mdp) <= 200) ? vrt_find_account($db, $login) : null;
        $maj = false;
        if (!$t || !vrt_verify_password($mdp, (string) ($t['acc']['pwd'] ?? ''), (string) ($t['acc']['user'] ?? ''), $maj)) {
            // Même phrase dans les deux cas : on ne dit pas quels comptes existent.
            cpt_out(['ok' => false, 'raison' => 'identifiants', 'error' => 'Identifiant ou mot de passe incorrect.']);
        }
        if ($maj) { @vrt_upgrade_password_bcrypt((string) $t['acc']['user'], $mdp); }
    } else {
        $t = vrt_verify_token((string) ($in['token'] ?? ''), $db);
        if (!$t) cpt_out(['ok' => false, 'raison' => 'session', 'error' => 'Session expirée : reconnectez-vous.']);
    }
    $acc = $t['acc']; $type = (string) $t['type'];
    $rep = ['ok' => true, 'token' => vrt_issue_token($acc, $type)];

    if ($action !== 'progression') {
        $rep['compte'] = cpt_profil($acc, $type, $db);
        cpt_out($rep);
    }

    $dossier = __DIR__ . '/data/_progression';
    if (!is_dir($dossier)) @mkdir($dossier, 0750, true);
    if (!is_file($dossier . '/.htaccess')) @file_put_contents($dossier . '/.htaccess', "Require all denied\n");
    // Le nom du fichier vient du JETON vérifié, jamais de la requête.
    $fp = @fopen($dossier . '/' . hash('sha256', 'progression|' . strtolower((string) $acc['user'])) . '.json', 'c+');
    if (!$fp || !flock($fp, LOCK_EX)) cpt_out(['ok' => false, 'raison' => 'base', 'error' => 'Service momentanément indisponible'], 503);
    $avant = json_decode((string) stream_get_contents($fp), true);
    if (!is_array($avant)) $avant = [];
    $apres = cpt_prog_fusion($avant, is_array($in['donnees'] ?? null) ? $in['donnees'] : []);
    if ($apres != $avant) {
        $enc = json_encode($apres, JSON_UNESCAPED_UNICODE);
        if ($enc !== false && strlen($enc) < 900000) { ftruncate($fp, 0); rewind($fp); fwrite($fp, $enc); fflush($fp); }
    }
    flock($fp, LOCK_UN); fclose($fp);
    $rep['user'] = (string) $acc['user'];
    $rep['donnees'] = $apres ?: new stdClass();
    cpt_out($rep);
}

/* ── MOT DE PASSE OUBLIÉ, SANS PERSONNE AU CENTRE (29/12/2026) ─────────────
     POST ?action=oubli          {login}                          → {dem} : un code part
     POST ?action=oubli_valider  {dem, code, password, compte?}   → mot de passe changé
   Avant : un lien WhatsApp vers le centre, donc rien si personne ne répond.
   La preuve est le TÉLÉPHONE (ou l'adresse) DÉJÀ inscrit sur le compte : le
   numéro saisi sert à retrouver un compte, jamais à choisir où part le code.
   Code à 6 chiffres, 15 minutes, 5 essais, un seul usage ; 4 demandes par jour
   et par numéro ; plafond de SMS par jour pour tout le site. Seule l'empreinte
   du code est gardée. Les comptes d'administration ne passent PAS par ici
   (vrt_find_account ne les voit pas) : leur preuve reste la clé de synchro. */
const OUB_DUREE = 900, OUB_ESSAIS = 5, OUB_JOUR = 4, OUB_SMS_JOUR = 200;
function oub_dossier(): string {
    $d = __DIR__ . '/data/_oubli';
    if (!is_dir($d)) @mkdir($d, 0750, true);
    if (!is_file($d . '/.htaccess')) @file_put_contents($d . '/.htaccess', "Require all denied\n");
    return $d;
}
function oub_tel9(string $t): string { $n = vrt_notify_tel($t); return $n === '' ? '' : substr($n, -9); }
/** Contacts inscrits : pour un élève du centre, ceux de sa fiche (le parent d'abord). */
function oub_contacts(array $acc, string $type, array $db): array {
    $tels = [(string) ($acc['tel'] ?? '')]; $mail = (string) ($acc['email'] ?? '');
    if ($type === 'eleve') {
        foreach ((array) ($db['students'] ?? []) as $s) {
            if (!is_array($s) || (string) ($s['id'] ?? '') === '' || (string) $s['id'] !== (string) ($acc['eid'] ?? '')) continue;
            $tels = [(string) ($s['ptel'] ?? ''), (string) ($s['tel'] ?? ''), $tels[0]];
            if ($mail === '') $mail = (string) ($s['email'] ?? '');
            break;
        }
    }
    return ['tels' => array_values(array_unique(array_filter(array_map('oub_tel9', $tels)))),
            'mail' => filter_var($mail, FILTER_VALIDATE_EMAIL) ? $mail : ''];
}
/** Compteur du jour ; vrai si le plafond est atteint. */
function oub_plafond(string $cle, int $max): bool {
    $f = oub_dossier() . '/n_' . date('Ymd') . '_' . substr(hash('sha256', $cle), 0, 24) . '.txt';
    $fp = @fopen($f, 'c+'); if (!$fp || !flock($fp, LOCK_EX)) return true;
    $n = (int) stream_get_contents($fp);
    if ($n < $max) { ftruncate($fp, 0); rewind($fp); fwrite($fp, (string) ($n + 1)); }
    flock($fp, LOCK_UN); fclose($fp);
    return $n >= $max;
}
function oub_empreinte(string $dem, string $code): string { return hash_hmac('sha256', 'oubli|' . $dem . '|' . $code, VRT_HMAC_KEY); }

if ($action === 'oubli' && $method === 'POST') {
    if (vrt_rate_exceeded('compte_oubli', 12)) cpt_out(['ok' => false, 'raison' => 'debit', 'error' => 'Trop de demandes : réessayez dans une minute.']);
    $in = cpt_corps(2048);
    $login = trim((string) ($in['login'] ?? ''));
    if ($login === '' || strlen($login) > 64) cpt_out(['ok' => false, 'raison' => 'saisie', 'error' => 'Écrivez votre identifiant, votre matricule ou votre numéro.']);
    $db = vrt_load_db();
    if (!is_array($db)) cpt_out(['ok' => false, 'raison' => 'base', 'error' => 'Service momentanément indisponible'], 503);
    require_once __DIR__ . '/_notify_lib.php';
    foreach ((array) glob(oub_dossier() . '/*.{json,txt}', GLOB_BRACE) as $v) if ((int) @filemtime($v) < time() - 172800) @unlink($v);

    $comptes = []; $tel = ''; $mail = '';
    $t = vrt_find_account($db, $login);
    if ($t) {
        $ct = oub_contacts($t['acc'], (string) $t['type'], $db);
        $comptes = [(string) $t['acc']['user']]; $tel = $ct['tels'][0] ?? ''; $mail = $ct['mail'];
    } elseif (($n9 = oub_tel9($login)) !== '') {
        // Le numéro d'une famille peut porter plusieurs comptes : on choisira APRÈS le code.
        foreach (['studentAccounts' => 'eleve', 'visitorAccounts' => 'visiteur'] as $coll => $type) {
            foreach ((array) ($db[$coll] ?? []) as $a) {
                if (!is_array($a) || empty($a['user']) || ($a['statut'] ?? '') === 'suspendu' || count($comptes) >= 8) continue;
                if (in_array($n9, oub_contacts($a, $type, $db)['tels'], true)) $comptes[] = (string) $a['user'];
            }
        }
        if ($comptes) $tel = $n9;
    }
    $dem = bin2hex(random_bytes(16));
    // Compte inconnu : même réponse qu'un envoi réussi.
    if (!$comptes) cpt_out(['ok' => true, 'dem' => $dem]);
    $echec = ['ok' => false, 'raison' => 'envoi', 'error' => 'Le code n’a pas pu partir.'];
    if ($tel === '' && $mail === '') cpt_out($echec);
    if (oub_plafond('cible|' . ($tel !== '' ? $tel : strtolower($mail)), OUB_JOUR)) cpt_out(['ok' => false, 'raison' => 'plafond', 'error' => 'Trop de codes demandés aujourd’hui. Utilisez le dernier reçu, ou réessayez demain.']);

    $code = str_pad((string) random_int(0, 999999), 6, '0', STR_PAD_LEFT);
    $f = oub_dossier() . '/' . $dem . '.json';
    if (@file_put_contents($f, json_encode(['h' => oub_empreinte($dem, $code), 'c' => $comptes, 'exp' => time() + OUB_DUREE, 'n' => 0]), LOCK_EX) === false) cpt_out(['ok' => false, 'raison' => 'base', 'error' => 'Service momentanément indisponible'], 503);
    $noms = implode(', ', array_slice($comptes, 0, 3));
    $parti = false; $motif = '';
    if ($tel !== '' && !oub_plafond('sms-du-site', OUB_SMS_JOUR)) {
        $r = vrt_notify_envoyer(['tel' => '237' . $tel, 'mail' => '', 'ref' => 'OUBLI' . $dem,
            'texte' => 'VÉRITAS : ' . $code . ' est votre code pour changer de mot de passe (valable 15 minutes). Identifiant : ' . $noms . '. Ne le donnez à personne.',
            'sms'   => vrt_notify_sans_accents('VERITAS : ' . $code . ' est votre code pour changer de mot de passe (15 min). Identifiant : ' . $noms . '. Ne le donnez a personne.')]);
        $parti = !empty($r['ok']); $motif = (string) ($r['msg'] ?? '');
    }
    if ($mail !== '' && function_exists('mail')) {
        $de = defined('VRT_NOTIFY_FROM') ? (string) VRT_NOTIFY_FROM : 'no-reply@veritas-school.com';
        $corps = "Bonjour,\r\n\r\nVotre code pour changer de mot de passe : " . $code . "\r\nIl est valable 15 minutes. Identifiant : " . $noms . ".\r\n\r\nVous n'avez rien demandé ? Ignorez ce message : votre mot de passe ne change pas.\r\n\r\nCentre VÉRITAS, veritas-school.com\r\n";
        $m = @mail($mail, '=?UTF-8?B?' . base64_encode('Votre code VÉRITAS') . '?=', $corps, "MIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\nFrom: =?UTF-8?B?" . base64_encode('Centre VÉRITAS') . "?= <$de>\r\n", '-f' . $de);
        $parti = $parti || $m;
    }
    vrt_notify_log('[OUBLI] envoi=' . ($parti ? 'ok' : 'echec ' . substr($motif, 0, 200)));   // ni code, ni numéro
    if (!$parti) { @unlink($f); cpt_out($echec); }
    cpt_out(['ok' => true, 'dem' => $dem]);
}

if ($action === 'oubli_valider' && $method === 'POST') {
    if (vrt_rate_exceeded('compte_oubli_v', 20)) cpt_out(['ok' => false, 'raison' => 'debit', 'error' => 'Trop d’essais : réessayez dans une minute.']);
    $in = cpt_corps(2048);
    $dem = (string) ($in['dem'] ?? ''); $code = (string) preg_replace('/\D+/', '', (string) ($in['code'] ?? '')); $mdp = (string) ($in['password'] ?? '');
    if (strlen($mdp) < 6 || strlen($mdp) > 200) cpt_out(['ok' => false, 'raison' => 'saisie', 'error' => 'Mot de passe : 6 caractères au moins.']);
    $faux = ['ok' => false, 'raison' => 'code', 'error' => 'Code incorrect ou expiré. Vérifiez-le, ou demandez-en un autre.'];
    if (!preg_match('/^[a-f0-9]{32}$/', $dem) || strlen($code) !== 6) cpt_out($faux);
    $f = oub_dossier() . '/' . $dem . '.json';
    $fo = is_file($f) ? @fopen($f, 'r+') : false;
    if (!$fo || !flock($fo, LOCK_EX)) cpt_out($faux);
    $o = json_decode((string) stream_get_contents($fo), true);
    if (!is_array($o) || (int) $o['exp'] < time() || (int) $o['n'] >= OUB_ESSAIS) { @unlink($f); cpt_out($faux); }
    $ecrire = function (array $o) use ($fo): void { ftruncate($fo, 0); rewind($fo); fwrite($fo, (string) json_encode($o)); fflush($fo); };
    if (!hash_equals((string) $o['h'], oub_empreinte($dem, $code))) { $o['n']++; $ecrire($o); cpt_out($faux); }
    $qui = (string) ($in['compte'] ?? '');
    if ($qui === '' && count($o['c']) === 1) $qui = (string) $o['c'][0];
    if (!in_array($qui, $o['c'], true)) cpt_out(['ok' => false, 'raison' => 'choix', 'comptes' => $o['c'], 'error' => 'Plusieurs comptes utilisent ce numéro. Choisissez le vôtre.']);

    $fp = @fopen($DB_FILE, 'c+');
    if (!$fp || !flock($fp, LOCK_EX) || ($fp = vrt_db_suivre($fp, $DB_FILE)) === false) cpt_out(['ok' => false, 'raison' => 'base', 'error' => 'Service momentanément indisponible'], 503);
    $db = json_decode((string) stream_get_contents($fp), true); $fait = false;
    foreach (['studentAccounts', 'visitorAccounts'] as $coll) {
        foreach ((array) ($db[$coll] ?? []) as $i => $a) {
            if (!is_array($a) || strtolower((string) ($a['user'] ?? '')) !== strtolower($qui) || ($a['statut'] ?? '') === 'suspendu') continue;
            $ms = (int) round(microtime(true) * 1000);
            $db[$coll][$i]['pwd'] = vrt_hash_bcrypt($mdp);
            $db[$coll][$i]['pwdAt'] = $ms;                                   // db.php : une copie admin plus ancienne ne le défait pas
            $db[$coll][$i]['tokenVer'] = (int) ($a['tokenVer'] ?? 0) + 1;    // les autres appareils sont déconnectés
            $db['lastModified'] = $ms; $fait = true; break 2;
        }
    }
    $enc = $fait ? json_encode($db, JSON_UNESCAPED_UNICODE) : false;
    if ($enc !== false) { ftruncate($fp, 0); rewind($fp); fwrite($fp, $enc); fflush($fp); }
    flock($fp, LOCK_UN); fclose($fp);
    if ($enc === false) cpt_out(['ok' => false, 'raison' => 'base', 'error' => 'Le mot de passe n’a pas pu être changé. Réessayez.']);
    @unlink($f);
    cpt_out(['ok' => true, 'user' => $qui]);
}

if ($action !== 'inscription' || $method !== 'POST') {
    cpt_out(['ok' => false, 'error' => 'Action inconnue'], 400);
}

/* Rate-limit : l'endpoint crée des enregistrements ET vérifie des mots de
   passe. Le plafond couvre donc les deux abus — inondation de faux comptes
   et essais d'identifiants — sans gêner une famille derrière une même IP. */
if (vrt_rate_exceeded('compte_new', 8)) {
    cpt_out(['ok' => false, 'error' => 'Trop de tentatives — patientez une minute'], 429);
}

$raw = (string) file_get_contents('php://input');
if ($raw === '' || strlen($raw) > 16384) {
    cpt_out(['ok' => false, 'error' => 'Requête invalide'], 400);
}
$in = json_decode($raw, true);
if (!is_array($in)) cpt_out(['ok' => false, 'error' => 'JSON invalide'], 400);

$user = trim((string) ($in['user'] ?? ''));
$pwd  = (string) ($in['motDePasse'] ?? $in['pwd'] ?? '');

/* Mêmes règles que le formulaire du site — écrites ici parce qu'un contrôle
   de saisie côté navigateur n'est pas un contrôle : il suffit d'appeler
   l'URL directement pour le contourner. */
if ($user === '' || $pwd === '') {
    cpt_out(['ok' => false, 'error' => 'Identifiant et mot de passe requis'], 400);
}
if (strlen($user) > 64 || strlen($pwd) > 200) {
    cpt_out(['ok' => false, 'error' => 'Requête invalide'], 400);
}
/* ⚠️ Le FORMAT de l'identifiant n'est PAS contrôlé ici, mais plus bas, juste
   avant la création. Raison : cet endpoint sert aussi la remontée des comptes
   nés AVANT lui — dans un navigateur où le formulaire acceptait les accents,
   l'arobase et les espaces. Refuser leur format à la porte les condamnerait à
   ne jamais rejoindre le serveur, c'est-à-dire exactement le bug qu'on répare.
   Un identifiant hors-norme déjà porté reste donc utilisable ; seuls les
   NOUVEAUX doivent respecter la règle. */

$db = vrt_load_db();
if (!is_array($db)) cpt_out(['ok' => false, 'error' => 'Base indisponible'], 503);

/* ── L'identifiant est-il déjà porté ? ────────────────────────────────────
   `vrt_find_account` ignore les comptes suspendus : ici on veut l'inverse,
   un identifiant suspendu reste prisonnier de son propriétaire. On balaie
   donc les deux collections nous-mêmes. */
$lc = strtolower($user);
$dejaPris = null;
foreach (['studentAccounts', 'visitorAccounts'] as $coll) {
    foreach (($db[$coll] ?? []) as $a) {
        if (is_array($a) && strtolower((string) ($a['user'] ?? '')) === $lc) { $dejaPris = $a; break 2; }
    }
}

if ($dejaPris !== null) {
    /* Remontée : le compte est déjà connu du serveur. Si le mot de passe
       correspond, c'est bien le sien — on le lui dit, et le navigateur
       cesse de retenter à chaque connexion. Sinon l'identifiant est pris
       par quelqu'un d'autre, et c'est tout ce qu'on en dira. */
    $besoinMaj = false;
    $ok = vrt_verify_password($pwd, (string) ($dejaPris['pwd'] ?? ''), (string) ($dejaPris['user'] ?? ''), $besoinMaj);
    if ($ok) {
        cpt_out([
            'ok'      => true,
            'existe'  => true,
            'id'      => (string) ($dejaPris['id'] ?? ''),
            'message' => 'Compte déjà enregistré sur le serveur',
        ]);
    }
    cpt_out(['ok' => false, 'existe' => true,
        'error' => 'Cet identifiant est déjà pris, choisissez-en un autre'], 409);
}

/* ── Création ─────────────────────────────────────────────────────────────
   Liste blanche stricte. Tout champ non listé est jeté : c'est ce qui
   empêche `{"plans":["premium"],"inscriptionPayee":true}` d'ouvrir un
   abonnement gratuit à qui sait ouvrir la console. */
/* Format imposé aux NOUVEAUX identifiants (cf. la note plus haut : les
   anciens, déjà portés, sont servis avant d'arriver ici). Le formulaire du
   site applique la même règle, mot pour mot — sans quoi un visiteur verrait
   son inscription acceptée à l'écran puis refusée par le serveur. */
if (!preg_match('/^[A-Za-z0-9._-]{3,32}$/', $user)) {
    cpt_out(['ok' => false, 'error' => 'Identifiant : 3 à 32 caractères — lettres, chiffres, point, tiret ou souligné'], 400);
}
if (strlen($pwd) < 6) {
    cpt_out(['ok' => false, 'error' => 'Mot de passe : 6 caractères minimum'], 400);
}

function cpt_txt($v, int $max): string {
    return substr(trim((string) $v), 0, $max);
}
$rolesConnus = ['eleve', 'enseignant', 'parent', 'auteur', 'partenaire', 'mecene'];
$role = strtolower(cpt_txt($in['role'] ?? 'eleve', 20));
if (!in_array($role, $rolesConnus, true)) $role = 'eleve';

$profilIn = is_array($in['profil'] ?? null) ? $in['profil'] : [];

/* Le portillon des 100 F est un réglage d'ADMINISTRATION (DB.accessGate),
   lu ici dans la base — jamais dans la requête. Sinon le client choisirait
   lui-même s'il doit payer son inscription. */
$gateActif = !empty($db['accessGate']['actif']);

$acc = [
    'id'    => 'va_' . round(microtime(true) * 1000) . '_' . bin2hex(random_bytes(3)),
    'user'  => $user,
    'pwd'   => vrt_hash_bcrypt($pwd),
    'nom'   => cpt_txt($in['nom'] ?? '', 80),
    'pre'   => cpt_txt($in['pre'] ?? '', 80),
    'tel'   => cpt_txt($in['tel'] ?? '', 30),
    'email' => cpt_txt($in['email'] ?? '', 120),
    'cls'   => cpt_txt($in['cls'] ?? '', 40),
    'serie' => cpt_txt($in['serie'] ?? '', 40),
    'profil' => [
        'sys'   => cpt_txt($profilIn['sys'] ?? 'fr', 8),
        'ens'   => cpt_txt($profilIn['ens'] ?? 'gen', 8),
        'cls'   => cpt_txt($profilIn['cls'] ?? ($in['cls'] ?? ''), 40),
        'serie' => cpt_txt($profilIn['serie'] ?? ($in['serie'] ?? ''), 40),
    ],
    'role'  => $role,
    'plans' => [],                                   // ← jamais depuis le client
    'statut'           => $gateActif ? 'en_attente_paiement' : 'actif',
    'inscriptionPayee' => $gateActif ? false : true,
    'dateInscription'  => date('d/m/Y'),
    /* Horodatage de naissance CÔTÉ SERVEUR. C'est lui que db.php compare au
       `lastModified` d'une synchronisation administrateur pour distinguer
       « compte que l'admin ne pouvait pas connaître » (à conserver) de
       « compte que l'admin a supprimé » (à ne pas ressusciter). */
    'srvAt'      => (int) round(microtime(true) * 1000),
    'srvCreated' => true,
];
if ($role === 'auteur' || $role === 'enseignant') {
    $acc['discipline'] = cpt_txt($in['discipline'] ?? '', 60);
    if ($role === 'enseignant') $acc['isTeacher'] = true;
    else $acc['isAuthor'] = true;
} elseif ($role === 'partenaire' || $role === 'mecene') {
    $acc['isPartner'] = true;
    $acc['orgNom']    = cpt_txt($in['orgNom'] ?? '', 120);
    $acc['orgType']   = cpt_txt($in['orgType'] ?? ($role === 'mecene' ? 'mecene' : ''), 40);
} elseif ($role === 'parent') {
    $acc['isParent'] = true;
    $acc['childMat'] = strtoupper(cpt_txt($in['childMat'] ?? '', 30));
}

/* ── CODE AMI — le parrainage naît ICI, sur le serveur ────────────────────
   Il naissait dans le navigateur du filleul, qui cherchait son parrain dans
   SA copie de la base : vide sur un téléphone neuf. Aucun lien n'arrivait
   jamais jusqu'au serveur, donc aucune commission ne pouvait être due.
   Le code est résolu ici contre la base réelle. On refuse l'auto-parrainage
   par le numéro de téléphone (le nouveau compte n'a pas encore d'identifiant
   à comparer). Un code invalide n'empêche jamais l'inscription. */
$acc['codeParrain'] = vrt_parr_code_pour_id($acc['id']);
$parrainNouveau = null;
$codeParrainSaisi = substr(trim((string) ($in['codeParrain'] ?? '')), 0, 32);
if ($codeParrainSaisi !== '' && function_exists('vrt_parr_resoudre')) {
    try {
        $regParr = vrt_parr_lire();
        $cfgParr = vrt_parr_cfg($db, $regParr);
        $resParr = !empty($cfgParr['actif']) ? vrt_parr_resoudre($db, $regParr, $codeParrainSaisi) : null;
        if ($resParr && !empty($resParr['benef']) && $resParr['type'] !== 'promo') {
            $persParr = vrt_parr_personne($db, $resParr['benef']);
            $t1 = $persParr ? vrt_parr_tel9((string) $persParr['tel']) : '';
            $t2 = vrt_parr_tel9((string) $acc['tel']);
            if ($persParr && !empty($persParr['actif']) && !($t1 !== '' && $t1 === $t2)) {
                $acc['parrainBenef'] = $resParr['benef'];
                $acc['parrainCode']  = $resParr['code'];
                $acc['parrainLe']    = date('Y-m-d');
                $parrainNouveau = ['benef' => $resParr['benef'], 'code' => $resParr['code'], 'nom' => $resParr['nom']];
            }
        }
    } catch (\Throwable $e) {
        @file_put_contents(__DIR__ . '/data/_access_log.txt', date('c') . ' CODE_AMI_INSCRIPTION_ERR ' . $e->getMessage() . "\n", FILE_APPEND);
    }
}

/* ── Écriture : read-modify-write sous verrou exclusif ────────────────────
   Même motif que student_data.php. Le contrôle d'unicité est REJOUÉ sous le
   verrou : entre la lecture d'en haut et l'écriture ici, une autre requête a
   pu prendre l'identifiant. Sans cela, deux inscriptions simultanées avec le
   même identifiant passeraient toutes les deux. */
$fp = @fopen($DB_FILE, 'c+');
if (!$fp) cpt_out(['ok' => false, 'error' => 'Base indisponible'], 503);
if (!flock($fp, LOCK_EX)) { fclose($fp); cpt_out(['ok' => false, 'error' => 'Base occupée — réessayez'], 503); }
if (($fp = vrt_db_suivre($fp, $DB_FILE)) === false) cpt_out(['ok' => false, 'error' => 'Base occupée — réessayez'], 503);

$cur = stream_get_contents($fp);
$cdb = json_decode((string) $cur, true);
if (!is_array($cdb)) { flock($fp, LOCK_UN); fclose($fp); cpt_out(['ok' => false, 'error' => 'Base illisible'], 503); }

foreach (['studentAccounts', 'visitorAccounts'] as $coll) {
    foreach (($cdb[$coll] ?? []) as $a) {
        if (is_array($a) && strtolower((string) ($a['user'] ?? '')) === $lc) {
            flock($fp, LOCK_UN); fclose($fp);
            cpt_out(['ok' => false, 'existe' => true,
                'error' => 'Cet identifiant est déjà pris, choisissez-en un autre'], 409);
        }
    }
}

$bkDir = $DATA_DIR . '/_backups';
if (!is_dir($bkDir)) @mkdir($bkDir, 0750, true);
@file_put_contents($bkDir . '/veritas_db.' . date('Ymd_His') . '.' . bin2hex(random_bytes(3)) . '.cpt.json', $cur);
$bks = glob($bkDir . '/veritas_db.*.json');
if ($bks && count($bks) > 40) {
    sort($bks);
    foreach (array_slice($bks, 0, count($bks) - 40) as $old) { @unlink($old); }
}

if (!isset($cdb['visitorAccounts']) || !is_array($cdb['visitorAccounts'])) $cdb['visitorAccounts'] = [];
$cdb['visitorAccounts'][] = $acc;
$cdb['lastModified'] = (int) round(microtime(true) * 1000);

$enc = json_encode($cdb, JSON_UNESCAPED_UNICODE);
if ($enc === false) { flock($fp, LOCK_UN); fclose($fp); cpt_out(['ok' => false, 'error' => 'Encodage échoué'], 500); }
ftruncate($fp, 0);
rewind($fp);
fwrite($fp, $enc);
fflush($fp);
flock($fp, LOCK_UN);
fclose($fp);

@file_put_contents(__DIR__ . '/data/_access_log.txt',
    date('c') . ' COMPTE_NEW user=' . $user . ' role=' . $role . ' ip=' . vrt_client_ip() . "\n", FILE_APPEND);

/* Le lien entre au registre du Code ami APRÈS l'écriture de la base (ordre des
   verrous : la base, puis le registre). Le registre fait foi : une
   synchronisation administrateur peut réécrire la base, pas lui. */
if ($parrainNouveau !== null) {
    try {
        $idNouveau = (string) $acc['id'];
        vrt_parr_tx(function (array &$reg) use ($idNouveau, $parrainNouveau) {
            if (!isset($reg['liens']['acc:' . $idNouveau])) {
                $reg['liens']['acc:' . $idNouveau] = ['b' => $parrainNouveau['benef'], 'c' => $parrainNouveau['code'],
                                                     't' => time(), 'via' => 'inscription'];
            }
        });
    } catch (\Throwable $e) {
        @file_put_contents(__DIR__ . '/data/_access_log.txt', date('c') . ' CODE_AMI_LIEN_ERR ' . $e->getMessage() . "\n", FILE_APPEND);
    }
}
try { vrt_parr_indexer((string) $acc['codeParrain'], 'acc:' . (string) $acc['id']); } catch (\Throwable $e) {}

cpt_out(['ok' => true, 'existe' => false, 'id' => $acc['id'], 'srvAt' => $acc['srvAt'],
         'codeParrain' => $acc['codeParrain'],
         'parrain' => $parrainNouveau ? ['code' => $parrainNouveau['code'], 'nom' => $parrainNouveau['nom']] : null], 201);
