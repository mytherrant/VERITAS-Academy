<?php
require_once __DIR__ . '/_json_boot.php'; // display_errors=0 + purge des parasites avant le JSON (voir _json_boot.php)
/**
 * VÉRITAS Academy — api/db.php
 * © 2024-2026 Jacques Miterand TAKOU (Mythe Errant). Tous droits réservés.
 * Œuvre protégée — Loi camerounaise n° 2000/011 du 19 déc. 2000 + Convention de Berne.
 * Reproduction, distribution, modification interdites sans accord écrit.
 * Contrefaçon : 5-10 ans prison + 500 000 à 10 000 000 FCFA d'amende.
 * Contact : contact@veritas-school.com
 *
 * GET  → renvoie le JSON courant (authentification requise)
 * POST application/json → sauvegarde la DB synchronisée
 *
 * 🔐 SÉCURITÉ v1.2 :
 *   - Authentification Bearer obligatoire (utilise config_sync.php → requireAuth)
 *   - Rate limiting : 60 requêtes par minute par IP
 *   - Audit log des accès suspects
 *   - Validation taille du payload
 */
require_once __DIR__ . '/config_sync.php';

// ── 🔐 Rate limiting simple basé sur IP (file plat, sans Redis) ──
$rateDir = __DIR__ . '/data/_rate/';
if (!is_dir($rateDir)) @mkdir($rateDir, 0750, true);
require_once __DIR__ . '/_sentinel.php';
// v2.0 : plus de X-Forwarded-For — en-tete ecrit par le client, donc
// compteur remis a zero a volonte tant qu'aucun proxy n'est declare.
$ip = vrt_real_ip();
$ip = preg_replace('/[^0-9a-fA-F:.,]/','', $ip);
$ipHash = substr(md5($ip), 0, 16);
$rateFile = $rateDir . 'db_' . $ipHash . '.txt';
$now = time();
$hits = [];
if (file_exists($rateFile)) {
    $hits = array_filter(explode("\n", file_get_contents($rateFile)), function($t) use ($now){
        return $t && ($now - intval($t)) < 60;
    });
}
if (count($hits) >= 60) {
    http_response_code(429);
    echo json_encode(['ok'=>false,'error'=>'Trop de requêtes — réessayez dans 1 minute']);
    // Log l'attaque potentielle
    @file_put_contents(__DIR__.'/data/_security_log.txt',
        date('c').' [RATE_LIMIT] db.php ip='.$ip.' hits='.count($hits)."\n", FILE_APPEND);
    exit;
}
$hits[] = $now;
@file_put_contents($rateFile, implode("\n", $hits));

// ── Headers de sécurité ──
header('Strict-Transport-Security: max-age=31536000; includeSubDomains');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');
header('Referrer-Policy: strict-origin-when-cross-origin');
header('Permissions-Policy: geolocation=(), microphone=(), camera=()');
// 🔄 v1.2.2 : interdire toute mise en cache de la base (sinon LiteSpeed/CDN sert
// une version périmée → les autres appareils ne voient pas les dernières données).
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');
header('X-LiteSpeed-Cache-Control: no-cache, esi=off');
header('Vary: Authorization');
// On a déjà CORS depuis config_sync.php
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }

// ── 🔐 Authentification OBLIGATOIRE (correction faille critique v1.2) ──
requireAuth();

$DATA_DIR = dirname(__DIR__) . '/data';
$DB_FILE  = $DATA_DIR . '/veritas_db.json';
$META_FILE = $DATA_DIR . '/veritas_db.meta.json'; // sidecar léger : {rev, lastModified, size}
if (!is_dir($DATA_DIR)) mkdir($DATA_DIR, 0750, true);
// 🔐 v1.2.1 : garantir la protection du dossier data/ MÊME si le déploiement l'oublie.
//    Sans cela, /data/veritas_db.json serait téléchargeable directement (toute la base, sans token).
if (!is_file($DATA_DIR . '/.htaccess')) {
    @file_put_contents($DATA_DIR . '/.htaccess',
        "# Aucun accès HTTP direct aux données VÉRITAS\nRequire all denied\n<IfModule !mod_authz_core.c>\nOrder deny,allow\nDeny from all\n</IfModule>\n");
}
if (!is_file($DATA_DIR . '/index.php')) {
    @file_put_contents($DATA_DIR . '/index.php', "<?php http_response_code(403); exit;\n");
}

