<?php
/**
 * api/_evaluer_lib.php — ÉVALUATION PAR LIEN (03/12/2026) : bibliothèque.
 * © 2024-2026 Jacques Miterand TAKOU (Mythe Errant). Tous droits réservés.
 *
 * L'enseignant publie une épreuve VÉRITAS (séquentielle, examen blanc, annale)
 * sous un lien /e/<jeton>. Les élèves composent SANS COMPTE (nom, matricule,
 * code de reprise) — c'est le mode de base, toujours ouvert — ou connectés à
 * leur compte. L'évaluation peut être rattachée à la « classe de l'enseignant »,
 * un salon privé du forum des classes : elle y paraît en carte.
 *
 * STOCKAGE — HORS de data/veritas_db.json (la synchro admin la remplace en
 * entier ; voir db.php) :
 *   api/data/evaluer/ev_<jeton>.json            l'évaluation
 *   api/data/evaluer/ev_<jeton>/c_<cid>.json    une copie
 *   api/data/evaluer/ev_<jeton>/sujet_<id>.json le sujet figé à la publication
 *   api/data/evaluer/ev_<jeton>/_ids.json       identité → copie (une copie par élève)
 *   api/data/evaluer/ens_<compte>.json          les évaluations d'un enseignant
 *   api/data/evaluer/classes/cl_<id>.json       une classe d'enseignant
 *   api/data/evaluer/classes/_index.json        code → classe ; compte → classes
 *   uploads/protected/evaluer/<jeton>/<cid>/     photos des copies
 * Seuls les MESSAGES du forum vont dans veritas_db.json (forumPosts, srv:true),
 * que db.php préserve déjà face à la synchro admin.
 *
 * Inclus par api/evaluer.php, e.php et api/student_data.php (classes privées).
 */
declare(strict_types=1);
if (realpath((string) ($_SERVER['SCRIPT_FILENAME'] ?? '')) === __FILE__) { http_response_code(404); exit; }   // bibliothèque : jamais appelée en direct

