<?php
/**
 * api/_evaluer_interro.php — INTERRO EXPRESS : fonctions (16/12/2026).
 *
 * Une interro express est une évaluation par lien (même stockage, mêmes copies,
 * même lien /e/<jeton>) dont les questions viennent du quiz des leçons
 * d'Apprendre : l'enseignant choisit la leçon, le serveur tire les questions, les
 * mélange pour chaque élève et les corrige lui-même. Aucune IA.
 *
 * Règles tenues ici :
 *  - la bonne réponse ne quitte JAMAIS le serveur pendant l'interro : l'élève
 *    reçoit des choix déjà mélangés, le serveur garde la permutation ;
 *  - la note se calcule à partir des réponses, jamais d'un chiffre envoyé ;
 *  - les bonnes réponses ne s'affichent qu'une fois l'interro close (sinon le
 *    premier élève sorti les donnerait aux autres) ;
 *  - la pause et le temps ajouté vivent dans « fin » : ev_fin() est la seule
 *    façon de lire l'heure de fin d'une copie.
 */
declare(strict_types=1);

if (realpath((string) ($_SERVER['SCRIPT_FILENAME'] ?? '')) === __FILE__) {
    http_response_code(404);
    exit;
}

const EVI_LECONS_MAX = 3;          // leçons par interro
const EVI_QUESTIONS_MAX = 20;
const EVI_ESSAI_MOIS = 20;         // interros par mois sans formule (généreux : l'enseignant fait connaître VÉRITAS)
const EVI_MOIS = 300;              // garde-fou, toutes formules

function evi_table(): array {
    static $t = null;
    if ($t === null) {
        $f = __DIR__ . '/_interro_lecons.php';
        $t = is_file($f) ? (array) require $f : [];
        $t += ['matieres' => [], 'lecons' => []];
    }
    return $t;
}
function evi_lecon(string $id): ?array { return evi_table()['lecons'][$id] ?? null; }
function evi_nom_matiere(string $m): string { return (string) (evi_table()['matieres'][$m] ?? $m); }
function evi_est_interro(array $ev): bool { return (string) ($ev['type'] ?? '') === 'interro'; }

function evi_fichier_suite(string $id): string { return ev_racine() . '/uploads/protected/apprendre/' . $id . '.json'; }
/** Le quiz de cette leçon est-il sur le serveur ? (les suites payantes arrivent par FTP) */
function evi_disponible(string $id, array $fiche): bool { return !empty($fiche['g']) || is_file(evi_fichier_suite($id)); }

/** Quiz complet d'une leçon : [{q, r[], b, e}], ou null s'il n'est pas déposé. */
function evi_quiz(string $id): ?array {
    if (!preg_match('/^[a-z0-9][a-z0-9-]{2,80}$/', $id)) return null;
    $fiche = evi_lecon($id);
    if ($fiche === null) return null;
    $brut = null;
    if (!empty($fiche['g'])) {
        static $pub = null;
        if ($pub === null) { $f = __DIR__ . '/_interro_quiz.php'; $pub = is_file($f) ? (array) require $f : []; }
        $brut = $pub[$id] ?? null;
    }
    if ($brut === null) $brut = ev_lire(evi_fichier_suite($id))['quiz'] ?? null;
    $l = [];
    foreach ((array) $brut as $q) {
        if (!is_array($q) || !is_string($q['q'] ?? null) || !is_array($q['r'] ?? null) || !is_numeric($q['b'] ?? null)) continue;
        $r = array_values(array_filter($q['r'], 'is_scalar'));
        $b = (int) $q['b'];
        if (count($r) < 2 || count($r) !== count($q['r']) || $b < 0 || $b >= count($r)) continue;
        $l[] = ['q' => (string) $q['q'], 'r' => array_map('strval', $r), 'b' => $b, 'e' => is_scalar($q['e'] ?? null) ? (string) $q['e'] : ''];
    }
    return $l ?: null;
}

/**
 * Tire $n questions réparties entre les leçons. $deja[<leçon>] = numéros déjà
 * posés (interro précédente) : les questions neuves passent d'abord.
 * Rend le sujet figé, ou ['erreur' => …].
 */
