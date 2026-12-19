<?php
/**
 * api/battle.php — BATTLE D'APPRENDRE (18/12/2026)
 * © 2024-2026 Jacques Miterand TAKOU (Mythe Errant). Tous droits réservés.
 *
 * Une battle par classe et par semaine, sous pseudo, sans compte. Fonctions et
 * stockage : api/_battle_lib.php. POST JSON {action, …}. Refus ordinaires en
 * 200 {ok:false, raison} : une salle entière partage une IP et LWS la bannit à
 * 6 réponses 401/403/429 par minute.
 *
 * ÉLÈVE    resume {classe, code?} · commencer {classe, pseudo, code?} · remettre {pid, code, reponses[]}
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

/* ── Le tableau de la classe ─────────────────────────────────────────── */
if ($action === 'resume') {
    if (ev_debit('btr_' . $ip, 120)) bt_refus('debit');
    $c = (string) ($in['classe'] ?? '');
    if (!bt_classe_ok($c)) bt_refus('classe', ['classes' => bt_classes()]);
    bt_rep(bt_resume($c, $moi, $t));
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
    $sem = bt_semaine($t);
    $r = ev_verrou('battle_' . $sem . '_' . bt_slug($c), function () use ($sem, $c, $t, $tms, $moi, $joueur) {
        $b = bt_ouvrir($sem, $c, $t);
        foreach ((array) $b['parts'] as $pid => $p) {
            if (($p['j'] ?? '') !== $moi) continue;
            if (isset($p['fin'])) return ['deja' => true];
            return ['pid' => (string) $pid, 'p' => $p, 'b' => $b];            // reprise : mêmes questions, le temps court toujours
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
        $p = ['j' => $moi, 'pseudo' => (string) ($joueur['pseudo'] ?? 'Élève'), 'debut' => $t, 'dm' => $tms, 'qs' => $qs];
        $b['parts'][$pid] = $p;
        ev_ecrire(bt_fichier($sem, $c), $b);
        return ['pid' => $pid, 'p' => $p, 'b' => $b];
    });
    if (!empty($r['deja'])) bt_refus('deja');
    if (!empty($r['vide'])) bt_refus('indisponible');
    $questions = [];
    foreach ($r['p']['qs'] as $x) {
        $q = bt_question($r['b']['reserve'][$x['k']]);
        $questions[] = ['q' => $q['q'], 'r' => array_map(function ($i) use ($q) { return $q['r'][$i]; }, $x['o'])];
    }
    bt_rep(['ok' => true, 'pid' => $r['pid'], 'code' => $neuf, 'pseudo' => $r['p']['pseudo'], 'questions' => $questions,
            'debut' => (int) $r['p']['debut'], 'maintenant' => $t, 'tempsMax' => BT_TEMPS_MAX / 1000]);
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
    if ($action === 'verifier') {
        $e = strlen($code) === 10 ? bt_empreinte($code) : '';
        $j = $e !== '' ? ev_lire(bt_fichier_joueur($e)) : null;
        if (!is_array($j)) bt_rep(['ok' => true, 'trouve' => false]);
        $gains = [];
        foreach ((array) ($j['sem'] ?? []) as $sem => $x) {
            $b = bt_charger((string) $sem, (string) ($x['c'] ?? ''));
            if (!$b) continue;
            foreach (bt_podium(bt_classement($b)) as $k => $y) if ($y['j'] === $e) $gains[] = ['type' => 'semaine', 'periode' => $sem, 'rang' => $k + 1, 'prix' => bt_prix($b['classe'])['semaine'][$k]];
        }
        /* Le mois : premier de sa classe, au moins BT_SEMAINES_MOIS semaines, mois terminé */
        $vus = [];
        foreach ((array) ($j['sem'] ?? []) as $sem => $x) {
            $mo = bt_mois((string) $sem); $c = (string) ($x['c'] ?? '');
            if (isset($vus[$mo . $c]) || $mo >= bt_date($t)->format('Y-m') || !bt_classe_ok($c)) continue;
            $vus[$mo . $c] = 1;
            $cm = array_values(array_filter(bt_mois_classement($c, $mo), function ($y) { return $y['n'] >= BT_SEMAINES_MOIS; }));
            if ($cm && $cm[0]['j'] === $e) $gains[] = ['type' => 'mois', 'periode' => bt_mois_nom($mo), 'rang' => 1, 'prix' => bt_prix($c)['mois']];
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
        $cm = array_values(array_filter(bt_mois_classement($c, $mois), function ($x) { return $x['n'] >= BT_SEMAINES_MOIS; }));
        if (!$cl && !$cm) continue;
        $podium = [];
        foreach (bt_podium($cl) as $k => $x) $podium[] = ['rang' => $k + 1, 'pseudo' => $x['pseudo'], 's' => $x['s'], 't' => (int) round($x['t'] / 1000), 'prix' => $prix['semaine'][$k]];
        $out[] = ['classe' => $c, 'participants' => count($cl), 'podium' => $podium,
            'mois' => ['nom' => bt_mois_nom($mois), 'premier' => $cm ? ['pseudo' => $cm[0]['pseudo'], 'pts' => $cm[0]['pts'], 'n' => $cm[0]['n'], 'prix' => $prix['mois']] : null]];
    }
    bt_rep(['ok' => true, 'semaine' => $sem, 'classes' => $out]);
}

bt_refus('action');
