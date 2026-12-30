<?php
/**
 * api/_auth_lib.php — Brique d'authentification + droits d'accès PARTAGÉE (S3 v1.2.x)
 * © 2024-2026 Jacques Miterand TAKOU (Mythe Errant). Tous droits réservés.
 * Œuvre protégée — Loi camerounaise n° 2000/011 + Convention de Berne.
 * Reproduction interdite sans accord écrit. Contrefaçon : 5-10 ans prison +
 * 500 000 à 10 000 000 FCFA d'amende. contact@veritas-school.com
 *
 * BUT — centraliser la frontière de sécurité réutilisée par student_data.php et
 * content.php :
 *   1. Vérification de mot de passe (S256 hérité du client + bcrypt au repos,
 *      avec signal d'upgrade) — sans dupliquer la logique dans chaque endpoint.
 *   2. Émission/vérification d'un TOKEN par compte (Étape 3) : HMAC signé,
 *      sans stockage serveur (compatible hébergement mutualisé), expirant,
 *      révocable par compte via le champ `tokenVer`.
 *   3. Calcul des DROITS D'ACCÈS au contenu e-learning (Étape 2), réplique
 *      EXACTE de la logique client (union acc.plans + plan.planTags, plus les
 *      surcharges manuelles unlockedFor/blockedFor par contenu).
 *
 * NOTE — ce fichier n'émet AUCUN header et n'écrit AUCUNE sortie : il ne fait
 * que définir des fonctions et charger API_SECRET. Chaque endpoint reste maître
 * de ses propres en-têtes (essentiel pour content.php qui diffuse du binaire).
 *
 * FAIL-CLOSED — si API_SECRET n'est pas défini côté serveur, on génère une
 * valeur aléatoire inconnue : toute vérification de token échouera plutôt que
 * d'accepter un secret connu.
 */

