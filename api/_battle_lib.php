<?php
/**
 * api/_battle_lib.php — BATTLE D'APPRENDRE (18/12/2026) : bibliothèque.
 * © 2024-2026 Jacques Miterand TAKOU (Mythe Errant). Tous droits réservés.
 *
 * Chaque semaine, une battle par classe : 10 questions tirées des quiz des
 * leçons OFFERTES de la classe (déjà publiques dans apprendre/lecons.js), parmi
 * les séquences déjà vues. Une seule tentative compte par élève et par semaine.
 * Classement : score, puis temps. Le mois additionne les semaines jouées.
 *
 * Règles tenues ici (mêmes principes que l'interro express) :
 *  - la bonne réponse ne quitte jamais le serveur avant la remise ; chaque
 *    participation reçoit ses propres questions, choix mélangés ;
 *  - le score se calcule à partir des réponses, le temps à partir de l'heure
 *    serveur du commencement ;
 *  - l'élève est un mineur : il joue sous un PSEUDO, le seul nom affiché. Il
 *    reçoit un code de gain gardé sur son téléphone ; le serveur n'en garde que
 *    l'empreinte. Ni nom, ni numéro, ni adresse IP ne sont enregistrés.
 *  - les prix sont remis à la main par l'équipe (aucun droit payant ouvert ici).
 *
 * STOCKAGE (api/data/battle, refusé au navigateur par api/data/.htaccess)
 *   s_<semaine>_<classe>.json   la battle d'une classe : réserve de questions, participations
 *   j_<empreinte>.json          un joueur : pseudo, classe, semaines jouées
 */
declare(strict_types=1);
if (realpath((string) ($_SERVER['SCRIPT_FILENAME'] ?? '')) === __FILE__) { http_response_code(404); exit; }

const BT_NQ = 10;                 // questions par battle
const BT_RESERVE = 60;            // questions dans la réserve de la semaine
const BT_TEMPS_MAX = 900000;      // 15 min : au-delà, le temps compté plafonne
const BT_SEUIL_PODIUM = 5;        // score minimal pour un prix de la semaine
const BT_SEMAINES_MOIS = 2;       // semaines jouées minimum pour le prix du mois

/* Classes dont les leçons complètes sont payantes (même liste qu'apprendre/commun.js) :
   ailleurs les leçons sont libres, un pack n'aurait pas de sens comme prix. */
const BT_CL_PAYANTES = ['3e', '1re A', '1re C', '1re D', 'Tle A', 'Tle C', 'Tle D'];

/* Calendrier des séquences 2026-2027 (apprendre/commun.js, SEQ_2026). */
const BT_SEQ = [[1, '2026-09-07', '2026-10-16'], [2, '2026-10-19', '2026-11-27'], [3, '2026-11-30', '2027-01-22'],
                [4, '2027-01-25', '2027-03-05'], [5, '2027-03-08', '2027-04-30'], [6, '2027-05-03', '2027-06-11']];

function bt_dir(): string {
    $d = defined('VRT_BATTLE_DIR') ? (string) VRT_BATTLE_DIR : __DIR__ . '/data/battle';
    if (!is_dir($d)) @mkdir($d, 0750, true);
    return $d;
}
function bt_tz(): DateTimeZone { static $z = null; return $z ?? ($z = new DateTimeZone('Africa/Douala')); }
function bt_date(int $t): DateTimeImmutable { return (new DateTimeImmutable('@' . $t))->setTimezone(bt_tz()); }