function evi_sujet(array $ids, int $n, array $deja = []): array {
    $quiz = [];
    foreach ($ids as $id) {
        $q = evi_quiz($id);
        if ($q === null) return ['erreur' => 'non_depose', 'id' => $id];
        $quiz[$id] = $q;
    }
    /* Une question par leçon à tour de rôle, jusqu'à $n ou épuisement. */
    $files = [];
    foreach ($quiz as $id => $q) {
        $neuves = array_values(array_diff(array_keys($q), array_map('intval', (array) ($deja[$id] ?? []))));
        $vues = array_values(array_diff(array_keys($q), $neuves));
        shuffle($neuves); shuffle($vues);
        $files[$id] = array_merge($neuves, $vues);
    }
    $zones = []; $lecons = []; $posees = [];
    while (count($zones) < $n) {
        $ajout = false;
        foreach ($files as $id => $f) {
            if (!$f || count($zones) >= $n) continue;
            $i = (int) array_shift($files[$id]);
            $x = $quiz[$id][$i];
            $zones[] = ['k' => 'z' . (count($zones) + 1), 'label' => 'Question ' . (count($zones) + 1), 'pts' => 1.0, 'html' => $x['q'],
                        'choix' => $x['r'], 'bonne' => $x['b'], 'expl' => $x['e'], 'lecon' => $id];
            $posees[$id][] = $i;
            $ajout = true;
        }
        if (!$ajout) break;
    }
    foreach ($ids as $id) {
        $f = evi_lecon($id);
        $lecons[$id] = ['t' => $f['t'], 'c' => $f['c'], 'm' => $f['m'], 's' => (int) $f['s'], 'g' => !empty($f['g']), 'n' => count($posees[$id] ?? [])];
    }
    return ['intro' => '', 'zones' => $zones, 'corrige' => '', 'corrigeZones' => [], 'lecons' => $lecons, 'posees' => $posees];
}

/** Ordre propre à une copie : questions et choix mélangés. [[k, [indices d'origine]], …] */
function evi_ordre(array $s): array {
    $o = [];
    foreach ((array) ($s['zones'] ?? []) as $z) { $p = array_keys((array) $z['choix']); shuffle($p); $o[] = [$z['k'], $p]; }
    shuffle($o);
    return $o;
}
/** Ce que reçoit l'élève : jamais « bonne », jamais l'explication, ni l'ordre d'origine. */
function evi_questions_eleve(array $c, array $s): array {
    $par = []; foreach ((array) ($s['zones'] ?? []) as $z) $par[$z['k']] = $z;
    $l = [];
    foreach ((array) ($c['ordre'] ?? []) as [$k, $perm]) {
        if (!isset($par[$k])) continue;
        $l[] = ['k' => $k, 'label' => 'Question ' . (count($l) + 1), 'pts' => 1, 'html' => $par[$k]['html'],
                'choix' => array_map(function ($i) use ($par, $k) { return $par[$k]['choix'][$i] ?? ''; }, $perm)];
    }
    return $l;
}
/** Choix d'origine de l'élève à la question $k : -1 sans réponse. */
function evi_choisi(array $c, string $k): int {
    $v = (string) (((array) ($c['reponses'] ?? []))[$k] ?? '');
    if (!preg_match('/^\d{1,2}$/', $v)) return -1;
    foreach ((array) ($c['ordre'] ?? []) as [$q, $perm]) if ($q === $k) return (int) ($perm[(int) $v] ?? -1);
    return -1;
}
/** Points d'une copie, recalculés depuis ses réponses. */
function evi_points(array $c, array $s): array {
    $p = [];
    foreach ((array) ($s['zones'] ?? []) as $z) $p[$z['k']] = evi_choisi($c, $z['k']) === (int) $z['bonne'] ? 1.0 : 0.0;
    return $p;
}
/** Copie d'interro rendue (ou au temps écoulé) : notée et validée, sans personne. */
function evi_noter(array $c, array $s): array {
    if (ev_etat_copie($c) === 'en_cours') return $c;
    $c['points'] = evi_points($c, $s); $c['valide'] = true;
    return $c;
}