if (!function_exists('ev_dir')) {

    function ev_dir(): string {
        $d = defined('VRT_EVAL_DIR') ? (string) VRT_EVAL_DIR : __DIR__ . '/data/evaluer';
        if (!is_dir($d)) @mkdir($d, 0750, true);
        return $d;
    }
    function ev_photos_dir(): string {
        return defined('VRT_EVAL_PHOTOS') ? (string) VRT_EVAL_PHOTOS : dirname(__DIR__) . '/uploads/protected/evaluer';
    }
    function ev_racine(): string {
        return defined('VRT_EVAL_RACINE') ? (string) VRT_EVAL_RACINE : dirname(__DIR__);
    }

    /* ── Petits outils ─────────────────────────────────────────────────── */
    function ev_rand(int $octets): string {
        return rtrim(strtr(base64_encode(random_bytes($octets)), '+/', '-_'), '=');
    }
    function ev_jeton_ok(string $j): bool { return (bool) preg_match('/^[A-Za-z0-9_-]{16}$/', $j); }
    function ev_cid_ok(string $c): bool { return (bool) preg_match('/^[A-Za-z0-9_-]{12}$/', $c); }
    /** Code lisible au téléphone et à la voix : ni O/0 ni I/1. */
    function ev_code(int $n = 6): string {
        $a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; $s = '';
        for ($i = 0; $i < $n; $i++) $s .= $a[random_int(0, strlen($a) - 1)];
        return $s;
    }
    function ev_code_norm(string $c): string {
        return strtoupper((string) preg_replace('/[^A-Za-z0-9]/', '', $c));
    }
    function ev_lire(string $f): ?array {
        if (!is_file($f)) return null;
        $d = json_decode((string) @file_get_contents($f), true);
        return is_array($d) ? $d : null;
    }
    /** Écriture atomique : un lecteur ne voit jamais un fichier à moitié écrit. */
    function ev_ecrire(string $f, array $d): bool {
        $dir = dirname($f);
        if (!is_dir($dir)) @mkdir($dir, 0750, true);
        $tmp = $f . '.' . bin2hex(random_bytes(4)) . '.tmp';
        $enc = json_encode($d, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        if ($enc === false || @file_put_contents($tmp, $enc) === false) { @unlink($tmp); return false; }
        if (!@rename($tmp, $f)) { @unlink($f); if (!@rename($tmp, $f)) { @unlink($tmp); return false; } }
        return true;
    }
    /** Section critique sur un fichier verrou (création de copie, index des classes). */
    function ev_verrou(string $nom, callable $fn) {
        /* Réentrant : ev_cl_modifier tient déjà « classes » quand il appelle
           ev_cl_ecrire ; un second flock du même processus se bloquerait. */
        static $tenus = [];
        if (isset($tenus[$nom])) return $fn();
        $f = ev_dir() . '/' . $nom . '.lock';
        if (!is_dir(dirname($f))) @mkdir(dirname($f), 0750, true);
        $h = @fopen($f, 'c');
        if (!$h) return $fn();
        flock($h, LOCK_EX);
        $tenus[$nom] = true;
        try { return $fn(); } finally { unset($tenus[$nom]); flock($h, LOCK_UN); fclose($h); }
    }
    function ev_norm(string $s): string {
        $s = trim(mb_strtolower($s, 'UTF-8'));
        $s = strtr($s, ['à'=>'a','â'=>'a','ä'=>'a','á'=>'a','ç'=>'c','é'=>'e','è'=>'e','ê'=>'e','ë'=>'e','î'=>'i','ï'=>'i','í'=>'i','ô'=>'o','ö'=>'o','ó'=>'o','ù'=>'u','û'=>'u','ü'=>'u','ú'=>'u','ÿ'=>'y','ñ'=>'n','œ'=>'oe','æ'=>'ae','’'=>"'"]);
        return trim((string) preg_replace('/\s+/', ' ', (string) preg_replace('/[^a-z0-9\' -]/', ' ', $s)));
    }
    function ev_coupe(string $s, int $n): string {
        $s = trim(str_replace(["\r", "\0"], '', $s));
        return function_exists('mb_substr') ? mb_substr($s, 0, $n) : substr($s, 0, $n);
    }

    /**
     * DÉBIT PAR CLÉ, pas par IP. Une salle entière sort par UNE adresse, et
     * LWS bannit l'adresse à 6 réponses 401/403/429 par minute : quarante
     * élèves qui commencent ensemble ne doivent rien déclencher. On borne donc
     * chaque évaluation et chaque copie, et on refuse en 200 {ok:false}.
     */
    /**
     * Compteur de débit : vrai si la limite est dépassée. $fenetre en secondes
     * (60 par défaut). $compter = false lit sans compter : vrai si le compteur
     * a déjà atteint $max (pour refuser AVANT de répondre quoi que ce soit).
     */
    function ev_debit(string $cle, int $maxParMinute, bool $compter = true, int $fenetre = 60): bool {
        $dir = (defined('VRT_RATE_DIR') ? (string) VRT_RATE_DIR : __DIR__ . '/data/_rate') . '/';
        if (!is_dir($dir)) @mkdir($dir, 0750, true);
        $fenetre = max(1, $fenetre);
        $f = $dir . 'ev_' . substr(hash('sha256', $cle . '|' . $fenetre), 0, 20) . '_' . intdiv(time(), $fenetre) . '.txt';
        if (!$compter) {
            if (!is_file($f)) return false;
            return (int) @file_get_contents($f) >= $maxParMinute;
        }
        $h = @fopen($f, 'c+');
        if (!$h) return true;   // compteur illisible : on refuse (sinon toutes les limites tombent)
        flock($h, LOCK_EX);
        $n = (int) stream_get_contents($h) + 1;
        ftruncate($h, 0); rewind($h); fwrite($h, (string) $n);
        flock($h, LOCK_UN); fclose($h);
        if (random_int(1, 200) === 1) {   // ménage des compteurs des minutes passées
            foreach ((array) glob($dir . 'ev_*_*.txt') as $v) { if (is_file($v) && filemtime($v) < time() - 7200) @unlink($v); }
        }
        return $n > $maxParMinute;
    }

    /* ── Comptes ───────────────────────────────────────────────────────── */
    /** Identifiant stable d'un compte : le même que celui que le forum range dans `membres`. */
    function ev_acc_id(array $acc): string {
        $id = (string) ($acc['id'] ?? $acc['eid'] ?? '');
        return $id !== '' ? $id : 'u:' . strtolower((string) ($acc['user'] ?? ''));
    }
    function ev_acc_nom(array $acc): string {
        $n = trim((string) ($acc['pre'] ?? $acc['prenom'] ?? '') . ' ' . (string) ($acc['nom'] ?? ''));
        return $n !== '' ? $n : (string) ($acc['user'] ?? 'Enseignant');
    }
    /**
     * Droits d'un enseignant (décision de Jacques, 03/12/2026 : inclus dans les
     * formules Prof). evals = évaluations publiées par mois (-1 = sans limite),
     * copies = réponses par évaluation, ia = copies corrigées par Ambassa par mois
     * (lot 2, -1 = sans limite). Un compte « enseignant » sans formule a
     * un essai de 2 évaluations, une fois.
     */
    function ev_droits_enseignant(array $acc, array $db): ?array {
        if (function_exists('vrt_compte_equipe') && vrt_compte_equipe($acc)) return ['formule' => 'equipe', 'evals' => -1, 'copies' => 300, 'ia' => -1, 'essai' => false];
        $groupes = function_exists('vrt_droits_compte') ? (array) (vrt_droits_compte($acc, $db)['groupes'] ?? []) : [];
        if (in_array('proftout', $groupes, true)) return ['formule' => 'proftout', 'evals' => -1, 'copies' => 250, 'ia' => 600, 'essai' => false];
        if (in_array('prof6', $groupes, true)) return ['formule' => 'prof6', 'evals' => 25, 'copies' => 200, 'ia' => 300, 'essai' => false];
        // Par matière (08/12/2026) : mêmes quotas que Prof 6 / Prof 3, épreuves limitées aux matières retenues (ev_matiere_ouverte).
        if (in_array('profmat2', $groupes, true)) return ['formule' => 'profmat2', 'evals' => 25, 'copies' => 200, 'ia' => 300, 'essai' => false];
        if (in_array('profmat1', $groupes, true)) return ['formule' => 'profmat1', 'evals' => 10, 'copies' => 120, 'ia' => 100, 'essai' => false];
        if (in_array('prof3', $groupes, true)) return ['formule' => 'prof3', 'evals' => 10, 'copies' => 120, 'ia' => 100, 'essai' => false];
        // Enseignant-partenaire (16/10/2026) : son compte a pu naître « visiteur » avant le partenariat.
        if (strtolower((string) ($acc['role'] ?? '')) === 'enseignant' || !empty($acc['partenaireEnseignant'])) return ['formule' => 'essai', 'evals' => 2, 'copies' => 120, 'ia' => 10, 'essai' => true];
        return null;
    }

    /**
     * L'épreuve est-elle dans les matières de l'enseignant ? (08/12/2026)
     * Seules les formules Prof 1 / 2 matières limitent : la matière se retient
     * à la PUBLICATION ($retenir), pas au simple aperçu. Rend l'état de
     * vrt_lecon_couverte : ok | a_choisir | complet.
     */
    function ev_matiere_ouverte(array $acc, array $db, array $fiche, bool $retenir = false, string $choix = ''): array {
        $ok = ['etat' => 'ok', 'quoi' => '', 'options' => []];
        if (!function_exists('vrt_lecon_couverte')) return $ok;
        $m = vrt_matiere_famille((string) ($fiche['ms'] ?? ''));
        return vrt_lecon_couverte($acc, ev_droits_matieres($acc, $db), '', $m, $retenir, $choix);
    }
    /**
     * Ce que l'enseignant peut publier, matière par matière. Seules les formules
     * ENSEIGNANT comptent : une formule élève (Starter…) prise à côté ouvre une
     * classe d'Apprendre, pas toutes les évaluations. Équipe, Prof toutes
     * matières et anciennes Prof 3 / 6 classes : aucune limite de matière.
     * Rend ['classes' => -1|0, 'matieres' => n] pour vrt_lecon_couverte.
     */
    function ev_droits_matieres(array $acc, array $db): array {
        if (function_exists('vrt_compte_equipe') && vrt_compte_equipe($acc)) return ['classes' => -1, 'matieres' => 0];
        $d = vrt_droits_compte($acc, $db);
        if (array_intersect((array) ($d['groupes'] ?? []), ['proftout', 'prof3', 'prof6'])) return ['classes' => -1, 'matieres' => 0];
        $ma = (int) ($d['matieres'] ?? 0);
        return $ma > 0 ? ['classes' => 0, 'matieres' => $ma] : ['classes' => -1, 'matieres' => 0];
    }

    /* ── Catalogue et sujets ───────────────────────────────────────────── */
    function ev_catalogue(): array {
        static $c = null;
        if ($c === null) {
            $f = __DIR__ . '/_evaluer_catalogue.php';
            $c = is_file($f) ? (array) require $f : [];
        }
        return $c;
    }
    /** Contenu d'un <div class="…"> équilibré (les sujets contiennent des div imbriqués). */
    function ev_extraire_div(string $html, string $classe): string {
        $debut = strpos($html, '<div class="' . $classe . '"');
        if ($debut === false) return '';
        $ouv = strpos($html, '>', $debut);
        if ($ouv === false) return '';
        $p = $ouv + 1; $prof = 1; $n = strlen($html);
        while ($prof > 0 && $p < $n) {
            if (!preg_match('/<(\/?)div\b[^>]*>/i', $html, $m, PREG_OFFSET_CAPTURE, $p)) return '';
            $prof += $m[1][0] === '/' ? -1 : 1;
            if ($prof === 0) return substr($html, $ouv + 1, $m[0][1] - $ouv - 1);
            $p = $m[0][1] + strlen($m[0][0]);
        }
        return '';
    }
    /**
     * Sujet COMPLET et corrigé d'une épreuve du catalogue. La partie publique vient
     * de la page générée ; la suite et le corrigé d'une séquentielle, du fichier
     * protégé déposé par FTP. Renvoie ['erreur' => …] si l'épreuve est incomplète :
     * on ne publie jamais un sujet tronqué à une classe.
     */
    function ev_assembler(string $id): array {
        $cat = ev_catalogue();
        if (!isset($cat[$id])) return ['erreur' => 'epreuve_inconnue'];
        $fi = $cat[$id];
        $page = ev_racine() . (string) $fi['u'];
        $html = is_file($page) ? (string) file_get_contents($page) : '';
        $sujet = ev_extraire_div($html, 'ax-sujet');
        if ($sujet === '') return ['erreur' => 'page_absente'];
        $corrige = '';
        if (!empty($fi['suite'])) {
            $prot = ev_lire(ev_racine() . '/uploads/protected/apprendre/' . $id . '.json');
            if (!is_array($prot) || trim((string) ($prot['sujet'] ?? '')) === '') return ['erreur' => 'non_depose'];
            /* 31/12/2026 : la page publique ne montre que le début du texte d'appui protégé ; le texte complet est ici. */
            if (trim((string) ($prot['texte'] ?? '')) !== '') $sujet = (string) $prot['texte'];
            $sujet .= "\n" . (string) $prot['sujet'];
            $corrige = (string) ($prot['corrige'] ?? '');
        } else {
            $corrige = ev_extraire_div($html, 'ax-corrige');
        }
        return ['sujet' => $sujet, 'corrige' => $corrige];
    }

    /** Barème lu dans un intitulé : « Exercice 2 (2,5 points) », « Tâche 1 : 3 pts ». */
    function ev_points(string $t): float {
        if (preg_match('/(\d+(?:[.,]\d+)?)\s*(?:points?|pts?|marks?)\b/iu', $t, $m)) return (float) str_replace(',', '.', $m[1]);
        return 0.0;
    }
    /** Barème d'un corps sans total : somme des « 0,75 pt » portés par chaque question. */
    function ev_points_corps(string $html): float {
        $s = 0.0;
        if (preg_match_all('/<(?:strong|b)>\s*(\d+(?:[.,]\d+)?)\s*(?:points?|pts?|marks?)\s*<\/(?:strong|b)>/iu', $html, $m)) {
            foreach ($m[1] as $v) $s += (float) str_replace(',', '.', $v);
        }
        return $s;
    }
    /** Clé d'appariement sujet ↔ corrigé : « exercice 2 », « tache 1 », « partie b ». */
    function ev_cle(string $label): string {
        $n = ev_norm($label);
        if (preg_match('/\b(exercice|exercise|tache|task|question|section|partie|part|situation|document|sujet|activite)\s*(n\s*)?([0-9]+|[ivx]+\b|[a-d]\b)/', $n, $m)) {
            return $m[1] . ' ' . $m[3];
        }
        return substr($n, 0, 40);
    }
    /**
     * Découpe un sujet en ZONES DE RÉPONSE, une par exercice ou par tâche.
     * Un intitulé suivi aussitôt d'un autre (« PARTIE A … », puis « I. Activités
     * numériques », puis « Exercice 1 ») devient le CONTEXTE de la zone suivante :
     * on répond à l'exercice, pas à la partie. Sans aucun intitulé : une seule zone.
     */
    function ev_parties(string $html): array {
        $motif = '/(?=<h[2-4][^>]*>|<p[^>]*>\s*<(?:strong|b)>\s*(?:[IVX]+\s*[.\-–]\s*)?(?:Exercice|EXERCICE|Exercise|EXERCISE|Partie|PARTIE|Part\b|PART\b|Section|SECTION|Question|QUESTION|Tâche|TÂCHE|Task|TASK|Situation|SITUATION|Sujet|SUJET|Document|DOCUMENT|Activités?|ACTIVITÉS?|Évaluation|ÉVALUATION|Épreuve|ÉPREUVE))/u';
        $blocs = preg_split($motif, $html);
        $intro = ''; $zones = []; $contexte = '';
        foreach ($blocs as $i => $b) {
            if (trim(strip_tags($b)) === '' && strpos($b, '<svg') === false && strpos($b, '<img') === false) { continue; }
            $estTitre = (bool) preg_match('/^\s*(<h[2-4]|<p[^>]*>\s*<(strong|b)>)/', $b);
            if ($i === 0 && !$estTitre) { $intro .= $b; continue; }
            // Intitulé = premier élément ; corps = le reste.
            preg_match('/^\s*(<(h[2-4]|p)[^>]*>[\s\S]*?<\/\2>)([\s\S]*)$/', $b, $m);
            $tete = $m[1] ?? $b; $corps = $m[3] ?? '';
            $label = trim(html_entity_decode(strip_tags($tete), ENT_QUOTES, 'UTF-8'));
            if (trim(strip_tags($corps)) === '' && strpos($corps, '<svg') === false && strpos($corps, '<img') === false) {
                $contexte .= $b;   // un titre seul : il coiffe la zone suivante
                continue;
            }
            $pts = ev_points($label);
            if ($pts <= 0) $pts = ev_points_corps($corps);
            /* Un texte support (« Situation », « Document », « Texte ») sans barème
               n'appelle pas de réponse : il coiffe la zone suivante. */
            if ($pts <= 0 && preg_match('/^(situation|document|support|texte|corpus|contexte)\b/', ev_norm($label))) {
                $contexte .= $b;
                continue;
            }
            $zones[] = ['k' => 'z' . (count($zones) + 1), 'cle' => ev_cle($label), 'label' => ev_coupe($label, 120),
                        'pts' => $pts, 'html' => $contexte . $b];
            $contexte = '';
        }
        if ($contexte !== '' && $zones) $zones[count($zones) - 1]['html'] .= $contexte;
        elseif ($contexte !== '') $zones[] = ['k' => 'z1', 'cle' => 'copie', 'label' => 'Ta copie', 'pts' => 0.0, 'html' => $contexte];
        /* Une « Partie » ou une « Section » suivie de ses exercices n'est pas une
           zone : son total (« PARTIE B … / 10 points ») compterait deux fois. */
        $fus = [];
        for ($i = 0, $n = count($zones); $i < $n; $i++) {
            $z = $zones[$i];
            $estPartie = (bool) preg_match('/^(partie|part|section)\b/', ev_norm($z['label']));
            $suivante = $zones[$i + 1] ?? null;
            if ($estPartie && $suivante !== null && !preg_match('/^(partie|part|section)\b/', ev_norm($suivante['label']))) {
                $zones[$i + 1]['html'] = $z['html'] . $suivante['html'];
                continue;
            }
            $fus[] = $z;
        }
        foreach ($fus as $i => $z) $fus[$i]['k'] = 'z' . ($i + 1);
        $zones = $fus;
        if (!$zones) $zones[] = ['k' => 'z1', 'cle' => 'copie', 'label' => 'Ta copie', 'pts' => 0.0, 'html' => $html];
        return ['intro' => $intro, 'zones' => $zones];
    }

    /**
     * Rattache à chaque zone du sujet le passage du corrigé de même clé ; une clé
     * répétée (« Exercice 1 » en partie A puis en partie B) s'apparie dans l'ordre.
     * Sans correspondance, l'enseignant garde le corrigé entier sous les yeux.
     */
    function ev_apparier(array $zonesSujet, array $zonesCorrige): array {
        $file = [];
        foreach ($zonesCorrige as $z) $file[$z['cle']][] = $z['html'];
        $vus = []; $r = [];
        foreach ($zonesSujet as $z) {
            $n = $vus[$z['cle']] = ($vus[$z['cle']] ?? -1) + 1;
            $r[$z['k']] = (string) ($file[$z['cle']][$n] ?? '');
        }
        return $r;
    }

    /** Sujet figé d'une évaluation : celui de la publication, même si l'épreuve change ensuite. */
    function ev_sujet_fige(string $jeton, string $id): ?array {
        return ev_lire(ev_dir() . '/ev_' . $jeton . '/sujet_' . $id . '.json');
    }

    /* ── Évaluations ───────────────────────────────────────────────────── */
    function ev_fichier(string $jeton): string { return ev_dir() . '/ev_' . $jeton . '.json'; }
    function ev_charger(string $jeton): ?array { return ev_jeton_ok($jeton) ? ev_lire(ev_fichier($jeton)) : null; }
    /**
     * PAUSE (16/12/2026). « pauseDepuis » = l'instant où le temps s'est arrêté ;
     * l'heure de fin recule d'autant, deux heures au plus : une pause oubliée
     * ne laisse pas une copie ouverte pour toujours. TOUTE lecture de la fin
     * d'une copie (ou de l'échéance) passe par ces deux fonctions.
     */
    function ev_pause_ecoulee(array $x, int $t): int {
        $d = (int) ($x['pauseDepuis'] ?? 0);
        return $d > 0 ? max(0, min(7200, $t - $d)) : 0;
    }
    function ev_fin(array $c, ?int $t = null): int { return (int) ($c['fin'] ?? 0) + ev_pause_ecoulee($c, $t ?? time()); }
    function ev_echeance(array $ev, ?int $t = null): int { return (int) ($ev['echeance'] ?? 0) + ev_pause_ecoulee($ev, $t ?? time()); }
    /** Le temps est-il arrêté en ce moment ? */
    function ev_en_pause(array $x, ?int $t = null): bool { return (int) ($x['pauseDepuis'] ?? 0) > 0 && ev_pause_ecoulee($x, $t ?? time()) < 7200; }
    /** Lecture-modification-écriture de la fiche d'une évaluation, sous verrou. */
    function ev_modifier(string $jeton, callable $fn): ?array {
        if (!ev_jeton_ok($jeton)) return null;
        return ev_verrou('fiche_' . $jeton, function () use ($jeton, $fn) {
            $ev = ev_charger($jeton);
            if ($ev === null) return null;
            if ($fn($ev) === false) return $ev;
            return ev_ecrire(ev_fichier($jeton), $ev) ? $ev : null;
        });
    }
    /** a_venir | ouverte | close — l'échéance et la clôture manuelle font foi. */
    function ev_etat(array $ev, ?int $t = null): string {
        $t = $t ?? time();
        if (!empty($ev['close'])) return 'close';
        if ((int) ($ev['ouverture'] ?? 0) > $t) return 'a_venir';
        if ((int) ($ev['echeance'] ?? 0) > 0 && $t >= ev_echeance($ev, $t)) return 'close';
        return 'ouverte';
    }
    /** Plafond du volume de photos d'une évaluation : 10 Mo par copie permise, entre 500 Mo et 3 Go. */
    function ev_photos_plafond(array $ev): int {
        return (int) min(3072, max(500, 10 * (int) ($ev['maxCopies'] ?? 50))) * 1048576;
    }
    /** Volume réellement sur le disque pour une évaluation. */
    function ev_photos_disque(string $jeton): int {
        $n = 0;
        foreach ((array) glob(ev_photos_dir() . '/' . $jeton . '/*/*') as $ph) $n += (int) @filesize($ph);
        return $n;
    }
    /**
     * Recompte le volume depuis le disque, sous le verrou du compteur : rattrape
     * une réservation jamais rendue (requête interrompue) comme les photos
     * déposées avant que le compteur existe.
     */
    function ev_photos_recompter(string $jeton): bool {
        if (!ev_jeton_ok($jeton)) return false;
        return (bool) ev_verrou('ev_' . $jeton . '/_photos', function () use ($jeton) {
            return ev_ecrire(ev_dir() . '/ev_' . $jeton . '/_photos.json', ['octets' => ev_photos_disque($jeton), 'recompte' => time()]);
        });
    }
    /**
     * Réserve (ou rend, $octets < 0) du volume de photos d'une évaluation, sous
     * verrou. Refuse au-delà du plafond. Compteur absent ou illisible :
     * recompté depuis le disque.
     */
    function ev_photos_reserver(string $jeton, int $octets, int $plafond): bool {
        if (!ev_jeton_ok($jeton)) return false;
        return (bool) ev_verrou('ev_' . $jeton . '/_photos', function () use ($jeton, $octets, $plafond) {
            $f = ev_dir() . '/ev_' . $jeton . '/_photos.json';
            $p = ev_lire($f);
            /* Absent (évaluation d'avant le compteur) ou illisible : on recompte le
               disque, on ne repart jamais de zéro (le plafond sauterait). */
            if ($p === null) $p = ['octets' => ev_photos_disque($jeton)];
            $n = (int) ($p['octets'] ?? 0) + $octets;
            if ($octets > 0 && $n > $plafond) return false;
            $p['octets'] = max(0, $n);
            return ev_ecrire($f, $p);
        });
    }
    function ev_copie_fichier(string $jeton, string $cid): string { return ev_dir() . '/ev_' . $jeton . '/c_' . $cid . '.json'; }
    function ev_copies(string $jeton): array {
        $l = [];
        foreach ((array) glob(ev_dir() . '/ev_' . $jeton . '/c_*.json') as $f) { $c = ev_lire((string) $f); if ($c) $l[] = $c; }
        usort($l, function ($a, $b) { return ((int) ($a['debut'] ?? 0)) <=> ((int) ($b['debut'] ?? 0)); });
        return $l;
    }
    /** État d'une copie : en_cours | remise | temps_ecoule (la dernière sauvegarde vaut copie). */
    function ev_etat_copie(array $c, ?int $t = null): string {
        $t = $t ?? time();
        if (!empty($c['remise'])) return 'remise';
        if ($t > ev_fin($c, $t) + 120) return 'temps_ecoule';
        return 'en_cours';
    }
    /**
     * Note sur 20. Les points se donnent à l'échelle de l'épreuve (40 en langues,
     * 20 ailleurs) : $bareme est ce total, fixé par l'enseignant à la publication.
     * « _total » = note globale saisie directement (dissertation, sujet sans barème).
     */
    function ev_note20(array $c, array $zones, float $bareme = 20.0): ?float {
        $pts = (array) ($c['points'] ?? []);
        if (!$pts) return null;
        if ($bareme <= 0) $bareme = 20.0;
        if (isset($pts['_total'])) return round(min(20.0, max(0.0, (float) $pts['_total'] / $bareme * 20)), 2);
        $tot = 0.0;
        foreach ($zones as $z) {
            $v = (float) ($pts[$z['k']] ?? 0);
            if ((float) $z['pts'] > 0) $v = min($v, (float) $z['pts']);   // jamais plus que le barème de l'exercice
            $tot += $v;
        }
        return round(min(20.0, $tot / $bareme * 20), 2);
    }

    /* ── Classes de l'enseignant (salons privés du forum) ──────────────── */
    function ev_cl_dir(): string { $d = ev_dir() . '/classes'; if (!is_dir($d)) @mkdir($d, 0750, true); return $d; }
    function ev_cl_id_ok(string $id): bool { return (bool) preg_match('/^clp_[a-z0-9]{10}$/', $id); }
    function ev_cl_lire(string $id): ?array { return ev_cl_id_ok($id) ? ev_lire(ev_cl_dir() . '/' . $id . '.json') : null; }
    function ev_cl_index(): array {
        $i = ev_lire(ev_cl_dir() . '/_index.json');
        return is_array($i) ? $i + ['codes' => [], 'comptes' => []] : ['codes' => [], 'comptes' => []];
    }
    /** Enregistre une classe et tient l'index (code → classe, compte → classes) à jour. */
    function ev_cl_ecrire(array $cl): bool {
        return (bool) ev_verrou('classes', function () use ($cl) {
            if (!ev_ecrire(ev_cl_dir() . '/' . $cl['id'] . '.json', $cl)) return false;
            $idx = ev_cl_index();
            foreach ($idx['codes'] as $code => $id) { if ($id === $cl['id']) unset($idx['codes'][$code]); }
            if (empty($cl['archivee'])) $idx['codes'][(string) $cl['code']] = $cl['id'];
            foreach ($idx['comptes'] as $a => $ids) {
                $idx['comptes'][$a] = array_values(array_diff((array) $ids, [$cl['id']]));
                if (!$idx['comptes'][$a]) unset($idx['comptes'][$a]);
            }
            foreach (array_unique(array_merge([(string) $cl['proprio']], (array) ($cl['membres'] ?? []))) as $a) {
                $idx['comptes'][$a][] = $cl['id'];
            }
            return ev_ecrire(ev_cl_dir() . '/_index.json', $idx);
        });
    }
    /** Lecture-modification-écriture d'une classe SOUS VERROU : 40 élèves qui la rejoignent ensemble ne s'écrasent pas. */
    function ev_cl_modifier(string $id, callable $fn): ?array {
        return ev_verrou('classes', function () use ($id, $fn) {
            $cl = ev_cl_lire($id);
            if ($cl === null) return null;
            $r = $fn($cl);
            if ($r === false) return $cl;           // rien à changer
            return ev_cl_ecrire($cl) ? $cl : null;
        });
    }
    /**
     * Lecture-modification-écriture d'une copie SOUS VERROU. Sans lui,
     * l'autosauvegarde de l'élève effaçait la photo qu'il venait d'envoyer,
     * et un « noter » simultané perdait les points de l'enseignant.
     * $fn reçoit la copie par référence ; elle renvoie false pour ne rien écrire.
     */
    function ev_copie_modifier(string $jeton, string $cid, callable $fn) {
        if (!ev_jeton_ok($jeton) || !ev_cid_ok($cid)) return null;
        return ev_verrou('ev_' . $jeton . '/c_' . $cid, function () use ($jeton, $cid, $fn) {
            $f = ev_copie_fichier($jeton, $cid);
            $c = ev_lire($f);
            if ($c === null) return null;
            $r = $fn($c);
            if ($r === false) return $c;
            return ev_ecrire($f, $c) ? $c : null;
        });
    }
    function ev_cl_par_code(string $code): ?array {
        $idx = ev_cl_index(); $id = (string) ($idx['codes'][ev_code_norm($code)] ?? '');
        return $id !== '' ? ev_cl_lire($id) : null;
    }
    function ev_cl_du_compte(string $accId): array {
        $idx = ev_cl_index(); $l = [];
        foreach ((array) ($idx['comptes'][$accId] ?? []) as $id) { $c = ev_cl_lire((string) $id); if ($c && empty($c['archivee'])) $l[] = $c; }
        return $l;
    }
    /** Forme « classe virtuelle » attendue par le forum (même structure que _cvDefaultClassrooms). */
    function ev_cl_forum(array $cl): array {
        $k = substr($cl['id'], 4);
        return [
            'id' => $cl['id'], 'nom' => $cl['nom'], 'prive' => true, 'proprio' => $cl['proprio'],
            'proprioNom' => $cl['proprioNom'] ?? '', 'niveau' => $cl['niveau'] ?? '', 'etab' => $cl['etab'] ?? '',
            'couleur' => '#1E499B', 'ico' => '🏫',
            'channels' => [
                ['id' => 'ch_gen_' . $k, 'nom' => 'Général', 'ico' => '💬', 'ordre' => 0],
                ['id' => 'ch_ann_' . $k, 'nom' => 'Annonces', 'ico' => '📢', 'ordre' => 1, 'teacherOnly' => true],
                ['id' => 'ch_eval_' . $k, 'nom' => 'Évaluations', 'ico' => '📝', 'ordre' => 2, 'teacherOnly' => true],
            ],
            'membres' => array_values((array) ($cl['membres'] ?? [])),
        ];
    }
    /** Le compte est-il l'enseignant de cette classe (droits « prof » dans SON salon seulement) ? */
    function ev_cl_est_proprio(string $classroomId, string $accId): bool {
        $cl = ev_cl_lire($classroomId);
        return $cl !== null && (string) $cl['proprio'] === $accId;
    }

    /* ── Messages du forum (écrits par le serveur, préservés par db.php) ── */
    /** Modifie forumPosts sous le même verrou que student_data.php. $fn reçoit la liste par référence. */
    function ev_forum_modifier(callable $fn): bool {
        $f = function_exists('vrt_db_file') ? vrt_db_file() : dirname(__DIR__) . '/data/veritas_db.json';
        if (!is_file($f)) return false;
        $fp = @fopen($f, 'c+');
        if (!$fp || !flock($fp, LOCK_EX)) { if ($fp) fclose($fp); return false; }
        if (function_exists('vrt_db_suivre') && ($fp = vrt_db_suivre($fp, $f)) === false) return false;
        $db = json_decode((string) stream_get_contents($fp), true);
        if (!is_array($db)) { flock($fp, LOCK_UN); fclose($fp); return false; }
        if (!isset($db['forumPosts']) || !is_array($db['forumPosts'])) $db['forumPosts'] = [];
        $fn($db['forumPosts']);
        $db['lastModified'] = (int) round(microtime(true) * 1000);
        $enc = json_encode($db, JSON_UNESCAPED_UNICODE);
        if ($enc === false) { flock($fp, LOCK_UN); fclose($fp); return false; }
        /* Base principale (TOUS les comptes) : une écriture incomplète (disque
           plein) laisserait un JSON coupé. On vérifie, et on remet l'ancien. */
        rewind($fp); $avant = (string) stream_get_contents($fp);
        ftruncate($fp, 0); rewind($fp);
        $ok = fwrite($fp, $enc) === strlen($enc) && fflush($fp);
        if (!$ok) { ftruncate($fp, 0); rewind($fp); fwrite($fp, $avant); fflush($fp); }
        flock($fp, LOCK_UN); fclose($fp);
        return $ok;
    }
    /** Carte d'évaluation : le message ne porte que le jeton ; l'état se lit en direct. */
    function ev_forum_carte(array $ev, array $cl): ?string {
        $k = substr($cl['id'], 4);
        $pid = 'fp' . bin2hex(random_bytes(6));
        $now = time();
        $ok = ev_forum_modifier(function (array &$posts) use ($ev, $cl, $k, $pid, $now) {
            $posts[] = [
                'id' => $pid, 'classroomId' => $cl['id'], 'channelId' => 'ch_eval_' . $k,
                'auteurId' => (string) $ev['proprio'], 'auteurNom' => (string) $ev['proprioNom'], 'auteurType' => 'enseignant',
                'type' => 'evaluation', 'evalJeton' => $ev['jeton'],
                /* Lien aussi en pièce jointe : un app.js ancien (cache) l'affiche déjà. */
                'fichierUrl' => '/e/' . $ev['jeton'], 'fichierNom' => "Ouvrir l'évaluation et composer",
                'titre' => ev_coupe((string) $ev['titre'], 150),
                'contenu' => ((string) ($ev['type'] ?? '') === 'interro' ? 'Interro express : ' : 'Évaluation : ') . $ev['titre'] . ' · ' . $ev['matiere'] . ' · durée ' . $ev['duree'] . ' min. Ouvre la carte pour composer.',
                'date' => date('d/m/Y', $now), 'dateISO' => gmdate('Y-m-d\TH:i:s\Z', $now),
                'likes' => [], 'pinned' => true, 'replies' => [], 'srv' => true, 'srvAt' => $now * 1000,
            ];
        });
        return $ok ? $pid : null;
    }
    /** Réponse du serveur sous la carte (erratum, clôture, moyenne). */
    function ev_forum_repondre(string $postId, string $auteurId, string $auteurNom, string $texte): bool {
        if ($postId === '') return false;
        $now = time();
        return ev_forum_modifier(function (array &$posts) use ($postId, $auteurId, $auteurNom, $texte, $now) {
            foreach ($posts as $i => $p) {
                if (!is_array($p) || (string) ($p['id'] ?? '') !== $postId) continue;
                if (!isset($posts[$i]['replies']) || !is_array($posts[$i]['replies'])) $posts[$i]['replies'] = [];
                $posts[$i]['replies'][] = ['id' => 'r' . bin2hex(random_bytes(5)), 'auteurId' => $auteurId, 'auteurNom' => $auteurNom,
                    'auteurType' => 'enseignant', 'contenu' => ev_coupe($texte, 4000), 'date' => date('d/m/Y', $now),
                    'dateISO' => gmdate('Y-m-d\TH:i:s\Z', $now), 'likes' => [], 'srv' => true, 'srvAt' => $now * 1000];
                break;
            }
        });
    }
    /**
     * Pendant la composition, le fil d'une évaluation est fermé aux élèves : aucune
     * réponse ne doit circuler dans le forum. Appelé par student_data.php avant
     * d'accepter une réponse sous un message.
     */
    function ev_fil_verrouille(array $post): bool {
        if ((string) ($post['type'] ?? '') !== 'evaluation') return false;
        $ev = ev_charger((string) ($post['evalJeton'] ?? ''));
        return $ev !== null && ev_etat($ev) === 'ouverte';
    }
}