/** Semaine ISO à l'heure de Douala : « 2026-W51 ». */
function bt_semaine(int $t): string { return bt_date($t)->format('o-\WW'); }
/** Lundi 00:00 de la semaine (horodatage). */
function bt_lundi(string $sem): int {
    if (!preg_match('/^(\d{4})-W(\d{2})$/', $sem, $m)) return 0;
    return (new DateTimeImmutable('now', bt_tz()))->setISODate((int) $m[1], (int) $m[2], 1)->setTime(0, 0)->getTimestamp();
}
function bt_fin(string $sem): int { return bt_lundi($sem) + 7 * 86400 - 1; }
function bt_sem_prec(string $sem): string { return bt_semaine(bt_lundi($sem) - 86400); }
/** Le mois d'une semaine est celui de son jeudi (règle ISO) : une semaine n'appartient qu'à un mois. */
function bt_mois(string $sem): string { return bt_date(bt_lundi($sem) + 3 * 86400 + 43200)->format('Y-m'); }
function bt_mois_nom(string $mois): string {
    $n = ['01' => 'janvier', '02' => 'février', '03' => 'mars', '04' => 'avril', '05' => 'mai', '06' => 'juin', '07' => 'juillet',
          '08' => 'août', '09' => 'septembre', '10' => 'octobre', '11' => 'novembre', '12' => 'décembre'];
    return ($n[substr($mois, 5, 2)] ?? $mois) . ' ' . substr($mois, 0, 4);
}
function bt_seq(int $t): int {
    $j = bt_date($t)->format('Y-m-d'); $der = 0;
    foreach (BT_SEQ as $s) { if ($j >= $s[1] && $j <= $s[2]) return $s[0]; if ($j > $s[2]) $der = $s[0]; }
    return $der ? min(6, $der + 1) : 1;
}
function bt_slug(string $classe): string { return strtolower((string) preg_replace('/[^A-Za-z0-9]+/', '', $classe)); }
function bt_fichier(string $sem, string $classe): string { return bt_dir() . '/s_' . $sem . '_' . bt_slug($classe) . '.json'; }
function bt_empreinte(string $code): string { return substr(hash('sha256', 'battle|' . ev_code_norm($code)), 0, 32); }
function bt_fichier_joueur(string $emp): string { return bt_dir() . '/j_' . $emp . '.json'; }

/* ── Classes et questions ──────────────────────────────────────────────── */

/* Matières à option : un élève fait l'allemand OU l'espagnol… La battle reste sur le tronc commun. */
const BT_OPTIONS = ['allemand', 'espagnol', 'italien', 'chinois', 'arabe', 'latin', 'grec', 'ln', 'cultures', 'eps', 'arts', 'tm', 'esf', 'orientation'];

/** Leçons offertes d'une classe, hors matières à option : [id => fiche]. */
function bt_lecons(string $classe): array {
    $l = [];
    foreach ((array) evi_table()['lecons'] as $id => $f) {
        if (is_array($f) && ($f['c'] ?? '') === $classe && !empty($f['g']) && !in_array((string) ($f['m'] ?? ''), BT_OPTIONS, true)) $l[(string) $id] = $f;
    }
    return $l;
}
/** Classes ouvertes à la battle : au moins BT_NQ questions offertes. */
function bt_classes(): array {
    $n = [];
    foreach ((array) evi_table()['lecons'] as $f) {
        if (is_array($f) && !empty($f['g']) && !in_array((string) ($f['m'] ?? ''), BT_OPTIONS, true)) $n[(string) $f['c']] = ($n[(string) $f['c']] ?? 0) + (int) ($f['n'] ?? 0);
    }
    return array_keys(array_filter($n, function ($x) { return $x >= BT_NQ; }));
}
function bt_classe_ok(string $c): bool { return $c !== '' && in_array($c, bt_classes(), true); }

/**
 * Réserve de la semaine : jusqu'à BT_RESERVE questions [{l, i}] réparties entre
 * les leçons des séquences déjà vues (toutes les leçons offertes s'il y en a trop peu).
 */
function bt_reserve(string $classe, int $t): array {
    $lec = bt_lecons($classe); $seq = bt_seq($t);
    $vues = array_filter($lec, function ($f) use ($seq) { $s = (int) ($f['s'] ?? 0); return $s > 0 && $s <= $seq; });
    $compte = function (array $l) { return array_sum(array_map(function ($f) { return (int) ($f['n'] ?? 0); }, $l)); };
    if ($compte($vues) < 3 * BT_NQ) $vues = $lec;
    $par = [];
    foreach ($vues as $id => $f) {
        $q = evi_quiz((string) $id);
        if (!$q) continue;
        $ix = array_keys(array_filter($q, 'bt_autonome')); shuffle($ix);
        $par[(string) $id] = $ix;
    }
    $ids = array_keys($par); shuffle($ids);
    $res = [];
    while (count($res) < BT_RESERVE && $par) {
        foreach ($ids as $id) {
            if (!isset($par[$id])) continue;
            $i = array_shift($par[$id]);
            if ($i === null) { unset($par[$id]); continue; }
            $res[] = ['l' => $id, 'i' => (int) $i];
            if (count($res) >= BT_RESERVE) break;
        }
    }
    return $res;
}
/** Une question tient-elle seule ? Celles qui renvoient au document, au texte ou au schéma de la leçon n'ont pas de sens hors de la leçon. */
function bt_autonome(array $q): bool {
    if (preg_match('/^\s*«[^»]*»\s*$/u', (string) $q['q'])) return false;      // une citation seule, sans consigne
    return !preg_match('/\b(documents?|doc\.|textes?|extraits?|ci-dessus|ci-dessous|figures?|sch[ée]mas?|graphiques?|tableau|courbes?|photos?|images?|illustrations?|passage|po[èe]me|l\'auteur|cette carte|la carte|le dossier|corpus|cette r[ée]action|le relev[ée]|cette exp[ée]rience|ce montage|cette situation|ci-contre|cet exemple|ce cas)\b/iu', (string) $q['q']);
}
function bt_question(array $r): ?array {
    $q = evi_quiz((string) $r['l']);
    return $q[(int) $r['i']] ?? null;
}