/* GET */
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // ── v1.2.3 ?meta=1 : métadonnées LÉGÈRES (rev/lastModified/size) sans renvoyer
    //    toute la base → le client détecte un conflit avant d'écrire sans télécharger
    //    plusieurs Mo à chaque pré-vérification de sauvegarde. ──
    if (isset($_GET['meta'])) {
        if (is_file($META_FILE)) {
            echo (string) @file_get_contents($META_FILE);
        } elseif (is_file($DB_FILE)) {
            $d = json_decode((string) file_get_contents($DB_FILE), true);
            echo json_encode([
                'rev'          => 0,
                'lastModified' => (is_array($d) && isset($d['lastModified'])) ? $d['lastModified'] : null,
                'size'         => filesize($DB_FILE),
            ]);
        } else {
            echo json_encode(['rev' => 0, 'lastModified' => null, 'size' => 0]);
        }
        exit;
    }
    if (file_exists($DB_FILE)) {
        $c = file_get_contents($DB_FILE);
        json_decode($c);
        echo (json_last_error() === JSON_ERROR_NONE) ? $c : '{}';
    } else { echo '{}'; }
    exit;
}

/* POST ou PUT — écriture de la base.
   🐛 v1.2.3 FIX CRITIQUE : le client pousse en PUT (héritage de la migration
   Firebase→PHP : save(), cloudSaveDB(), _cloudSilentPushDB(), forceFullSync()
   appellent tous _fbFetch(LWS_API.db, {method:'PUT'})). Or db.php ne gérait que
   POST → renvoyait 405 sur chaque PUT → la synchro serveur ne s'écrivait JAMAIS
   (les données ne vivaient qu'en localStorage, perdues au changement d'appareil
   ou au vidage du cache). On accepte désormais les deux verbes.
   Accepter PUT est sans risque : cela ne peut que réparer le chemin PUT, jamais
   casser le chemin POST (filet de secours _backupDBToLWS) ni les lectures GET. */