/** Résultat par leçon d'une copie : ce que l'élève doit revoir, le plus faible d'abord. */
function evi_bilan_lecons(array $c, array $s): array {
    $l = [];
    foreach ((array) ($s['lecons'] ?? []) as $id => $f) $l[$id] = ['id' => (string) $id, 't' => $f['t'], 'c' => $f['c'], 'seq' => (int) $f['s'], 'offerte' => !empty($f['g']), 'ok' => 0, 'tot' => 0];
    $pts = evi_points($c, $s);
    foreach ((array) ($s['zones'] ?? []) as $z) {
        if (!isset($l[$z['lecon']])) continue;
        $l[$z['lecon']]['tot']++;
        if (($pts[$z['k']] ?? 0) > 0) $l[$z['lecon']]['ok']++;
    }
    $l = array_values(array_filter($l, function ($x) { return $x['tot'] > 0; }));
    usort($l, function ($a, $b) { return $a['ok'] / $a['tot'] <=> $b['ok'] / $b['tot']; });
    return $l;
}
/** Ses questions, dans SON ordre. Les bonnes réponses seulement si $montrer. */
function evi_bilan_questions(array $c, array $s, bool $montrer): array {
    $par = []; foreach ((array) ($s['zones'] ?? []) as $z) $par[$z['k']] = $z;
    $pts = evi_points($c, $s); $l = [];
    foreach ((array) ($c['ordre'] ?? []) as [$k, $perm]) {
        if (!isset($par[$k])) continue;
        $i = evi_choisi($c, $k);
        $q = ['k' => $k, 'html' => $par[$k]['html'], 'juste' => $pts[$k] > 0, 'vide' => $i < 0, 'lecon' => $par[$k]['lecon']];
        /* Le texte choisi attend aussi : « juste » + le texte = la bonne réponse. */
        if ($montrer) { $q['choisi'] = $i >= 0 ? $par[$k]['choix'][$i] : null; $q['bonne'] = $par[$k]['choix'][(int) $par[$k]['bonne']]; $q['expl'] = $par[$k]['expl']; }
        $l[] = $q;
    }
    return $l;
}

/** Résultats de la classe : par question (avec la réponse fausse la plus donnée) et par leçon. */
function evi_resultats(array $copies, array $s): array {
    $q = []; $lec = [];
    foreach ((array) ($s['lecons'] ?? []) as $id => $f) $lec[$id] = ['id' => (string) $id, 't' => $f['t'], 'ok' => 0, 'tot' => 0];
    foreach ((array) ($s['zones'] ?? []) as $z) {
        $ok = 0; $sans = 0; $faux = []; $n = 0;
        foreach ($copies as $c) {
            if (ev_etat_copie($c) === 'en_cours') continue;
            $n++;
            $i = evi_choisi($c, $z['k']);
            if ($i === (int) $z['bonne']) $ok++;
            elseif ($i < 0) $sans++;
            else $faux[$i] = ($faux[$i] ?? 0) + 1;
        }
        arsort($faux); $pire = $faux ? (int) array_key_first($faux) : -1;
        $q[] = ['k' => $z['k'], 'html' => $z['html'], 'lecon' => $z['lecon'], 'bonne' => $z['choix'][(int) $z['bonne']], 'expl' => $z['expl'],
                'ok' => $ok, 'tot' => $n, 'sans' => $sans, 'erreur' => $pire >= 0 ? $z['choix'][$pire] : '', 'erreurN' => $pire >= 0 ? $faux[$pire] : 0];
        if (isset($lec[$z['lecon']])) { $lec[$z['lecon']]['ok'] += $ok; $lec[$z['lecon']]['tot'] += $n; }
    }
    return ['questions' => $q, 'lecons' => array_values($lec)];
}

/** Même élève d'une interro à l'autre : son compte, sinon nom + prénom + matricule. */
function evi_ident(array $c): string {
    return (string) ($c['compte'] ?? '') !== '' ? 'a:' . $c['compte'] : 'n:' . ev_norm((string) $c['nom']) . '|' . ev_norm((string) $c['pre']) . '|' . ev_norm((string) $c['matricule']);
}
/**
 * Progrès depuis l'interro précédente sur les mêmes leçons : on ne compare que
 * les élèves présents aux DEUX, sinon un absent ferait monter la moyenne.
 */
function evi_progres(array $ev, array $copies, array $s): ?array {
    $av = ev_charger((string) ($ev['precedente'] ?? ''));
    if ($av === null || (string) $av['proprio'] !== (string) $ev['proprio']) return null;
    $sa = ev_sujet_fige((string) $av['jeton'], 'interro');
    if ($sa === null) return null;
    $avant = [];
    foreach (ev_copies((string) $av['jeton']) as $c) {
        if (ev_etat_copie($c) === 'en_cours') continue;
        $avant[evi_ident($c)] = ev_note20(evi_noter($c, $sa), $sa['zones'], (float) $av['bareme']);
    }
    $a = []; $b = []; $mieux = 0;
    foreach ($copies as $c) {
        if (ev_etat_copie($c) === 'en_cours') continue;
        $k = evi_ident($c);
        if (!isset($avant[$k])) continue;
        $n = ev_note20(evi_noter($c, $s), $s['zones'], (float) $ev['bareme']);
        $a[] = $avant[$k]; $b[] = $n;
        if ($n > $avant[$k]) $mieux++;
    }
    return ['jeton' => (string) $av['jeton'], 'date' => (int) $av['cree'], 'eleves' => count($a), 'mieux' => $mieux,
            'avant' => $a ? round(array_sum($a) / count($a), 2) : null, 'apres' => $b ? round(array_sum($b) / count($b), 2) : null];
}