/* ── Battle d'une semaine ──────────────────────────────────────────────── */

function bt_charger(string $sem, string $classe): ?array { return ev_lire(bt_fichier($sem, $classe)); }
/** La battle, créée (réserve figée) si elle n'existe pas. À appeler sous verrou. */
function bt_ouvrir(string $sem, string $classe, int $t): array {
    $b = bt_charger($sem, $classe);
    if (!is_array($b) || empty($b['reserve'])) {
        $b = ['semaine' => $sem, 'classe' => $classe, 'cree' => $t, 'reserve' => bt_reserve($classe, $t), 'parts' => []];
        ev_ecrire(bt_fichier($sem, $classe), $b);
    }
    return $b;
}
/** Participations remises, classées : score décroissant, temps croissant, remise la plus ancienne. */
function bt_classement(array $b): array {
    $l = [];
    foreach ((array) ($b['parts'] ?? []) as $pid => $p) {
        if (!isset($p['fin'])) continue;
        $l[] = ['pid' => (string) $pid, 'j' => (string) $p['j'], 'pseudo' => (string) $p['pseudo'], 's' => (int) $p['s'], 't' => (int) $p['t'], 'fin' => (int) $p['fin']];
    }
    usort($l, function ($a, $b) { return [$b['s'], $a['t'], $a['fin']] <=> [$a['s'], $b['t'], $b['fin']]; });
    foreach ($l as $k => &$x) $x['rang'] = $k + 1;
    return $l;
}
/** Le podium primé : les 3 premiers ayant au moins BT_SEUIL_PODIUM. */
function bt_podium(array $cl): array {
    return array_values(array_slice(array_filter($cl, function ($x) { return $x['s'] >= BT_SEUIL_PODIUM; }), 0, 3));
}

/** Cumul du mois : toutes les battles de la classe dont le jeudi tombe dans le mois. */
function bt_mois_classement(string $classe, string $mois): array {
    $tot = [];
    foreach ((array) glob(bt_dir() . '/s_*_' . bt_slug($classe) . '.json') as $f) {
        if (!preg_match('/s_(\d{4}-W\d{2})_/', basename((string) $f), $m) || bt_mois($m[1]) !== $mois) continue;
        $b = ev_lire((string) $f);
        if (!is_array($b) || ($b['classe'] ?? '') !== $classe) continue;
        foreach (bt_classement($b) as $x) {
            $j = $x['j'];
            $tot[$j] = $tot[$j] ?? ['j' => $j, 'pseudo' => $x['pseudo'], 'pts' => 0, 't' => 0, 'n' => 0];
            $tot[$j]['pts'] += $x['s']; $tot[$j]['t'] += $x['t']; $tot[$j]['n']++;
            $tot[$j]['pseudo'] = $x['pseudo'];
        }
    }
    $l = array_values($tot);
    usort($l, function ($a, $b) { return [$b['pts'], $a['t']] <=> [$a['pts'], $b['t']]; });
    foreach ($l as $k => &$x) $x['rang'] = $k + 1;
    return $l;
}

/* ── Prix (remis à la main par l'équipe) ───────────────────────────────── */
function bt_prix(string $classe): array {
    $paye = in_array($classe, BT_CL_PAYANTES, true);
    return [
        'semaine' => $paye
            ? ['Un livret VÉRITAS de ta classe offert', 'Le pack séquence de ta classe offert', 'Badge de champion et tableau d\'honneur']
            : ['Un livret VÉRITAS de ta classe offert', 'Badge de champion et tableau d\'honneur', 'Badge de champion et tableau d\'honneur'],
        'mois' => $paye ? 'Le pack trimestre de ta classe offert' : 'Deux livrets VÉRITAS de ta classe offerts',
    ];
}