if (!defined('VRT_AUTH_LIB')) {
    define('VRT_AUTH_LIB', '1.0');

    // API_SECRET vit dans api/payment_config.php (gitignoré). Même source que
    // config_sync.php → les tokens restent valides à travers tous les endpoints.
    /* Ce fichier est édité à la main sur le serveur. Le 26/09/2026, une accolade
       en trop (ligne 66, « Unmatched '}' ») y a fait tomber TOUT ce qui le charge —
       le catalogue public compris : la vitrine a masqué la boutique. Une erreur de
       syntaxe est désormais rattrapée et journalisée : on continue SANS les secrets
       (fail-closed juste en dessous), au lieu de rendre un 500 muet partout. */
    if (!defined('VRT_CONFIG_CHARGEE')) {
        define('VRT_CONFIG_CHARGEE', 1);
        try {
            @include_once __DIR__ . '/payment_config.php';
        } catch (\ParseError $e) {
            if (!defined('VRT_CONFIG_CASSEE')) define('VRT_CONFIG_CASSEE', 'ligne ' . $e->getLine() . ' : ' . $e->getMessage());
            @error_log('[VERITAS] payment_config.php illisible — ' . VRT_CONFIG_CASSEE);
        }
    }
    if (!defined('API_SECRET')) {
        define('API_SECRET', bin2hex(random_bytes(32))); // fail-closed
    }

    // 🔐 v1.9.1 — BLOCKLIST DES SECRETS COMPROMIS / PLACEHOLDERS.
    //   « VERITAS-CLOUD-2026-xK9m » a FUITÉ : présent dans l'historique Git public
    //   (cf. AUDIT_VERITAS_v1.2.md « à abandonner ») et jamais réellement remplacé.
    //   Tant qu'un secret connu reste actif, n'importe qui peut (1) lire/écrire toute
    //   la base via db.php et (2) FORGER des tokens de compte (cette lib les signe en
    //   HMAC avec API_SECRET). On neutralise les deux vecteurs : fail-closed.
    if (!function_exists('vrt_secret_is_compromised')) {
        function vrt_secret_is_compromised($s): bool {
            $bad = [
                'VERITAS-CLOUD-2026-xK9m',
                'VERITAS-CLOUD-2026',
                'CHANGEZ_MOI_cle_secrete_veritas_2026',
                'CHANGEZ_MOI',
                'CHANGEZ_MOI_token_admin_long_et_aleatoire',
                'À_REMPLIR_DEPUIS_DEVELOPER_ORANGE',
                'À_REMPLIR_DEPUIS_MOMODEVELOPER',
            ];
            return in_array((string) $s, $bad, true);
        }
    }
    // Clé de SIGNATURE des tokens : si API_SECRET est un secret fuité/placeholder, on
    // bascule sur une clé aléatoire par processus → les tokens deviennent invalides
    // (re-login requis) mais AUCUNE forge n'est possible avec le secret public.
    if (!defined('VRT_HMAC_KEY')) {
        define('VRT_HMAC_KEY', vrt_secret_is_compromised(API_SECRET)
            ? bin2hex(random_bytes(32)) : API_SECRET);
    }

    if (!defined('VRT_TOKEN_TTL')) {
        define('VRT_TOKEN_TTL', 7 * 24 * 3600); // 7 jours
    }

    // Registre des codes de livrets en ligne. Chargé ICI parce que le paiement
    // confirmé (vrt_grant_entitlement) doit pouvoir ÉMETTRE un code : c'est la
    // seule fonction traversée par les quatre passerelles. La bibliothèque
    // n'inclut rien en retour — pas de cycle — et lit VRT_HMAC_KEY à l'appel.
    require_once __DIR__ . '/_livret_lib.php';

    // Remise du code par SMS / WhatsApp. Chargé ici pour la MÊME raison que le
    // registre : c'est le paiement confirmé qui déclenche la remise, et
    // `vrt_grant_entitlement()` est le seul point que les quatre passerelles
    // traversent. Cette bibliothèque n'inclut rien en retour non plus.
    require_once __DIR__ . '/_notify_lib.php';

    // Code ami : remise, commission et versement. Chargé ici pour la même raison
    // que les deux précédentes — la commission naît au paiement confirmé, dans
    // vrt_grant_entitlement_to_file(). N'inclut rien en retour.
    require_once __DIR__ . '/_parrainage_lib.php';

    // Recettes par livre : un registre A PART, que db.php n'ecrase pas.
    // Les parts d'auteur en dependent. Voir _recettes_lib.php.
    require_once __DIR__ . '/_recettes_lib.php';

    // ── Base de données partagée (même fichier que db.php / student_data.php) ──
    function vrt_db_file(): string {
        /* Base de substitution pour les bancs (même point d'entrée que
           public_data.php) : l'octroi « sur fichier » et le Code ami s'éprouvent
           sans jamais écrire dans la base de travail. Non définie en production. */
        if (defined('VRT_DB_FICHIER') && (string) VRT_DB_FICHIER !== '') return (string) VRT_DB_FICHIER;
        return dirname(__DIR__) . '/data/veritas_db.json';
    }

    /**
     * La base est-elle encore CE fichier ? db.php la remplace par rename() :
     * qui attendait le verrou sur l'ancien fichier l'obtient sur un fichier
     * détaché, et tout ce qu'il y écrit se perd sans un mot (octroi payé,
     * crédit du Code ami, inscription, message du forum). Après chaque flock
     * sur la base, on vérifie ; si elle a été remplacée, on rouvre et on
     * reverrouille. Renvoie le handle verrouillé (peut-être un autre), ou
     * false (handle fermé, verrou non obtenu). $nb : verrou borné à 6 s.
     */
    function vrt_db_suivre($fp, string $f, bool $nb = false) {
        /* Windows (poste de travail) : identifiants de fichier peu fiables, et
           db.php n'y verrouille pas ; rien à suivre. */
        if (PHP_OS_FAMILY === 'Windows') return $fp;
        for ($i = 0; $i < 8; $i++) {
            clearstatcache(true, $f);
            $a = @fstat($fp); $b = @stat($f);
            if ($a && $b && $a['ino'] === $b['ino'] && $a['dev'] === $b['dev']) return $fp;
            @flock($fp, LOCK_UN); @fclose($fp);
            $fp = @fopen($f, 'c+');
            if (!$fp) return false;
            $ok = false;
            if ($nb) { for ($j = 0; $j < 60 && !$ok; $j++) { $ok = flock($fp, LOCK_EX | LOCK_NB); if (!$ok) usleep(100000); } }
            else $ok = flock($fp, LOCK_EX);
            if (!$ok) { fclose($fp); return false; }
        }
        @flock($fp, LOCK_UN); @fclose($fp);
        return false;
    }
    function vrt_load_db(): ?array {
        $f = vrt_db_file();
        if (!is_file($f)) return null;
        $db = json_decode((string) file_get_contents($f), true);
        return is_array($db) ? $db : null;
    }

    // ── Recherche d'un compte (élève d'abord, puis visiteur inscrit) ──────────
    // Retourne ['acc'=>..., 'type'=>'eleve'|'visiteur'] ou null.
    function vrt_find_account(array $db, string $login): ?array {
        $lc = strtolower(trim($login));
        if ($lc === '') return null;
        foreach (($db['studentAccounts'] ?? []) as $a) {
            if (isset($a['user']) && strtolower((string) $a['user']) === $lc) {
                return ['acc' => $a, 'type' => 'eleve'];
            }
        }
        foreach (($db['visitorAccounts'] ?? []) as $a) {
            if (isset($a['user']) && strtolower((string) $a['user']) === $lc
                && (($a['statut'] ?? '') !== 'suspendu')) {
                return ['acc' => $a, 'type' => 'visiteur'];
            }
        }
        return null;
    }

    // ── Mots de passe ─────────────────────────────────────────────────────────
    /** Réplique de hashPassword() côté client : 'S256$' + sha256(pwd.'$'.salt.'$2026'). */
    function vrt_hash_s256(string $plain, string $salt): string {
        return 'S256$' . hash('sha256', $plain . '$' . ($salt !== '' ? $salt : 'VERITAS') . '$2026');
    }

    /**
     * Vérifie un mot de passe contre la valeur stockée.
     * Supporte : bcrypt (préféré, au repos), S256 (hérité du client).
     * $needUpgrade passe à true quand l'authentification a réussi mais que le
     * stockage devrait migrer vers bcrypt (compte encore en S256).
     * Comparaison à temps constant. Refuse le clair (jamais accepté ici).
     */
    function vrt_verify_password(string $plain, string $stored, string $userSalt, bool &$needUpgrade = false): bool {
        $needUpgrade = false;
        if ($plain === '' || $stored === '') return false;

        // bcrypt / argon2 (préfixes $2y$, $2a$, $argon2…) → vérification native.
        if (strlen($stored) > 3 && $stored[0] === '$') {
            return password_verify($plain, $stored);
        }
        // S256 hérité → comparer le hash recalculé ; succès ⇒ proposer l'upgrade bcrypt.
        if (strpos($stored, 'S256$') === 0) {
            $ok = hash_equals($stored, vrt_hash_s256($plain, $userSalt));
            if ($ok) $needUpgrade = true;
            return $ok;
        }
        // Tout le reste (clair, H$ XOR faible) refusé côté serveur : l'utilisateur
        // doit d'abord se reconnecter sur un appareil possédant le compte pour
        // s'upgrader en S256 (cf. doLogin/verifyPassword côté client).
        return false;
    }

    /** Produit un hash bcrypt (cost 12) — stockage au repos recommandé. */
    function vrt_hash_bcrypt(string $plain): string {
        return password_hash($plain, PASSWORD_BCRYPT, ['cost' => 12]);
    }

    /**
     * ── LA MIGRATION QUE `needUpgrade` ANNONÇAIT SANS JAMAIS L'EXÉCUTER ───────
     *
     * `vrt_verify_password()` pose `$needUpgrade = true` chaque fois qu'un compte
     * s'authentifie avec une empreinte S256 — c'est-à-dire un simple SHA-256 en
     * UN tour, salé par l'identifiant (public) et poivré par la constante '2026'
     * (publique, elle est dans le source). Six appelants déclaraient la variable
     * et la passaient par référence ; AUCUN ne la lisait. Le drapeau montait, et
     * retombait avec la requête.
     *
     * Conséquence : `vrt_hash_bcrypt()` n'était appelée qu'à la création d'un
     * compte par api/compte.php. Tous les autres comptes — ceux nés dans un
     * navigateur (doRegister hors ligne, _mgrCreate depuis l'administration) et
     * tous les comptes antérieurs — restaient en S256 à vie. Un SHA-256 en un
     * tour se force au rythme de plusieurs milliards d'essais par seconde sur une
     * carte graphique ordinaire : avec le minimum de 6 caractères qu'impose
     * l'inscription, une base qui fuite est une base dont les mots de passe sont
     * lisibles le soir même.
     *
     * On fait donc ce que le code annonçait : à la première connexion réussie,
     * l'empreinte est remplacée par un bcrypt cost 12.
     *
     * Trois précautions, parce qu'écrire la base au moment d'un login n'est pas
     * anodin sur un mutualisé :
     *   · l'écriture n'a lieu QU'UNE FOIS par compte — au second passage le `pwd`
     *     est déjà bcrypt, `vrt_verify_password` ne lève plus le drapeau, et on
     *     ressort avant même d'ouvrir le fichier ;
     *   · elle est fail-soft : verrou indisponible, base illisible, disque plein
     *     → on abandonne en silence. L'authentification, elle, a déjà réussi :
     *     rater la migration ne doit jamais coûter sa connexion à l'utilisateur ;
     *   · on ne réécrit QUE le champ `pwd` du compte concerné, sous `flock`, et on
     *     relit la base à l'intérieur du verrou — jamais la copie que l'appelant
     *     tient en mémoire, qui peut dater de plusieurs secondes.
     *
     * ⚠️ Limite connue, qui n'est pas réparable ici : la synchronisation
     * administrateur pousse la base ENTIÈRE depuis un navigateur (db.php en PUT,
     * « dernière écriture gagne »). Un administrateur dont l'onglet était ouvert
     * avant la migration repoussera son ancienne copie et ramènera le S256. La
     * migration se refera à la connexion suivante — elle n'est donc pas perdue,
     * seulement différée. C'est la même limite que celle documentée pour
     * `srvCreated` dans db.php.
     *
     * @return bool true si l'empreinte a effectivement été remplacée.
     */
    function vrt_upgrade_password_bcrypt(string $login, string $plain): bool {
        if ($login === '' || $plain === '') return false;
        $f = vrt_db_file();
        if (!is_file($f)) return false;

        $fp = @fopen($f, 'c+');
        if (!$fp) return false;
        if (!@flock($fp, LOCK_EX)) { @fclose($fp); return false; }
        if (($fp = vrt_db_suivre($fp, $f)) === false) return false;

        try {
            $db = json_decode((string) stream_get_contents($fp), true);
            if (!is_array($db)) return false;

            $lc = strtolower(trim($login));
            // Mêmes tiroirs que vrt_find_account(), dans le même ordre : si les
            // deux portaient le même identifiant, c'est l'élève qui ouvre la
            // session, donc c'est son empreinte qu'il faut migrer.
            foreach (['studentAccounts', 'visitorAccounts'] as $tiroir) {
                if (!isset($db[$tiroir]) || !is_array($db[$tiroir])) continue;
                foreach ($db[$tiroir] as $i => $a) {
                    if (!is_array($a) || !isset($a['user'])) continue;
                    if (strtolower((string) $a['user']) !== $lc) continue;

                    $stocke = (string) ($a['pwd'] ?? '');
                    // Idempotence : déjà migré (ou jamais en S256) → rien à faire.
                    if (strpos($stocke, 'S256$') !== 0) return false;
                    // On ne migre que sur une preuve : le clair fourni doit bien
                    // correspondre à l'empreinte en place. Sans ce contrôle, un
                    // appelant distrait pourrait remplacer le mot de passe d'un
                    // compte par celui qu'il vient de taper.
                    if (!hash_equals($stocke, vrt_hash_s256($plain, (string) $a['user']))) return false;

                    $db[$tiroir][$i]['pwd'] = vrt_hash_bcrypt($plain);
                    $db['lastModified'] = (int) round(microtime(true) * 1000);
                    $enc = json_encode($db, JSON_UNESCAPED_UNICODE);
                    if ($enc === false) return false;
                    ftruncate($fp, 0); rewind($fp); fwrite($fp, $enc); fflush($fp);
                    @file_put_contents(__DIR__ . '/data/_security_log.txt',
                        date('c') . ' [PWD_UPGRADE_BCRYPT] tiroir=' . $tiroir
                        . ' user=' . substr((string) $a['user'], 0, 40) . "\n", FILE_APPEND);
                    return true;
                }
            }
            return false;
        } finally {
            @flock($fp, LOCK_UN);
            @fclose($fp);
        }
    }

    // ── Tokens par compte (stateless, signés HMAC) ────────────────────────────
    function vrt_b64url_encode(string $s): string {
        return rtrim(strtr(base64_encode($s), '+/', '-_'), '=');
    }
    function vrt_b64url_decode(string $s): string {
        return (string) base64_decode(strtr($s, '-_', '+/'));
    }

    /**
     * Émet un token pour un compte authentifié.
     * Charge utile : user, eid, type, exp, v (version de révocation du compte).
     */
    function vrt_issue_token(array $acc, string $type): string {
        $payload = [
            'u'   => (string) ($acc['user'] ?? ''),
            'eid' => (string) ($acc['eid'] ?? $acc['id'] ?? ''),
            't'   => $type,
            'exp' => time() + VRT_TOKEN_TTL,
            'v'   => (int) ($acc['tokenVer'] ?? 0),
        ];
        $body = vrt_b64url_encode(json_encode($payload, JSON_UNESCAPED_UNICODE));
        $sig  = vrt_b64url_encode(hash_hmac('sha256', $body, VRT_HMAC_KEY, true));
        return $body . '.' . $sig;
    }

    /**
     * Vérifie un token et renvoie le compte FRAIS (rechargé depuis la base) +
     * son type, ou null si invalide/expiré/révoqué.
     * Recharger le compte garantit que les droits (plans) sont à jour et permet
     * la révocation : incrémenter acc.tokenVer invalide tous les tokens émis.
     */
    function vrt_verify_token(string $token, ?array $db = null): ?array {
        $parts = explode('.', $token);
        if (count($parts) !== 2) return null;
        [$body, $sig] = $parts;
        $expected = vrt_b64url_encode(hash_hmac('sha256', $body, VRT_HMAC_KEY, true));
        if (!hash_equals($expected, $sig)) return null;

        $payload = json_decode(vrt_b64url_decode($body), true);
        if (!is_array($payload)) return null;
        if ((int) ($payload['exp'] ?? 0) < time()) return null;

        if ($db === null) $db = vrt_load_db();
        if (!is_array($db)) return null;

        $found = vrt_find_account($db, (string) ($payload['u'] ?? ''));
        if ($found === null) return null;
        // Révocation : la version du token doit correspondre à celle du compte.
        if ((int) ($found['acc']['tokenVer'] ?? 0) !== (int) ($payload['v'] ?? 0)) return null;

        return ['acc' => $found['acc'], 'type' => $found['type'], 'payload' => $payload];
    }

    // ── Droits d'accès au contenu e-learning ──────────────────────────────────
    /**
     * planTags EFFECTIFS d'un compte = union de acc.plans + planTags de chaque
     * plan possédé (réplique exacte de la logique client app.js:7781 / 4670).
     */
    /**
     * Plans EFFECTIVEMENT actifs d'un compte = acc.plans filtrés par expiration.
     * Rend « durée des abonnements » réelle côté serveur (content.php/student_data).
     * Anti faux-refus : un plan présent dans acc.plans SANS aucun abonnement associé
     * est conservé (accordé manuellement par l'admin) ; on ne RETIRE un plan que si
     * un abonnement correspondant existe ET est expiré/annulé/en-attente.
     */
    function vrt_account_active_plans(array $acc, array $db): array {
        $plans = $acc['plans'] ?? [];
        if (!is_array($plans)) return [];
        $abos  = $db['elearning']['abonnements'] ?? [];
        $accId = (string) ($acc['id'] ?? '');
        $now   = (int) round(microtime(true) * 1000);
        $out = [];
        foreach ($plans as $pid) {
            $pid = (string) $pid;
            $found = false; $active = false;
            foreach ($abos as $a) {
                if (!is_array($a)) continue;
                if ((string) ($a['plan'] ?? $a['planId'] ?? '') !== $pid) continue;
                $owner = (string) ($a['accountId'] ?? $a['userId'] ?? '');
                /* Un abonnement SANS propriétaire ne parle de personne.
                   Il en existe : validerAbonnement() écrit accountId:'' dès que la
                   souscription n'est pas faite par un visiteur connecté, et les
                   saisies manuelles de l'administration aussi. Tant qu'on les
                   acceptait comme « l'abonnement de ce compte », UN SEUL
                   orphelin actif rendait l'expiration inopérante pour TOUS les
                   abonnés du même plan : l'abonné expiré et l'abonné annulé
                   recevaient le contenu payant (mesuré : 200 + les octets du
                   fichier). Un abonnement ne vaut que pour son titulaire. */
                // L'orphelin (owner vide) tombe dans le meme filet : il n'est le titulaire de personne.
                if ($accId !== '' && $owner !== $accId) continue;
                $found = true;
                $st = strtolower((string) ($a['statut'] ?? ''));
                $bad = in_array($st, ['expiré', 'expire', 'annulé', 'annule', 'en attente', 'suspendu'], true);
                $end = isset($a['dateFinTs']) ? (int) $a['dateFinTs'] : 0;
                if (!$bad && ($end === 0 || $end > $now)) { $active = true; break; }
            }
            if (!$found || $active) $out[] = $pid; // grandfather si aucun abo, sinon exige actif
        }
        return $out;
    }

    function vrt_effective_plantags(array $acc, array $db): array {
        $plans = vrt_account_active_plans($acc, $db);
        if (!is_array($plans)) $plans = [];
        $defs = $db['elearning']['plans'] ?? [];
        $formules = vrt_plans_catalogue_code();
        $eff = [];
        foreach ($plans as $pid) {
            if (!in_array($pid, $eff, true)) $eff[] = $pid;
            $connu = false;
            foreach ($defs as $pd) {
                if (($pd['id'] ?? null) !== $pid) continue;
                /* Ligne de la base SANS étiquettes (un prix ou une promotion réglés
                   dans « Prix & calculs ») : pour un plan connu du code, ce sont les
                   étiquettes du code qui valent (01/12/2026). Sinon le pack payé
                   n'ouvrait rien. */
                if (empty($pd['planTags']) && isset($formules[$pid])) continue;
                $connu = true;
                if (!empty($pd['planTags']) && is_array($pd['planTags'])) {
                    foreach ($pd['planTags'] as $t) {
                        if (!in_array($t, $eff, true)) $eff[] = $t;
                    }
                }
            }
            /* Une formule payée mais pas encore connue de la base ouvrait son
               seul identifiant — aucun contenu ne le porte : l'abonné payait et
               trouvait tout fermé. On lit alors les étiquettes du repli. */
            if (!$connu && isset($formules[$pid])) {
                foreach ($formules[$pid]['planTags'] as $t) {
                    if (!in_array($t, $eff, true)) $eff[] = $t;
                }
            }
        }
        return $eff;
    }

    /**
     * Le compte $acc a-t-il accès au $contenu ? Réplique exacte du client :
     *   1. bloqué manuellement (blockedFor) → NON
     *   2. débloqué manuellement (unlockedFor) → OUI
     *   3. contenu explicitement gratuit → OUI
     *   4. intersection(planTags effectifs, contenu.plans) non vide → OUI
     *   5. sinon → NON (défaut sécurisé : on ne sert pas un contenu non requis)
     */
    function vrt_account_can_access(array $acc, array $contenu, array $db): bool {
        $accId = (string) ($acc['id'] ?? '');
        $blocked = $contenu['blockedFor'] ?? [];
        if (is_array($blocked) && $accId !== '' && in_array($accId, $blocked, true)) return false;

        $unlocked = $contenu['unlockedFor'] ?? [];
        if (is_array($unlocked) && $accId !== '' && in_array($accId, $unlocked, true)) return true;

        if (!empty($contenu['gratuit']) || !empty($contenu['free'])) return true;

        $req = $contenu['plans'] ?? [];
        if (!is_array($req) || count($req) === 0) return false; // aucun plan requis ⇒ pas servi par défaut
        $eff = vrt_effective_plantags($acc, $db);
        if (count($eff) === 0) return false;
        foreach ($req as $p) {
            if (in_array($p, $eff, true)) return true;
        }
        return false;
    }

    // ── Rate-limit IP par fichier plat (réutilisable) ─────────────────────────
    // 🔐 v2.0 — CETTE FONCTION ÉTAIT LA FAILLE DE FOND.
    // Elle lisait X-Forwarded-For et CF-Connecting-IP AVANT REMOTE_ADDR. Or
    // aucun proxy de confiance n'est devant veritas-school.com (LiteSpeed
    // répond en direct) : ces deux en-têtes sont écrits par le client. Un
    // robot qui les changeait à chaque appel obtenait un compteur neuf à
    // chaque appel — TOUS les rate-limits bâtis dessus (livrets, codes
    // enseignant, dépôts de demandes, quotas IA) étaient contournables par
    // une ligne. On délègue désormais à vrt_real_ip(), qui ne fait confiance
    // qu'à REMOTE_ADDR sauf proxy explicitement déclaré.
    require_once __DIR__ . '/_sentinel.php';
    function vrt_client_ip(): string {
        return vrt_real_ip();
    }
    /** Renvoie true si la limite est DÉPASSÉE (caller doit alors répondre 429). */
    function vrt_rate_exceeded(string $prefix, int $maxPerMin): bool {
        /* ⚠️ CE COMPTEUR DOIT POUVOIR S'ISOLER, SINON LE BANC SE BLOQUE LUI-MÊME.
           Il écrivait toujours dans le VRAI `api/data/_rate/`, quand le
           registre, le catalogue et les données des livrets se surchargent tous
           pour les essais. Or `banc_livret_codes.cjs` consomme une quarantaine
           de requêtes par passage, et la limite est de 40 par minute : deux
           lancements rapprochés — ce qu'on fait précisément en éprouvant une
           correction par mutation — et le second se voyait refuser dès la
           première requête. Le banc annonçait alors « le serveur de test n'a
           pas démarré », ce qui envoie chercher la panne à l'endroit exact où
           elle n'est pas. Un banc intermittent finit par ne plus être lu.
           La CI n'y voyait rien : son runner est neuf à chaque fois.
           En production, la constante n'est pas définie : le chemin ne bouge
           pas d'un pouce. */
        $dir = (defined('VRT_RATE_DIR') ? (string) VRT_RATE_DIR : __DIR__ . '/data/_rate') . '/';
        if (!is_dir($dir)) @mkdir($dir, 0750, true);
        $f = $dir . $prefix . '_' . substr(md5(vrt_client_ip()), 0, 16) . '.txt';
        $now = time();
        $hits = [];
        if (is_file($f)) {
            $hits = array_filter(explode("\n", (string) @file_get_contents($f)), function ($t) use ($now) {
                return $t !== '' && ($now - (int) $t) < 60;
            });
        }
        if (count($hits) >= $maxPerMin) return true;
        $hits[] = $now;
        @file_put_contents($f, implode("\n", $hits));
        return false;
    }

    // ── Octroi d'accès côté SERVEUR (Étape 1) ────────────────────────────────
    // Quand un paiement est CONFIRMÉ par un webhook vérifié, on inscrit l'accès
    // dans la base serveur. Sans cela, l'octroi ne vit que dans le navigateur du
    // client (qui ne peut pas pousser sur db.php) → accès perdu au changement
    // d'appareil et contournable. Réplique serveur de _payAutoActivate (client).
    function vrt_abo_duree_ms($duree): int {
        $d = strtolower(trim((string) $duree));
        if (strpos($d, 'mois') !== false || strpos($d, 'mensuel') !== false) return 30 * 86400000;
        if (strpos($d, 'trimestre') !== false) return 90 * 86400000;
        if (strpos($d, 'semestre') !== false) return 182 * 86400000;
        return 365 * 86400000; // « année scolaire », annuel, ou défaut
    }
    function vrt_dec_stock(array &$db, string $bookId): void {
        if ($bookId === '' || !isset($db['books']) || !is_array($db['books'])) return;
        foreach ($db['books'] as &$b) {
            if (is_array($b) && (string) ($b['id'] ?? '') === $bookId) {
                if (isset($b['stock']) && (int) $b['stock'] > 0) { $b['stock'] = (int) $b['stock'] - 1; $b['vendu'] = (int) ($b['vendu'] ?? 0) + 1; }
                break;
            }
        }
        unset($b);
    }

    /* ══════════════════════════════════════════════════════════════════════
       PRIX DE RÉFÉRENCE — ce que l'objet vendu coûte VRAIMENT, d'après la base.

       ⚠️ Le trou que cela ferme est le plus coûteux de toute la chaîne d'argent.
       `?action=init` reçoit `montant`, `intent` et `targetId` du NAVIGATEUR, et
       le jeton public d'initiation est servi à tous par `?action=config` (il le
       doit : sans lui, personne ne peut payer). Jusqu'ici l'octroi ne confrontait
       le montant qu'à... lui-même : `camerpayApplyVerified` vérifie que la somme
       encaissée par l'opérateur égale la somme DÉCLARÉE, jamais le tarif. Une
       requête forgée à 100 FCFA (le minimum CamerPay) sur l'abonnement annuel
       passait donc toute la chaîne — paiement réel, signature HMAC valide,
       montant « vérifié » — et ouvrait l'accès complet. Aucune alerte : le
       paiement RÉUSSIT.

       Le prix est cherché dans la base partagée, jamais dans la requête.
       null = tarif indéterminable (produit libre, panier, cagnotte, objet absent
       du catalogue) : on n'invente pas un prix, on journalise et on laisse
       passer — refuser sur une ignorance ferait payer le client pour un trou de
       nos données, exactement le mal qu'on soigne.
       ══════════════════════════════════════════════════════════════════════ */
    /**
     * LE CATALOGUE DES LIVRES NUMÉRIQUES, LU UNE SEULE FOIS ET AU MÊME ENDROIT.
     *
     * catalogue_livres.json est déposé à la racine du site par la CI : c'est la
     * source qui met un livre en vitrine. Mais le SERVEUR ne connaissait les
     * livres que par sa base, laquelle ne les apprend qu'à la première synchro
     * d'un administrateur. Deux chemins en dépendaient sans le dire :
     *   · le contrôle de prix (vrt_prix_catalogue) — sans référence, il
     *     acceptait n'importe quel montant ;
     *   · le lecteur sécurisé (secure_pdf.php) — il répondait « Document
     *     introuvable » sur un livre pourtant en vente.
     * Le 25/08/2026, la synchro était cassée depuis onze jours : la fenêtre ne
     * se refermait pas d'elle-même.
     *
     * Un seul lecteur pour les deux, afin qu'ils ne puissent pas diverger.
     * La base reste PRIORITAIRE partout : ce catalogue n'est qu'un repli.
     *
     * @return array<string,array>  fiches indexées par id
     */
    function vrt_catalogue_livres(): array {
        /* Le cache est indexé PAR FICHIER, pas global. Un cache global se
           remplit au premier appel et ne se relit jamais : une substitution
           déclarée après coup (VRT_CATALOGUE_LIVRES, ci-dessous) restait sans
           effet, et le banc mesurait le catalogue de production en croyant
           mesurer le sien. En production il n'y a qu'un chemin possible : le
           comportement et le coût sont identiques. */
        static $cache = [];

        $fiches = [];
        /* Catalogue de substitution pour les bancs, sur le modèle de
           VRT_DB_FICHIER, VRT_BOOKS_DIR et VRT_LIVRET_DONNEES. Sans ce point
           d'entrée, un banc qui veut éprouver la règle « chaque livre reçoit
           SON tarif » n'a que deux mauvaises options : se servir du catalogue
           réel — et rougir le jour où son contenu change, ce qui est arrivé le
           06/09 quand les neuf cahiers d'œuvre l'ont quitté — ou écrire dans
           le fichier de production le temps d'un test. Non définie (donc en
           production), cette constante ne change rien. */
        $f = (defined('VRT_CATALOGUE_LIVRES') && is_file((string) VRT_CATALOGUE_LIVRES))
           ? (string) VRT_CATALOGUE_LIVRES
           : dirname(__DIR__) . '/catalogue_livres.json';
        /* La lecture du cache vient APRÈS le calcul du chemin — c'est tout
           l'intérêt de l'indexer par fichier — mais elle doit bien avoir lieu :
           écrite sans être lue, elle laissait relire le JSON à chaque appel,
           soit une lecture disque par livre affiché en devanture. */
        if (isset($cache[$f])) return $cache[$f];
        if (is_file($f)) {
            $j = json_decode((string) @file_get_contents($f), true);
            if (is_array($j) && isset($j['livres']) && is_array($j['livres'])) {
                foreach ($j['livres'] as $l) {
                    if (is_array($l) && isset($l['id']) && $l['id'] !== '') {
                        $fiches[(string) $l['id']] = $l;
                    }
                }
            }
        }
        $cache[$f] = $fiches;
        return $fiches;
    }

    /** Une fiche du catalogue, ou null si l'identifiant est inconnu. */
    function vrt_catalogue_livre(string $id): ?array {
        $c = vrt_catalogue_livres();
        return isset($c[$id]) ? $c[$id] : null;
    }

    /** Le contenu de ce livre est-il RÉELLEMENT sur le serveur ?
     *
     *  Publier une fiche et téléverser les 29 Mo de pages sont deux gestes
     *  distincts : la fiche part par la CI (catalogue_livres.json), les pages
     *  par FTP, à la main. Entre les deux, le livre est en vitrine, tarifé,
     *  achetable — et le lecteur répond « Document non encore préparé ».
     *
     *  Ce n'est pas une hypothèse : mesuré en production le 26/08/2026 sur
     *  « Le Tube digestif », `?meta=1` rendait `prepared:false` pendant que la
     *  boutique le vendait 1 000 F. Un client aurait payé pour rien.
     *
     *  Même règle de lecture que api/secure_pdf.php — on CONSTATE les fichiers,
     *  on ne se fie pas à un drapeau du catalogue qu'un oubli laisserait à vrai.
     */
    /**
     * Les tarifs réglés en base, et RIEN d'autre.
     *
     * Le catalogue public doit annoncer le prix que le serveur va réellement
     * exiger : sinon le tunnel d'achat envoie un montant, l'octroi en attend
     * un autre, et chaque vente légitime est refusée pour sous-paiement — sans
     * que l'acheteur, qui a payé, en soit informé autrement que par un silence.
     *
     * Charger la base entière pour trois nombres serait absurde à chaque
     * affichage de boutique : le résultat est mis en cache pour la durée de la
     * requête, et l'absence de base n'est pas une erreur (les valeurs par
     * défaut du code font foi, exactement comme dans vrt_livret_prix).
     */
    function vrt_tarifs_lire(): array {
        static $cache = null;
        if ($cache !== null) return $cache;
        $cache = [];
        $f = vrt_db_file();
        if (is_file($f)) {
            $d = json_decode((string) @file_get_contents($f), true);
            if (is_array($d) && isset($d['tarifs']) && is_array($d['tarifs'])) {
                $cache = ['tarifs' => $d['tarifs']];
            }
        }
        return $cache;
    }

    /** Le dossier des livres protégés. Surchargeable pour que les bancs
     *  puissent fabriquer des livres tronqués sans toucher aux vrais. */
    function vrt_livre_dossier(): string {
        return defined('VRT_BOOKS_DIR')
            ? rtrim((string) VRT_BOOKS_DIR, '/\\')
            : dirname(__DIR__) . '/uploads/protected/books';
    }

    /** Combien de pages sont RÉELLEMENT sur le disque. 0 si le livre est absent. */
    function vrt_livre_pages_reelles(string $bookId): int {
        $id = preg_replace('/[^a-zA-Z0-9_-]/', '', $bookId);
        if ($id === '') return 0;
        $dir = vrt_livre_dossier() . '/' . $id;
        if (!is_dir($dir)) return 0;
        return count(glob($dir . '/p*.jpg') ?: []);
    }

    /**
     * Le serveur peut-il LIVRER ce livre en entier ?
     *
     * ⚠️ CETTE FONCTION SE CONTENTAIT D'UNE SEULE PAGE. C'est la même erreur
     * que `is_file()` sur les cahiers, et elle a le même prix : le 01/09/2026,
     * un cahier tronqué à l'envoi FTP s'est vendu, livré, et affiché vide sous
     * le filigrane de son acheteur. Les cahiers ont reçu leur garde — le
     * catalogue lit désormais les BORNES du fichier — les livres, non.
     *
     * Un livre se dépose par FTP, hors dépôt Git : ni la CI, ni `git`, ni
     * aucun banc ne voit ce dossier. Un transfert coupé à la douzième page
     * laisse 12 fichiers qu'`is_dir()` et `count() > 0` déclarent parfaits, et
     * le lecteur annonce alors 144 pages qu'il n'a pas.
     *
     * $attendu = le nombre annoncé au catalogue. Quand il est connu, on le
     * CONFRONTE au disque. Quand il ne l'est pas, on ne peut rien comparer et
     * on sert — refuser sur une ignorance ferait payer le client pour un trou
     * de nos données.
     *
     * Plus de pages qu'annoncé ne bloque rien : une page de garde ajoutée au
     * tirage n'est pas une avarie.
     */
    function vrt_livre_prepare(string $bookId, int $attendu = 0): bool {
        $id = preg_replace('/[^a-zA-Z0-9_-]/', '', $bookId);
        if ($id === '') return false;
        $base = vrt_livre_dossier();
        $dir  = $base . '/' . $id;
        $pages = vrt_livre_pages_reelles($id);
        if ($pages > 0) return ($attendu <= 0) || ($pages >= $attendu);
        // Repli : un PDF entier rendu à la volée, si Imagick est présent.
        if (is_file($base . '/' . $id . '.pdf') && class_exists('Imagick')) return true;
        // Livre en mode texte seul (EPUB préparé hors ligne).
        if (is_dir($dir . '/epub') && count(glob($dir . '/epub/*') ?: []) > 0) return true;
        return false;
    }

    /* ══════════════════════════════════════════════════════════════════════
       FORMULES ÉLÈVE & FAMILLE — grille arrêtée par Jacques le 13/09/2026.

       Au mois : Starter 1 200 · Pro 1 600 · Élite 2 000 · Famille 6 000 F
       (grille du 12/11/2026 : trois paliers plus serrés, l'ancien Pro à 2 400 F
       faisait fuir). À l'année : Starter 10 000 · Pro 13 500 · Élite 16 500 · Famille 50 000 F,
       soit un peu plus de huit mois pour douze (clé `an`) ; sans `an`, l'année
       vaut dix mois. Le prix « ancien », barré sur les cartes, est celui de douze mois payés un à un.

       Pourquoi ce catalogue vit dans le CODE et pas seulement dans la base :
       l'accueil annonçait Starter / Pro / Élite depuis la refonte d'août, et
       aucune de ces formules n'existait au catalogue. Leurs boutons tournaient
       en rond sur la page des tarifs ; et si un paiement était parti, le
       serveur aurait répondu « abonnement inconnu au catalogue ». Or la base
       n'apprend un plan qu'à la synchronisation d'un administrateur — cassée
       plusieurs fois cette année. Une offre en vitrine doit être vendable dès
       le déploiement.

       La base reste PRIORITAIRE : un tarif réglé par l'administration dans
       DB.elearning.plans (même identifiant) l'emporte partout — prix, durée,
       étiquettes. Ces valeurs ne sont qu'un repli.

       `planTags` : les étiquettes que portent les contenus existants
       (plan1 examen, plan2 intermédiaire, plan4 tout inclus, plan5 technique,
       plan6 GCE). Les formules se distinguent par le VOLUME (tuteur IA, labos,
       classes virtuelles), pas en retirant des cours à qui paie.
       ══════════════════════════════════════════════════════════════════════ */
    function vrt_plans_formules(): array {
        $eleve   = ['plan1', 'plan2', 'plan5', 'plan6'];
        $complet = ['plan1', 'plan2', 'plan4', 'plan5', 'plan6'];
        $f = [
            'starter' => ['nom' => 'STARTER', 'public' => 'eleve', 'mois' => 1200, 'an' => 10000, 'cible' => 'Élève · 6ᵉ → Tˡᵉ', 'tags' => $eleve,
                          'avantages' => ['Toutes les leçons de 1 classe', 'Épreuves, annales et examens blancs chronométrés', '5 questions par jour au tuteur IA', '10 fiches PDF par semaine', '2 labos premium à l’essai par semaine']],
            'pro'     => ['nom' => 'PRO', 'public' => 'eleve', 'mois' => 1600, 'an' => 13500, 'cible' => 'Année d’examen · 3ᵉ, 1ʳᵉ, Tˡᵉ', 'tags' => $eleve, 'populaire' => true,
                          'avantages' => ['Tout Starter', '30 questions par jour au tuteur IA', '20 fiches PDF par semaine', 'Tous les labos virtuels premium', 'Bulletins blancs : copies notées sur 20 par le tuteur', 'Corrections de copies photographiées : 15 par jour']],
            'elite'   => ['nom' => 'ÉLITE', 'public' => 'eleve', 'mois' => 2000, 'an' => 16500, 'cible' => 'Accompagnement complet', 'tags' => $complet,
                          'avantages' => ['Tout Pro', '2 classes : la sienne + celle d’avant pour revoir les bases', '100 questions par jour au tuteur IA', '40 fiches PDF par semaine', 'Classes virtuelles en direct avec un enseignant', 'Entretien d’orientation sur rendez-vous']],
            'famille' => ['nom' => 'FAMILLE', 'public' => 'parent', 'mois' => 6000, 'an' => 50000, 'cible' => 'Jusqu’à 4 enfants', 'tags' => $complet, 'enfantsMax' => 4,
                          'avantages' => ['Jusqu’à 4 enfants sur un seul paiement', 'Chaque enfant au niveau Élite, dans sa classe', 'Classes virtuelles en direct et bulletins blancs', '40 fiches PDF par semaine et par enfant', 'Suivi parent : notes, absences, progression']],
            /* FORMULES ENSEIGNANT PAR MATIÈRE (08/12/2026, décision de Jacques :
               « le prof d'allemand n'a aucun intérêt pour les leçons de maths »).
               Une formule ouvre une ou deux MATIÈRES dans TOUTES les classes,
               de la 6ᵉ à la Tˡᵉ. La matière se fixe à la première leçon ou
               épreuve ouverte (vrt_matieres_compte, vrt_lecon_couverte).
               Regroupements : histoire-géographie + ECM, physique + chimie
               (PCT), français entier ; « Sciences » s'ouvre à PCT comme à SVT.
               Prof 3 / Prof 6 CLASSES (12/11/2026) quittent la vente
               (enVente false) et restent valables pour leurs abonnés jusqu'à
               échéance. Distinctes des plans de l'Atelier de français. */
            'profmat1'=> ['nom' => 'PROF 1 MATIÈRE', 'public' => 'enseignant', 'mois' => 2000, 'an' => 15000, 'cible' => 'Enseignant · une matière', 'tags' => $complet, 'populaire' => true,
                          'avantages' => ['Toutes les leçons de votre matière, de la 6ᵉ à la Tˡᵉ', 'Épreuves, annales et examens blancs de la matière à projeter', 'Évaluations par lien : 10 par mois', '40 fiches PDF par semaine', '40 questions par jour au tuteur IA']],
            'profmat2'=> ['nom' => 'PROF 2 MATIÈRES', 'public' => 'enseignant', 'mois' => 2500, 'an' => 20000, 'cible' => 'Enseignant bivalent', 'tags' => $complet,
                          'avantages' => ['Toutes les leçons de 2 matières (maths et PCT, PCT et SVT…), de la 6ᵉ à la Tˡᵉ', 'Épreuves, annales et examens blancs des deux matières', 'Évaluations par lien : 25 par mois', '60 fiches PDF par semaine', '80 questions par jour au tuteur IA']],
            'proftout'=> ['nom' => 'PROF TOUTES MATIÈRES', 'public' => 'enseignant', 'mois' => 6000, 'an' => 50000, 'cible' => 'Direction, animateur pédagogique', 'tags' => $complet,
                          'avantages' => ['Toutes les matières et toutes les classes, de la 6ᵉ à la Tˡᵉ', 'Évaluations par lien sans limite', '120 fiches PDF par semaine', '150 questions par jour au tuteur IA', 'Tous les labos virtuels premium']],
            'prof3'   => ['nom' => 'PROF 3 CLASSES', 'public' => 'enseignant', 'mois' => 2500, 'an' => 21000, 'cible' => 'Enseignant · 3 classes', 'tags' => $complet, 'enVente' => false,
                          'avantages' => ['Toutes les leçons de 3 classes au choix', '40 fiches PDF par semaine', '40 questions par jour au tuteur IA', 'Tous les labos virtuels premium', 'Épreuves, annales et examens blancs à projeter']],
            'prof6'   => ['nom' => 'PROF 6 CLASSES', 'public' => 'enseignant', 'mois' => 4000, 'an' => 33500, 'cible' => 'Enseignant · 6 classes', 'tags' => $complet, 'enVente' => false,
                          'avantages' => ['Toutes les leçons de 6 classes au choix', '60 fiches PDF par semaine', '80 questions par jour au tuteur IA', 'Tous les labos virtuels premium', 'Épreuves, annales et examens blancs à projeter']],
        ];
        $out = [];
        foreach ($f as $g => $d) {
            foreach (['m' => 'mensuel', 'a' => 'annuel'] as $v => $duree) {
                $id = 'abo_' . $g . '_' . $v;
                $annuel = ($v === 'a');
                $out[$id] = [
                    'id'        => $id,
                    'groupe'    => $g,
                    'variante'  => $annuel ? 'an' : 'mois',
                    'nom'       => $d['nom'] . ($annuel ? ' — ANNÉE' : ''),
                    'public'    => $d['public'],
                    'cible'     => $d['cible'],
                    'prix'      => $annuel ? (int) ($d['an'] ?? $d['mois'] * 10) : $d['mois'],
                    'ancien'    => $annuel ? $d['mois'] * 12 : 0,
                    'duree'     => $duree,
                    'planTags'  => $d['tags'],
                    'avantages' => $d['avantages'],
                    'populaire' => !empty($d['populaire']),
                    'enfantsMax'=> (int) ($d['enfantsMax'] ?? 0),
                    'formule'   => true,
                    'grille'    => VRT_GRILLE_FORMULES,
                ];
                if (isset($d['enVente'])) $out[$id]['enVente'] = (bool) $d['enVente'];
            }
        }
        return $out;
    }

    /* ══════════════════════════════════════════════════════════════════════
       PACKS PAR PÉRIODE (01/12/2026) — décision de Jacques.
       Une formule au mois laissait attendre le dernier mois pour s'abonner et
       tout lire. Les élèves achètent désormais la PÉRIODE :
         · pack_seq1 … pack_seq6   : les leçons d'une séquence (1 500 F) ;
         · pack_trim1 … pack_trim3 : les deux séquences d'un trimestre (3 000 F) ;
         · pack_examen             : révisions de toute l'année (fiches de
           révision, exercices et quiz de chaque leçon, sans le cours entier),
           épreuves traitées et examens blancs (5 000 F).
       Valables jusqu'à la fin de l'année scolaire (31 juillet). Une classe.
       La séquence d'une leçon vient de api/_lecons_sequences.php (généré par
       tools/lecons_sequences.cjs). Miroir client : _packsDefaut() (app.js).
       Prix, mise en vente et promotions réglables dans « Prix & calculs » :
       une ligne de DB.elearning.plans au même identifiant l'emporte.
       ══════════════════════════════════════════════════════════════════════ */
    function vrt_plans_packs(): array {
        $tags = ['plan1', 'plan2', 'plan5', 'plan6'];
        $out = [];
        $ajout = function (string $id, string $type, int $n, string $nom, int $prix, array $seqs, string $cible, array $av) use (&$out, $tags) {
            $out[$id] = [
                'id' => $id, 'groupe' => 'pack_' . $type, 'variante' => 'pack', 'nom' => $nom,
                'public' => 'eleve', 'cible' => $cible, 'prix' => $prix, 'ancien' => 0,
                'duree' => 'fin_annee_scolaire', 'planTags' => $tags, 'avantages' => $av,
                'populaire' => $type === 'trim', 'enfantsMax' => 0, 'formule' => true, 'pack' => true,
                'packType' => $type, 'packN' => $n, 'sequences' => $seqs, 'grille' => VRT_GRILLE_FORMULES,
            ];
        };
        for ($s = 1; $s <= 6; $s++) {
            $ajout('pack_seq' . $s, 'seq', $s, 'PACK SÉQUENCE ' . $s, 1500, [$s], 'Élève · 1 classe · séquence ' . $s,
                ['Toutes les leçons de la séquence ' . $s . ' dans ta classe', 'Les labos 3D et les scènes vivantes de ces leçons',
                 'Exercices, quiz et fiches de révision de ces leçons',
                 '5 questions par jour au tuteur IA', 'Valable jusqu’à la fin de l’année scolaire']);
        }
        $nomT = [1 => '1ᵉʳ', 2 => '2ᵉ', 3 => '3ᵉ'];
        for ($t = 1; $t <= 3; $t++) {
            $ajout('pack_trim' . $t, 'trim', $t, 'PACK ' . ($t === 1 ? '1ER' : $t . 'E') . ' TRIMESTRE', 3000, [2 * $t - 1, 2 * $t],
                'Élève · 1 classe · ' . $nomT[$t] . ' trimestre',
                ['Les séquences ' . (2 * $t - 1) . ' et ' . (2 * $t) . ' : toutes les leçons du ' . $nomT[$t] . ' trimestre',
                 'Les labos 3D et les scènes vivantes de ces leçons',
                 'Exercices, quiz et fiches de révision de ces leçons', '3 examens blancs du trimestre',
                 '5 questions par jour au tuteur IA', 'Valable jusqu’à la fin de l’année scolaire']);
        }
        $ajout('pack_examen', 'examen', 0, 'PACK SPÉCIAL EXAMEN', 5000, [], 'Classes d’examen · 3ᵉ, 1ʳᵉ, Tˡᵉ',
            ['Révisions de toute l’année : fiches, exercices et quiz de chaque leçon', 'Tous les labos 3D et les scènes vivantes de ta classe',
             'Épreuves traitées et annales corrigées',
             'Les examens blancs des trois trimestres, chronométrés', 'Bulletins blancs : copies notées sur 20 par le tuteur',
             '30 questions par jour au tuteur IA', 'Valable jusqu’à la fin de l’année scolaire']);
        return $out;
    }

    /** Formules au mois/à l'année ET packs : tout ce que le code sait vendre sans la base. */
    function vrt_plans_catalogue_code(): array {
        return vrt_plans_formules() + vrt_plans_packs();
    }

    /** Les formules ÉLÈVE au mois/à l'année, retirées de la vente par les packs (01/12/2026). */
    function vrt_formule_eleve_retiree(string $id): bool {
        return (bool) preg_match('/^abo_(starter|pro|elite|famille)_[ma]$/', $id);
    }

    /** Fin de l'année scolaire en cours (31 juillet, 23 h 59, heure du Cameroun), en millisecondes. */
    function vrt_fin_annee_scolaire_ms(?int $maintenant = null): int {
        $t = $maintenant ?? time();
        $tz = new DateTimeZone('Africa/Douala');
        $an = (int) (new DateTime('@' . $t))->setTimezone($tz)->format('Y');
        $fin = new DateTime($an . '-07-31 23:59:59', $tz);
        if ($fin->getTimestamp() < $t) $fin = new DateTime(($an + 1) . '-07-31 23:59:59', $tz);
        return $fin->getTimestamp() * 1000;
    }

    /**
     * PRIX EFFECTIF d'un plan : son prix, ou le prix de PROMOTION si une
     * promotion est en cours. Deux sources, la plus basse l'emporte :
     *   · sur la ligne du plan : promoPrix (FCFA) ou promoPct (%), promoDebut,
     *     promoFin ('AAAA-MM-JJ', inclus, heure du Cameroun), promoLibelle ;
     *   · les SOLDES sur tous les packs : DB.tarifs.soldesPacks {pct, debut, fin, libelle}.
     * $grace (secondes) prolonge la fin : un paiement lancé au prix affiché et
     * confirmé après minuit n'est pas refusé (même règle que les livrets).
     * Rend ['prix'=>int, 'base'=>int, 'libelle'=>string, 'fin'=>string].
     */
    function vrt_plan_prix_effectif(array $plan, array $db, int $grace = 0, ?int $maintenant = null): array {
        $base = (int) ($plan['prix'] ?? 0);
        $out = ['prix' => $base, 'base' => $base, 'libelle' => '', 'fin' => ''];
        if ($base <= 0) return $out;
        $t = $maintenant ?? time();
        $tz = new DateTimeZone('Africa/Douala');
        /* Date réelle exigée (checkdate) : « 2026-13-45 », saisi à la main en base,
           ferait lever DateTime et renverrait une erreur 500 sur la vente et sur la
           liste publique des plans (relecture du 01/12/2026). Date invalide = promo inactive. */
        $jour = function ($v, string $h) use ($tz): ?int {
            if (!is_string($v) || !preg_match('/^(\d{4})-(\d{2})-(\d{2})$/', $v, $m) || !checkdate((int) $m[2], (int) $m[3], (int) $m[1])) return null;
            try { return (new DateTime($v . ' ' . $h, $tz))->getTimestamp(); } catch (\Throwable $e) { return null; }
        };
        $enCours = function ($debut, $fin) use ($t, $grace, $jour): bool {
            if (is_string($debut) && $debut !== '' && $jour($debut, '00:00:00') === null) return false;
            if (is_string($fin) && $fin !== '' && $jour($fin, '23:59:59') === null) return false;
            $d = $jour($debut, '00:00:00'); if ($d !== null && $d > $t) return false;
            $f = $jour($fin, '23:59:59');   if ($f !== null && $f + $grace < $t) return false;
            return true;
        };
        $prop = function (int $prix, string $lib, string $fin) use (&$out, $base) {
            /* Une promotion ne descend jamais sous 50 % du prix ni à 0 : une faute de frappe ne donne pas l'abonnement. */
            $prix = max((int) ceil($base / 2), $prix);
            if ($prix > 0 && $prix < $out['prix']) $out = ['prix' => $prix, 'base' => $base, 'libelle' => $lib, 'fin' => $fin];
        };
        $lib = function ($v, string $def): string {
            $s = is_string($v) ? trim($v) : '';
            return $s !== '' ? (function_exists('mb_substr') ? mb_substr($s, 0, 60) : substr($s, 0, 60)) : $def;
        };
        if ($enCours($plan['promoDebut'] ?? null, $plan['promoFin'] ?? null)) {
            $pp = (int) ($plan['promoPrix'] ?? 0);
            $pc = (float) ($plan['promoPct'] ?? 0);
            if ($pp > 0) $prop($pp, $lib($plan['promoLibelle'] ?? '', 'Promotion'), (string) ($plan['promoFin'] ?? ''));
            elseif ($pc > 0 && $pc <= 50) $prop((int) round($base * (100 - $pc) / 100), $lib($plan['promoLibelle'] ?? '', 'Promotion'), (string) ($plan['promoFin'] ?? ''));
        }
        $so = $db['tarifs']['soldesPacks'] ?? null;
        if (!empty($plan['pack']) && is_array($so) && !empty($so['actif']) && $enCours($so['debut'] ?? null, $so['fin'] ?? null)) {
            $pc = (float) ($so['pct'] ?? 0);
            if ($pc > 0 && $pc <= 50) $prop((int) round($base * (100 - $pc) / 100), $lib($so['libelle'] ?? '', 'Soldes'), (string) ($so['fin'] ?? ''));
        }
        return $out;
    }

    /**
     * SÉQUENCES qu'un compte peut lire (01/12/2026).
     * ['toutes' => bool, 'seq' => [1..6], 'revision' => bool]
     *   toutes   : une formule « au temps » (Starter, Pro, enseignant…) encore
     *              active, ou un compte de l'équipe : aucune restriction de période ;
     *   seq      : les séquences achetées (packs séquence et trimestre) ;
     *   revision : le pack examen — toute l'année en mode RÉVISION.
     */
    function vrt_sequences_compte(array $acc, array $db): array {
        $out = ['toutes' => false, 'seq' => [], 'revision' => false];
        $packs = vrt_plans_packs();
        foreach (vrt_account_active_plans($acc, $db) as $pid) {
            $pid = (string) $pid;
            if (isset($packs[$pid])) {
                if ($packs[$pid]['packType'] === 'examen') $out['revision'] = true;
                foreach ($packs[$pid]['sequences'] as $s) if (!in_array($s, $out['seq'], true)) $out['seq'][] = $s;
                continue;
            }
            if (vrt_groupe_droits($pid) !== null) $out['toutes'] = true;
        }
        sort($out['seq']);
        return $out;
    }

    /** Carte des séquences (api/_lecons_sequences.php), chargée une fois. */
    function vrt_table_sequences(): array {
        static $t = null;
        if ($t === null) {
            $f = __DIR__ . '/_lecons_sequences.php';
            $t = is_file($f) ? (require $f) : [];
            if (!is_array($t)) $t = [];
        }
        return $t;
    }
    /** Séquence d'une leçon (1 à 6), 0 si elle n'est pas située. */
    function vrt_sequence_de_lecon(string $id): int {
        return (int) (vrt_table_sequences()[$id] ?? 0);
    }
    /**
     * ÉPREUVES ET PACKS (01/12/2026). Une épreuve séquentielle ou un examen blanc
     * est-il couvert par la période d'un compte (vrt_sequences_compte) ?
     *   <classe>-seq<N>-<matière>        : séquence N achetée, ou pack examen ;
     *   <classe>-blanc-t<T>-<n>-<matière> : les DEUX séquences du trimestre T, ou pack examen ;
     *   <classe>-blanc-<matière>         : pack examen (examen blanc de fin d'année).
     * Tout autre identifiant n'est pas une épreuve : true.
     */
    function vrt_epreuve_dans_periode(string $id, array $periode): bool {
        if (!empty($periode['toutes']) || !empty($periode['revision'])) return true;
        $seq = $periode['seq'] ?? [];
        if (preg_match('/-seq([1-6])-[a-z]+$/', $id, $m)) return in_array((int) $m[1], $seq, true);
        if (preg_match('/-blanc-t([1-3])-[1-3]-[a-z]+$/', $id, $m)) { $t = (int) $m[1]; return in_array(2 * $t - 1, $seq, true) && in_array(2 * $t, $seq, true); }
        if (preg_match('/-blanc-[a-z]+$/', $id)) return false;
        return true;
    }
    /** Cet identifiant est-il une leçon d'Apprendre (présente dans la carte des séquences) ? */
    function vrt_est_lecon(string $id): bool {
        return array_key_exists($id, vrt_table_sequences());
    }

    /**
     * ACCÈS AUX RESSOURCES réglé par l'administration (01/12/2026), dans
     * « Essais & abonnements » : DB.paywall.acces.<type> =
     *   normal  : la règle habituelle (essais, débuts de leçons offerts) ;
     *   ouvert  : libre pour tous, sans compte ;
     *   payant  : réservé aux abonnés, plus aucun essai ni début offert ;
     *   ferme   : fermé à tous, sauf l'équipe.
     * Types : oeuvres, lecons, scenes, jeux, quiz, labos, elearning, epreuves.
     */
    /* LABOS ET SCÈNES PAR SÉQUENCE (26/12/2026) — api/_acces_ressources.php, généré par
       tools/acces_labos_scenes.cjs : true = gratuit ; sinon [[classe, matière, [séquences]], …] ;
       [] = ressource sans leçon officielle, ouverte à toute formule ; null = inconnue. */
    function vrt_ressource_lecons(string $type, string $id) {
        static $t = null;
        if ($t === null) { $f = __DIR__ . '/_acces_ressources.php'; $t = is_file($f) ? require $f : []; }
        return $t[$type][$id] ?? null;
    }

    /** Ce compte ouvre-t-il ce labo ou cette scène ? ['etat' => ok|sequence|classe_a_choisir|classe_hors_formule|matiere_hors_formule|abonnement, …].
     *  Même règle que les leçons : la classe (ou la matière) de la formule, et la séquence du pack.
     *  $choix : la classe que l'élève vient de confirmer (elle prend la place de sa formule). */
    function vrt_ressource_couverte(array $acc, array $droits, array $periode, $lecons, string $choix = ''): array {
        if ($lecons === true) return ['etat' => 'ok'];
        if (!$periode['toutes'] && !$periode['seq'] && !$periode['revision']) return ['etat' => 'abonnement'];
        if (!is_array($lecons)) return ['etat' => 'abonnement'];
        if (!$lecons) return ['etat' => 'ok'];
        $fermees = []; $choisir = []; $horsMatiere = false;
        foreach ($lecons as $l) {
            $seqs = $l[2];
            $ouverte = $periode['toutes'] || $periode['revision'] || in_array(0, $seqs, true) || array_intersect($seqs, $periode['seq']);
            $prendre = $ouverte && $choix !== '' && $choix === $l[0];
            $c = vrt_lecon_couverte($acc, $droits, $l[0], vrt_matiere_famille($l[1]), $prendre);
            if ($c['etat'] === 'ok') {
                if ($ouverte) return ['etat' => 'ok'];
                $fermees = array_merge($fermees, $seqs);
            } elseif ($c['etat'] === 'a_choisir' && $c['quoi'] === 'classe') {
                if ($ouverte) $choisir[$l[0]] = 1; else $fermees = array_merge($fermees, $seqs);
            } elseif ($c['quoi'] === 'matiere') {
                $horsMatiere = true;
            }
        }
        if ($choisir) return ['etat' => 'classe_a_choisir', 'classes' => array_keys($choisir)];
        if ($fermees) {
            $s = array_values(array_unique(array_filter($fermees))); sort($s);
            return ['etat' => 'sequence', 'sequences' => $s, 'achetees' => $periode['seq']];
        }
        return ['etat' => $horsMatiere ? 'matiere_hors_formule' : 'classe_hors_formule', 'classes' => array_values(array_unique(array_column($lecons, 0)))];
    }

    function vrt_acces_ressource(array $db, string $type): string {
        $v = $db['paywall']['acces'][$type] ?? 'normal';
        return in_array($v, ['normal', 'ouvert', 'payant', 'ferme'], true) ? $v : 'normal';
    }

    /* ══════════════════════════════════════════════════════════════════════
       DROITS PAR FORMULE (12/11/2026) — LA source unique de ce que chaque
       formule ouvre. Les cartes de prix, le tuteur IA (ia_proxy.php), les
       fiches (content.php) et les leçons (apprendre.php) lisent CETTE table ;
       app.js en garde un miroir (_DROITS_FORMULES), à modifier ensemble.
         classes   : classes dont les leçons sont ouvertes (-1 = toutes)
         iaJour    : questions par jour au tuteur IA
         fichesJour / fichesSemaine / fichesMois : documents DISTINCTS ouverts
                     (content.php, PDF des épreuves d'apprendre.php — vrt_quota_fiches)
         labos      : labos premium ouverts (protocole + quiz servis par apprendre.php)
         labosEssai : labos premium DISTINCTS ouverts à l'essai sur 7 jours, sans labos
         bulletins  : copies d'examen blanc notées par le tuteur, bulletin blanc (api/examens.php)
         direct     : classes virtuelles en direct pour abonnés en ligne (api/direct.php)
         orientation: entretien d'orientation (rendez-vous pris par le centre)
       Ne figure ici que ce qui EXISTE : bulletins blancs et classes virtuelles
       des abonnés en ligne existent depuis le 12/11/2026 (examens.php, direct.php).
       Réglable sans redéployer : DB.elearning.droitsFormules.<groupe>.<clé>.
       ══════════════════════════════════════════════════════════════════════ */
    function vrt_droits_formules(array $db = []): array {
        $d = [
            'decouverte' => ['classes' => 0,  'iaJour' => 5,   'fichesJour' => 0,  'fichesSemaine' => 0,   'labos' => false, 'labosEssai' => 0, 'bulletins' => false, 'direct' => false, 'orientation' => false],
            'starter'    => ['classes' => 1,  'iaJour' => 5,   'fichesJour' => 3,  'fichesSemaine' => 10,  'labos' => false, 'labosEssai' => 2, 'bulletins' => false, 'direct' => false, 'orientation' => false],
            'pro'        => ['classes' => 1,  'iaJour' => 30,  'fichesJour' => 5,  'fichesSemaine' => 20,  'labos' => true,  'labosEssai' => 0, 'bulletins' => true, 'direct' => false, 'orientation' => false],
            'elite'      => ['classes' => 2,  'iaJour' => 100, 'fichesJour' => 10, 'fichesSemaine' => 40,  'labos' => true,  'labosEssai' => 0, 'bulletins' => true, 'direct' => true, 'orientation' => true],
            // Famille : PAR ENFANT. Le payeur garde les places que ses enfants rattachés n'occupent pas (vrt_droits_compte).
            'famille'    => ['classes' => 4,  'iaJour' => 100, 'fichesJour' => 10, 'fichesSemaine' => 40,  'labos' => true,  'labosEssai' => 0, 'bulletins' => true, 'direct' => true, 'orientation' => true],
            'prof3'      => ['classes' => 3,  'iaJour' => 40,  'fichesJour' => 10, 'fichesSemaine' => 40,  'labos' => true,  'labosEssai' => 0, 'bulletins' => false, 'direct' => false, 'orientation' => false],
            'prof6'      => ['classes' => 6,  'iaJour' => 80,  'fichesJour' => 15, 'fichesSemaine' => 60,  'labos' => true,  'labosEssai' => 0, 'bulletins' => false, 'direct' => false, 'orientation' => false],
            'proftout'   => ['classes' => -1, 'iaJour' => 150, 'fichesJour' => 25, 'fichesSemaine' => 120, 'labos' => true,  'labosEssai' => 0, 'bulletins' => false, 'direct' => false, 'orientation' => false],
            // Par matière (08/12/2026) : aucune classe entière, une ou deux matières dans toutes les classes.
            'profmat1'   => ['classes' => 0,  'iaJour' => 40,  'fichesJour' => 10, 'fichesSemaine' => 40,  'labos' => true,  'labosEssai' => 0, 'bulletins' => false, 'direct' => false, 'orientation' => false],
            'profmat2'   => ['classes' => 0,  'iaJour' => 80,  'fichesJour' => 15, 'fichesSemaine' => 60,  'labos' => true,  'labosEssai' => 0, 'bulletins' => false, 'direct' => false, 'orientation' => false],
        ];
        /* matieres (08/12/2026) : matières ouvertes DANS TOUTES LES CLASSES. Une
           formule ouvre soit des classes (toutes matières), soit des matières
           (toutes classes) : les deux droits se comptent à part et ne se
           croisent jamais (Starter + Prof 1 matière n'ouvre pas tout). */
        $mat = ['profmat1' => 1, 'profmat2' => 2];
        foreach ($d as $g => $v) {
            $d[$g] = array_slice($v, 0, 1, true) + ['matieres' => $mat[$g] ?? 0] + array_slice($v, 1, null, true);
        }
        /* fichesMois (19/11/2026) : documents DISTINCTS sur 30 jours glissants. Les seuls plafonds
           jour/semaine laissaient, en un mois payé, ~4 semaines pleines de PDF (80 en Pro, 480 en
           Prof toutes classes) : de quoi archiver le catalogue et ne plus se réabonner. Le plafond
           mensuel vaut deux semaines : lire et réviser, oui ; aspirer, non. */
        $mois = ['decouverte' => 0, 'starter' => 20, 'pro' => 40, 'elite' => 80, 'famille' => 80, 'prof3' => 80, 'prof6' => 120, 'proftout' => 200, 'profmat1' => 80, 'profmat2' => 120];
        foreach ($d as $g => $v) {
            $pos = array_search('fichesSemaine', array_keys($v), true) + 1;
            $d[$g] = array_slice($v, 0, $pos, true) + ['fichesMois' => $mois[$g]] + array_slice($v, $pos, null, true);
        }
        $sur = $db['elearning']['droitsFormules'] ?? null;
        if (is_array($sur)) {
            foreach ($d as $g => $v) {
                if (!isset($sur[$g]) || !is_array($sur[$g])) continue;
                foreach ($v as $k => $x) {
                    if (!array_key_exists($k, $sur[$g])) continue;
                    $d[$g][$k] = is_bool($x) ? (bool) $sur[$g][$k] : (int) $sur[$g][$k];
                }
            }
        }
        return $d;
    }

    /** Groupe de droits d'un identifiant de plan (abo_pro_m → pro). Anciens plans payants → pro. */
    function vrt_groupe_droits(string $planId): ?string {
        if (preg_match('/^abo_(starter|pro|elite|famille|prof3|prof6|proftout|profmat1|profmat2)_[ma]$/', $planId, $m)) return $m[1];
        /* Packs par période (01/12/2026) : séquence et trimestre = droits Starter,
           pack examen = droits Pro (labos, bulletins blancs). La PÉRIODE ouverte
           est à part : vrt_sequences_compte(). */
        if (preg_match('/^pack_(seq[1-6]|trim[1-3])$/', $planId)) return 'starter';
        if ($planId === 'pack_examen') return 'pro';
        if ($planId === 'plan4') return 'famille';
        if ($planId === 'plan2') return 'starter';
        /* plan7 (e-learning enseignant au mois, étiquette plan3) et plan10
           (suivi en ligne personnalisé, étiquettes plan1/plan2) sont des
           abonnements e-learning : sans groupe, leurs abonnés recevaient les
           droits « découverte » (0 classe, tuteur IA 5/jour) — 13/11/2026. */
        if (in_array($planId, ['plan1', 'plan3', 'plan5', 'plan6', 'plan7', 'plan10'], true)) return 'pro';
        return null;   // plans de l'Atelier, prestations, packs : aucun droit e-learning propre
    }

    /**
     * PALIER DU TUTEUR IA d'un compte (13/11/2026). Le groupe de droits le plus
     * élevé parmi ses formules actives (vrt_droits_compte : acc.plans filtré
     * par l'expiration), et ses questions par jour lues dans la table des
     * droits. ia_proxy.php l'applique à tout compte PROUVÉ par son jeton : il
     * ne lisait que elearning.abonnements, si bien qu'une formule accordée par
     * l'administration (acc.plans) restait au palier gratuit, et qu'un plan
     * de l'Atelier ou une prestation valait « pro ».
     * Rend ['palier' => free|starter|pro|…, 'iaJour' => int, 'groupes' => [...]].
     */
    function vrt_palier_ia(array $acc, array $db): array {
        $d = vrt_droits_compte($acc, $db);
        $rang = ['free' => 0, 'starter' => 1, 'pro' => 2, 'prof3' => 3, 'profmat1' => 3, 'prof6' => 4, 'profmat2' => 4, 'elite' => 5, 'famille' => 5, 'proftout' => 6];
        $p = 'free';
        foreach ($d['groupes'] as $g) if (($rang[$g] ?? -1) > $rang[$p]) $p = $g;
        return ['palier' => $p, 'iaJour' => (int) $d['iaJour'], 'groupes' => $d['groupes']];
    }

    /**
     * ÉQUIPE VÉRITAS (19/11/2026). Le rôle « enseignant » se DÉCLARE : l'inscription
     * (compte.php) le laisse choisir, l'Atelier (plateforme.php) le pose sur chaque compte
     * qu'il crée sans mot de passe. Il valait pourtant passe-droit dans content.php,
     * apprendre.php (labos, toutes les classes) et direct.php : cocher « enseignant »
     * ouvrait tout, sans formule. N'ouvrent plus tout que l'administration et les
     * enseignants du centre que l'admin a marqués `equipe: true` (champ écrit par la
     * seule synchro admin, db.php). Les autres enseignants passent par une formule Prof.
     */
    function vrt_compte_equipe(array $acc): bool {
        $role = strtolower((string) ($acc['role'] ?? ''));
        if (in_array($role, ['admin', 'superadmin'], true)) return true;
        return $role === 'enseignant' && ($acc['equipe'] ?? false) === true;
    }

    /** Formule enseignant active (Prof 1 ou 2 matières, toutes matières ; anciennes Prof 3 / 6 classes), ou membre de l'équipe. */
    function vrt_formule_enseignant(array $acc, array $db): bool {
        if (vrt_compte_equipe($acc)) return true;
        return (bool) array_intersect(vrt_droits_compte($acc, $db)['groupes'] ?? [], ['prof3', 'prof6', 'proftout', 'profmat1', 'profmat2']);
    }

    /**
     * QUOTA DE DOCUMENTS (12/11/2026, fenêtre mensuelle et PDF d'Apprendre 19/11/2026).
     * Empêche de payer un seul mois, aspirer tous les PDF puis ne plus se réabonner.
     * On compte les DOCUMENTS DISTINCTS par compte sur trois fenêtres glissantes :
     * 24 h, 7 jours, 30 jours. Rouvrir un document déjà compté dans les 30 jours ne
     * coûte rien (ni les requêtes Range d'un même fichier). Un seul compteur pour
     * content.php et les PDF d'apprendre.php : changer de porte ne remet pas à zéro.
     * -1 = sans limite. Renvoie null si autorisé (et enregistre l'ouverture), sinon
     * la phrase de refus à montrer.
     */
    function vrt_quota_fiches(string $who, string $docId, int $maxJour, int $maxSemaine, int $maxMois): ?string {
        if ($maxJour === -1 && $maxSemaine === -1 && $maxMois === -1) return null;
        if ($maxJour === 0 || $maxSemaine === 0 || $maxMois === 0) return 'Ta formule ne comprend pas le téléchargement de documents. Ils sont inclus dès la formule Starter.';
        $dir = (defined('VRT_RATE_DIR') ? (string) VRT_RATE_DIR : __DIR__ . '/data/_rate') . '/';
        if (!is_dir($dir)) @mkdir($dir, 0750, true);
        $f = $dir . 'fiches_' . substr(hash('sha256', $who), 0, 24) . '.json';
        $now = time();
        $fh = @fopen($f, 'c+');
        if ($fh === false) return null;             // stockage indisponible : on ne bloque pas un abonné
        @flock($fh, LOCK_EX);
        $vus = json_decode((string) stream_get_contents($fh), true);
        if (!is_array($vus)) $vus = [];
        // Par document, la date de sa PREMIÈRE ouverture encore dans les 30 jours.
        foreach ($vus as $k => $ts) { if (!is_int($ts) || ($now - $ts) >= 30 * 86400) unset($vus[$k]); }
        $msg = null;
        if (!isset($vus[$docId])) {
            $jour = 0; $sem = [];
            foreach ($vus as $ts) { if (($now - $ts) < 86400) $jour++; if (($now - $ts) < 7 * 86400) $sem[] = $ts; }
            $attente = function (array $l, int $fen) use ($now): int { return max(1, (int) ceil(($fen - ($now - min($l))) / 3600)); };
            if ($maxJour > 0 && $jour >= $maxJour) {
                $msg = 'Tu as déjà ouvert ' . $maxJour . ' documents différents aujourd’hui. Ceux déjà ouverts restent disponibles ; les nouveaux se débloquent dans les prochaines 24 h.';
            } elseif ($maxSemaine > 0 && count($sem) >= $maxSemaine) {
                $msg = 'Tu as atteint ' . $maxSemaine . ' documents différents cette semaine. Ceux déjà ouverts restent disponibles ; un nouveau se débloque dans environ ' . $attente($sem, 7 * 86400) . ' h.';
            } elseif ($maxMois > 0 && count($vus) >= $maxMois) {
                $j = (int) ceil($attente($vus, 30 * 86400) / 24);
                $msg = 'Tu as atteint ' . $maxMois . ' documents différents sur 30 jours, le plafond de ta formule. Ceux déjà ouverts restent disponibles ; un nouveau se débloque dans environ ' . $j . ' jour' . ($j > 1 ? 's' : '') . '.';
            } else {
                $vus[$docId] = $now;
            }
        }
        if ($msg === null) { ftruncate($fh, 0); rewind($fh); fwrite($fh, json_encode($vus)); }
        @flock($fh, LOCK_UN); fclose($fh);
        return $msg;
    }

    /** Droits effectifs d'un compte : le MEILLEUR de chaque droit parmi ses formules actives. */
    function vrt_droits_compte(array $acc, array $db): array {
        $table = vrt_droits_formules($db);
        $out = $table['decouverte']; $out['groupes'] = [];
        $accId = (string) ($acc['id'] ?? '');
        foreach (vrt_account_active_plans($acc, $db) as $pid) {
            $g = vrt_groupe_droits((string) $pid);
            if ($g === null || !isset($table[$g])) continue;
            $out['groupes'][] = $g;
            $ligne = $table[$g];
            if ($g === 'famille') $ligne['classes'] = vrt_famille_places($accId, (string) $pid, $db, (int) $ligne['classes']);
            foreach ($ligne as $k => $v) {
                if (is_bool($v)) { $out[$k] = $out[$k] || $v; continue; }
                if ($out[$k] === -1 || $v === -1) { $out[$k] = -1; continue; }
                $out[$k] = ($k === 'classes' || $k === 'matieres') ? $out[$k] + $v : max($out[$k], $v);   // deux formules = deux lots de classes (ou de matières)
            }
        }
        return $out;
    }

    /**
     * FAMILLE : places de classe d'un compte. L'enfant rattaché (ligne
     * d'abonnement payée par un autre compte, `payeParCompte`) a SA classe ;
     * le payeur garde les places que ses enfants n'occupent pas. Sans cette
     * règle, chaque compte de la fratrie recevait les quatre places.
     */
    function vrt_famille_places(string $accId, string $planId, array $db, int $max): int {
        $now = (int) round(microtime(true) * 1000);
        $enfants = [];
        foreach (($db['elearning']['abonnements'] ?? []) as $a) {
            if (!is_array($a) || (string) ($a['plan'] ?? $a['planId'] ?? '') !== $planId) continue;
            $st = strtolower((string) ($a['statut'] ?? ''));
            if (in_array($st, ['expiré', 'expire', 'annulé', 'annule', 'en attente', 'suspendu'], true)) continue;
            $fin = (int) ($a['dateFinTs'] ?? 0);
            if ($fin && $fin < $now) continue;
            $payeur = (string) ($a['payeParCompte'] ?? '');
            if ((string) ($a['accountId'] ?? '') === $accId && $payeur !== '' && $payeur !== $accId) return 1;   // enfant
            if ($payeur === $accId && (string) ($a['accountId'] ?? '') !== $accId) $enfants[(string) ($a['accountId'] ?? '')] = 1;
        }
        return max(0, $max - count($enfants));
    }

    /** Classe d'un document du catalogue (« 1ère C » → « 1re-c », « 3ème » → « 3e ») ; '' si plusieurs classes ou inconnue. */
    function vrt_classe_normaliser(string $c): string {
        $c = trim(mb_strtolower($c, 'UTF-8'));
        if ($c === '' || preg_match('/[-–\/,]|\bà\b|toutes|liste/u', $c)) return '';   // « 6ème-3ème », « 2nde-Tle » : plusieurs classes
        $c = str_replace(['ème', 'eme', 'ère', 'ere', 'terminale', 'première', 'seconde'], ['e', 'e', 're', 're', 'tle', '1re', '2nde'], $c);
        $c = preg_replace('/\s+/', ' ', $c);
        if (preg_match('/^(6e|5e|4e|3e)$/', $c)) return $c;
        if (preg_match('/^(2nde|1re|tle)(?: ([a-z0-9]{1,4}))?$/', $c, $m)) return $m[1] . (isset($m[2]) ? '-' . $m[2] : '');
        return preg_replace('/[^a-z0-9]+/', '-', $c);   // Form 5, Upper Sixth : une classe à part entière
    }

    /**
     * LABOS PREMIUM À L'ESSAI : labos payants DISTINCTS ouverts sur 7 jours
     * glissants par un compte sans le droit « labos ». Renvoie true si
     * l'ouverture est permise (et l'enregistre).
     */
    function vrt_labo_essai(array $acc, string $laboId, int $max): bool {
        if ($max <= 0) return false;
        $dir = (defined('VRT_RATE_DIR') ? (string) VRT_RATE_DIR : __DIR__ . '/data/_rate') . '/';
        if (!is_dir($dir)) @mkdir($dir, 0750, true);
        $f = $dir . 'laboessai_' . substr(hash('sha256', (string) ($acc['id'] ?? $acc['user'] ?? '')), 0, 24) . '.json';
        $vus = is_file($f) ? json_decode((string) @file_get_contents($f), true) : [];
        if (!is_array($vus)) $vus = [];
        $now = time();
        foreach ($vus as $k => $t) if (!is_int($t) || $now - $t >= 7 * 86400) unset($vus[$k]);
        if (!isset($vus[$laboId])) {
            if (count($vus) >= $max) return false;
            $vus[$laboId] = $now;
            @file_put_contents($f, json_encode($vus), LOCK_EX);
        }
        return true;
    }

    /**
     * Ce qu'ouvre une formule, en une ligne de SMS (ASCII, sans accents à
     * risque) : « 1 classe, tuteur IA 30/jour, 20 fiches/semaine, labos ».
     * Lu dans la table des droits : le SMS dit ce que le serveur appliquera.
     */
    function vrt_droits_resume(string $planId, array $db = []): string {
        $g = vrt_groupe_droits($planId);
        if ($g === null) return '';
        $d = vrt_droits_formules($db)[$g] ?? null;
        if (!$d) return '';
        $cl = (int) $d['classes'];
        $l = [];
        $ma = (int) ($d['matieres'] ?? 0);
        $l[] = $g === 'famille' ? '1 classe par enfant'
             : ($ma > 0 ? $ma . ' matiere' . ($ma > 1 ? 's' : '') . ', toutes les classes'
             : ($cl === -1 ? ($g === 'proftout' ? 'toutes les matieres, toutes les classes' : 'toutes les classes') : $cl . ' classe' . ($cl > 1 ? 's' : '')));
        $l[] = 'tuteur IA ' . (int) $d['iaJour'] . '/jour';
        $l[] = (int) $d['fichesSemaine'] . ' fiches/semaine';
        $l[] = !empty($d['labos']) ? 'labos premium' : ((int) $d['labosEssai'] > 0 ? (int) $d['labosEssai'] . ' labos a l essai/semaine' : '');
        if (!empty($d['bulletins'])) $l[] = 'bulletins blancs';
        if (!empty($d['direct'])) $l[] = 'classes virtuelles';
        if (!empty($d['orientation'])) $l[] = 'entretien d orientation';
        return implode(', ', array_filter($l));
    }

    /** Classe d'une leçon d'après son identifiant (« 1re-c-maths-… » → « 1re-c », « tle-orient-bac » → « tle »). */
    function vrt_classe_de_lecon(string $id): string {
        if (preg_match('/^(6e|5e|4e|3e|2nde-[a-z]|1re-[a-z]|tle-[a-z])-/', $id, $m)) return $m[1];
        if (preg_match('/^(2nde|1re|tle)-/', $id, $m)) return $m[1];
        return '';
    }

    /* CLASSES RETENUES PAR UN COMPTE. Fichier plat par compte (data/_classes/),
       hors de la base synchronisée : une synchro de l'administration ne doit
       pas pouvoir les effacer. Une classe retenue ne se libère qu'après 30
       jours, pour qu'une formule « 1 classe » ne fasse pas le tour du lycée. */
    function vrt_classes_fichier(array $acc): string {
        $dir = (defined('VRT_CLASSES_DIR') ? (string) VRT_CLASSES_DIR : __DIR__ . '/data/_classes') . '/';
        if (!is_dir($dir)) @mkdir($dir, 0750, true);
        return $dir . substr(hash('sha256', 'cl|' . (string) ($acc['id'] ?? $acc['user'] ?? '')), 0, 32) . '.json';
    }
    function vrt_classes_compte(array $acc): array {
        $f = vrt_classes_fichier($acc);
        $v = is_file($f) ? json_decode((string) @file_get_contents($f), true) : null;
        return is_array($v) ? $v : [];   // [classe => horodatage]
    }
    /**
     * La leçon de cette classe est-elle couverte ? Renvoie 'ok', 'a_choisir'
     * (place libre : il faut confirmer) ou 'complet'. Avec $retenir, une place
     * libre est prise. Une classe générique (« tle ») est couverte par toute
     * classe retenue du même niveau (« tle-c »), et inversement.
     */
    function vrt_classe_couverte(array $acc, array $droits, string $classe, bool $retenir = false): string {
        if ((int) $droits['classes'] === -1 || $classe === '') return 'ok';
        $deja = vrt_classes_compte($acc);
        foreach (array_keys($deja) as $c) {
            if ($c === $classe || strpos($c, $classe . '-') === 0 || strpos($classe, $c . '-') === 0) return 'ok';
        }
        if (count($deja) >= (int) $droits['classes']) return 'complet';
        if (!$retenir) return 'a_choisir';
        $deja[$classe] = time();
        @file_put_contents(vrt_classes_fichier($acc), json_encode($deja), LOCK_EX);
        return 'ok';
    }
    /** Libère une classe retenue depuis plus de 30 jours (changement d'année, de série). */
    function vrt_classe_liberer(array $acc, string $classe): bool {
        $deja = vrt_classes_compte($acc);
        if (!isset($deja[$classe]) || (time() - (int) $deja[$classe]) < 30 * 86400) return false;
        unset($deja[$classe]);
        @file_put_contents(vrt_classes_fichier($acc), json_encode($deja), LOCK_EX);
        return true;
    }

    /* ══════════════════════════════════════════════════════════════════════
       MATIÈRES (08/12/2026) — formules enseignant Prof 1 / 2 matières.
       Une « famille » est ce que l'abonnement compte comme UNE matière :
       histoire, géographie et ECM = hgecm ; physique, chimie, PCT = pct ;
       expression, étude de texte, orthographe, littérature, langue = francais.
       « sciences » (matière intégrée du 1er cycle et des séries A) n'est pas
       une famille qu'on retient : elle s'ouvre à qui a retenu pct OU svt.
       '' = leçon sans matière (orientation) : jamais verrouillée par matière.
       ══════════════════════════════════════════════════════════════════════ */
    function vrt_matiere_famille(string $s): string {
        static $map = null;
        if ($map === null) {
            $map = [];
            $fam = [
                'maths'    => ['maths', 'math', 'mathematiques', 'mathematics'],
                'pct'      => ['pct', 'pc', 'physique', 'chimie', 'physique-chimie', 'physique-chimie-et-technologie', 'physics', 'chemistry'],
                'svt'      => ['svt', 'svteehb', 'biologie', 'biology'],
                'sciences' => ['sciences', 'sc'],
                'francais' => ['francais', 'fr', 'expression', 'expression-ecrite', 'etudetexte', 'etude-de-texte',
                               'orthographe', 'correction-orthographique', 'litterature', 'langue', 'langue-francaise',
                               'dictee', 'contraction', 'dissertation', 'resume', 'commentaire'],
                'hgecm'    => ['histoire', 'hist', 'geographie', 'geo', 'ecm', 'hg', 'citoyennete', 'history', 'geography'],
                'anglais'  => ['anglais', 'en'], 'allemand' => ['allemand', 'de'], 'espagnol' => ['espagnol', 'es'],
                'italien'  => ['italien', 'it'], 'chinois' => ['chinois', 'zh'], 'arabe' => ['arabe', 'ar'],
                'latin'    => ['latin', 'la'], 'grec' => ['grec', 'gr'],
                'info'     => ['info', 'informatique'], 'philo' => ['philo', 'philosophie'],
                // Intitulés anglais du catalogue (séries anglophones) et matières voisines.
                'tm'       => ['tm', 'technologie', 'travail-manuel'],
                'cultures' => ['cult', 'cultures'],
                ''         => ['orient', 'orientation', 'toutes', 'tous', 'general', 'generale'],
            ];
            foreach ($fam as $f => $l) foreach ($l as $x) $map[$x] = $f;
        }
        $s = strtolower(trim($s));
        if ($s === '') return '';
        if (array_key_exists($s, $map)) return $map[$s];
        return preg_match('/^[a-z]{2,20}$/', $s) ? $s : '';   // esf, eps, arts, tm, ln… : matière à part entière
    }

    /** Matière d'une leçon ou d'une épreuve d'après son identifiant (« 1re-a-seq1-allemand » → allemand, « 2nde-c-physique-… » → pct). */
    function vrt_matiere_de_lecon(string $id): string {
        $r = preg_replace('/^(?:6e|5e|4e|3e|(?:2nde|1re|tle)(?:-[a-z](?=-))?)-/', '', $id, 1, $n);
        if (!$n) return '';
        $t = explode('-', (string) $r);
        for ($i = 0; $i < count($t); $i++) {
            if (preg_match('/^(?:seq[1-6]|blanc|t[1-3]|trim[1-3]|r\d+|s\d+)$/', $t[$i])) continue;   // séquence, blanc, trimestre, n° de sujet
            if (isset($t[$i + 1])) {
                $deux = vrt_matiere_famille($t[$i] . '-' . $t[$i + 1]);
                if ($deux !== '' && $deux !== $t[$i] . '-' . $t[$i + 1]) return $deux;
            }
            return vrt_matiere_famille($t[$i]);
        }
        return '';
    }

    /** Matière d'un document du catalogue (« Mathématiques », « Physique-Chimie », « SVT ») ; '' si plusieurs ou inconnue. */
    function vrt_matiere_normaliser(string $libelle): string {
        $s = trim($libelle);
        $t = function_exists('iconv') ? @iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $s) : false;
        $s = strtolower($t !== false && $t !== '' ? $t : strtr($s, ['é' => 'e', 'è' => 'e', 'ê' => 'e', 'É' => 'e', 'à' => 'a', 'â' => 'a', 'ç' => 'c', 'ô' => 'o', 'î' => 'i', 'Ç' => 'c']));
        $s = str_replace(["'", '`', '^', '"', '~'], '', $s);           // iconv Windows : « é » → « 'e »
        $s = trim((string) preg_replace('/\(.*?\)/', '', $s));          // « (séries A et ABI) »
        $s = trim((string) preg_replace('/[^a-z0-9]+/', '-', $s), '-');
        if ($s === '') return '';
        $f = vrt_matiere_famille($s);
        /* Un document ne prend une place de matière que si sa matière est CONNUE :
           un intitulé inconnu (« Musique », « Technologie du bâtiment ») reste
           ouvert, plutôt que de consommer à tort la seule place d'un Prof 1 matière. */
        if ($f !== '' && $f !== $s) return $f;
        if (strpos($s, '-') === false) return in_array($s, vrt_matieres_connues(), true) ? $s : '';
        $trouve = [];
        foreach (explode('-', $s) as $mot) {
            if (in_array($mot, ['et', 'de', 'la', 'le', 'a', 'l'], true)) continue;   // « la » n'est pas le latin ici
            $g = vrt_matiere_famille($mot);
            if ($g !== '' && $g !== $mot) $trouve[$g] = 1;
            elseif (in_array($mot, ['maths', 'pct', 'svt', 'francais', 'anglais', 'allemand', 'espagnol', 'info', 'philo'], true)) $trouve[$mot] = 1;
        }
        if (count($trouve) !== 1) return '';
        reset($trouve);
        return (string) key($trouve);
    }
    /** Familles de matière connues (celles qu'un document peut retenir). */
    function vrt_matieres_connues(): array {
        return ['maths', 'pct', 'svt', 'francais', 'hgecm', 'anglais', 'allemand', 'espagnol', 'italien', 'chinois',
                'arabe', 'latin', 'grec', 'info', 'philo', 'cultures', 'esf', 'eps', 'arts', 'tm', 'ln'];
    }

    function vrt_matieres_fichier(array $acc): string {
        $dir = (defined('VRT_MATIERES_DIR') ? (string) VRT_MATIERES_DIR : __DIR__ . '/data/_matieres') . '/';
        if (!is_dir($dir)) @mkdir($dir, 0750, true);
        return $dir . substr(hash('sha256', 'ma|' . (string) ($acc['id'] ?? $acc['user'] ?? '')), 0, 32) . '.json';
    }
    /** Matières retenues par un compte : [famille => horodatage], hors de la base synchronisée. */
    function vrt_matieres_compte(array $acc): array {
        $f = vrt_matieres_fichier($acc);
        $v = is_file($f) ? json_decode((string) @file_get_contents($f), true) : null;
        return is_array($v) ? $v : [];
    }
    function vrt_matiere_couvre(array $retenues, string $m): bool {
        if ($m === '' || in_array($m, $retenues, true)) return true;
        return $m === 'sciences' && (in_array('pct', $retenues, true) || in_array('svt', $retenues, true));
    }
    /** Libère une matière retenue depuis plus de 30 jours. */
    function vrt_matiere_liberer(array $acc, string $m): bool {
        $deja = vrt_matieres_compte($acc);
        if (!isset($deja[$m]) || (time() - (int) $deja[$m]) < 30 * 86400) return false;
        unset($deja[$m]);
        return @file_put_contents(vrt_matieres_fichier($acc), json_encode($deja), LOCK_EX) !== false;
    }

    /**
     * Retient une matière SOUS VERROU : relit le fichier, recompte les places,
     * écrit. Deux leçons ouvertes au même instant (deux onglets, double clic)
     * ne doivent pas prendre deux matières pour une seule place.
     */
    function vrt_matiere_retenir(array $acc, string $m, int $max): bool {
        $fh = @fopen(vrt_matieres_fichier($acc), 'c+');
        if (!$fh) {
            @file_put_contents(__DIR__ . '/data/_security_log.txt', date('c') . ' [MATIERE_ECRITURE_KO] compte='
                . substr(hash('sha256', (string) ($acc['id'] ?? $acc['user'] ?? '')), 0, 12) . "\n", FILE_APPEND);
            return false;
        }
        @flock($fh, LOCK_EX);
        $v = json_decode((string) stream_get_contents($fh), true);
        $deja = is_array($v) ? $v : [];
        $pris = isset($deja[$m]) || count($deja) < $max;
        if ($pris && !isset($deja[$m])) {
            $deja[$m] = time();
            ftruncate($fh, 0); rewind($fh);
            fwrite($fh, json_encode($deja));
            fflush($fh);
        }
        @flock($fh, LOCK_UN); fclose($fh);
        return $pris;
    }

    /**
     * Une leçon (classe, matière) est-elle couverte par les formules du compte ?
     * Rend ['etat' => ok|a_choisir|complet, 'quoi' => classe|matiere, 'options' => [...]].
     * Sans droit « matieres », c'est exactement vrt_classe_couverte. Avec : la
     * leçon passe si une classe retenue la couvre (formule élève ou Prof 3/6),
     * sinon si sa matière est retenue, sinon une place libre de matière est
     * proposée (prise avec $retenir ; pour « sciences », $choix = pct ou svt).
     */
    function vrt_lecon_couverte(array $acc, array $droits, string $classe, string $matiere, bool $retenir = false, string $choix = ''): array {
        $ok = ['etat' => 'ok', 'quoi' => '', 'options' => []];
        $cl = (int) ($droits['classes'] ?? 0);
        $ma = (int) ($droits['matieres'] ?? 0);
        if ($ma === 0 || $cl === -1) {
            return ['etat' => vrt_classe_couverte($acc, $droits, $classe, $retenir), 'quoi' => 'classe', 'options' => []];
        }
        if ($ma === -1) return $ok;
        if ($cl > 0 && vrt_classe_couverte($acc, $droits, $classe, false) === 'ok') return $ok;
        $deja = vrt_matieres_compte($acc);
        if (vrt_matiere_couvre(array_keys($deja), $matiere)) return $ok;
        if (count($deja) < $ma) {
            $opts = $matiere === 'sciences' ? ['pct', 'svt'] : [$matiere];
            $prise = in_array($choix, $opts, true) ? $choix : (count($opts) === 1 ? $opts[0] : '');
            if (!$retenir || $prise === '') return ['etat' => 'a_choisir', 'quoi' => 'matiere', 'options' => $opts];
            if (vrt_matiere_retenir($acc, $prise, $ma)) return $ok;
            $deja = vrt_matieres_compte($acc);   // une requête concurrente a pris la dernière place
            if (vrt_matiere_couvre(array_keys($deja), $matiere)) return $ok;
        }
        if ($cl > 0) {
            $e = vrt_classe_couverte($acc, $droits, $classe, $retenir);
            return $e === 'ok' ? $ok : ['etat' => $e, 'quoi' => 'classe', 'options' => []];
        }
        return ['etat' => 'complet', 'quoi' => 'matiere', 'options' => []];
    }

    /* GRILLE EN VIGUEUR. Une ligne de formule enregistrée en base AVANT cette
       grille (sans `grille`, ou plus ancienne) ne fixe plus ni le prix ni les
       avantages : c'est le code qui s'applique, dès le déploiement. Sans cette
       règle, la base — prioritaire — gardait l'ancien Pro à 2 000 F et l'Élite
       à 3 000 F tant qu'un administrateur n'avait pas rouvert l'application
       (constaté en ligne le 12/11/2026). Un tarif réglé ENSUITE par
       l'administration porte la grille (migration de app.js) et l'emporte. */
    if (!defined('VRT_GRILLE_FORMULES')) define('VRT_GRILLE_FORMULES', '20261112');
    function vrt_formule_ligne_base(array $o): array {
        $id = (string) ($o['id'] ?? '');
        if (!isset(vrt_plans_formules()[$id])) return $o;
        if (strcmp((string) ($o['grille'] ?? ''), VRT_GRILLE_FORMULES) >= 0) return $o;
        foreach (['prix', 'ancien', 'avantages', 'cible', 'nom', 'duree', 'planTags'] as $k) unset($o[$k]);
        return $o;
    }

    /** La définition d'une formule : la ligne de la base si elle existe, sinon le repli du code. */
    function vrt_plan_formule(array $db, string $id): ?array {
        foreach (($db['elearning']['plans'] ?? []) as $p) {
            if (is_array($p) && (string) ($p['id'] ?? '') === $id) {
                $def = vrt_plans_catalogue_code()[$id] ?? [];
                return array_merge($def, vrt_formule_ligne_base($p));   // la base gagne champ par champ, si elle suit la grille
            }
        }
        $f = vrt_plans_catalogue_code();
        return $f[$id] ?? null;
    }

    /** Les anciens plans ÉLÈVE que ces formules remplacent à la vente (ils restent valables pour leurs abonnés). */
    function vrt_plans_retires_de_la_vente(): array {
        return ['plan1', 'plan2', 'plan4', 'plan5', 'plan6'];
    }

    function vrt_prix_catalogue(array $db, string $intent, string $targetId): ?int {
        // Micro-achats à l'unité et crédits IA : le tarif vit dans DB.microPrix,
        // avec le repli sur les valeurs par défaut du client (MICRO_PRIX_DEFAULT).
        $micro    = ['micro_epreuve' => 'epreuve', 'micro_chapitre' => 'chapitre',
                     'micro_fiche'   => 'fiche',   'micro_labo'     => 'labo'];
        $microDef = ['epreuve' => 200, 'chapitre' => 500, 'fiche' => 300, 'labo' => 300, 'ia' => 500];
        if (isset($micro[$intent]) || $intent === 'ia') {
            $t = ($intent === 'ia') ? 'ia' : $micro[$intent];
            $v = (int) ($db['microPrix'][$t]['montant'] ?? 0);
            return $v > 0 ? $v : $microDef[$t];
        }

        /* ÉPREUVE SÉQUENTIELLE OU EXAMEN BLANC À L'UNITÉ (15/11/2026) — sujet complet
           + corrigé, sans compte ni abonnement : 150 FCFA (demande de Jacques).
           Réglable en base (DB.tarifs.sequentielle) sans redéploiement. */
        if ($intent === 'sequentielle') {
            $v = (int) ($db['tarifs']['sequentielle'] ?? 0);
            return $v > 0 ? $v : 150;
        }

        /* FRAIS D'INSCRIPTION — 100 FCFA, et un prix de référence OBLIGATOIRE.
           Sans cette entrée, vrt_prix_catalogue rendrait null pour cet intent,
           le contrôle de prix serait sauté (c'est son comportement quand il ne
           connaît pas le tarif), et n'importe qui s'inscrirait en payant 1 franc.
           Le montant est réglable en base — DB.tarifs.inscription — pour que
           l'administration puisse le changer sans redéploiement, avec 100 comme
           valeur par défaut. */
        if ($intent === 'inscription') {
            /* TARIF PAR RÔLE (écosystème à trois marchés) : l'enseignant règle
               500 F pour son espace professionnel, la famille 100 F.

               ⚠️ Le rôle est lu SUR LE COMPTE, en base, et jamais dans le
               `targetId` envoyé par le navigateur. La distinction est tout
               sauf théorique : si le prix suivait un paramètre du client, il
               suffirait d'envoyer « parent » en s'inscrivant comme enseignant
               pour payer 100 au lieu de 500. `targetId` porte ici l'identifiant
               du compte — que le serveur retrouve lui-même — et c'est ce compte
               qui dit son rôle.

               Rôle inconnu ou absent → tarif de base : on ne fabrique jamais un
               prix à partir d'une valeur qu'on ne reconnaît pas. */
            $base = (int) ($db['tarifs']['inscription'] ?? 0);
            $base = $base > 0 ? $base : 100;

            $roles = (isset($db['tarifs']['inscriptionRoles']) && is_array($db['tarifs']['inscriptionRoles']))
                ? $db['tarifs']['inscriptionRoles'] : [];
            if (!$roles) return $base;

            $role = '';
            if ($targetId !== '') {
                foreach (['visitorAccounts', 'studentAccounts'] as $coll) {
                    if (!isset($db[$coll]) || !is_array($db[$coll])) continue;
                    foreach ($db[$coll] as $acc) {
                        if (!is_array($acc) || (string) ($acc['id'] ?? '') !== $targetId) continue;
                        $role = strtolower((string) ($acc['role'] ?? ''));
                        break 2;
                    }
                }
            }
            if ($role !== '' && isset($roles[$role]) && (int) $roles[$role] > 0) {
                return (int) $roles[$role];
            }
            return $base;
        }

        // Tranche de scolarité : le montant dû est inscrit versement par
        // versement. C'est le seul intent dont le tarif est EXACT en base.
        if ($intent === 'echeance') {
            $bout   = explode(':', $targetId);
            $planId = (string) ($bout[0] ?? '');
            $rang   = (int) ($bout[1] ?? 0);
            // « pay:<id> » : une scolarité due sans échéancier (28/12/2026).
            if ($planId === 'pay') {
                foreach (($db['payments'] ?? []) as $p) {
                    if (is_array($p) && (string) ($p['id'] ?? '') === (string) ($bout[1] ?? '')) return max(0, (int) ($p['mnt'] ?? 0));
                }
                return null;
            }
            foreach (($db['echeanciers'] ?? []) as $p) {
                if (!is_array($p) || (string) ($p['id'] ?? '') !== $planId) continue;
                foreach ((isset($p['versements']) && is_array($p['versements']) ? $p['versements'] : []) as $v) {
                    if (is_array($v) && (int) ($v['n'] ?? 0) === $rang) return max(0, (int) ($v['mnt'] ?? 0));
                }
            }
            return null;
        }

        /* LIVRET EN LIGNE — tarif UNIQUE, et un prix de référence obligatoire.
           Sans cette entrée, vrt_prix_catalogue rendrait null, le contrôle de
           prix serait sauté (son comportement quand il ne connaît pas le tarif)
           et n'importe qui débloquerait un manuel en payant 1 franc. Le montant
           est réglable en base — DB.tarifs.livret — pour changer de tarif sans
           redéploiement, avec 1 500 FCFA par défaut.
           Le tarif ne dépend NI de la classe NI de la nature du document : le
           `targetId` (« 6e:livret ») ne sert qu'à savoir quel code émettre. */
        if ($intent === 'livret' || $intent === 'livret_pack') {
            // targetId = « <classe>:<nature>[:<quantité>] », ex. « 6e:guide » ou
            // « 6e:livret:25 ». La nature décide du tarif : le guide ouvre les
            // corrigés complets et la console, il ne se vend pas au prix du livret.
            $bout = explode(':', $targetId);
            $slug = strtolower(trim((string) ($bout[0] ?? '')));
            $kind = strtolower(trim((string) ($bout[1] ?? 'livret')));
            if (!isset(vrt_livret_kinds()[$kind])) $kind = 'livret';
            // Ouvrage inconnu du catalogue : on ne fabrique pas un prix pour un
            // article qui n'existe pas — l'octroi le refusera de toute façon.
            if (!isset(vrt_livret_classes()[$slug])) return null;
            if ($intent === 'livret_pack') {
                $n = (int) ($bout[2] ?? 0);
                if ($n < 1) return null;   // pack sans quantité : on ne devine pas un prix
                return vrt_livret_prix_pack($db, $kind, $n, $slug);
            }
            return vrt_livret_prix($db, $kind, $slug);
        }

        /* ATELIER DE FRANÇAIS — TARIF DE RÉFÉRENCE OBLIGATOIRE.

           Ses trois plans (`ens`, `etab`, `pro`) ne vivent PAS dans
           `elearning.plans` : ce sont les identifiants qu'attend
           plat_plans_atelier() (api/plateforme.php), et le catalogue e-learning
           ne connaît que `plan1`…`plan15`. La boucle ci-dessous ne trouvait donc
           jamais de correspondance, vrt_prix_catalogue rendait null, et
           vrt_verifier_prix répondait « tarif indéterminable » — c'est-à-dire
           ACCEPTAIT n'importe quel montant. 100 FCFA ouvraient le plan Bassin
           vendu 70 000. Le trou ne se voyait nulle part : le paiement était
           confirmé, le droit accordé, et rien dans les journaux ne distinguait
           un abonnement payé d'un abonnement volé.

           Même remède que les frais d'inscription plus haut : un prix par
           défaut dans le code, surchargeable en base (`DB.plateforme.tarifs`)
           pour que l'administration change un tarif sans redéploiement. Les
           valeurs par défaut sont celles affichées par l'Atelier.

           ⚠️ En ajouter un quatrième ici NE SUFFIT PAS : il faut aussi
           l'inscrire dans plat_plans_atelier() et plat_paliers(), sinon il se
           paie mais n'ouvre aucun droit. */
        if ($intent === 'subscription' && isset(['ens_mois' => 1, 'ens' => 1, 'etab' => 1, 'pro' => 1][$targetId])) {
            $defAtelier = ['ens_mois' => 800, 'ens' => 5000, 'etab' => 30000, 'pro' => 70000];
            $regle = (int) ($db['plateforme']['tarifs'][$targetId] ?? 0);
            return $regle > 0 ? $regle : $defAtelier[$targetId];
        }

        /* FORMULES ET PACKS CONNUS DU CODE (01/12/2026) : un seul chemin.
           La ligne de la base l'emporte champ par champ (vrt_plan_formule) ;
           retirée de la vente → plus de prix, donc refus ; promotion ou soldes
           en cours → c'est le prix promo que le serveur exige.
           Les formules ÉLÈVE au mois/à l'année sont retirées par les packs : elles
           ne se revendent que si l'administration les remet en vente APRÈS la
           mise en place des packs (venteApresPacks, posé par « Prix & calculs »). */
        if ($intent === 'subscription' && isset(vrt_plans_catalogue_code()[$targetId])) {
            $plan = vrt_plan_formule($db, $targetId);
            if ($plan === null) return null;
            if ((isset($plan['actif']) && $plan['actif'] === false) || (isset($plan['enVente']) && $plan['enVente'] === false)) return null;
            if (vrt_formule_eleve_retiree($targetId) && empty($plan['venteApresPacks'])) return null;
            $e = vrt_plan_prix_effectif($plan, $db);
            return $e['prix'] > 0 ? $e['prix'] : null;
        }

        // Collections du catalogue — miroir EXACT de VERITAS_MONETISATION
        // (app.js) : même intent, même collection, même champ de prix.
        $coll = [
            'book' => 'books', 'digitalbook' => 'books', 'contenu' => 'contenus',
            'oeuvre' => 'oeuvres', 'labo' => 'labos', 'marketplace' => 'marketplaceItems',
            'subscription' => 'plans',
        ];
        if (!isset($coll[$intent]) || $targetId === '') return null;

        switch ($coll[$intent]) {
            case 'books':            $liste = $db['books'] ?? []; break;
            case 'contenus':         $liste = $db['elearning']['contenus'] ?? []; break;
            case 'plans':            $liste = $db['elearning']['plans'] ?? []; break;
            case 'labos':            $liste = $db['labos'] ?? ($db['laboratoires'] ?? []); break;
            case 'oeuvres':          $liste = $db['oeuvres'] ?? []; break;
            case 'marketplaceItems': $liste = $db['marketplaceItems'] ?? []; break;
            default:                 $liste = [];
        }
        if (!is_array($liste)) return null;

        foreach ($liste as $o) {
            if (!is_array($o) || (string) ($o['id'] ?? '') !== $targetId) continue;
            /* Formule retirée de la vente PAR LE CODE (Prof 3 / 6 classes, 08/12/2026) :
               ses abonnés gardent leurs droits, personne ne la rachète — sauf remise
               en vente EXPLICITE (`venteApresRetrait: true`). Pas `enVente: true` :
               « Prix & calculs » l'écrit sur chaque ligne qu'il enregistre. */
            if ($intent === 'subscription' && (vrt_plans_formules()[$targetId]['enVente'] ?? true) === false
                && empty($o['venteApresRetrait'])) return null;
            // Ligne de formule antérieure à la grille : son prix ne compte plus (repli du code plus bas).
            if ($intent === 'subscription' && !isset(vrt_formule_ligne_base($o)['prix'])
                && isset(vrt_plans_formules()[$targetId])
                && !((isset($o['actif']) && $o['actif'] === false) || (isset($o['enVente']) && $o['enVente'] === false))) break;
            /* Une FORMULE retirée de la vente dans « Prix & calculs » ne se vend
               plus, même par une requête forgée — et surtout pas au tarif du
               repli codé plus bas, qui l'aurait remise en vente en silence. */
            if ($intent === 'subscription' && !empty($o['formule'])
                && ((isset($o['actif']) && $o['actif'] === false) || (isset($o['enVente']) && $o['enVente'] === false))) {
                return null;
            }
            // Le manuel NUMÉRIQUE a son propre tarif (souvent moitié du papier) :
            // le confronter au prix papier refuserait un achat parfaitement payé.
            if ($intent === 'digitalbook') {
                foreach (['prixDigital', 'priceDigital', 'prix'] as $k) {
                    if (isset($o[$k]) && (int) $o[$k] > 0) return (int) $o[$k];
                }
                return null;
            }
            $p = (int) ($o['prix'] ?? 0);
            return $p > 0 ? $p : null;   // 0 = gratuit ou non tarifé → rien à contrôler
        }

        // ── Repli tarifaire du catalogue de livres numériques ─────────────
        // Un livre entre en vente par catalogue_livres.json, que la CI dépose à
        // la racine du site. Mais le serveur ne le connaissait QUE par sa base,
        // et la base n'apprend le titre qu'à la première synchronisation d'un
        // administrateur. Entre la mise en ligne du catalogue et cette synchro,
        // vrt_prix_catalogue rendait null, donc vrt_verifier_prix répondait
        // « tarif indéterminable » et ACCEPTAIT n'importe quel montant : 100 F
        // ouvraient « Le Tube digestif » vendu 1 000 F.
        //
        // Ce n'est pas un cas d'école : le 25/08/2026 la synchronisation était
        // cassée depuis onze jours (clé refusée), donc la fenêtre n'était pas
        // de quelques minutes — elle restait ouverte indéfiniment.
        //
        // Le fichier déposé par la CI est la même source que celle qui met le
        // livre en vitrine : s'y référer supprime la dépendance à la synchro.
        // La base reste PRIORITAIRE (la boucle ci-dessus a déjà rendu la main
        // si elle connaît l'objet), donc un changement de tarif par
        // l'administration continue de l'emporter. Même principe que le repli
        // de l'Atelier juste en dessous.
        if ($intent === 'book' || $intent === 'digitalbook') {
            $o = vrt_catalogue_livre($targetId);
            if ($o !== null) {
                $cles = ($intent === 'digitalbook')
                      ? ['prixDigital', 'priceDigital', 'prix']   // le numérique a son propre tarif
                      : ['prix'];
                foreach ($cles as $k) {
                    if (isset($o[$k]) && (int) $o[$k] > 0) return (int) $o[$k];
                }
            }
        }

        // ── Repli tarifaire de l'Atelier de Français ──────────────────────
        // Ses trois abonnements sont vendus depuis plateforme/index.html, une
        // page autonome : rien ne garantit qu'une ligne correspondante existe
        // dans DB.elearning.plans, que l'administration peuple à la main.
        // Sans prix de référence, vrt_verifier_prix() renvoie « tarif
        // indéterminable » et ACCEPTE n'importe quel montant — mesuré : 100 F
        // encaissés ouvraient l'abonnement annuel à 5 000 F. Même principe que
        // $microDef plus haut : la table du client a un miroir serveur.
        // Le catalogue en base reste prioritaire (boucle ci-dessus), un
        // changement de tarif par l'administration continue donc de gagner.
        if ($intent === 'subscription') {
            $atelier = ['ens' => 5000, 'etab' => 30000, 'pro' => 70000];
            if (isset($atelier[$targetId])) return $atelier[$targetId];
            // Formules Starter / Pro / Élite / Famille : absentes de la base tant
            // qu'un administrateur ne les y a pas synchronisées (voir vrt_plans_formules).
            $formules = vrt_plans_formules();
            if (isset($formules[$targetId]) && ($formules[$targetId]['enVente'] ?? true) !== false) return (int) $formules[$targetId]['prix'];
        }

        return null;   // objet absent du catalogue : on ne devine pas
    }

    /**
     * Prix plancher acceptable pour un tarif donné : le catalogue MOINS la
     * meilleure remise réellement active en base (DB.promoCodes).
     *
     * Le navigateur applique les codes promo sans transmettre lequel : refuser
     * tout paiement inférieur au catalogue bloquerait des remises légitimes
     * (la boutique de manuels envoie déjà `finalPrix`). On borne donc par le bas
     * plutôt que d'exiger l'égalité — et on plafonne cette tolérance, sinon un
     * code « -95 % » saisi une fois en base rouvrirait le trou en grand.
     */
    function vrt_prix_plancher(array $db, int $prix): int {
        if ($prix <= 0) return 0;
        $capPct = defined('VRT_REMISE_MAX_PCT') ? (float) VRT_REMISE_MAX_PCT : 50.0;
        if ($capPct < 0)  $capPct = 0;
        if ($capPct > 90) $capPct = 90;

        $best = 0;
        foreach (($db['promoCodes'] ?? []) as $p) {
            if (!is_array($p) || empty($p['actif'])) continue;
            $r = (float) ($p['reduction'] ?? 0);
            if ($r <= 0) continue;
            $v = ((string) ($p['type'] ?? 'percent') === 'fixed')
                ? (int) round($r)                       // remise en FCFA
                : (int) round($prix * $r / 100);        // remise en pourcentage
            if ($v > $best) $best = $v;
        }
        $plafond = (int) floor($prix * $capPct / 100);
        if ($best > $plafond) $best = $plafond;
        return max(0, $prix - $best);
    }

    /**
     * Le montant encaissé couvre-t-il l'objet vendu ?
     * ['ok'=>bool, 'attendu'=>?int, 'paye'=>int, 'plancher'=>int, 'motif'=>string]
     */
    function vrt_verifier_prix(array $db, array $state): array {
        $intent   = (string) ($state['intent']   ?? '');
        $targetId = (string) ($state['targetId'] ?? '');
        $paye     = (int) ($state['montant_paye'] ?? $state['montant'] ?? 0);
        $attendu  = vrt_prix_catalogue($db, $intent, $targetId);

        /* ⚠️ UN ABONNEMENT SANS TARIF CONNU NE SE VEND PAS — mesuré le
           09/09/2026 par tests/banc_tunnel_abonnement.cjs.
           `targetId` vient du NAVIGATEUR. Pour tous les autres genres il
           désigne un objet du catalogue, et le repli permissif ci-dessous
           existe pour ne pas bloquer une vente légitime dont la ligne
           manquerait. Mais pour un ABONNEMENT, la cible est libre et le droit
           accordé est durable : `vrt_effective_plantags()` place le
           `targetId` LUI-MÊME dans les étiquettes effectives du compte. Payer
           100 FCFA pour `subscription/premium` écrivait donc
           `acc.plans = ['premium']`, et tout contenu réclamant l'étiquette
           « premium » s'ouvrait — sans qu'aucun plan de ce nom ait jamais
           existé ni été facturé.
           Aucun contenu n'exigeait une telle étiquette au moment de la mesure ;
           il suffisait d'en créer un, ce qui est un geste d'administration
           ordinaire. On refuse donc, plutôt que d'attendre.
           Les plans réels ont tous un prix : `plan1…plan15` par le catalogue,
           et les quatre de l'Atelier par le miroir de vrt_prix_catalogue(). */
        if ($attendu === null && $intent === 'subscription') {
            return ['ok' => false, 'attendu' => null, 'paye' => $paye, 'plancher' => 0,
                    'motif' => 'abonnement inconnu au catalogue'];
        }
        if ($attendu === null) return ['ok' => true, 'attendu' => null, 'paye' => $paye, 'plancher' => 0, 'motif' => 'tarif indéterminable'];
        if ($attendu <= 0)     return ['ok' => true, 'attendu' => $attendu, 'paye' => $paye, 'plancher' => 0, 'motif' => 'gratuit'];

        /* ⚠️ PLUS DE REMISE DEVINÉE (13/09/2026).
           Tant que le navigateur appliquait les codes promo sans dire lequel, le
           serveur tolérait « la meilleure remise active en base ». Mesuré sur un
           banc HTTP : avec une campagne à −15 % en service, un Pro à 2 000 F
           s'initiait à 1 700 F SANS qu'aucun code ait été saisi — la campagne
           valait pour quiconque savait forger une requête. Le code voyage
           désormais jusqu'au serveur (ci-dessous) : la remise n'est tolérée que
           s'il a été validé. VRT_REMISE_SANS_CODE (payment_config.php) rétablit
           l'ancienne tolérance le temps d'une urgence, sans redéploiement. */
        $plancher = (defined('VRT_REMISE_SANS_CODE') && VRT_REMISE_SANS_CODE)
            ? vrt_prix_plancher($db, $attendu) : $attendu;
        /* CODE AMI / CODE PROMO VALIDÉ À L'INITIATION. `parrainage` n'est jamais
           recopié de la requête : `?action=init` le calcule lui-même (voir
           vrt_parr_evaluer) et l'écrit dans le fichier d'état. On en déduit la
           remise TOLÉRÉE — jamais plus que ce que la règle accorde. */
        if (isset($state['parrainage']) && is_array($state['parrainage']) && function_exists('vrt_parr_remise')) {
            $pc = max(0, $attendu - vrt_parr_remise($attendu, $state['parrainage']));
            if ($pc < $plancher) $plancher = $pc;
        }
        /* FIN DE PROMOTION D'UN PACK OU D'UNE FORMULE PENDANT LE PAIEMENT (01/12/2026) :
           même tolérance de 48 h que les livrets ci-dessous. */
        if ($intent === 'subscription' && isset(vrt_plans_catalogue_code()[$targetId])) {
            $pl = vrt_plan_formule($db, $targetId);
            if ($pl !== null) {
                $tol = vrt_plan_prix_effectif($pl, $db, 48 * 3600)['prix'];
                if ($tol > 0 && $tol < $plancher) $plancher = $tol;
            }
        }
        /* FIN DE PROMOTION D'UN LIVRET PENDANT LE PAIEMENT. Le prix promo est
           encore admis 48 h après la fin annoncée : un client qui a payé au
           prix affiché ne doit pas être refusé parce que la confirmation de
           l'opérateur est arrivée après minuit. */
        if (($intent === 'livret' || $intent === 'livret_pack') && function_exists('vrt_livret_promo')) {
            $lb = explode(':', $targetId);
            $ls = strtolower(trim((string) ($lb[0] ?? '')));
            $lk = strtolower(trim((string) ($lb[1] ?? 'livret')));
            if (!isset(vrt_livret_kinds()[$lk])) $lk = 'livret';
            if ($ls !== '' && isset(vrt_livret_classes()[$ls])) {
                $grace = 48 * 3600;
                $tol = ($intent === 'livret_pack')
                     ? ((int) ($lb[2] ?? 0) >= 1 ? vrt_livret_prix_pack($db, $lk, (int) $lb[2], $ls, $grace) : $plancher)
                     : vrt_livret_prix($db, $lk, $ls, $grace);
                if ($tol < $plancher) $plancher = $tol;
            }
        }
        if ($paye >= $plancher) {
            return ['ok' => true, 'attendu' => $attendu, 'paye' => $paye, 'plancher' => $plancher,
                    'motif' => ($paye < $attendu) ? 'remise admise' : ''];
        }
        return ['ok' => false, 'attendu' => $attendu, 'paye' => $paye, 'plancher' => $plancher, 'motif' => 'sous-paiement'];
    }

    /**
     * Le montant d'un PANIER couvre-t-il ce qu'il contient ? — contrôlé AVANT le débit.
     * ['ok'=>bool, 'attendu'=>?int, 'motif'=>string] ; pour un panier physique
     * accepté, aussi 'label' (rédigé par le serveur), 'article' et 'assiette'.
     *
     * ⚠️ CONTRE-EXPERTISE DU 28/10/2026 (X1). vrt_prix_catalogue() rend null pour
     * `cart` : l'init acceptait donc n'importe quel montant pour un panier. Le
     * panier NUMÉRIQUE était rattrapé à l'octroi (chaque ligne y repasse par
     * vrt_verifier_prix), mais APRÈS le débit : l'acheteur payait un refus. Le
     * panier PHYSIQUE de la vitrine ({nom, qte, pu}, sans intent) n'était
     * contrôlé nulle part : 100 F « payaient » un cahier à 5 000 F livré.
     *
     *   · numérique — on rejoue ici, ligne par ligne et avec le même plafond
     *     « au reste encaissé », le contrôle exact de l'octroi ;
     *   · physique — le navigateur dit QUOI (`article` : id, qte, livr), le
     *     serveur calcule COMBIEN : prix du catalogue × quantité, remise du
     *     code validé, frais de livraison de sa propre table.
     *
     * Un panier est l'un OU l'autre. La première version sortait dès qu'une
     * ligne numérique valait son prix, sans regarder `article` : une ligne à
     * 200 F glissée à côté de neuf cahiers les faisait passer pour 200 F
     * (relecture du 28/10). On refuse donc tout mélange, en comptant les lignes
     * BRUTES — les lignes physiques disparaissent au nettoyage.
     */
    function vrt_verifier_panier(array $db, array $lignes, $lignesBrutes, $article, int $montant, ?array $parrainage): array {
        $brutes = is_array($lignesBrutes) ? array_values(array_filter($lignesBrutes, 'is_array')) : [];
        $refus  = function ($motif) { return ['ok' => false, 'attendu' => null, 'motif' => $motif]; };

        if ($lignes) {
            if ($article !== null || count($brutes) !== count($lignes)) return $refus('panier mixte ou ligne invalide');
            $reste = $montant;
            foreach ($lignes as $i => $l) {
                $m = min(max(0, (int) ($l['montant'] ?? 0)), $reste);
                $reste -= $m;
                $st = ['intent' => (string) ($l['intent'] ?? ''), 'targetId' => (string) ($l['targetId'] ?? ''),
                       'montant' => $m, 'montant_paye' => $m];
                if ($parrainage) $st['parrainage'] = $parrainage;
                // Plus strict que l'octroi, qui laisse passer un tarif inconnu :
                // un objet sans prix serveur ne se règle pas dans un panier.
                if (vrt_prix_catalogue($db, $st['intent'], $st['targetId']) === null) return $refus('ligne ' . ($i + 1) . ' absente du catalogue');
                if (!vrt_verifier_prix($db, $st)['ok']) return $refus('ligne ' . ($i + 1) . ' sous-payée');
            }
            return ['ok' => true, 'attendu' => null, 'motif' => ''];
        }

        foreach ($brutes as $l) {
            if (trim((string) (is_scalar($l['intent'] ?? '') ? ($l['intent'] ?? '') : 'x')) !== '') return $refus('ligne invalide');
        }
        if (!is_array($article)) return $refus('panier sans détail');
        foreach (['id', 'qte', 'livr'] as $k) {
            if (!isset($article[$k]) || !is_scalar($article[$k])) return $refus('article incomplet');
        }
        $id   = substr(trim((string) $article['id']), 0, 80);
        $qte  = (int) $article['qte'];
        $livr = (int) $article['livr'];
        if ($id === '' || $qte < 1 || $qte > 50) return $refus('article ou quantité invalide');

        /* Prix unitaire : celui que la vitrine AFFICHE (api/public_data.php),
           jamais un chiffre du navigateur. Un livre de la base y est publié à
           son prix papier (`prix`) ; une fiche du seul catalogue, à
           `prixDigital ?? prix`. Prendre le plus bas des deux pour tout le
           monde laissait acheter un manuel papier au prix du numérique. */
        $titre = '';
        if (strpos($id, 'livret:') === 0) {
            $slug = substr($id, 7);
            $cat  = function_exists('vrt_livret_catalogue') ? vrt_livret_catalogue() : [];
            $pu   = isset($cat[$slug]) ? vrt_prix_catalogue($db, 'livret', $slug . ':livret') : null;
            $titre = (string) ($cat[$slug]['titre'] ?? $slug);
        } else {
            $enBase = null;
            foreach (($db['books'] ?? []) as $b) {
                if (is_array($b) && (string) ($b['id'] ?? '') === $id) { $enBase = $b; break; }
            }
            // Même partage que public_data.php : la base tranche dès qu'elle porte
            // la clé `vitrine` (vrai = publié au prix papier, faux = retiré) ;
            // sinon c'est la fiche du catalogue qui est publiée, à prixDigital ?? prix.
            if ($enBase !== null && array_key_exists('vitrine', $enBase)) {
                $pu = !empty($enBase['vitrine']) ? vrt_prix_catalogue($db, 'book', $id) : null;
                $titre = (string) ($enBase['titre'] ?? '');
            } else {
                $fiche = vrt_catalogue_livre($id);
                $pu = null;
                if ($fiche !== null) {
                    $pu = (int) ($fiche['prixDigital'] ?? $fiche['prix'] ?? 0);
                    $titre = (string) ($fiche['titre'] ?? '');
                } elseif ($enBase !== null) {
                    $pu = vrt_prix_catalogue($db, 'book', $id);
                    $titre = (string) ($enBase['titre'] ?? '');
                }
            }
        }
        if ($pu === null || $pu <= 0) return $refus('article absent du catalogue');

        // La vitrine affiche [0, 1 000, 2 500] : une table en base plus courte
        // ou vide refuserait toutes les commandes, on retombe donc sur celle-là.
        $frais = (isset($db['tarifs']['livraison']) && is_array($db['tarifs']['livraison']))
            ? array_values($db['tarifs']['livraison']) : [];
        if (count($frais) < 3) $frais = [0, 1000, 2500];
        if (!isset($frais[$livr])) return $refus('mode de livraison inconnu');

        $sousTotal = $pu * $qte;
        $plancher  = (defined('VRT_REMISE_SANS_CODE') && VRT_REMISE_SANS_CODE) ? vrt_prix_plancher($db, $sousTotal) : $sousTotal;
        if ($parrainage && function_exists('vrt_parr_remise')) {
            $pc = max(0, $sousTotal - vrt_parr_remise($sousTotal, $parrainage));
            if ($pc < $plancher) $plancher = $pc;
        }
        $attendu = $plancher + max(0, (int) $frais[$livr]);
        if ($montant < $attendu) return ['ok' => false, 'attendu' => $attendu, 'motif' => 'sous-paiement'];

        /* Le centre livre d'après le libellé : il est donc rédigé ICI, d'après ce
           qui vient d'être contrôlé, et non repris du navigateur. */
        $modes = ['retrait au centre', 'livraison Douala', 'livraison régions'];
        return ['ok' => true, 'attendu' => $attendu, 'motif' => '',
                'label'    => mb_substr(($titre !== '' ? $titre : $id) . ' × ' . $qte . ' — ' . ($modes[$livr] ?? ('livraison ' . $livr)), 0, 160),
                'article'  => ['id' => $id, 'qte' => $qte, 'livr' => $livr, 'pu' => $pu, 'frais' => (int) $frais[$livr]],
                'assiette' => $plancher];
    }

    /**
     * MANUEL PAPIER PAYÉ ⇒ LECTURE NUMÉRIQUE OUVERTE TOUT DE SUITE.
     *
     * Payer un livre puis attendre de passer à l'administration pour le retirer,
     * c'est un trou de plusieurs heures — parfois un week-end — entre le débit et
     * la moindre contrepartie. Vu du client qui vient de sortir 5 000 FCFA sur son
     * téléphone, ça ressemble à une arnaque, et c'est là qu'il demande son
     * remboursement.
     *
     * Le livre acheté existe déjà en lecture sécurisée (api/secure_pdf.php sert
     * des IMAGES page par page, filigranées, sans jamais livrer le PDF). Il suffit
     * d'inscrire le livre dans acc.unlockedBooks : la lecture s'ouvre à la seconde
     * où le paiement est confirmé, l'exemplaire papier se retire ensuite.
     * Rien n'est téléchargeable pour autant — le droit ouvert est celui de LIRE.
     *
     * Silencieux et sans effet si le livre n'a pas de version préparée
     * (`secureId` / `securePages` / `digital`) ou si l'acheteur n'a pas de compte.
     */
    /* ══════════════════════════════════════════════════════════════════════
       QUI VIENT DE PAYER ? — le seul endroit qui répond à cette question.

       Un compte porte DEUX valeurs : son identifiant interne (`va_…`) et son
       login. Tout l'octroi cherchait le premier, et rien ne garantissait que
       le client l'ait : `api/student_data.php` ne renvoyait pas `id` dans sa
       tranche de compte, si bien que le chemin « appareil neuf » n'avait que
       le login à mettre dans la session — puis à envoyer au paiement.

       Mesuré le 02/09/2026 : le livre numérique répondait « compte
       introuvable » (bruyant, donc rattrapable) et l'abonnement répondait
       « activé » sans rien activer (silencieux, donc invisible).

       Deux règles, et l'ordre compte :
         ① l'IDENTIFIANT d'abord. Sur une base où le login de l'un serait
            l'identifiant de l'autre, préférer le login donnerait le droit
            payé au compte du voisin.
         ② le login ensuite, en repli. Ce n'est pas de la complaisance :
            app.js est servi `immutable` pour un an, et les navigateurs déjà
            venus continueront d'envoyer un login pendant des mois. Sans ce
            repli, corriger le client ne répare que les acheteurs neufs.

       Ce qui ne désigne AUCUN compte ne résout rien — le repli est un filet,
       pas un passe-partout.
       ══════════════════════════════════════════════════════════════════════ */
    /**
     * ACHAT DE LIVRE SANS COMPTE (15/10/2026, décision de Jacques : « pas besoin
     * de compte pour un achat de livre »).
     *
     * Le 12/09 on avait écarté le compte fabriqué au paiement parce qu'il ne
     * portait AUCUN mot de passe : l'acheteur lisait une fois et perdait son
     * livre. Ici le compte en porte un — un CODE D'ACCÈS tiré au hasard,
     * envoyé par SMS au numéro qui a payé. Identifiant = ce numéro. C'est ce
     * code qui rouvre le livre sur n'importe quel appareil.
     *
     * Un compte qui porte déjà ce numéro (comme identifiant ou comme téléphone)
     * reçoit le livre, et son mot de passe n'est JAMAIS changé : un paiement
     * déclaré pour le numéro d'autrui ne doit pas pouvoir lui prendre son compte.
     *
     * @return array{coll:string,idx:int,code:string,login:string}|null
     */
    function vrt_compte_par_tel(array &$db, string $tel, string $nom): ?array {
        $n = preg_replace('/[^0-9]/', '', $tel);
        if (strlen($n) === 12 && strpos($n, '237') === 0) $n = substr($n, 3);
        if (strlen($n) !== 9 || $n[0] !== '6') return null;
        foreach (['visitorAccounts', 'studentAccounts'] as $coll) {
            if (!isset($db[$coll]) || !is_array($db[$coll])) continue;
            foreach ($db[$coll] as $i => $a) {
                if (!is_array($a)) continue;
                $u = preg_replace('/[^0-9]/', '', (string) ($a['user'] ?? ''));
                $t = preg_replace('/[^0-9]/', '', (string) ($a['tel'] ?? ''));
                if ($u === $n || substr($t, -9) === $n) {
                    return ['coll' => $coll, 'idx' => $i, 'code' => '', 'login' => (string) ($a['user'] ?? $n)];
                }
            }
        }
        $alpha = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';   // ni 0/O ni 1/I/L : se dicte au téléphone
        $code = '';
        for ($k = 0; $k < 6; $k++) $code .= $alpha[random_int(0, strlen($alpha) - 1)];
        $parts = preg_split('/\s+/', trim($nom), 2);
        if (!isset($db['visitorAccounts']) || !is_array($db['visitorAccounts'])) $db['visitorAccounts'] = [];
        $db['visitorAccounts'][] = [
            'id' => 'va_' . bin2hex(random_bytes(5)), 'user' => $n,
            'pwd' => vrt_hash_bcrypt($code),
            'pre' => (string) ($parts[0] ?? ''), 'nom' => (string) ($parts[1] ?? ''),
            'tel' => '+237' . $n, 'statut' => 'actif', 'plans' => [], 'unlockedBooks' => [],
            'dateInscription' => date('d/m/Y'), 'creeVia' => 'achat_livre', 'srvSync' => true,
        ];
        return ['coll' => 'visitorAccounts', 'idx' => count($db['visitorAccounts']) - 1, 'code' => $code, 'login' => $n];
    }

    function vrt_resoudre_compte(array &$db, string $ref): ?array {
        $ref = trim($ref);
        if ($ref === '') return null;
        $colls = ['visitorAccounts', 'studentAccounts'];
        // ① par identifiant
        foreach ($colls as $coll) {
            if (!isset($db[$coll]) || !is_array($db[$coll])) continue;
            foreach ($db[$coll] as $i => $a) {
                if (is_array($a) && (string) ($a['id'] ?? '') === $ref) return ['coll' => $coll, 'idx' => $i];
            }
        }
        // ② par login, en repli
        foreach ($colls as $coll) {
            if (!isset($db[$coll]) || !is_array($db[$coll])) continue;
            foreach ($db[$coll] as $i => $a) {
                if (is_array($a) && (string) ($a['user'] ?? '') === $ref) return ['coll' => $coll, 'idx' => $i];
            }
        }
        return null;
    }

    /**
     * Rattrape les droits déjà vendus sous un login au lieu d'un identifiant.
     *
     * Le correctif ci-dessus protège les ventes À VENIR. Celles du 31/08 au
     * 02/09 sont déjà encaissées, et leurs lignes portent un login : leur
     * titulaire n'a rien. Cette passe les recolle, sans jamais deviner.
     *
     * Ne touche PAS aux lignes sans aucun identifiant : un abonnement anonyme
     * (achat sans compte, saisie manuelle) ne s'attribue pas au hasard — c'est
     * exactement ce que la garde « un abonnement sans titulaire ne parle de
     * personne » empêche, et on ne va pas la contourner ici.
     *
     * Idempotente : une ligne déjà recollée porte l'identifiant et n'est plus
     * reprise au passage suivant.
     */
    function vrt_reparer_identites(array &$db): array {
        $bilan = ['abonnements' => 0, 'livres' => 0, 'ventesLivret' => 0, 'commandes' => 0];

        $recoller = function (string $ref) use (&$db): ?array {
            if ($ref === '') return null;
            $r = vrt_resoudre_compte($db, $ref);
            if (!$r) return null;
            $acc = $db[$r['coll']][$r['idx']];
            $id  = (string) ($acc['id'] ?? '');
            // Déjà bon : rien à reprendre.
            if ($id === '' || $id === $ref) return null;
            return ['coll' => $r['coll'], 'idx' => $r['idx'], 'id' => $id];
        };

        // ── Abonnements : recoller la ligne ET inscrire le plan sur le compte.
        foreach (($db['elearning']['abonnements'] ?? []) as $i => $a) {
            if (!is_array($a)) continue;
            $ref = (string) ($a['accountId'] ?? $a['userId'] ?? '');
            $t = $recoller($ref);
            if (!$t) continue;
            $db['elearning']['abonnements'][$i]['accountId'] = $t['id'];
            $plan = (string) ($a['plan'] ?? $a['planId'] ?? '');
            if ($plan !== '') {
                $acc = &$db[$t['coll']][$t['idx']];
                if (!isset($acc['plans']) || !is_array($acc['plans'])) $acc['plans'] = [];
                if (!in_array($plan, $acc['plans'], true)) $acc['plans'][] = $plan;
                $acc['statut'] = 'actif';
                unset($acc);
            }
            $bilan['abonnements']++;
        }

        // ── Livres numériques vendus : le droit vit sur le compte, pas ailleurs.
        //    On le retrouve par les commandes payées qui portent un login.
        foreach (($db['visitorOrders'] ?? []) as $i => $o) {
            if (!is_array($o) || (string) ($o['statut'] ?? '') !== 'Payé') continue;
            $ref = (string) ($o['accountId'] ?? '');
            $t = $recoller($ref);
            if (!$t) continue;
            $db['visitorOrders'][$i]['accountId'] = $t['id'];
            $bid = (string) ($o['bid'] ?? '');
            if ($bid !== '') {
                $acc = &$db[$t['coll']][$t['idx']];
                if (!isset($acc['unlockedBooks']) || !is_array($acc['unlockedBooks'])) $acc['unlockedBooks'] = [];
                if (!in_array($bid, $acc['unlockedBooks'], true)) $acc['unlockedBooks'][] = $bid;
                unset($acc);
            }
            $bilan['commandes']++;
        }

        // ── Ventes de livret : la ligne sert au rapprochement comptable.
        foreach (($db['livretVentes'] ?? []) as $i => $v) {
            if (!is_array($v)) continue;
            $t = $recoller((string) ($v['accountId'] ?? ''));
            if (!$t) continue;
            $db['livretVentes'][$i]['accountId'] = $t['id'];
            $bilan['ventesLivret']++;
        }

        return $bilan;
    }

    /**
     * La passe de réparation, appliquée à la base du serveur sous verrou.
     *
     * Même chorégraphie que vrt_grant_entitlement_to_file() : verrou exclusif,
     * sauvegarde horodatée AVANT écriture, écriture seulement s'il y a
     * quelque chose à écrire. `simulation` permet de compter sans toucher —
     * on regarde l'ampleur des dégâts avant de décider.
     */
    /**
     * Passe de relance des abonnements qui arrivent à échéance.
     *
     * Beaucoup plus lourde que le battement de la file (elle lit et réécrit la
     * base) : elle ne tourne donc qu'une fois par demi-journée, et sort sans
     * rien écrire quand il n'y a personne à prévenir — ce qui est le cas la
     * plupart du temps.
     */
    function vrt_abo_relances_fichier(int $joursAvant = 7): int {
        if (!function_exists('vrt_abo_relances')) return 0;
        $f = vrt_db_file();
        if (!is_file($f)) return 0;
        $fp = @fopen($f, 'c+');
        if (!$fp) return 0;
        // Non bloquant : cette tâche est opportuniste, elle ne doit JAMAIS
        // faire attendre une requête de visiteur derrière un verrou.
        if (!flock($fp, LOCK_EX | LOCK_NB)) { fclose($fp); return 0; }
        if (($fp = vrt_db_suivre($fp, $f, true)) === false) return 0;
        $cur = stream_get_contents($fp);
        $db  = json_decode((string) $cur, true);
        if (!is_array($db)) { flock($fp, LOCK_UN); fclose($fp); return 0; }

        $n = vrt_abo_relances($db, $joursAvant);
        if ($n > 0) {
            $enc = json_encode($db, JSON_UNESCAPED_UNICODE);
            if ($enc !== false) { ftruncate($fp, 0); rewind($fp); fwrite($fp, $enc); fflush($fp); }
        }
        flock($fp, LOCK_UN);
        fclose($fp);
        return $n;
    }

    function vrt_reparer_identites_fichier(bool $simulation = false): array {
        $f = vrt_db_file();
        if (!is_file($f)) return ['ok' => false, 'msg' => 'base absente'];
        $fp = @fopen($f, 'c+');
        if (!$fp) return ['ok' => false, 'msg' => 'ouverture impossible'];
        if (!flock($fp, LOCK_EX)) { fclose($fp); return ['ok' => false, 'msg' => 'verrou indisponible']; }
        if (($fp = vrt_db_suivre($fp, $f)) === false) return ['ok' => false, 'msg' => 'verrou indisponible'];
        $cur = stream_get_contents($fp);
        $db  = json_decode((string) $cur, true);
        if (!is_array($db)) { flock($fp, LOCK_UN); fclose($fp); return ['ok' => false, 'msg' => 'base illisible']; }

        $bilan = vrt_reparer_identites($db);
        $total = array_sum($bilan);

        if ($total > 0 && !$simulation) {
            $bkDir = dirname($f) . '/_backups';
            if (!is_dir($bkDir)) @mkdir($bkDir, 0750, true);
            @file_put_contents($bkDir . '/veritas_db.' . date('Ymd_His') . '.repair.json', $cur);
            $db['lastModified'] = (int) round(microtime(true) * 1000);
            $enc = json_encode($db, JSON_UNESCAPED_UNICODE);
            if ($enc !== false) { ftruncate($fp, 0); rewind($fp); fwrite($fp, $enc); fflush($fp); }
        }
        flock($fp, LOCK_UN);
        fclose($fp);
        return ['ok' => true, 'simulation' => $simulation, 'total' => $total, 'detail' => $bilan];
    }

    function vrt_ouvrir_lecture_immediate(array &$db, string $bookId, string $accountId): string {
        if ($bookId === '' || $accountId === '') return '';
        $livre = null;
        foreach (($db['books'] ?? []) as $b) {
            if (is_array($b) && (string) ($b['id'] ?? '') === $bookId) { $livre = $b; break; }
        }
        /* REPLI SUR LE CATALOGUE DÉPOSÉ — la même source que le contrôle de prix.
           Un livre entre en vente par catalogue_livres.json, que la CI dépose à
           la racine ; la base, elle, ne l'apprend qu'à la première synchro d'un
           administrateur. Sans ce repli, le serveur en savait assez pour
           ENCAISSER le livre (vrt_prix_catalogue a son repli depuis longtemps)
           et pas assez pour l'OUVRIR : il renonçait ici, en silence, sur un
           paiement parfaitement valide. Deux chemins qui décrivent le même
           produit doivent lire la même source. */
        if (!$livre && function_exists('vrt_catalogue_livre')) {
            $fiche = vrt_catalogue_livre($bookId);
            if (is_array($fiche)) $livre = $fiche;
        }
        if (!$livre) return '';
        $lisible = !empty($livre['secureId']) || !empty($livre['securePages']) || !empty($livre['digital']);
        if (!$lisible) return '';

        $r = vrt_resoudre_compte($db, $accountId);
        if (!$r) return '';
        $acc = &$db[$r['coll']][$r['idx']];
        if (!isset($acc['unlockedBooks']) || !is_array($acc['unlockedBooks'])) $acc['unlockedBooks'] = [];
        if (in_array($bookId, $acc['unlockedBooks'], true)) { unset($acc); return ''; }
        $acc['unlockedBooks'][] = $bookId;
        unset($acc);
        return ' — lecture numérique ouverte immédiatement';
    }

    /**
     * 🔐 TEXTE SAISI PAR UN ACHETEUR, AVANT QU'IL N'ENTRE DANS LA BASE (audit 19/11/2026).
     *
     * `clientNom`, `clientTel`, `label`, le mot d'une cagnotte : ces champs arrivent
     * du navigateur de n'importe qui, à l'initialisation d'un paiement, et étaient
     * recopiés tels quels dans `visitorOrders`, les contributions, le registre du
     * Code ami. Le tableau de bord les affichait ensuite en HTML. Un nom comme
     * `<img src=x onerror=…>` s'exécutait donc dans le navigateur de
     * l'administrateur — celui qui détient la clé de synchronisation.
     *
     * On retire chevrons, guillemets doubles, accents graves et caractères de
     * contrôle, et on borne la longueur. L'apostrophe reste (N'Diaye) : l'affichage
     * l'échappe (`_esc` côté app.js). Ceci est une SECONDE barrière : elle protège
     * aussi les lecteurs qu'on n'aurait pas encore recensés.
     */
    function vrt_txt_client($v, int $max = 120): string {
        $s = is_scalar($v) ? (string) $v : '';
        $s = preg_replace('/[\x00-\x1F\x7F<>"`]+/u', ' ', $s);
        if ($s === null) return '';   // UTF-8 invalide : rien plutôt que des octets bruts
        $s = trim((string) preg_replace('/\s{2,}/u', ' ', $s));
        return mb_substr($s, 0, $max);
    }

    /** Une scolarité déjà réglée ne se repaie pas : dit si la cible « échéance » est soldée. */
    function vrt_echeance_reglee(array $db, string $targetId): bool {
        $b = explode(':', $targetId);
        if (($b[0] ?? '') === 'pay') {
            foreach (($db['payments'] ?? []) as $p) if (is_array($p) && (string) ($p['id'] ?? '') === (string) ($b[1] ?? '')) return ($p['stat'] ?? '') === 'Payé';
            return false;
        }
        foreach (($db['echeanciers'] ?? []) as $p) {
            if (!is_array($p) || (string) ($p['id'] ?? '') !== (string) ($b[0] ?? '')) continue;
            foreach (($p['versements'] ?? []) as $v) if (is_array($v) && (int) ($v['n'] ?? 0) === (int) ($b[1] ?? 0)) return ($v['stat'] ?? '') === 'Payé';
        }
        return false;
    }

    /**
     * Applique au $db (mutation en place) l'entitlement d'un paiement confirmé.
     * IDEMPOTENT par référence ($state['ref']) → rejouable sans double-octroi.
     * Renvoie ['changed'=>bool, 'msg'=>string]. Ne LÈVE jamais.
     */
    function vrt_grant_entitlement(array &$db, array $state): array {
        $intent    = (string) ($state['intent'] ?? '');
        $ref       = (string) ($state['ref'] ?? '');
        $targetId  = (string) ($state['targetId'] ?? '');
        $accountId = (string) ($state['accountId'] ?? '');
        $montant   = (int) ($state['montant'] ?? 0);
        // Saisis par l'acheteur → filtrés avant d'entrer dans la base (voir vrt_txt_client).
        $nom       = vrt_txt_client($state['clientNom'] ?? '', 120);
        $tel       = vrt_txt_client($state['clientTel'] ?? '', 30);
        $label     = vrt_txt_client($state['label'] ?? '', 200);
        if ($intent === '' || $ref === '') return ['changed' => false, 'msg' => 'intent/ref manquant'];

        /* 🔐 LE MONTANT COUVRE-T-IL L'OBJET ? — contrôle unique, ici, parce que
           les QUATRE passerelles (CamerPay, CamPay, MTN, Orange) passent par
           cette fonction. Le placer dans les `init` obligerait à l'écrire quatre
           fois et à le tenir à jour quatre fois.
           Le panier se vérifie ligne par ligne : chaque ligne repasse par cette
           même porte avec son propre intent et son propre montant. */
        $pv = vrt_verifier_prix($db, $state);
        if (!$pv['ok']) {
            vrt_pay_log('[PRIX_REFUSE] ref=' . $ref . ' intent=' . $intent . ' cible=' . $targetId
                . ' paye=' . $pv['paye'] . ' attendu=' . $pv['attendu'] . ' plancher=' . $pv['plancher']);
            $mode = defined('VRT_PRICE_ENFORCE') ? strtolower((string) VRT_PRICE_ENFORCE) : 'strict';
            if ($mode !== 'log') {
                // Échec BRUYANT et non rejouable : la transaction garde son
                // drapeau `granted`, le tableau de bord montre le motif, et
                // l'administrateur tranche à la main. C'est l'inverse exact du
                // symptôme d'origine — le silence.
                return ['changed' => false, 'underpaid' => true,
                        'msg' => 'Sous-paiement REFUSÉ : ' . $pv['paye'] . ' FCFA reçus pour un tarif de '
                               . $pv['attendu'] . ' FCFA (plancher remise incluse : ' . $pv['plancher'] . ')'];
            }
        } elseif ($pv['motif'] === 'remise admise') {
            vrt_pay_log('[PRIX_REMISE] ref=' . $ref . ' intent=' . $intent . ' cible=' . $targetId
                . ' paye=' . $pv['paye'] . ' catalogue=' . $pv['attendu']);
        }

        if ($intent === 'subscription') {
            if (!isset($db['elearning']) || !is_array($db['elearning'])) $db['elearning'] = [];
            if (!isset($db['elearning']['abonnements']) || !is_array($db['elearning']['abonnements'])) $db['elearning']['abonnements'] = [];
            foreach ($db['elearning']['abonnements'] as $a) {
                if (is_array($a) && (string) ($a['ref'] ?? '') === $ref) return ['changed' => false, 'msg' => 'abonnement déjà accordé'];
            }
            $plan = null;
            foreach (($db['elearning']['plans'] ?? []) as $p) {
                if (is_array($p) && (string) ($p['id'] ?? '') === $targetId) { $plan = $p; break; }
            }
            // Formule pas encore synchronisée dans la base : sa durée et son nom
            // viennent du repli, sinon « mensuel » retomberait sur 365 jours.
            if ($plan === null) $plan = vrt_plans_catalogue_code()[$targetId] ?? null;
            /* Plan connu du code : la ligne de la base le complète champ par champ
               (une ligne réduite à un prix ou une promo garde la durée du code). */
            if (isset(vrt_plans_catalogue_code()[$targetId])) $plan = vrt_plan_formule($db, $targetId) ?? $plan;
            $now = (int) round(microtime(true) * 1000);
            /* DURÉE — MIROIR OBLIGATOIRE POUR L'ATELIER.
               La boucle ci-dessus cherche le plan dans `elearning.plans`. Les
               plans de l'Atelier (`ens`, `etab`, `pro`…) n'y sont PAS — c'est
               ce que documente déjà le miroir de PRIX dans
               vrt_prix_catalogue(). `$plan` vaut donc null, et
               vrt_abo_duree_ms('') retombe sur son défaut : 365 jours.

               Cela tombait juste par HASARD, les trois plans étant annuels.
               Un plan mensuel accorderait silencieusement un an pour le prix
               d'un mois — même forme que le trou de prix : un miroir absent,
               aucune erreur levée, et l'écart invisible.

               ⚠️ Tout nouveau plan de l'Atelier doit être inscrit ICI en plus
               de vrt_prix_catalogue(), plat_plans_atelier() et
               plat_paliers(). Quatre endroits, aucun facultatif. */
            $dureeAtelier = ['ens_mois' => 'mensuel', 'ens' => 'annuel',
                             'etab' => 'annuel', 'pro' => 'annuel'];
            $duree = $plan['duree'] ?? '';
            if ($duree === '' && isset($dureeAtelier[$targetId])) $duree = $dureeAtelier[$targetId];
            /* Pack par période (01/12/2026) : valable jusqu'à la fin de l'année scolaire. */
            $finAnnee = ($duree === 'fin_annee_scolaire');
            $finTs = $finAnnee ? vrt_fin_annee_scolaire_ms() : $now + vrt_abo_duree_ms($duree);

            /* ⚠️ ON RÉSOUT LE TITULAIRE AVANT D'ÉCRIRE QUOI QUE CE SOIT.
               Ce bloc écrivait sa ligne, posait `granted`, répondait
               « Abonnement activé »… et n'inscrivait le plan sur aucun compte
               quand l'identifiant reçu n'en désignait aucun. L'abonné payait,
               le tableau de bord affichait une réussite, et l'accès restait
               fermé : le symptôme était l'absence de symptôme.

               Désormais un identifiant FOURNI mais introuvable arrête l'octroi
               net — pas de ligne, pas de drapeau, un motif lisible et une
               transaction que la réconciliation repassera. Un identifiant
               ABSENT reste licite (achat sans compte, saisie manuelle de
               l'administration) : la ligne est écrite pour tracer l'argent, et
               le message ne prétend pas avoir ouvert un accès. */
            $titulaire = null;
            if ($accountId !== '') {
                $titulaire = vrt_resoudre_compte($db, $accountId);
                if (!$titulaire) {
                    return ['changed' => false, 'a_regler' => true,
                            'msg' => 'compte introuvable : ' . $accountId . ' — abonnement NON activé'];
                }
                // La ligne portera l'identifiant canonique, même si le paiement
                // est arrivé sous un login : plus jamais de rapprochement à la main.
                $accountId = (string) ($db[$titulaire['coll']][$titulaire['idx']]['id'] ?? $accountId);
            }

            /* RÉABONNEMENT ANTICIPÉ — les formules au mois se renouvellent à la
               main (le Mobile Money ne prélève pas tout seul). Un abonné qui
               repaie cinq jours avant l'échéance perdait ces cinq jours : la
               nouvelle période partait d'aujourd'hui. Elle part désormais de la
               fin de la période en cours, pour le même plan et le même compte. */
            $duree_ms = $finTs - $now;
            if ($accountId !== '' && !$finAnnee) {   // un pack racheté ne s'allonge pas : il vaut jusqu'au 31 juillet
                foreach ($db['elearning']['abonnements'] as $a) {
                    if (!is_array($a) || (string) ($a['accountId'] ?? '') !== $accountId) continue;
                    if ((string) ($a['plan'] ?? $a['planId'] ?? '') !== $targetId) continue;
                    $st = strtolower((string) ($a['statut'] ?? ''));
                    if (in_array($st, ['expiré', 'expire', 'annulé', 'annule', 'en attente', 'suspendu'], true)) continue;
                    $fin = (int) ($a['dateFinTs'] ?? 0);
                    if ($fin > $now && $fin + $duree_ms > $finTs) $finTs = $fin + $duree_ms;
                }
            }

            $db['elearning']['abonnements'][] = [
                'id' => 'abo_' . bin2hex(random_bytes(5)), 'ref' => $ref,
                'accountId' => $accountId, 'plan' => $targetId, 'planId' => $targetId,
                'planNom' => $plan ? ($plan['nom'] ?? $label) : $label,
                'nom' => $nom, 'tel' => $tel, 'montant' => $montant,
                'date' => date('d/m/Y'), 'dateDebut' => date('c'), 'dateActivation' => date('d/m/Y'),
                'dateFinTs' => $finTs, 'dateFin' => date('d/m/Y', (int) ($finTs / 1000)),
                'statut' => 'Activé', 'via' => 'webhook_serveur',
            ];
            if ($titulaire) {
                $acc = &$db[$titulaire['coll']][$titulaire['idx']];
                if (!isset($acc['plans']) || !is_array($acc['plans'])) $acc['plans'] = [];
                if (!in_array($targetId, $acc['plans'], true)) $acc['plans'][] = $targetId;
                $acc['statut'] = 'actif';
                unset($acc);

                /* FORMULE FAMILLE — un paiement, plusieurs enfants. Chaque enfant
                   reçoit SA ligne d'abonnement, avec la même échéance : la
                   lecture des droits (vrt_account_active_plans) ne connaît que
                   des abonnements par compte, et c'est très bien ainsi — pas de
                   seconde règle d'accès à maintenir. Les identifiants viennent
                   du payeur ; un enfant introuvable n'annule pas les autres, il
                   est signalé pour que le centre le rattache. */
                $max = (int) ($plan['enfantsMax'] ?? 0);
                $benefs = (isset($state['beneficiaires']) && is_array($state['beneficiaires'])) ? $state['beneficiaires'] : [];
                $rattaches = []; $introuvables = [];
                if ($max > 0 && $benefs) {
                    $vus = [$accountId => true];
                    foreach (array_slice($benefs, 0, $max) as $i => $login) {
                        $login = trim((string) $login);
                        if ($login === '') continue;
                        $e = vrt_resoudre_compte($db, $login);
                        if (!$e) { $introuvables[] = mb_substr($login, 0, 32); continue; }
                        $eAcc = &$db[$e['coll']][$e['idx']];
                        $eId  = (string) ($eAcc['id'] ?? '');
                        if ($eId === '' || isset($vus[$eId])) { unset($eAcc); continue; }
                        $vus[$eId] = true;
                        if (!isset($eAcc['plans']) || !is_array($eAcc['plans'])) $eAcc['plans'] = [];
                        if (!in_array($targetId, $eAcc['plans'], true)) $eAcc['plans'][] = $targetId;
                        $eAcc['statut'] = 'actif';
                        $eNom = trim((string) ($eAcc['pre'] ?? '') . ' ' . (string) ($eAcc['nom'] ?? ''));
                        unset($eAcc);
                        $db['elearning']['abonnements'][] = [
                            'id' => 'abo_' . bin2hex(random_bytes(5)), 'ref' => $ref . '#' . ($i + 1),
                            'accountId' => $eId, 'plan' => $targetId, 'planId' => $targetId,
                            'planNom' => ($plan['nom'] ?? $label), 'payeParCompte' => $accountId,
                            'nom' => $eNom, 'tel' => $tel, 'montant' => 0,
                            'date' => date('d/m/Y'), 'dateDebut' => date('c'), 'dateActivation' => date('d/m/Y'),
                            'dateFinTs' => $finTs, 'dateFin' => date('d/m/Y', (int) ($finTs / 1000)),
                            'statut' => 'Activé', 'via' => 'webhook_serveur',
                        ];
                        $rattaches[] = $eId;
                    }
                }
                $msg = 'Abonnement ' . ($plan['nom'] ?? $targetId) . ' activé';
                if ($rattaches)    $msg .= ' — ' . count($rattaches) . ' enfant(s) rattaché(s)';

                /* SMS DE CONFIRMATION (16/10/2026) : formule + date de fin, au
                   numéro qui a payé (sinon celui du compte). Simple mise en file
                   — nous sommes sous le verrou de la base ; l'envoi part après
                   (vrt_grant_entitlement_to_file). Idempotent par référence :
                   un rappel rejoué n'envoie pas un second SMS. Un échec de mise
                   en file n'annule JAMAIS un abonnement payé. */
                if (function_exists('vrt_notify_enfiler')) {
                    $telSms = $tel !== '' ? $tel : (string) ($db[$titulaire['coll']][$titulaire['idx']]['tel'] ?? '');
                    $atelierPlan = isset($dureeAtelier[$targetId]);
                    $nq = vrt_notify_enfiler([
                        'ref' => $ref, 'type' => 'abonnement', 'kind' => 'abonnement',
                        'tel' => $telSms, 'mail' => (string) ($state['clientEmail'] ?? ''),
                        'titre' => (string) ($plan['nom'] ?? ($label !== '' ? $label : $targetId)),
                        // Ce que la formule ouvre (table des droits) : l'abonné sait d'emblée à quoi il a droit.
                        'droits' => function_exists('vrt_droits_resume') ? vrt_droits_resume($targetId, $db) : '',
                        'exp' => (int) floor($finTs / 1000),
                        'lien' => vrt_notify_site() . ($atelierPlan ? '/plateforme/' : '/app.html#abonnements'),
                    ]);
                    if ($nq !== '' && $nq !== 'deja en file') vrt_pay_log('[ABO_REMISE] ref=' . $ref . ' non enfilee : ' . $nq);
                }
                if ($introuvables) {
                    return ['changed' => true, 'a_regler' => true,
                            'msg' => $msg . ' ; identifiant(s) introuvable(s) à rattacher : ' . implode(', ', $introuvables)];
                }
                return ['changed' => true, 'msg' => $msg];
            }
            // Sans titulaire : l'argent est tracé, l'accès reste à attribuer.
            return ['changed' => true, 'a_regler' => true,
                    'msg' => 'Abonnement ' . ($plan['nom'] ?? $targetId)
                           . ' enregistré SANS titulaire — à rattacher à un compte'];
        }

        if ($intent === 'book') {
            if (!isset($db['visitorOrders']) || !is_array($db['visitorOrders'])) $db['visitorOrders'] = [];
            foreach ($db['visitorOrders'] as &$o) {
                if (is_array($o) && (string) ($o['ref'] ?? '') === $ref) {
                    if (($o['statut'] ?? '') === 'Payé') { unset($o); return ['changed' => false, 'msg' => 'commande déjà payée']; }
                    $o['statut'] = 'Payé'; $o['datePaiement'] = date('c'); unset($o);
                    vrt_rec_vente($db, $state, $targetId);   // AVANT vendu++ : fige le passe d'avant
                    vrt_dec_stock($db, $targetId);
                    $lect = vrt_ouvrir_lecture_immediate($db, $targetId, $accountId);
                    return ['changed' => true, 'msg' => 'Commande livre confirmée' . $lect];
                }
            }
            unset($o);
            $db['visitorOrders'][] = [
                'id' => 'ord_' . bin2hex(random_bytes(5)), 'ref' => $ref, 'bid' => $targetId,
                'bookTitle' => preg_replace('/^[^—]*—\s*/u', '', $label), 'nom' => $nom ?: '?', 'tel' => $tel ?: '?',
                'date' => date('d/m/Y'), 'statut' => 'Payé', 'prix' => $montant, 'datePaiement' => date('c'), 'via' => 'webhook_serveur',
            ];
            vrt_rec_vente($db, $state, $targetId);   // AVANT vendu++ : fige le passe d'avant
            vrt_dec_stock($db, $targetId);
            $lect = vrt_ouvrir_lecture_immediate($db, $targetId, $accountId);
            return ['changed' => true, 'msg' => 'Commande livre créée et confirmée' . $lect];
        }

        // v1.7 : LIVRE NUMÉRIQUE — débloque la lecture sécurisée sur le compte
        // (acc.unlockedBooks). Idempotent par ref. Lu par api/secure_pdf.php.
        if ($intent === 'digitalbook') {
            /* SANS COMPTE (15/10/2026) : le compte se crée au paiement, à partir
            du numéro qui a payé, avec un CODE D'ACCÈS envoyé par SMS — voir
            vrt_compte_par_tel(). L'arbitrage du 12/09 (refus de l'achat sans
            compte) tenait à l'absence de mot de passe ; ce code en est un. */
            $bookId = $targetId;
            $codeAcces = ''; $loginAcces = '';
            if ($accountId !== '') {
                $r = vrt_resoudre_compte($db, $accountId);
                if (!$r) return ['changed' => false, 'msg' => 'compte introuvable : ' . $accountId];
            } else {
                $r = vrt_compte_par_tel($db, $tel, $nom);
                if (!$r) return ['changed' => false, 'msg' => 'ni compte ni numéro camerounais valide pour rattacher le livre'];
                $codeAcces = $r['code']; $loginAcces = $r['login'];
            }
            $acc = &$db[$r['coll']][$r['idx']];
            if (!isset($acc['unlockedBooks']) || !is_array($acc['unlockedBooks'])) $acc['unlockedBooks'] = [];
            if (in_array($bookId, $acc['unlockedBooks'], true)) { unset($acc); return ['changed' => false, 'msg' => 'livre déjà débloqué']; }
            $acc['unlockedBooks'][] = $bookId;
            unset($acc);
            /* Un livre numerique n'incrementait aucun compteur : son auteur
               voyait zero vente, quel que soit le nombre de lecteurs payants. */
            vrt_rec_vente($db, $state, $bookId);
            /* Un livre numérique n'a pas de code : l'accès vit sur le compte.
               On prévient quand même l'acheteur, par la même file que les codes
               de cahier (SMS SkySMS en tête) — payer par code marchand l'a fait
               quitter le navigateur, il ne sait pas encore que c'est ouvert.
               Simple écriture locale : nous sommes sous le verrou. */
            if (function_exists('vrt_notify_enfiler')) {
                $livre = function_exists('vrt_catalogue_livre') ? vrt_catalogue_livre($bookId) : null;
                $titreLivre = (string) ($livre['titre'] ?? $livre['title'] ?? preg_replace('/^[^—]*—\s*/u', '', $label));
                $nq = vrt_notify_enfiler([
                    'ref' => $ref, 'tel' => $tel, 'mail' => (string) ($state['clientEmail'] ?? ''),
                    'type' => 'livre', 'kind' => 'livre', 'titre' => $titreLivre,
                    'lien' => vrt_notify_site() . '/app.html#livre?id=' . rawurlencode($bookId),
                    'login' => $loginAcces, 'code' => $codeAcces,
                ]);
                if ($nq !== '') vrt_pay_log('[LIVRE_REMISE] ref=' . $ref . ' non enfilee : ' . $nq);
            }
            return ['changed' => true, 'msg' => 'Livre numérique débloqué'];
        }

        /* LIVRET EN LIGNE — le paiement confirmé ÉMET le code d'accès.
           Aucune intervention humaine : la passerelle confirme, le serveur tire
           un code neuf, l'inscrit au registre et le dépose pour l'acheteur.

           Idempotent DEUX FOIS : ici par `ref` dans DB.livretVentes, et dans
           vrt_livret_emettre() par `ref` dans le registre. Les passerelles
           mobiles rejouent leur notification jusqu'à obtenir un 200 — sans cela,
           un même paiement émettrait plusieurs codes. */
        if ($intent === 'livret' || $intent === 'livret_pack') {
            $bout   = explode(':', $targetId);
            $classe = strtolower(trim((string) ($bout[0] ?? '')));
            $kind   = strtolower(trim((string) ($bout[1] ?? 'livret')));
            // Pack etablissement : N codes d'un coup, pour un proviseur qui
            // equipe une classe entiere sans nous ecrire.
            $n      = ($intent === 'livret_pack') ? max(1, min(500, (int) ($bout[2] ?? 0))) : 1;
            if (!isset(vrt_livret_classes()[$classe])) {
                return ['changed' => false, 'msg' => 'classe de livret inconnue : ' . $classe];
            }
            if (!isset(vrt_livret_kinds()[$kind])) $kind = 'livret';

            if (!isset($db['livretVentes']) || !is_array($db['livretVentes'])) $db['livretVentes'] = [];
            foreach ($db['livretVentes'] as $v) {
                if (is_array($v) && (string) ($v['ref'] ?? '') === $ref) {
                    return ['changed' => false, 'msg' => 'code livret déjà émis'];
                }
            }

            $jours = (int) ($db['tarifs']['livretJours'] ?? 0);
            if ($jours <= 0) $jours = 365;   // une année scolaire

            $em = vrt_livret_emettre([
                'classe' => $classe, 'kind' => $kind, 'n' => $n, 'jours' => $jours,
                'label'  => ($n > 1 ? 'Pack ' . $n . ' — ' : 'Achat ') . $ref, 'ref' => $ref,
            ]);
            if (!$em['ok']) {
                vrt_pay_log('[LIVRET_ECHEC] ref=' . $ref . ' motif=' . (string) ($em['erreur'] ?? '?'));
                return ['changed' => false,
                        'msg' => 'Émission du code impossible (' . (string) ($em['erreur'] ?? '?') . ')'];
            }
            $code = (string) ($em['codes'][0] ?? '');
            if ($code === '') return ['changed' => false, 'msg' => 'code livret déjà émis pour cette référence'];

            /* Bon de livraison : c'est par lui que le navigateur de l'acheteur
               récupère son code (api/livret.php, action « claim »), en prouvant
               qu'il connaît AUSSI les 4 derniers chiffres du numéro payeur.
               Le renvoyer par `payment_*.php?action=status` serait un trou :
               cette action est volontairement non authentifiée et les références
               y sont énumérables. */
            vrt_livret_vente_ecrire($ref, [
                'code'   => $code,                       // le premier, pour compatibilite
                'codes'  => $em['codes'],                // le lot complet (pack etablissement)
                'classe' => $classe,
                'kind'   => $kind,
                'exp'    => (int) ($em['expire'] ?? 0),
                'tel4'   => vrt_livret_tel4_hash($tel),
                'cree'   => time(),
            ]);

            /* ── ET ON LE LUI ENVOIE, AU LIEU DE L'ATTENDRE ───────────────────
               Le bon de livraison ci-dessus se RETIRE : il suppose que
               l'acheteur revienne, sur le même appareil, avec sa référence. Les
               31/08 et 01/09/2026, cinq clients ne sont pas revenus — payer par
               Orange Money oblige à quitter le navigateur, et Android jette
               l'onglet resté derrière. Leur code a attendu sur le serveur
               pendant qu'ils croyaient avoir perdu 1 500 F.

               On met donc la remise en file ICI, où l'on tient encore le numéro
               qui a payé. Simple écriture de fichier : nous sommes SOUS LE
               VERROU de la base, et un appel réseau y bloquerait tous les
               paiements suivants. L'envoi part après, une fois le verrou rendu
               (vrt_grant_entitlement_to_file).

               Best-effort assumé : un échec de mise en file ne doit PAS annuler
               un droit déjà payé — il se lit dans le journal et dans
               `admin_notify_list`. */
            $nq = vrt_notify_enfiler([
                'ref'    => $ref,
                'tel'    => $tel,
                // L'adresse n'est demandée qu'à l'achat, et elle reste
                // facultative : beaucoup d'acheteurs paient par Orange Money
                // sans en avoir une sous la main. La remise doit donc marcher
                // avec l'un OU l'autre, jamais exiger les deux.
                'mail'   => (string) ($state['clientEmail'] ?? ''),
                'classe' => $classe,
                'kind'   => $kind,
                'titre'  => (string) (vrt_livret_classes()[$classe] ?? $classe),
                'code'   => $code,
                'lien'   => vrt_notify_lien($classe),
                'exp'    => (int) ($em['expire'] ?? 0),
                'n'      => $n,
            ]);
            if ($nq !== '') vrt_pay_log('[LIVRET_REMISE] ref=' . $ref . ' non enfilee : ' . $nq);

            $db['livretVentes'][] = [
                'id' => 'lv_' . bin2hex(random_bytes(5)), 'ref' => $ref,
                'classe' => $classe, 'kind' => $kind, 'code' => $code,
                'quantite' => $n, 'codes' => ($n > 1 ? $em['codes'] : null),
                'accountId' => $accountId, 'nom' => $nom ?: '?', 'tel' => $tel ?: '?',
                'montant' => $montant, 'date' => date('d/m/Y'), 'datePaiement' => date('c'),
                'expire' => (int) ($em['expire'] ?? 0), 'statut' => 'Payé', 'via' => 'webhook_serveur',
            ];
            // Le code COMPLET ne va jamais au journal : seuls les 4 derniers
            // caractères, assez pour rapprocher une vente d'une réclamation.
            vrt_pay_log('[LIVRET_CODE] ref=' . $ref . ' classe=' . $classe . ' kind=' . $kind
                . ' code=…' . substr($code, -4));
            return ['changed' => true,
                    'msg' => ($n > 1 ? 'Pack de ' . $n . ' codes ' : 'Code livret ')
                           . strtoupper($classe) . ' ' . $kind . ' émis (…' . substr($code, -4) . ')'];
        }

        if ($intent === 'product') {
            if (!isset($db['visitorOrders']) || !is_array($db['visitorOrders'])) $db['visitorOrders'] = [];
            foreach ($db['visitorOrders'] as $o) {
                if (is_array($o) && (string) ($o['ref'] ?? '') === $ref) return ['changed' => false, 'msg' => 'commande déjà créée'];
            }
            $db['visitorOrders'][] = [
                'id' => 'ord_' . bin2hex(random_bytes(5)), 'ref' => $ref, 'bid' => 'product:' . $targetId,
                'bookTitle' => $label ?: 'Produit', 'nom' => $nom ?: '?', 'tel' => $tel ?: '?',
                'date' => date('d/m/Y'), 'statut' => 'Payé', 'prix' => $montant, 'datePaiement' => date('c'), 'via' => 'webhook_serveur',
            ];
            return ['changed' => true, 'msg' => 'Commande produit confirmée'];
        }

        if ($intent === 'whatsapp_group') {
            if (!isset($db['whatsappGroupes']) || !is_array($db['whatsappGroupes'])) return ['changed' => false, 'msg' => 'groupe introuvable'];
            foreach ($db['whatsappGroupes'] as &$g) {
                if (is_array($g) && (string) ($g['id'] ?? '') === $targetId) {
                    if (!isset($g['membresValides']) || !is_array($g['membresValides'])) $g['membresValides'] = [];
                    $new = ($accountId !== '' && !in_array($accountId, $g['membresValides'], true));
                    if ($new) $g['membresValides'][] = $accountId;
                    unset($g);
                    if ($accountId !== '' && isset($db['visitorAccounts']) && is_array($db['visitorAccounts'])) {
                        foreach ($db['visitorAccounts'] as &$acc2) {
                            if (is_array($acc2) && (string) ($acc2['id'] ?? '') === $accountId) {
                                if (!isset($acc2['waGroupesValides']) || !is_array($acc2['waGroupesValides'])) $acc2['waGroupesValides'] = [];
                                if (!in_array($targetId, $acc2['waGroupesValides'], true)) $acc2['waGroupesValides'][] = $targetId;
                            }
                        }
                        unset($acc2);
                    }
                    return ['changed' => $new, 'msg' => 'Accès groupe WhatsApp accordé'];
                }
            }
            unset($g);
            return ['changed' => false, 'msg' => 'groupe introuvable'];
        }

        if ($intent === 'classroom') {
            if (!isset($db['classrooms']) || !is_array($db['classrooms'])) return ['changed' => false, 'msg' => 'classe introuvable'];
            foreach ($db['classrooms'] as &$cv) {
                if (is_array($cv) && (string) ($cv['id'] ?? '') === $targetId) {
                    if (!isset($cv['students']) || !is_array($cv['students'])) $cv['students'] = [];
                    foreach ($cv['students'] as $st) {
                        if (is_array($st) && (string) ($st['accountId'] ?? '') === $accountId) { unset($cv); return ['changed' => false, 'msg' => 'déjà inscrit']; }
                    }
                    if ($accountId !== '') {
                        $cv['students'][] = ['accountId' => $accountId, 'nom' => $nom ?: '?', 'tel' => $tel ?: '?', 'dateInscription' => date('c'), 'statut' => 'Inscrit'];
                        unset($cv);
                        return ['changed' => true, 'msg' => 'Inscription classe confirmée'];
                    }
                    unset($cv);
                    return ['changed' => false, 'msg' => 'accountId manquant'];
                }
            }
            unset($cv);
            return ['changed' => false, 'msg' => 'classe introuvable'];
        }

        /* ── Tranche de scolarité (échéancier) ────────────────────────────────
           targetId = "<idDuPlan>:<rangDuVersement>". C'est le seul moyen de
           désigner LE versement réglé parmi les N du plan : la référence de
           paiement, elle, est propre à la tentative.
           Sans ce cas, un parent payait sa tranche en ligne et la voyait
           toujours due — l'octroi répondait « intent non géré ». */
        if ($intent === 'echeance') {
            $bout   = explode(':', $targetId);
            $planId = (string) ($bout[0] ?? '');
            $rang   = (int) ($bout[1] ?? 0);
            /* Moyen réellement employé : cette ligne écrivait « CamerPay » pour
               tout le monde, y compris les paiements SkySMS et code marchand. */
            $moyenEch = ['skysms' => 'SkySMS', 'camerpay_cm' => 'CamerPay', 'camerpay' => 'CamerPay'][(string) ($state['provider'] ?? '')] ?? 'Mobile Money';
            if ($planId === 'pay') {
                foreach (($db['payments'] ?? []) as $k => $p) {
                    if (!is_array($p) || (string) ($p['id'] ?? '') !== (string) ($bout[1] ?? '')) continue;
                    if ((string) ($p['stat'] ?? '') === 'Payé') return ['changed' => false, 'msg' => 'scolarité déjà réglée'];
                    $db['payments'][$k] = array_merge($p, ['stat' => 'Payé', 'mode' => $moyenEch, 'dt' => date('d/m/Y'), 'ref' => $ref, 'via' => 'webhook_serveur']);
                    $reste = 0;
                    foreach ($db['payments'] as $w) {
                        if (is_array($w) && (string) ($w['eid'] ?? '') === (string) ($p['eid'] ?? '') && (string) ($w['stat'] ?? '') !== 'Payé') $reste++;
                    }
                    if ($reste === 0) foreach (($db['students'] ?? []) as $si => $st) {
                        if (is_array($st) && (string) ($st['id'] ?? '') === (string) ($p['eid'] ?? '')) $db['students'][$si]['stat'] = 'Payé';
                    }
                    return ['changed' => true, 'msg' => 'Scolarité encaissée'];
                }
                return ['changed' => false, 'msg' => 'scolarité introuvable'];
            }
            if ($planId === '' || $rang <= 0) return ['changed' => false, 'msg' => 'échéance : cible illisible'];
            if (!isset($db['echeanciers']) || !is_array($db['echeanciers'])) return ['changed' => false, 'msg' => 'aucun échéancier'];

            // Indices plutôt que références : une boucle `as &$x` imbriquée avec
            // des `return` au milieu est le meilleur moyen d'écrire dans la
            // mauvaise ligne au tour suivant.
            foreach ($db['echeanciers'] as $pi => $plan) {
                if (!is_array($plan) || (string) ($plan['id'] ?? '') !== $planId) continue;
                $vers = (isset($plan['versements']) && is_array($plan['versements'])) ? $plan['versements'] : [];
                foreach ($vers as $vi => $v) {
                    if (!is_array($v) || (int) ($v['n'] ?? 0) !== $rang) continue;
                    if ((string) ($v['stat'] ?? '') === 'Payé') return ['changed' => false, 'msg' => 'versement déjà réglé'];

                    $mnt = (int) ($v['mnt'] ?? $montant);
                    $db['echeanciers'][$pi]['versements'][$vi]['stat'] = 'Payé';
                    $db['echeanciers'][$pi]['versements'][$vi]['paye'] = date('d/m/Y');
                    if (empty($v['ref'])) $db['echeanciers'][$pi]['versements'][$vi]['ref'] = $ref;

                    // Recette, idempotente par référence (le navigateur du payeur
                    // a pu la créer de son côté avant que la synchro n'arrive).
                    if (!isset($db['payments']) || !is_array($db['payments'])) $db['payments'] = [];
                    $dejaRecette = false;
                    foreach ($db['payments'] as $pay) {
                        if (is_array($pay) && (string) ($pay['ref'] ?? '') === $ref) { $dejaRecette = true; break; }
                    }
                    if (!$dejaRecette) {
                        $db['payments'][] = [
                            'id'   => 'pay_' . bin2hex(random_bytes(4)),
                            'eid'  => (string) ($plan['eid'] ?? ''),
                            'enom' => (string) ($plan['enom'] ?? $nom),
                            'cls'  => (string) ($plan['cls'] ?? ''),
                            'mo'   => (string) ($plan['motif'] ?? 'Scolarité') . ' — versement ' . $rang . '/' . (int) ($plan['nb'] ?? 0),
                            'mnt'  => $mnt, 'mode' => $moyenEch, 'dt' => date('d/m/Y'),
                            'stat' => 'Payé', 'ref' => $ref, 'via' => 'webhook_serveur',
                        ];
                    }

                    // Plan soldé ⇒ l'élève est à jour.
                    $reste = 0;
                    foreach ($db['echeanciers'][$pi]['versements'] as $w) {
                        if (is_array($w) && (string) ($w['stat'] ?? '') !== 'Payé') $reste += (int) ($w['mnt'] ?? 0);
                    }
                    if ($reste === 0 && isset($db['students']) && is_array($db['students'])) {
                        foreach ($db['students'] as $si => $st) {
                            if (is_array($st) && (string) ($st['id'] ?? '') === (string) ($plan['eid'] ?? '')) {
                                $db['students'][$si]['stat'] = 'Payé';
                            }
                        }
                    }
                    return ['changed' => true, 'msg' => 'Versement ' . $rang . ' encaissé'
                        . ($reste === 0 ? ' — scolarité soldée' : '')];
                }
                return ['changed' => false, 'msg' => 'versement ' . $rang . ' introuvable'];
            }
            return ['changed' => false, 'msg' => 'échéancier introuvable'];
        }

        /* ── Panier : N articles réglés en UN paiement ─────────────────────────
           On ne duplique aucune règle : chaque ligne repasse par ce même octroi
           avec son propre intent. La référence est suffixée « #rang » pour que
           l'idempotence de chaque branche joue ligne par ligne — sinon la 2e
           ligne se croirait déjà accordée à cause de la 1re. */
        if ($intent === 'cart') {
            $lignes = (isset($state['lignes']) && is_array($state['lignes'])) ? $state['lignes'] : [];
            if (!$lignes) return ['changed' => false, 'msg' => 'panier sans détail (ligne non transmise)'];
            // Le détail vient du navigateur : il dit QUOI débloquer, il ne décide
            // pas COMBIEN a été encaissé. Le total des lignes est donc ramené au
            // montant réellement payé, sinon une ligne gonflée gonflerait la
            // commande enregistrée (et l'assiette des commissions avec elle).
            $paye = (int) ($state['montant_paye'] ?? $state['montant'] ?? 0);
            $changed = false; $msgs = []; $reste = $paye;
            foreach ($lignes as $i => $l) {
                if (!is_array($l)) continue;
                $sousIntent = (string) ($l['intent'] ?? '');
                if ($sousIntent === '' || $sousIntent === 'cart') continue;
                $mLigne = max(0, (int) ($l['montant'] ?? 0));
                if ($mLigne > $reste) $mLigne = $reste;
                $reste -= $mLigne;
                $sous = $state;
                $sous['intent']   = $sousIntent;
                $sous['targetId'] = (string) ($l['targetId'] ?? '');
                $sous['montant']  = $mLigne;
                // `montant_paye` porte le total du PANIER et prime sur `montant`
                // dans le contrôle de prix : le laisser tel quel ferait passer
                // chaque ligne pour payée au prix du panier entier — une ligne à
                // 0 FCFA glissée dans un panier de 20 000 aurait été accordée.
                $sous['montant_paye'] = $mLigne;
                $sous['label']    = (string) ($l['label'] ?? $label);
                $sous['ref']      = $ref . '#' . ($i + 1);
                unset($sous['lignes']);
                $r = vrt_grant_entitlement($db, $sous);
                if (!empty($r['changed'])) $changed = true;
                if (!empty($r['msg']))     $msgs[] = $r['msg'];
            }
            return ['changed' => $changed,
                    'msg' => 'Panier (' . count($lignes) . ') : ' . ($msgs ? implode(' · ', $msgs) : 'rien à activer')];
        }

        /* ── CRÉDITS IA (intent `ia`) ─────────────────────────────────────────
           Le bouton « Crédits Prof. Ambassa » vendait 20 questions vers un
           tiroir `unlockedIA` que RIEN ne lisait : ni compteur, ni garde. Le
           client payait 500 FCFA et ne recevait rien du tout, même sur son
           propre appareil, et un second achat était encore plus muet (le tiroir
           dédoublonnait la même valeur). Les jetons deviennent donc un SOLDE.
           Le nombre vient de la base (jamais du client), et `iaCreditRefs`
           rend l'octroi idempotent : un webhook rejoué ne crédite pas deux fois. */
        if ($intent === 'ia') {
            if ($accountId === '') return ['changed' => false, 'msg' => 'accountId manquant'];
            $jetons = (int) ($db['microPrix']['ia']['jetons'] ?? 20);
            if ($jetons <= 0) $jetons = 20;
            foreach (['visitorAccounts', 'studentAccounts'] as $coll) {
                if (!isset($db[$coll]) || !is_array($db[$coll])) continue;
                foreach ($db[$coll] as &$acc) {
                    if (!is_array($acc) || (string) ($acc['id'] ?? '') !== $accountId) continue;
                    if (!isset($acc['iaCreditRefs']) || !is_array($acc['iaCreditRefs'])) $acc['iaCreditRefs'] = [];
                    if (in_array($ref, $acc['iaCreditRefs'], true)) { unset($acc); return ['changed' => false, 'msg' => 'crédits IA déjà accordés']; }
                    $acc['iaCredits']      = (int) ($acc['iaCredits'] ?? 0) + $jetons;
                    $acc['iaCreditRefs'][] = $ref;
                    $solde = (int) $acc['iaCredits'];
                    unset($acc);
                    return ['changed' => true, 'msg' => $jetons . ' crédits IA ajoutés (solde ' . $solde . ')'];
                }
                unset($acc);
            }
            return ['changed' => false, 'msg' => 'compte introuvable pour les crédits IA'];
        }

        /* ── ACHATS À L'UNITÉ ──────────────────────────────────────────────────
           Contenu e-learning, œuvre, laboratoire, cours marketplace et
           micro-achats. Le navigateur savait les activer (branche `default` de
           _payAutoActivate), le serveur non : il répondait « intent non géré ».
           Conséquence, avec CamerPay qui fait SORTIR le payeur de l'application :
           un client qui fermait l'onglet avant la confirmation payait et
           n'obtenait rien nulle part, et le droit gagné par ceux qui restaient
           ne vivait que dans leur localStorage — perdu au changement d'appareil.
           Miroir EXACT de _payAccorderDroit() : mêmes tiroirs, même clé. */
        /* FRAIS D'INSCRIPTION — ce n'est PAS un tiroir.
           Les intents ci-dessous ouvrent un accès en ajoutant un identifiant à
           une liste. L'inscription, elle, ne débloque rien : elle change l'ÉTAT
           du compte. D'où une branche à part.
           Idempotent : un compte déjà actif renvoie « changed:false », sinon une
           double notification du webhook rejouerait l'activation et écraserait
           la date de règlement. */
        if ($intent === 'inscription') {
            if ($accountId === '') return ['changed' => false, 'msg' => 'accountId manquant'];
            foreach (['visitorAccounts', 'studentAccounts'] as $coll) {
                if (!isset($db[$coll]) || !is_array($db[$coll])) continue;
                foreach ($db[$coll] as &$acc) {
                    if (!is_array($acc) || (string) ($acc['id'] ?? '') !== $accountId) continue;
                    $st = (string) ($acc['statut'] ?? '');
                    if ($st === 'actif' || !empty($acc['inscriptionPayee'])) {
                        unset($acc);
                        return ['changed' => false, 'msg' => 'inscription déjà réglée'];
                    }
                    $acc['statut']           = 'actif';
                    $acc['inscriptionPayee'] = date('c');
                    unset($acc);
                    return ['changed' => true, 'msg' => 'Inscription validée'];
                }
                unset($acc);
            }
            return ['changed' => false, 'msg' => 'compte introuvable'];
        }

        /* ÉPREUVE SÉQUENTIELLE / EXAMEN BLANC À L'UNITÉ (15/11/2026) — sans compte.
           Deux chemins d'accès, indépendants :
           1. l'appareil qui a payé présente la référence et sa clé secrète
              (api/apprendre.php, action « achat ») : rien à écrire ici, l'état
              de paiement « payé + octroyé » suffit ;
           2. un COMPTE porte « sequentielle:<id> » dans unlockedUnits, pour la
              rouvrir ailleurs : compte connecté, sinon retrouvé ou créé par le
              numéro qui a payé (code d'accès par SMS, comme un livre).
           Sans compte ni numéro exploitable, l'achat reste valable par le chemin 1 :
           ce n'est donc PAS un octroi bloqué. */
        if ($intent === 'sequentielle') {
            if (!preg_match('/^[a-z0-9][a-z0-9-]{2,80}$/', $targetId)) return ['changed' => false, 'msg' => 'épreuve invalide'];
            /* Idempotent PAR RÉFÉRENCE : les passerelles rejouent leur rappel jusqu'au
               200 ; sans ce registre, chaque rejeu renverrait un SMS. Le registre sert
               aussi le suivi des ventes (DB.epreuveVentes). */
            /* La file des SMS est un FICHIER par référence, hors de la base : une synchro
               de l'administration, qui peut écraser ce que le serveur écrit dans la base,
               ne l'efface pas. C'est elle qui fait foi pour ne jamais recréer un compte
               (donc un second code d'accès, qui rendrait le premier faux). */
            if (function_exists('vrt_notify_lire') && vrt_notify_lire($ref) !== null) {
                return ['changed' => false, 'msg' => 'épreuve déjà débloquée (remise en file)'];
            }
            if (!isset($db['epreuveVentes']) || !is_array($db['epreuveVentes'])) $db['epreuveVentes'] = [];
            foreach ($db['epreuveVentes'] as $ev) {
                if (is_array($ev) && (string) ($ev['ref'] ?? '') === $ref) return ['changed' => false, 'msg' => 'épreuve déjà débloquée'];
            }
            $cle = 'sequentielle:' . $targetId;
            $codeAcces = ''; $loginAcces = '';
            $r = $accountId !== '' ? vrt_resoudre_compte($db, $accountId) : null;
            if (!$r && $tel !== '') {
                $r = vrt_compte_par_tel($db, $tel, $nom);
                if ($r) {
                    $codeAcces = $r['code']; $loginAcces = $r['login'];
                    if ($codeAcces !== '') $db[$r['coll']][$r['idx']]['creeVia'] = 'achat_epreuve';
                }
            }
            if (function_exists('vrt_notify_enfiler') && $tel !== '') {
                $nq = vrt_notify_enfiler([
                    'ref' => $ref, 'tel' => $tel, 'mail' => (string) ($state['clientEmail'] ?? ''),
                    'type' => 'epreuve', 'kind' => 'epreuve', 'titre' => preg_replace('/^[^—]*—\s*/u', '', $label),
                    'lien' => vrt_notify_site() . '/ressources/sequentielles/' . rawurlencode($targetId) . '.html',
                    'login' => $loginAcces, 'code' => $codeAcces,
                ]);
                /* File illisible ou pleine : un compte créé à l'instant porterait un code que
                   personne ne recevra. On le retire (il vient d'être ajouté en fin de liste) et
                   on BLOQUE l'octroi : la réconciliation le rejouera, avec un code neuf qui,
                   lui, partira. L'appareil qui a payé n'en dépend pas pour ouvrir l'épreuve. */
                if ($nq === 'ecriture impossible') {
                    if ($codeAcces !== '' && $r) { array_splice($db[$r['coll']], $r['idx'], 1); }
                    vrt_pay_log('[EPREUVE_REMISE] ref=' . $ref . ' file des SMS illisible : octroi reporté');
                    return ['changed' => false, 'bloque' => true, 'msg' => 'remise SMS impossible, octroi reporté'];
                }
                if ($nq !== '' && $nq !== 'deja en file') vrt_pay_log('[EPREUVE_REMISE] ref=' . $ref . ' non enfilee : ' . $nq);
            }
            if ($r) {
                $acc = &$db[$r['coll']][$r['idx']];
                if (!isset($acc['unlockedUnits']) || !is_array($acc['unlockedUnits'])) $acc['unlockedUnits'] = [];
                if (!in_array($cle, $acc['unlockedUnits'], true)) $acc['unlockedUnits'][] = $cle;
                unset($acc);
            }
            $db['epreuveVentes'][] = ['ref' => $ref, 'id' => $targetId, 'montant' => $montant, 'date' => date('c'),
                                      'accountId' => $accountId, 'tel' => $tel !== '' ? substr($tel, 0, 3) . '…' . substr($tel, -3) : ''];
            return ['changed' => true, 'msg' => 'Épreuve débloquée' . ($r ? '' : ' (appareil de l’acheteur)')];
        }

        $tiroirs = [
            'contenu'        => 'unlockedContenus',
            'oeuvre'         => 'unlockedOeuvres',
            'labo'           => 'unlockedLabos',
            'marketplace'    => 'unlockedItems',
            'micro_epreuve'  => 'unlockedUnits',
            'micro_chapitre' => 'unlockedUnits',
            'micro_fiche'    => 'unlockedUnits',
            'micro_labo'     => 'unlockedUnits',
        ];
        if (isset($tiroirs[$intent])) {
            if ($accountId === '') return ['changed' => false, 'msg' => 'accountId manquant'];
            if ($targetId === '')  return ['changed' => false, 'msg' => 'targetId manquant'];
            $tiroir = $tiroirs[$intent];
            // Les micro-achats partagent UN tiroir : sans le préfixe d'intent,
            // la fiche n° 12 débloquerait le labo n° 12.
            $cle = ($tiroir === 'unlockedUnits') ? ($intent . ':' . $targetId) : $targetId;
            foreach (['visitorAccounts', 'studentAccounts'] as $coll) {
                if (!isset($db[$coll]) || !is_array($db[$coll])) continue;
                foreach ($db[$coll] as &$acc) {
                    if (!is_array($acc) || (string) ($acc['id'] ?? '') !== $accountId) continue;
                    if (!isset($acc[$tiroir]) || !is_array($acc[$tiroir])) $acc[$tiroir] = [];
                    if (in_array($cle, $acc[$tiroir], true)) { unset($acc); return ['changed' => false, 'msg' => 'accès déjà ouvert']; }
                    $acc[$tiroir][] = $cle;
                    unset($acc);
                    return ['changed' => true, 'msg' => 'Accès ouvert (' . $intent . ')'];
                }
                unset($acc);
            }
            return ['changed' => false, 'msg' => 'compte introuvable'];
        }

        return ['changed' => false, 'msg' => 'intent non géré: ' . $intent];
    }

    /** Table des paliers de partenariat, telle qu'elle vit dans la base (l'admin
     *  peut la modifier), avec le repli sur les valeurs par défaut du client. */
    function vrt_paliers_partenaires(array $db): array {
        $l = (isset($db['partnerLevels']) && is_array($db['partnerLevels'])) ? $db['partnerLevels'] : [];
        /* Grille alignée sur celle du navigateur (VERITAS_PALIERS_PARTENAIRE).
           Elle plafonnait à 12 % : un partenaire à qui l'on promettait 18 %
           en touchait 12, sans que rien ne le signale — le serveur ramenait
           silencieusement au taux qu'il connaissait. */
        $defaut = [
            'bronze'  => ['commission' => 0.10], 'argent'  => ['commission' => 0.12],
            'or'      => ['commission' => 0.15], 'diamant' => ['commission' => 0.18],
        ];
        foreach ($defaut as $k => $v) {
            if (!isset($l[$k]) || !is_array($l[$k]) || !isset($l[$k]['commission'])) $l[$k] = $v;
        }
        return $l;
    }

    /**
     * Commissions de code promo : ce que le serveur accepte VRAIMENT d'inscrire.
     *
     * Le navigateur propose, le serveur dispose. Pour chaque ligne reçue :
     *   1. le partenaire doit exister ET être actif dans la base ;
     *   2. le taux vient du PALIER enregistré, jamais du champ envoyé ;
     *   3. l'assiette est bornée au montant RÉELLEMENT encaissé ;
     *   4. la valeur envoyée par le client ne sert que de plafond (on prend le
     *      minimum des deux — un client honnête tombe juste, un client malveillant
     *      est ramené au taux réel) ;
     *   5. le cumul de la vente ne peut pas dépasser la moitié de l'encaissement ;
     *   6. dix lignes au maximum, et seuls les champs connus sont recopiés.
     * Toute ligne rejetée est journalisée : une tentative doit laisser une trace.
     */
    /** Taux d'un apporteur d'après le VOLUME qu'il a réellement amené.
     *
     *  Miroir serveur de `_palierPartenaire` : 1-5 → 10 %, 6-20 → 12 %,
     *  21-50 → 15 %, 51+ → 18 %.
     *
     *  On ne compte QUE les filleuls dont le compte est actif ET réglé. Compter
     *  les inscriptions rémunérerait des comptes créés en masse et jamais payés
     *  — c'est précisément ce que le modèle veut éviter.
     */
    function vrt_taux_par_volume(array $db, string $partnerId): float {
        if ($partnerId === '') return 0.0;
        $parr = (isset($db['parrainages']) && is_array($db['parrainages'])) ? $db['parrainages'] : [];
        if (!$parr) return 0.0;

        /* Index des comptes réglés, construit une fois : sans lui, on relit
           toutes les collections pour chaque filleul (N×M sur des bases qui
           dépassent le millier de comptes). */
        $regles = [];
        foreach (['visitorAccounts', 'studentAccounts'] as $coll) {
            if (!isset($db[$coll]) || !is_array($db[$coll])) continue;
            foreach ($db[$coll] as $acc) {
                if (!is_array($acc)) continue;
                $actif = ((string) ($acc['statut'] ?? '') === 'actif');
                $paye  = !empty($acc['inscriptionPayee']) || !empty($acc['plans']) || !empty($acc['abonnement']);
                if ($actif && $paye && isset($acc['id'])) $regles[(string) $acc['id']] = true;
            }
        }

        $n = 0;
        foreach ($parr as $p) {
            if (!is_array($p) || empty($p['confirmed'])) continue;
            if ((string) ($p['parrainId'] ?? '') !== $partnerId) continue;
            $fid = (string) ($p['filleulId'] ?? '');
            if ($fid !== '' && isset($regles[$fid])) $n++;
        }

        if ($n < 1)  return 0.0;
        if ($n <= 5) return 0.10;
        if ($n <= 20) return 0.12;
        if ($n <= 50) return 0.15;
        return 0.18;
    }

    function vrt_commissions_verifiees(array $db, array $state): array {
        $brut = (isset($state['commissions']) && is_array($state['commissions'])) ? $state['commissions'] : [];
        if (!$brut) return [];

        $ref   = (string) ($state['ref'] ?? '');
        $paye  = (int) ($state['montant_paye'] ?? $state['montant'] ?? 0);
        if ($paye <= 0) return [];
        $plafondVente = (int) floor($paye * 0.5);   // garde-fou global de la vente
        $paliers  = vrt_paliers_partenaires($db);
        $partners = (isset($db['partners']) && is_array($db['partners'])) ? $db['partners'] : [];

        $out = []; $cumul = 0; $n = 0;
        foreach ($brut as $c) {
            if (!is_array($c) || empty($c['id'])) continue;
            if (++$n > 10) { vrt_pay_log("[COMMISSION_REFUSEE] ref=$ref motif=plus de 10 lignes"); break; }

            $pid = (string) ($c['partnerId'] ?? '');
            $partenaire = null;
            foreach ($partners as $p) {
                if (is_array($p) && (string) ($p['id'] ?? '') === $pid) { $partenaire = $p; break; }
            }
            if (!$partenaire) { vrt_pay_log("[COMMISSION_REFUSEE] ref=$ref partenaire=$pid motif=inconnu"); continue; }
            if ((string) ($partenaire['status'] ?? '') !== 'active') {
                vrt_pay_log("[COMMISSION_REFUSEE] ref=$ref partenaire=$pid motif=non actif"); continue;
            }

            /* UN SEUL TAUX (grille du 16/10/2026) : celui de l'enseignant-
               partenaire, 20 % par défaut, réglé dans le registre du Code ami.
               Les paliers Bronze · Argent · Or · Diamant ne changent plus le
               taux et ne versent plus de prime : ils restent une distinction
               (le nombre de ventes et un parchemin). Taux progressif + prime de
               palier + commission de code, c'était payer deux fois la même
               vente. */
            $taux = function_exists('vrt_parr_cfg') ? ((int) vrt_parr_cfg($db)['commissionPartenairePct']) / 100 : 0.20;
            if ($taux <= 0 || $taux > 0.5) $taux = 0.20;

            $assiette = (int) ($c['saleAmount'] ?? 0);
            if ($assiette <= 0 || $assiette > $paye) $assiette = $paye;   // jamais plus que l'encaissé
            $attendu  = (int) round($assiette * $taux);
            $demande  = (int) ($c['commissionAmount'] ?? 0);
            $montant  = ($demande > 0) ? min($demande, $attendu) : $attendu;
            if ($montant <= 0) continue;
            if ($demande > $attendu) {
                vrt_pay_log("[COMMISSION_PLAFONNEE] ref=$ref partenaire=$pid demande=$demande retenu=$montant taux=$taux");
            }
            if ($cumul + $montant > $plafondVente) {
                vrt_pay_log("[COMMISSION_REFUSEE] ref=$ref partenaire=$pid motif=cumul>50% de $paye");
                continue;
            }
            $cumul += $montant;

            // Recopie par liste blanche : aucun champ inconnu ne rentre en base.
            $out[] = [
                'id'               => mb_substr((string) $c['id'], 0, 40),
                'partnerId'        => $pid,
                'type'             => 'sale',
                'refType'          => mb_substr((string) ($c['refType']  ?? 'other'), 0, 30),
                'refId'            => mb_substr((string) ($c['refId']    ?? ''), 0, 64),
                'refLabel'         => mb_substr((string) ($c['refLabel'] ?? ''), 0, 120),
                'saleAmount'       => $assiette,
                'commissionPct'    => $taux,
                'commissionAmount' => $montant,
                'qty'              => max(1, min(999, (int) ($c['qty'] ?? 1))),
                'status'           => 'validated',
                'date'             => date('d/m/Y'),
                'validatedAt'      => date('Y-m-d'),
                'paymentRef'       => $ref,
                'via'              => 'webhook_serveur',
            ];
        }
        return $out;
    }

    /** Journal des décisions d'argent prises côté serveur (hors webhook log).
     *
     * ⚠️ IL N'AVAIT AUCUNE BORNE, et c'était le seul. Mesuré le 28/08/2026 :
     * 383,8 Ko, contre 14,1 Ko pour le deuxième journal du dossier — vingt-sept
     * fois plus. Tous les autres se tronquent (db.php à 1 000 lignes,
     * camerpayLog à 1 Mo, la sentinelle, le proxy IA) ; celui-ci grossissait
     * seul, à chaque décision d'argent, sans que rien ne le rattrape.
     *
     * Ce que cela coûte n'est pas le disque : c'est le SITE. L'hébergement est
     * mutualisé, et un quota atteint met tout en erreur 500 — y compris les
     * pages statiques qui n'ont rien à voir avec les paiements. Le projet
     * connaît déjà ce raisonnement, il est écrit tel quel dans la rotation des
     * sauvegardes de `vrt_grant_entitlement_to_file`.
     *
     * Même motif que camerpayLog, avec un plafond plus bas : ces lignes sont
     * courtes et 512 Ko en couvrent des milliers. On garde la moitié la plus
     * récente — un journal d'argent sert à comprendre ce qui vient de se
     * passer, l'archivage durable est l'affaire des fichiers d'état, qui, eux,
     * portent le verdict de chaque transaction.
     */
    function vrt_pay_log(string $ligne): void {
        vrt_log_borne(__DIR__ . '/data/_commissions_log.txt', date('c') . ' ' . $ligne);
    }

    /**
     * Journal qui ne peut pas remplir le disque. Au-delà de $max octets, on ne
     * garde que la moitié la plus récente.
     *
     * Écrit une fois ici plutôt que recopié dans chaque endpoint : le motif
     * existait déjà dans db.php (1 000 lignes), camerpayLog (1 Mo), la
     * sentinelle et le proxy IA — mais PAS dans les journaux de webhook
     * d'Orange Money et de MTN MoMo, qui recopient le payload REÇU en entier.
     * Ces deux endpoints sont publics et non authentifiés au sens HTTP :
     * quiconque connaît l'URL peut donc faire grossir un fichier du serveur
     * autant qu'il veut. Sur un hébergement mutualisé, un quota atteint ne
     * casse pas seulement le paiement : il met TOUT le site en erreur 500,
     * pages statiques comprises.
     */
    function vrt_log_borne(string $fichier, string $ligne, int $max = 524288): void {
        if (@filesize($fichier) > $max) {
            $garde = @file_get_contents($fichier, false, null, (int) ($max / 2));
            if ($garde !== false) {
                @file_put_contents($fichier, "... [journal tronque] ...\n" . $garde, LOCK_EX);
            }
        }
        @file_put_contents($fichier, $ligne . "\n", FILE_APPEND | LOCK_EX);
    }

    /**
     * Octroi sur le FICHIER de base partagé : read-modify-write sous flock + backup
     * horodaté. Best-effort : renvoie un tableau, ne lève jamais. À appeler depuis
     * les webhooks de paiement une fois le statut « paid » établi de façon vérifiée.
     */
    function vrt_grant_entitlement_to_file(array $state): array {
        $f = vrt_db_file();
        if (!is_file($f)) return ['ok' => false, 'changed' => false, 'msg' => 'base absente'];
        $fp = @fopen($f, 'c+');
        if (!$fp) return ['ok' => false, 'changed' => false, 'msg' => 'ouverture impossible'];
        if (!flock($fp, LOCK_EX)) { fclose($fp); return ['ok' => false, 'changed' => false, 'msg' => 'verrou indisponible']; }
        if (($fp = vrt_db_suivre($fp, $f)) === false) return ['ok' => false, 'changed' => false, 'msg' => 'verrou indisponible'];
        $cur = stream_get_contents($fp);
        $db = json_decode((string) $cur, true);
        if (!is_array($db)) { flock($fp, LOCK_UN); fclose($fp); return ['ok' => false, 'changed' => false, 'msg' => 'base illisible']; }

        $bkDir = dirname($f) . '/_backups';
        if (!is_dir($bkDir)) @mkdir($bkDir, 0750, true);
        @file_put_contents($bkDir . '/veritas_db.' . date('Ymd_His') . '.' . bin2hex(random_bytes(3)) . '.pay.json', $cur);

        /* ROTATION — rien n'effaçait ces sauvegardes.
           Une copie complète de la base est écrite AVANT chaque octroi. La base
           pèse plusieurs mégaoctets : à raison d'un fichier par paiement, et sans
           personne pour faire le ménage, le dossier grossit jusqu'à saturer le
           quota d'un hébergement mutualisé — et un disque plein met TOUT le site
           en erreur 500, y compris les pages statiques qui n'ont rien à voir.
           C'est un filet de sécurité, pas un archivage : les 40 dernières
           suffisent largement à rattraper une écriture fautive, et l'export
           manuel reste le vrai outil de conservation. */
        $anciennes = glob($bkDir . '/veritas_db.*.pay.json') ?: [];
        if (count($anciennes) > 40) {
            sort($anciennes);                                   // horodatage en tête = ordre chronologique
            foreach (array_slice($anciennes, 0, count($anciennes) - 40) as $vieux) @unlink($vieux);
        }

        $res = vrt_grant_entitlement($db, $state);

        // ── Partage de revenus (auteurs / parrains) ──────────────────────────
        // ⚠️ CE BLOC MANIPULE DE L'ARGENT QUI SORT. Il recopiait telle quelle la
        //    liste `commissions` envoyée par le NAVIGATEUR et la marquait
        //    « validated ». Or `?action=init` est ouvert aux clients (jeton
        //    public) : n'importe qui pouvait payer 100 FCFA en joignant
        //    { partnerId: <le sien>, commissionAmount: 2000000 } et voir la somme
        //    créditée au solde de versement — puis partir toute seule si le
        //    versement automatique est actif. Le montant est désormais RECALCULÉ
        //    ici, à partir du palier du partenaire tel qu'il est enregistré dans
        //    la base : la valeur du client n'est plus qu'un plafond.
        $commChanged = false;
        /* CODE AMI : la commission est calculée et CRÉDITÉE ici, par le serveur,
           à la seconde où l'octroi réussit — que le payeur ait gardé son onglet
           ouvert ou non. Idempotente par référence (registre dédié). Quand un
           code a été validé à l'initiation, la liste `commissions` du navigateur
           est ignorée : deux chemins pour la même vente paieraient deux fois. */
        $parr = ['benef' => '', 'commission' => 0, 'aVerser' => false];
        /* ⚠️ UN PANIER PHYSIQUE N'OUVRE RIEN, ET C'EST SON SUCCÈS.
           Le crédit n'était accordé que « si l'octroi a réellement ouvert quelque
           chose » — garde juste pour le numérique, où un octroi vide signale un
           échec. Mais une commande de manuels papier n'ouvre aucun accès : elle
           rend TOUJOURS `changed:false`. Le filleul aurait eu sa remise, et le
           parrain n'aurait jamais touché sa commission. `panierPhysique` est écrit
           par le SERVEUR à l'initiation (vrt_parr_panier_physique) ; on n'arrive
           ici que pour un paiement confirmé (camerpayGrant exige status « paid »),
           et vrt_parr_crediter() est idempotente par référence : une
           réconciliation qui rejoue ne crédite pas deux fois. */
        $panierPhysiquePaye = ($state['intent'] ?? '') === 'cart'
            && !empty($state['parrainage']['panierPhysique']);
        if ((!empty($res['changed']) || $panierPhysiquePaye)
            && !empty($state['parrainage']) && function_exists('vrt_parr_crediter')) {
            try {
                $parr = vrt_parr_crediter($db, $state);
                if (!empty($parr['dbModifiee'])) $commChanged = true;
            } catch (\Throwable $e) {
                vrt_pay_log('[PARRAINAGE_ERR] ref=' . ($state['ref'] ?? '') . ' ' . $e->getMessage());
            }
        }
        $commissionsOk = empty($state['parrainage']) ? vrt_commissions_verifiees($db, $state) : [];
        if ($commissionsOk) {
            if (!isset($db['commissions']) || !is_array($db['commissions'])) $db['commissions'] = [];
            $seen = [];
            foreach ($db['commissions'] as $c) { if (is_array($c) && isset($c['id'])) $seen[(string) $c['id']] = true; }
            foreach ($commissionsOk as $c) {
                if (isset($seen[(string) $c['id']])) continue;
                $db['commissions'][] = $c;
                $seen[(string) $c['id']] = true;
                $commChanged = true;
            }
        }

        /* RÉPARTITION (grille du 16/10/2026) : chaque abonnement payé, avec ou
           sans code, est inscrit au registre — partenaire / co-gérants 30 % /
           pool des enseignants. Idempotent par référence ; une erreur ici ne
           doit jamais faire échouer l'octroi déjà accordé. */
        if (!empty($res['changed']) && ($state['intent'] ?? '') === 'subscription'
            && function_exists('vrt_parr_repartition_noter')) {
            try {
                $partRep = (int) ($parr['commission'] ?? 0);
                foreach ($commissionsOk as $c) $partRep += (int) ($c['commissionAmount'] ?? 0);
                vrt_parr_repartition_noter($db, $state, $partRep, (string) ($parr['benef'] ?? ''));
            } catch (\Throwable $e) {
                vrt_pay_log('[REPARTITION_ERR] ref=' . ($state['ref'] ?? '') . ' ' . $e->getMessage());
            }
        }

        $changed = (!empty($res['changed']) || $commChanged);
        if ($changed) {
            $db['lastModified'] = (int) round(microtime(true) * 1000);
            $enc = json_encode($db, JSON_UNESCAPED_UNICODE);
            if ($enc !== false) { ftruncate($fp, 0); rewind($fp); fwrite($fp, $enc); fflush($fp); }
        }
        flock($fp, LOCK_UN);
        fclose($fp);

        /* ── LA REMISE PART ICI, ET PAS UNE LIGNE PLUS HAUT ───────────────────
           `vrt_grant_entitlement()` a mis le code en file ; l'envoi, lui, est un
           appel réseau de plusieurs secondes. Le faire sous `flock` aurait tenu
           la base entière fermée pendant qu'une passerelle SMS réfléchit — donc
           bloqué les paiements arrivant en même temps, pour un SMS.

           Budget de trois messages : celui qu'on vient d'émettre, plus deux
           retards rattrapés au passage. Une passerelle de paiement attend notre
           200 ; au-delà, elle conclut à l'échec et rejoue le webhook.

           Ne lève jamais, ne change pas le verdict rendu à la passerelle : un
           SMS qui ne part pas est un incident de livraison, pas un paiement
           raté. Le journal et `admin_notify_list` le disent. */
        $remise = ['tentes' => 0, 'envoyes' => 0, 'restants' => 0];
        try { $remise = vrt_notify_vider(3); } catch (\Throwable $e) {
            vrt_pay_log('[REMISE_ECHEC] ' . $e->getMessage());
        }

        /* ── « ok » NE VEUT PAS DIRE « L'ACCÈS EST OUVERT » ───────────────────
           Ce `ok` ne dit qu'une chose : la base était lisible et le verrou
           obtenu. Il valait `true` y compris quand l'octroi n'avait RIEN
           ouvert — « accountId manquant », « compte introuvable ». Or
           camerpayGrant() posait `granted` sur ce seul `ok`, et sa première
           ligne est `if (!empty($state['granted'])) return;` : la transaction
           sortait du circuit de réconciliation pour toujours. Argent encaissé,
           accès fermé, et plus personne pour repasser derrière.

           On distingue donc trois issues, et le fichier d'état les porte :
             · `changed`  — quelque chose a été écrit, l'accès est ouvert ;
             · `deja`     — c'était déjà fait (webhook rejoué) : succès, on ne
                            rejoue pas, une passerelle rejoue jusqu'au 200 ;
             · `bloque`   — rien n'a été ouvert et ce n'est pas un rejeu. Seul
                            un humain peut trancher.

           ⚠️ CONVENTION : tout retour idempotent de vrt_grant_entitlement()
           DOIT contenir le mot « déjà ». C'est ce mot qui le distingue d'un
           échec. Un nouveau cas idempotent rédigé autrement serait classé
           « bloqué » — bruyant, jamais silencieux : on préfère une alerte de
           trop à un accès payé qui se perd sans bruit. */
        $msgRes = (string) ($res['msg'] ?? '');
        $deja   = (function_exists('mb_stripos') ? mb_stripos($msgRes, 'déjà') : stripos($msgRes, 'déjà')) !== false;
        $bloque = empty($res['changed']) && !$deja;

        return ['ok' => true, 'changed' => $changed, 'msg' => $msgRes,
                'remise' => $remise,
                // Le versement éventuel part APRÈS le verrou de la base, depuis
                // la passerelle qui sait parler au fournisseur (camerpayGrant).
                'parrainage' => $parr,
                // Remonté jusqu'au fichier d'état par camerpayGrant() : un refus
                // de prix doit être LISIBLE dans le tableau de bord, pas seulement
                // dans un journal que personne n'ouvre.
                'underpaid' => !empty($res['underpaid']),
                'deja'      => $deja,
                'bloque'    => $bloque,
                /* `a_regler` remontait jusqu'ici puis disparaissait : seul
                   `underpaid` était relayé. Un « compte introuvable » demandait
                   donc une décision humaine que personne ne voyait jamais. */
                'a_regler'  => !empty($res['a_regler']) || $bloque];
    }
}