if ($_SERVER['REQUEST_METHOD'] === 'POST' || $_SERVER['REQUEST_METHOD'] === 'PUT') {
    $raw = file_get_contents('php://input');
    if (!$raw) { http_response_code(400); echo json_encode(['ok'=>false,'error'=>'Corps vide']); exit; }
    if (strlen($raw) > 20*1024*1024) { http_response_code(413); echo json_encode(['ok'=>false,'error'=>'Données > 20 Mo']); exit; }
    $data = json_decode($raw, true);
    if ($data === null) { http_response_code(400); echo json_encode(['ok'=>false,'error'=>'JSON invalide']); exit; }

    /* ── 🩺 SONDE D'ÉCRITURE — « Tester la connexion » doit tester CE chemin ──
       LE 02/09/2026, L'ÉCRAN D'ADMINISTRATION SE CONTREDISAIT. Il affichait
       « Connexion réussie ! Le serveur répond correctement » ET « Plus aucune
       sauvegarde depuis 5 jours ». Les deux étaient vrais : le bouton de test
       faisait un GET sur `files.php` — une LECTURE, sur un AUTRE endpoint —
       pendant que la sauvegarde écrit ici, en PUT. Le test ne pouvait donc pas
       voir la panne qu'on lui demandait de chercher, et il rassurait à tort.
       Déjà vu du 12 au 25/08 : treize jours de saisies dans un seul navigateur,
       derrière une pastille verte.

       Cette sonde emprunte le chemin RÉEL, celui qui échouait : même endpoint,
       même verbe PUT (que l'hébergeur pourrait refuser à lui seul), même
       `requireAuth()`. Elle vérifie en plus que le dossier de données est
       inscriptible — un disque plein ou un droit changé par un dépôt FTP ne se
       voient d'aucune autre façon avant la prochaine sauvegarde.

       Elle ne touche PAS à la base : elle écrit un fichier temporaire de un
       octet, le relit, l'efface. Placée ici, elle passe après l'authentification
       et la validation du JSON, mais avant tout ce qui remplace quoi que ce
       soit — y compris le garde-fou anti-écrasement, qui refuserait ce petit
       corps avec un 409 trompeur. */
    if (!empty($data['__probe'])) {
        $dir = is_dir($DATA_DIR) ? $DATA_DIR : dirname($DB_FILE);
        if (!is_dir($dir)) { @mkdir($dir, 0750, true); }
        $tmp   = $dir . '/.probe_' . bin2hex(random_bytes(4)) . '.tmp';
        $ecrit = @file_put_contents($tmp, '1') === 1 && @file_get_contents($tmp) === '1';
        @unlink($tmp);
        http_response_code($ecrit ? 200 : 500);
        echo json_encode([
            'ok'           => $ecrit,
            'probe'        => true,
            'method'       => (string) ($_SERVER['REQUEST_METHOD'] ?? ''),
            'writable'     => $ecrit,
            'error'        => $ecrit ? null
                : 'Le serveur accepte la requête mais ne peut pas ÉCRIRE dans son dossier de données.',
            'lastModified' => is_file($DB_FILE) ? (int) filemtime($DB_FILE) : 0,
            'bytes'        => is_file($DB_FILE) ? (int) filesize($DB_FILE) : 0,
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }
    // ── 🔐 Détecter et BLOQUER les payloads contenant des mots de passe en clair ──
    if (preg_match('/"pwd"\s*:\s*"(?!S256\$|S256!|S256-|H\$)[^"]{1,40}"/', $raw, $m)) {
        @file_put_contents(__DIR__.'/data/_security_log.txt',
            date('c').' [PLAIN_PWD_REJECTED] db.php ip='.$ip.' pattern='.substr($m[0],0,80)."\n", FILE_APPEND);
        http_response_code(400);
        echo json_encode(['ok'=>false,'error'=>'Mot de passe en clair détecté — refus pour sécurité']);
        exit;
    }

    // ── 🛟 v1.2.3 Garde-fou anti-écrasement catastrophique ──────────────────
    // Empêche qu'un état client vide / à moitié initialisé n'écrase une vraie base.
    // Seuil ultra-conservateur (un payload < 2 Ko remplaçant une base > 50 Ko est
    // forcément un bug : la base par défaut seule pèse déjà bien plus). Aucun
    // risque de faux positif sur une vraie sauvegarde.
    /* ── 🔒 VERROU SUR LA BASE, de la relecture au remplacement ─────────────
       Les règles ci-dessous relisent la base pour garder ce que le serveur y a
       écrit (comptes, forum, quotas), puis la remplacent par rename(). Sans
       verrou, un octroi de paiement, un crédit du Code ami ou un message écrit
       ENTRE la relecture et le rename était effacé ; et qui attendait le verrou
       sur l'ancien fichier écrivait dans un fichier détaché (perdu). Les autres
       écrivains (_auth_lib, compte, plateforme, student_data, evaluer) suivent
       le remplacement par vrt_db_suivre(). Verrou borné : 10 s au plus. */
    /* Windows (poste de travail) : flock y est OBLIGATOIRE, la relecture de la
       base par file_get_contents() échouerait ; et un fichier ouvert ne peut y
       être remplacé. Pas de verrou ici. Linux (production) le tient. */
    /* Pas de base encore (première installation) : rien à protéger, et
       fopen('c+') créerait un fichier vide. */
    $dbVerrou = (PHP_OS_FAMILY === 'Windows' || !is_file($DB_FILE)) ? false : null;
    for ($i = 0; $i < 8 && $dbVerrou === null; $i++) {
        $h = @fopen($DB_FILE, 'c+');
        if (!$h) break;
        $tenu = false;
        for ($j = 0; $j < 100 && !$tenu; $j++) { $tenu = flock($h, LOCK_EX | LOCK_NB); if (!$tenu) usleep(100000); }
        if (!$tenu) { fclose($h); break; }
        clearstatcache(true, $DB_FILE);
        $sa = @fstat($h); $sb = @stat($DB_FILE);
        if ($sa && $sb && $sa['ino'] === $sb['ino'] && $sa['dev'] === $sb['dev']) { $dbVerrou = $h; break; }
        flock($h, LOCK_UN); fclose($h);   // remplacée pendant l'attente : on rouvre
    }
    if ($dbVerrou === null) {
        http_response_code(503); echo json_encode(['ok' => false, 'error' => 'Base occupée — réessayez']); exit;
    }
    /* La base du serveur, lue et décodée UNE fois pour les trois règles de
       conservation : le verrou ne doit couvrir que le strict nécessaire (les
       écritures de l'Atelier attendent derrière lui). */
    $srvCourant = is_file($DB_FILE) ? json_decode((string) @file_get_contents($DB_FILE), true) : null;

    $existsLen = is_file($DB_FILE) ? (int) filesize($DB_FILE) : 0;
    if ($existsLen > 50000 && strlen($raw) < 2000) {
        @file_put_contents(__DIR__ . '/data/_security_log.txt',
            date('c') . ' [TINY_OVERWRITE_BLOCKED] db.php ip=' . $ip
            . ' new=' . strlen($raw) . 'o vs existant=' . $existsLen . "o\n", FILE_APPEND);
        http_response_code(409);
        echo json_encode(['ok' => false, 'error' =>
            'Écriture refusée : données anormalement petites (' . strlen($raw)
            . ' o) face à une base de ' . $existsLen . ' o. Rechargez la page puis réessayez.']);
        exit;
    }

    /* ── 🛟 UN MOT DE PASSE CHANGÉ PAR SON PROPRIÉTAIRE RESTE CHANGÉ (29/12/2026)
       « Mot de passe oublié » (api/compte.php) écrit ici, pas dans le navigateur
       de l'administrateur : sa synchro suivante ramenait l'ancien. `pwdAt`
       tranche ; une copie qui porte déjà ce `pwdAt` garde la main. */
    $mdpGardes = 0;
    foreach (['studentAccounts', 'visitorAccounts'] as $coll) {
        if (!isset($data[$coll]) || !is_array($data[$coll]) || !is_array($srvCourant)) continue;
        $neufs = [];
        foreach ((array) ($srvCourant[$coll] ?? []) as $a) if (is_array($a) && (!empty($a['pwdAt']) || !empty($a['secours'])) && isset($a['user'])) $neufs[strtolower((string) $a['user'])] = $a;
        if (!$neufs) continue;
        foreach ($data[$coll] as $i => $a) {
            $s = is_array($a) ? ($neufs[strtolower((string) ($a['user'] ?? ''))] ?? null) : null;
            if (!$s || (string) ($s['id'] ?? '') !== (string) ($a['id'] ?? '')) continue;
            if ((int) ($a['pwdAt'] ?? 0) < (int) ($s['pwdAt'] ?? 0)) {
                foreach (['pwd', 'pwdAt', 'tokenVer'] as $k) if (isset($s[$k])) $data[$coll][$i][$k] = $s[$k];
                $mdpGardes++;
            }
            if ((int) ($a['secours']['at'] ?? 0) < (int) ($s['secours']['at'] ?? 0)) { $data[$coll][$i]['secours'] = $s['secours']; $mdpGardes++; }   // question secrète
        }
    }
    if ($mdpGardes && ($reMdp = json_encode($data, JSON_UNESCAPED_UNICODE)) !== false) $raw = $reMdp;

    /* ── 🛟 PRÉSERVER LES COMPTES NÉS CÔTÉ SERVEUR ───────────────────────────
       Cet endpoint remplace la base ENTIÈRE par la copie que l'administrateur
       a dans son navigateur. Tant que les comptes ne naissaient que dans des
       navigateurs, cela ne se voyait pas. Depuis api/compte.php, un visiteur
       peut s'inscrire directement sur le serveur — et la première synchro
       admin qui suivait effaçait son compte sans un mot, rouvrant le bug
       qu'on venait de fermer (« Identifiants invalides » à l'Atelier).

       Règle de conservation, volontairement étroite : on ne rattrape QUE les
       comptes marqués `srvCreated` que la copie poussée ne contient pas, et
       seulement s'ils sont nés APRÈS le `lastModified` de cette copie —
       autrement dit ceux que l'administrateur ne pouvait pas connaître quand
       il a chargé sa page. Un compte plus ancien absent de la copie, lui, a
       été VOLONTAIREMENT supprimé depuis l'administration : le ressusciter
       rendrait toute suppression impossible.
       Sans `lastModified` exploitable, on conserve (perdre un inscrit est
       plus grave que garder un compte supprimé une synchro de trop). */
    $preserves = [];
    if (is_file($DB_FILE) && isset($data['visitorAccounts']) && is_array($data['visitorAccounts'])) {
        $srvDb = $srvCourant;
        if (is_array($srvDb) && !empty($srvDb['visitorAccounts']) && is_array($srvDb['visitorAccounts'])) {
            $connus = [];
            foreach ($data['visitorAccounts'] as $a) {
                if (is_array($a) && isset($a['user'])) $connus[strtolower((string) $a['user'])] = true;
            }
            $refLm = (int) ($data['lastModified'] ?? 0);
            foreach ($srvDb['visitorAccounts'] as $a) {
                if (!is_array($a) || !isset($a['user'])) continue;
                if (isset($connus[strtolower((string) $a['user'])])) continue; // déjà dans la copie poussée
                if (empty($a['srvCreated'])) continue;                          // compte ordinaire → absence = suppression
                $ne = (int) ($a['srvAt'] ?? 0);
                if ($refLm > 0 && $ne > 0 && $ne < $refLm) continue;            // l'admin le connaissait, il l'a retiré
                $preserves[] = $a;
            }
        }
    }
    if ($preserves) {
        $data['visitorAccounts'] = array_merge($data['visitorAccounts'], $preserves);
        $reEnc = json_encode($data, JSON_UNESCAPED_UNICODE);
        // Si le ré-encodage échoue, on écrit le payload d'origine : mieux vaut
        // perdre la préservation qu'écrire un JSON tronqué sur la base.
        if ($reEnc !== false) {
            $raw = $reEnc;
            @file_put_contents(__DIR__ . '/data/_access_log.txt',
                date('c') . ' MERGE_KEEP ' . count($preserves)
                . ' compte(s) serveur preserve(s) ip=' . $ip . "\n", FILE_APPEND);
        }
    }

    /* ── 🛟 PRÉSERVER LES MESSAGES DU FORUM ÉCRITS CÔTÉ SERVEUR ──────────────
       Les élèves écrivent dans le forum des classes par api/student_data.php
       (messages et réponses marqués `srv`). La copie de l'administrateur ne
       les contient que s'il a rafraîchi depuis : sans cette règle, sa
       synchro suivante les effaçait tous.
       Même principe que les comptes ci-dessus, mais sans critère de date : le
       `lastModified` poussé est l'heure de l'ENVOI, pas celle du chargement,
       et effacerait donc tout message antérieur. On garde ce que la copie ne
       contient pas, sauf ce que l'administrateur a explicitement supprimé
       (identifiants listés dans `forumDeleted`, écrit par le client admin). */
    if (is_file($DB_FILE) && isset($data['forumPosts']) && is_array($data['forumPosts'])) {
        $srvDb2 = $srvCourant;
        $srvPosts = (is_array($srvDb2) && isset($srvDb2['forumPosts']) && is_array($srvDb2['forumPosts'])) ? $srvDb2['forumPosts'] : [];
        if ($srvPosts) {
            $supprimes = array_flip(array_map('strval', array_merge(
                (array) ($data['forumDeleted'] ?? []), (array) ($srvDb2['forumDeleted'] ?? []))));
            $idx = [];
            foreach ($data['forumPosts'] as $i => $p) { if (is_array($p) && isset($p['id'])) $idx[(string) $p['id']] = $i; }
            $gardes = 0;
            foreach ($srvPosts as $sp) {
                if (!is_array($sp) || !isset($sp['id'])) continue;
                $sid = (string) $sp['id'];
                if (isset($supprimes[$sid])) continue;
                if (!isset($idx[$sid])) {
                    if (!empty($sp['srv'])) { $data['forumPosts'][] = $sp; $gardes++; }
                    continue;
                }
                // Message connu des deux côtés : rattraper les réponses d'élèves
                // absentes de la copie, et réunir les « j'aime ».
                $i = $idx[$sid];
                $reps = (isset($data['forumPosts'][$i]['replies']) && is_array($data['forumPosts'][$i]['replies'])) ? $data['forumPosts'][$i]['replies'] : [];
                $connues = [];
                foreach ($reps as $r) { if (is_array($r) && isset($r['id'])) $connues[(string) $r['id']] = true; }
                foreach ((array) ($sp['replies'] ?? []) as $r) {
                    if (!is_array($r) || !isset($r['id']) || empty($r['srv'])) continue;
                    $rid = (string) $r['id'];
                    if (isset($connues[$rid]) || isset($supprimes[$rid])) continue;
                    $reps[] = $r; $gardes++;
                }
                $data['forumPosts'][$i]['replies'] = $reps;
                $data['forumPosts'][$i]['likes'] = array_values(array_unique(array_merge(
                    (array) ($data['forumPosts'][$i]['likes'] ?? []), (array) ($sp['likes'] ?? []))));
            }
            // Les tombes restent bornées : 2 000 identifiants suffisent largement.
            $data['forumDeleted'] = array_slice(array_values(array_unique(array_keys($supprimes))), -2000);
            $reEnc2 = json_encode($data, JSON_UNESCAPED_UNICODE);
            if ($reEnc2 !== false) {
                $raw = $reEnc2;
                if ($gardes) {
                    @file_put_contents(__DIR__ . '/data/_access_log.txt',
                        date('c') . ' MERGE_KEEP ' . $gardes . ' message(s) forum serveur preserve(s) ip=' . $ip . "\n", FILE_APPEND);
                }
            }
        }
    }

    /* ── 🛟 PRÉSERVER LES COMPTEURS DE L'ATELIER (21/10/2026) ───────────────
       api/plateforme.php décompte les quotas mensuels (épreuves, appels à
       Ambassa, exports) dans `plateforme.quotas` de CETTE base, sous verrou.
       La copie de l'administrateur, elle, date de son dernier chargement : sa
       synchro remettait donc les compteurs à leur valeur d'alors. Constaté en
       production : UNE seule clé restait dans toute la base, à 2 appels, pour
       un compte qui en avait consommé plus de huit dans la journée. Double
       effet — le quota payé repartait de zéro à chaque synchro admin, et
       ia_proxy.php, qui ne reconnaît l'abonné qu'à hauteur des appels déjà
       accordés, ramenait un compte « pro » au palier gratuit (5 par jour).
       Un compteur ne recule pas : pour chaque clé, on garde le mois le plus
       récent et, à mois égal, la plus grande valeur. */
    if (is_file($DB_FILE)) {
        $srvDb3 = $srvCourant;
        $srvQ = (is_array($srvDb3) && isset($srvDb3['plateforme']['quotas']) && is_array($srvDb3['plateforme']['quotas']))
            ? $srvDb3['plateforme']['quotas'] : [];
        if ($srvQ) {
            if (!isset($data['plateforme']) || !is_array($data['plateforme'])) $data['plateforme'] = [];
            $pousses = (isset($data['plateforme']['quotas']) && is_array($data['plateforme']['quotas'])) ? $data['plateforme']['quotas'] : [];
            $rattrapes = 0;
            foreach ($srvQ as $cle => $sq) {
                if (!is_array($sq)) continue;
                $pq = $pousses[$cle] ?? null;
                $mS = (string) ($sq['mois'] ?? ''); $uS = (int) ($sq['utilise'] ?? 0);
                $mP = is_array($pq) ? (string) ($pq['mois'] ?? '') : ''; $uP = is_array($pq) ? (int) ($pq['utilise'] ?? 0) : -1;
                if (!is_array($pq) || strcmp($mS, $mP) > 0 || ($mS === $mP && $uS > $uP)) {
                    $pousses[$cle] = $sq; $rattrapes++;
                }
            }
            $data['plateforme']['quotas'] = $pousses;
            $reEnc3 = json_encode($data, JSON_UNESCAPED_UNICODE);
            if ($reEnc3 !== false) {
                $raw = $reEnc3;
                if ($rattrapes) {
                    @file_put_contents(__DIR__ . '/data/_access_log.txt',
                        date('c') . ' MERGE_KEEP ' . $rattrapes . ' compteur(s) Atelier serveur preserve(s) ip=' . $ip . "\n", FILE_APPEND);
                }
            }
        }
    }

    // ── 💾 v1.2.3 Sauvegarde horodatée AVANT écrasement (rétention 30) ───────
    // La synchro est en « dernière écriture gagne » (le verrou optimiste côté
    // client est inopérant). Cette copie convertit une perte SILENCIEUSE en perte
    // RÉCUPÉRABLE : si un appareil clobber les données d'un autre, la version
    // précédente reste dans data/_backups/ (protégé par data/.htaccess).
    // Lien physique d'abord (instantané : le rename qui suit laisse l'ancien
    // contenu à la sauvegarde seule), copie sinon. Le tri de la rétention se
    // fait APRÈS le relâchement du verrou.
    $bkDir = $DATA_DIR . '/_backups';
    if (is_file($DB_FILE)) {
        if (!is_dir($bkDir)) @mkdir($bkDir, 0750, true);
        $bk = $bkDir . '/veritas_db.' . date('Ymd_His') . '.' . bin2hex(random_bytes(3)) . '.json';
        if (!@link($DB_FILE, $bk)) @copy($DB_FILE, $bk);
    }

    $tmp = $DB_FILE . '.tmp';
    if (file_put_contents($tmp, $raw, LOCK_EX) === false) { http_response_code(500); echo json_encode(['ok'=>false,'error'=>'Écriture impossible']); exit; }
    if (!rename($tmp, $DB_FILE)) { @unlink($tmp); http_response_code(500); echo json_encode(['ok'=>false,'error'=>'Rename échoué']); exit; }
    if ($dbVerrou) { flock($dbVerrou, LOCK_UN); fclose($dbVerrou); }   // les écrivains en attente rouvrent la nouvelle base
    $bks = glob($bkDir . '/veritas_db.*.json');
    if ($bks && count($bks) > 30) {
        sort($bks);
        foreach (array_slice($bks, 0, count($bks) - 30) as $old) { @unlink($old); }
    }
    // ── v1.2.3 Mettre à jour le sidecar de métadonnées (rev monotone + lastModified) ──
    $rev = 0;
    if (is_file($META_FILE)) {
        $mPrev = json_decode((string) @file_get_contents($META_FILE), true);
        if (is_array($mPrev) && isset($mPrev['rev'])) $rev = (int) $mPrev['rev'];
    }
    $rev++;
    @file_put_contents($META_FILE, json_encode([
        'rev'          => $rev,
        'lastModified' => $data['lastModified'] ?? null,
        'size'         => strlen($raw),
        'time'         => time(),
    ]));
    // Log accès succès (rotation à 1000 lignes)
    $logF = __DIR__.'/data/_access_log.txt';
    @file_put_contents($logF, date('c').' SAVE '.round(strlen($raw)/1024).'kb ip='.$ip."\n", FILE_APPEND);
    if (file_exists($logF) && filesize($logF) > 100000) {
        $lines = file($logF);
        @file_put_contents($logF, implode('', array_slice($lines, -500)));
    }
    echo json_encode(['ok'=>true,'rev'=>$rev,'size_ko'=>round(strlen($raw)/1024,1),'lastModified'=>$data['lastModified']??null,'time'=>time()]);
    exit;
}

http_response_code(405); echo json_encode(['ok'=>false,'error'=>'Méthode non autorisée']);