/* ── Joueur ────────────────────────────────────────────────────────────── */

/** Pseudo propre, ou null. 3 à 18 caractères : lettres, chiffres, espace, tiret, point. */
function bt_pseudo(string $p): ?string {
    $p = trim((string) preg_replace('/\s+/u', ' ', $p));
    $n = function_exists('mb_strlen') ? mb_strlen($p, 'UTF-8') : strlen($p);
    if ($n < 3 || $n > 18 || !preg_match('/^[\p{L}\p{N}][\p{L}\p{N} ._-]*$/u', $p)) return null;
    $bas = ev_norm($p);
    foreach (['admin', 'veritas', 'moderat', 'connard', 'salop', 'pute', 'merde', 'encule', 'nique', 'batard', 'pd ', 'fuck', 'shit', 'bitch'] as $m) {
        if (strpos($bas . ' ', $m) !== false) return null;
    }
    return $p;
}

/* ── Vues publiques ────────────────────────────────────────────────────── */

function bt_ligne(array $x, string $moi): array {
    return ['rang' => $x['rang'], 'pseudo' => $x['pseudo'], 's' => $x['s'], 't' => (int) round($x['t'] / 1000), 'moi' => $moi !== '' && $x['j'] === $moi];
}
/** Tout ce que la page montre d'une classe, pour le joueur d'empreinte $moi (vide = visiteur). */
function bt_resume(string $classe, string $moi, int $t): array {
    $sem = bt_semaine($t); $b = bt_charger($sem, $classe) ?? ['parts' => []];
    $cl = bt_classement($b); $prix = bt_prix($classe);
    $out = [
        'ok' => true, 'classe' => $classe, 'semaine' => $sem, 'fin' => bt_fin($sem), 'maintenant' => $t, 'nbQ' => BT_NQ,
        'seuil' => BT_SEUIL_PODIUM, 'semainesMois' => BT_SEMAINES_MOIS, 'prix' => $prix,
        'participants' => count($cl), 'top' => array_map(function ($x) use ($moi) { return bt_ligne($x, $moi); }, array_slice($cl, 0, 10)),
        'moi' => null, 'enCours' => false,
    ];
    if ($moi !== '') {
        foreach ($cl as $x) if ($x['j'] === $moi) {
            $podium = bt_podium($cl); $p3 = $podium[2] ?? null;
            $out['moi'] = bt_ligne($x, $moi) + ['podium' => (bool) array_filter($podium, function ($y) use ($moi) { return $y['j'] === $moi; }),
                'ecart' => $p3 && $x['rang'] > 3 ? max(0, $p3['s'] - $x['s']) : null];
        }
        foreach ((array) $b['parts'] as $p) if (($p['j'] ?? '') === $moi && !isset($p['fin'])) $out['enCours'] = true;
    }
    /* Le mois */
    $mois = bt_mois($sem); $cm = bt_mois_classement($classe, $mois);
    $out['mois'] = ['nom' => bt_mois_nom($mois), 'top' => array_map(function ($x) use ($moi) {
        return ['rang' => $x['rang'], 'pseudo' => $x['pseudo'], 'pts' => $x['pts'], 'n' => $x['n'], 'moi' => $moi !== '' && $x['j'] === $moi];
    }, array_slice($cm, 0, 5)), 'moi' => null];
    foreach ($cm as $x) if ($moi !== '' && $x['j'] === $moi) $out['mois']['moi'] = ['rang' => $x['rang'], 'pts' => $x['pts'], 'n' => $x['n']];
    /* La semaine dernière : ses gagnants, preuve que les prix existent */
    $bp = bt_charger(bt_sem_prec($sem), $classe);
    $out['precedente'] = [];
    foreach ($bp ? bt_podium(bt_classement($bp)) : [] as $k => $x) {
        $out['precedente'][] = ['rang' => $x['rang'], 'pseudo' => $x['pseudo'], 's' => $x['s'], 'prix' => $prix['semaine'][$k] ?? '', 'moi' => $moi !== '' && $x['j'] === $moi];
    }
    /* Mes semaines : la série donne envie de revenir */
    if ($moi !== '') {
        $j = ev_lire(bt_fichier_joueur($moi));
        $out['historique'] = is_array($j) ? array_slice((array) ($j['sem'] ?? []), -8, null, true) : [];
    }
    return $out;
}