/** Interros créées ce mois-ci par ce compte. */
function evi_mois(array $idx): int {
    $m = date('Y-m'); $n = 0;
    foreach ((array) ($idx['evals'] ?? []) as $e) if (($e['type'] ?? '') === 'interro' && date('Y-m', (int) ($e['cree'] ?? 0)) === $m) $n++;
    return $n;
}
function evi_restant(array $idx, array $droits): int {
    return max(0, (!empty($droits['essai']) ? EVI_ESSAI_MOIS : EVI_MOIS) - evi_mois($idx));
}

/* ── Temps : pause et minutes ajoutées (toute évaluation par lien) ──────── */
/** Pause expirée (deux heures) : son temps rejoint « fin », elle n'est plus comptée deux fois. */
function evi_pause_soldee(array &$c, int $t): void {
    if (isset($c['pauseDepuis']) && !ev_en_pause($c, $t)) { $c['fin'] = ev_fin($c, $t); unset($c['pauseDepuis']); }
}
/**
 * Pause ou reprise d'une copie, SOUS le verrou de la copie. Reprendre rend le
 * temps de la pause (borné par EV_PAUSE_MAX : une pause oubliée ne fige rien).
 */
function evi_pause_copie(array &$c, bool $pause, int $t): bool {
    evi_pause_soldee($c, $t);
    $dep = (int) ($c['pauseDepuis'] ?? 0);
    if ($pause) { if ($dep > 0) return false; $c['pauseDepuis'] = $t; $c['tempsTouche'] = true; return true; }
    if ($dep <= 0) return false;
    $c['fin'] = ev_fin($c, $t);
    unset($c['pauseDepuis']);
    return true;
}

/**
 * Usage des interros par enseignant (écran « Enseignants-partenaires »). Une
 * interro ne compte que si un élève au moins l'a finie : un essai à vide n'est
 * pas un usage. « retour » : une deuxième interro dans les 14 jours.
 */
function evi_pilote(): array {
    $l = [];
    foreach ((array) glob(ev_dir() . '/ens_*.json') as $f) {
        $x = ['id' => '', 'nom' => '', 'interros' => 0, 'relances' => 0, 'eleves' => 0, 'lecon' => 0, 'pack' => 0, 'premiere' => 0, 'derniere' => 0, 'retour' => false];
        $dates = []; $eleves = []; $vLecon = []; $vPack = [];
        foreach ((array) ((ev_lire((string) $f) ?? [])['evals'] ?? []) as $e) {
            if (($e['type'] ?? '') !== 'interro') continue;
            $ev = ev_charger((string) ($e['jeton'] ?? ''));
            if ($ev === null || !empty($ev['supprimee'])) continue;
            $finies = array_filter(ev_copies((string) $ev['jeton']), function ($c) { return ev_etat_copie($c) !== 'en_cours'; });
            if (!$finies) continue;
            $x['id'] = (string) $ev['proprio']; $x['nom'] = (string) $ev['proprioNom'];
            $x['interros']++; $dates[] = (int) $ev['cree'];
            if ((int) ($ev['passage'] ?? 1) > 1) $x['relances']++;
            foreach ($finies as $c) {   // un élève présent à trois interros compte une fois
                $k = evi_ident($c); $eleves[$k] = 1;
                if (!empty($c['clics']['lecon'])) $vLecon[$k] = 1;
                if (!empty($c['clics']['pack'])) $vPack[$k] = 1;
            }
        }
        if (!$x['interros']) continue;
        sort($dates);
        $x['eleves'] = count($eleves); $x['lecon'] = count($vLecon); $x['pack'] = count($vPack);
        $x['premiere'] = $dates[0]; $x['derniere'] = $dates[count($dates) - 1];
        $x['retour'] = isset($dates[1]) && $dates[1] - $dates[0] <= 14 * 86400;
        $l[] = $x;
    }
    usort($l, function ($a, $b) { return $b['eleves'] <=> $a['eleves']; });
    return $l;
}
