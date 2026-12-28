<?php
/**
 * api/plateforme.php — Atelier de Français : corpus, état de groupe et quotas
 * © 2024-2026 Jacques Miterand TAKOU (Mythe Errant). Tous droits réservés.
 * Œuvre protégée — Loi camerounaise n° 2000/011 + Convention de Berne.
 *
 * BUT
 *   Servir à l'Atelier de Français (plateforme/) ce qui ne peut pas vivre dans
 *   le navigateur : le corpus sous condition de droit, l'état partagé d'un
 *   groupe d'établissement, et le décompte des quotas.
 *
 * POURQUOI LE CORPUS PASSE PAR ICI
 *   Les 1040 textes et 137 citations sont le produit vendu. Livrés en fichier
 *   .js statique, ils
 *   sont téléchargeables par n'importe qui avec l'URL — l'abonnement ne
 *   protégerait alors que l'interface, pas la marchandise. Ils vivent donc
 *   dans api/data/ (dossier « Require all denied ») et ne sortent qu'après
 *   vérification du droit.
 *
 * DROIT D'ACCÈS — deux portes, dans cet ordre
 *   1. un abonnement actif (plans de l'Atelier), ou
 *   2. la période d'essai, dont la durée est réglée par l'administration
 *      (jours d'essai + cadeau de bienvenue). Le premier accès est horodaté
 *      côté SERVEUR : sans cela, vider son navigateur relancerait l'essai.
 *
 * QUOTAS
 *   Incrément atomique sous flock, par utilisateur ET par équipe, avec remise
 *   à zéro au changement de mois. Le compteur du navigateur n'est qu'un
 *   affichage : c'est celui-ci qui autorise ou refuse.
 *
 * CE QUE CE FICHIER NE FAIT PAS
 *   Il n'encaisse rien. Le paiement reste l'affaire de payment_camerpay.php et
 *   l'octroi du droit celle de vrt_grant_entitlement() : un seul chemin
 *   d'argent, un seul point de contrôle du prix.
 */
declare(strict_types=1);

require_once __DIR__ . '/_json_boot.php';   // display_errors=0 + purge avant le JSON
require_once __DIR__ . '/config_sync.php';  // CORS allowlist + préflight OPTIONS
require_once __DIR__ . '/_auth_lib.php';    // auth, tokens, plans actifs

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('X-Content-Type-Options: nosniff');
header('Vary: Origin');

$action = (string) ($_GET['action'] ?? 'config');
$method = strtoupper((string) ($_SERVER['REQUEST_METHOD'] ?? 'GET'));

$DATA_DIR    = __DIR__ . '/data';
$CORPUS_FILE = $DATA_DIR . '/corpus_minesec.json';
$CITATIONS_FILE = $DATA_DIR . '/citations_minesec.json';
/* Second répertoire : domaine public strict (auteur mort avant 1956, écrit
   en français, aucune traduction). Rien à fermer — il n'y a personne à qui
   payer une redevance. Servi en entier à tout compte. */
$LIBRE_FILE = $DATA_DIR . '/corpus_libre.json';
/* Les deux répertoires numérotent à partir de 1 : servis ensemble, leurs
   numéros entreraient en collision. `n` est la clé du client partout — une
   collision mélangerait les textes d'une épreuve. Un numéro >= 10000 est
   une fiche libre, sans ambiguïté possible. */
define('VRT_LIBRE_OFFSET', 10000);
$DB_FILE     = vrt_db_file();

/* ─────────────────────────────────────────────────────────────────────────
   Outils
   ───────────────────────────────────────────────────────────────────────── */

/** Corps JSON de la requête, borné. Au-delà, c'est une erreur d'appel. */
function plat_input(int $maxOctets = 2000000): array
{
    $brut = file_get_contents('php://input');
    if ($brut === false || $brut === '') return [];
    if (strlen($brut) > $maxOctets) {
        jsonResponse(['ok' => false, 'error' => 'Charge utile trop grande'], 413);
    }
    $j = json_decode($brut, true);
    return is_array($j) ? $j : [];
}

/** Jeton porteur, avec les mêmes replis que requireAuth() (LiteSpeed). */
function plat_bearer(): string
{
    $auth = '';
    if (function_exists('getallheaders')) {
        foreach (getallheaders() as $k => $v) {
            if (strtolower((string) $k) === 'authorization') { $auth = (string) $v; break; }
        }
    }
    if ($auth === '') {
        $auth = (string) ($_SERVER['HTTP_AUTHORIZATION']
            ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '');
    }
    if ($auth === '' && !empty($_GET['_t']))  $auth = 'Bearer ' . (string) $_GET['_t'];
    if ($auth === '' && !empty($_POST['_t'])) $auth = 'Bearer ' . (string) $_POST['_t'];
    return trim(str_ireplace('bearer', '', $auth));
}

/**
 * Porteur du jeton, ou refus 401. Deux sortes de porteurs, et c'est voulu :
 *
 *   • un COMPTE — jeton vrt_issue_token, rechargé depuis la base à chaque
 *     appel (un droit retiré prend effet tout de suite, sans attendre
 *     l'expiration du jeton) ;
 *   • un INVITÉ — jeton d'appareil, sans compte ni mot de passe, rendu par
 *     ?action=invite. C'est ce qui a remplacé le mur d'inscription.
 *
 * Les deux sortent d'ici sous la même forme (`acc` + `type`), pour que le
 * reste du fichier n'ait pas à savoir lequel il sert. `type` vaut « invite »
 * dans le second cas, et `cle` porte alors l'empreinte de l'appareil — c'est
 * elle qui range l'essai et les compteurs.
 */
function plat_compte(array $db): array
{
    $tok = plat_bearer();
    if ($tok === '') jsonResponse(['ok' => false, 'error' => 'Authentification requise'], 401);

    /* L'invité d'abord : son jeton porte un préfixe qui ne peut pas être
       confondu, et vrt_verify_token le rejetterait de toute façon. */
    $inv = plat_inv_verifier($tok);
    if ($inv !== null) {
        /* JETON SIGNÉ, APPAREIL DISPARU (contre-expertise du 27/10/2026).
           L'entrée est retirée à la promotion et purgée après cinq mois de
           silence, mais le jeton vit six mois. Sans entrée, l'essai passait
           pour « jamais entamé » et le quota s'accordait faute de ligne à
           incrémenter : garder l'ancien jeton après un ?action=promouvoir
           (gratuit) ouvrait un essai éternel. On le refuse comme un jeton
           expiré ; le navigateur redemande un invité, sous plafond par IP.
           Registre illisible : on laisse passer, comme partout ailleurs.
           Jeton VOLATILE (rendu quand le registre n'a pas pu être écrit) :
           il n'a jamais eu d'entrée, on le laisse passer — il ne vit qu'un
           jour, voir plat_inv_jeton. Le registre n'est lu qu'une fois. */
        $reg = json_decode((string) @file_get_contents(plat_inv_fichier()), true);
        if (empty($inv['volatile']) && is_array($reg) && !isset($reg['appareils'][$inv['cle']])) {
            jsonResponse(['ok' => false, 'error' => 'Session expirée', 'code' => 'jeton'], 401);
        }
        return [
            'acc'  => plat_inv_compte($inv['id'], $inv['cle'], is_array($reg) ? $reg : null),
            'type' => 'invite',
            'cle'  => $inv['cle'],
            'volatile' => !empty($inv['volatile']),
        ];
    }

    $v = vrt_verify_token($tok, $db);
    if (!$v || empty($v['acc'])) jsonResponse(['ok' => false, 'error' => 'Session expirée'], 401);
    return $v;
}

/**
 * DATE D'OUVERTURE DE L'ESSAI — dans un fichier à part, pas dans la base.
 *
 * Elle vivait sur le compte, dans data/veritas_db.json. Deux ennuis, dont un
 * qui fait perdre des données :
 *
 *  1. Le navigateur de l'administration pousse la base ENTIÈRE en PUT sur
 *     db.php. Une console ouverte avant que l'essai d'un enseignant ne
 *     s'ouvre renvoie donc une copie qui ignore `platEssaiDebut`, et l'écrase.
 *     L'essai repartirait à zéro à chaque synchronisation admin — un abonné
 *     obtiendrait un essai perpétuel sans jamais payer.
 *  2. Écrire un seul entier coûtait une relecture, une sauvegarde horodatée
 *     et une réécriture de toute la base, sous verrou exclusif, sur le chemin
 *     de LECTURE du répertoire.
 *
 * Ce fichier-ci ne contient que des identifiants de compte et des horodatages.
 * Il est minuscule, il n'entre en concurrence avec personne, et la synchro de
 * l'administration ne le voit pas.
 */
function plat_essais_fichier(): string
{
    global $DATA_DIR;
    return $DATA_DIR . '/_plat_essais.json';
}

function plat_essais_lire(): array
{
    $f = plat_essais_fichier();
    if (!is_file($f)) return [];
    $j = json_decode((string) @file_get_contents($f), true);
    return is_array($j) ? $j : [];
}

/**
 * Renvoie la date d'ouverture, en posant celle d'aujourd'hui au premier appel.
 * Best-effort : si l'écriture échoue, on renvoie quand même une date pour que
 * l'essai commence — mieux vaut un essai qui s'ouvre qu'un accès refusé sur un
 * incident d'écriture.
 */
function plat_essai_ouvrir(string $accId, int $herite = 0): int
{
    if ($accId === '') return $herite > 0 ? $herite : time();

    $f  = plat_essais_fichier();
    $fp = @fopen($f, 'c+');
    if (!$fp) return $herite > 0 ? $herite : time();

    $obtenu = false;
    for ($i = 0; $i < 10; $i++) {           // 1 s au plus : ce fichier n'est pas disputé
        if (flock($fp, LOCK_EX | LOCK_NB)) { $obtenu = true; break; }
        usleep(100000);
    }
    if (!$obtenu) { fclose($fp); return $herite > 0 ? $herite : time(); }

    $tout = json_decode((string) stream_get_contents($fp), true);
    if (!is_array($tout)) $tout = [];

    // La valeur héritée de la base gagne : un essai déjà entamé ne doit pas
    // recommencer parce qu'on a changé de rangement.
    $deja = (int) ($tout[$accId] ?? 0);
    $debut = $herite > 0 ? $herite : ($deja > 0 ? $deja : time());

    if ($deja !== $debut) {
        $tout[$accId] = $debut;
        // Purge des entrées d'il y a plus de deux ans : le fichier ne doit pas
        // enfler indéfiniment, et un essai de 2024 ne sert plus à rien.
        $limite = time() - 730 * 86400;
        foreach ($tout as $k => $v) { if ((int) $v < $limite) unset($tout[$k]); }
        $enc = json_encode($tout, JSON_UNESCAPED_UNICODE);
        if ($enc !== false) { ftruncate($fp, 0); rewind($fp); fwrite($fp, $enc); fflush($fp); }
    }
    flock($fp, LOCK_UN);
    fclose($fp);
    return $debut;
}

/* ═════════════════════════════════════════════════════════════════════════
   ENTRÉE SANS MOT DE PASSE — le registre des invités

   POURQUOI
     L'Atelier réclamait un compte VÉRITAS avant de montrer quoi que ce soit :
     aller s'inscrire sur un autre domaine, choisir un identifiant, un mot de
     passe, revenir ici. Beaucoup d'enseignants s'arrêtaient là — un outil
     qu'on n'a pas encore vu ne mérite pas qu'on remplisse un formulaire pour
     lui. Le mur ne protégeait d'ailleurs rien : le répertoire sous droits est
     gardé par le PALIER, pas par la porte d'entrée.

   CE QUI LE REMPLACE
     Le navigateur tire une empreinte d'appareil au hasard et la présente ; le
     serveur lui rend un jeton d'invité signé. Aucun mot de passe, aucune
     adresse, aucun formulaire : l'invité travaille tout de suite.

   POURQUOI HORS DE LA BASE
     `data/veritas_db.json` est poussée EN ENTIER par le navigateur de
     l'administration (db.php en PUT). Y verser un compte par visiteur la
     ferait enfler sans fin, et chaque synchronisation admin écraserait les
     invités nés entre-temps. Le registre est donc un fichier à part, que
     personne d'autre ne lit — même raisonnement que `_plat_essais.json`.

   CE QU'UN INVITÉ NE PEUT PAS FAIRE
     Ni équipe, ni bibliothèque partagée, ni abonnement : ce sont des choses
     qui se rattachent à une personne. Au moment de payer, et seulement là,
     `?action=promouvoir` lui fabrique un vrai compte — toujours sans mot de
     passe — et lui remet un CODE DE REPRISE. C'est ce code, jamais un mot de
     passe, qui rouvre son abonnement sur un autre appareil.

   L'ESSAI NE SE RELANCE PAS EN VIDANT SON NAVIGATEUR
     Deux verrous, parce qu'un seul se contourne :
       1. l'empreinte d'appareil — même appareil, même essai, même compteur ;
       2. un plafond de NOUVEAUX essais par adresse IP et par jour : assez
          large pour une salle des professeurs derrière un seul routeur, assez
          étroit pour que recréer un essai à la chaîne ne mène nulle part.
     Et surtout : l'essai ne s'ouvre plus à l'ENTRÉE — il s'ouvre au premier
     geste payant (voir plat_essai_stamp). Parcourir le répertoire trois jours
     durant ne consomme plus rien.
   ═════════════════════════════════════════════════════════════════════════ */

/** Durée de vie d'un jeton d'invité. Longue à dessein : le redemander
    reviendrait à remettre une porte là où on vient d'en enlever une. */
if (!defined('VRT_INV_TTL')) define('VRT_INV_TTL', 180 * 86400);

function plat_inv_fichier(): string
{
    global $DATA_DIR;
    return $DATA_DIR . '/_plat_invites.json';
}

function plat_inv_lire(): array
{
    $j = json_decode((string) @file_get_contents(plat_inv_fichier()), true);
    if (!is_array($j)) $j = [];
    if (!isset($j['appareils']) || !is_array($j['appareils'])) $j['appareils'] = [];
    if (!isset($j['ip'])       || !is_array($j['ip']))        $j['ip']        = [];
    return $j;
}

/**
 * Lecture-modification-écriture du registre sous verrou. Le mutateur reçoit le
 * registre et renvoie `[$registre, $resultat]`, ou `null` pour ne rien écrire.
 *
 * Best-effort assumé : si le verrou ne vient pas, on rend null sans écrire.
 * Mieux vaut un compteur qui rate un incrément qu'un enseignant bloqué devant
 * un écran par un fichier occupé.
 */
function plat_inv_muter(callable $mutateur)
{
    $f  = plat_inv_fichier();
    $fp = @fopen($f, 'c+');
    if (!$fp) return null;

    $obtenu = false;
    for ($i = 0; $i < 12; $i++) {
        if (flock($fp, LOCK_EX | LOCK_NB)) { $obtenu = true; break; }
        usleep(80000);
    }
    if (!$obtenu) { fclose($fp); return null; }

    $reg = json_decode((string) stream_get_contents($fp), true);
    if (!is_array($reg)) $reg = [];
    if (!isset($reg['appareils']) || !is_array($reg['appareils'])) $reg['appareils'] = [];
    if (!isset($reg['ip'])       || !is_array($reg['ip']))        $reg['ip']        = [];

    $sortie = $mutateur($reg);
    if (!is_array($sortie)) { flock($fp, LOCK_UN); fclose($fp); return null; }

    $neuf = is_array($sortie[0] ?? null) ? $sortie[0] : $reg;
    $res  = $sortie[1] ?? null;

    /* PURGE — un registre qui n'oublie rien finit par coûter une relecture de
       plusieurs mégaoctets à chaque ouverture de page. On jette les appareils
       muets depuis cinq mois (leur jeton expire à six) et les compteurs d'IP
       des jours passés. */
    $limite = time() - 150 * 86400;
    foreach ($neuf['appareils'] as $k => $vv) {
        if ((int) ($vv['vu'] ?? 0) < $limite) unset($neuf['appareils'][$k]);
    }
    $jour = date('Y-m-d');
    foreach ($neuf['ip'] as $k => $vv) {
        if ((string) ($vv['j'] ?? '') !== $jour) unset($neuf['ip'][$k]);
    }

    $enc = json_encode($neuf, JSON_UNESCAPED_UNICODE);
    if ($enc !== false) { ftruncate($fp, 0); rewind($fp); fwrite($fp, $enc); fflush($fp); }
    flock($fp, LOCK_UN);
    fclose($fp);
    return $res;
}

/** Empreinte rangée : on ne stocke jamais la valeur que le navigateur détient. */
function plat_inv_cle(string $brut): string
{
    return substr(hash('sha256', 'appareil$' . $brut), 0, 32);
}

/** Jeton d'invité. Format distinct du jeton de compte (préfixe « inv. ») pour
    qu'aucun des deux ne puisse être pris pour l'autre par accident. */
function plat_inv_jeton(string $id, string $cle, bool $volatile = false): string
{
    /* Un invité VOLATILE (registre non inscriptible) n'a pas d'entrée qui
       compte son essai ni ses quotas : son jeton ne vit qu'un jour, puis le
       navigateur en redemande un — persisté, si le registre est réparé. */
    $p = ['id' => $id, 'd' => $cle, 'exp' => time() + ($volatile ? 86400 : VRT_INV_TTL)];
    if ($volatile) $p['v'] = 1;
    $body = vrt_b64url_encode(json_encode($p, JSON_UNESCAPED_UNICODE));
    return 'inv.' . $body . '.' . vrt_b64url_encode(
        hash_hmac('sha256', 'invite|' . $body, VRT_HMAC_KEY, true));
}

/** Vérifie un jeton d'invité. Renvoie ['id','cle'] ou null. */
function plat_inv_verifier(string $tok): ?array
{
    if (strpos($tok, 'inv.') !== 0) return null;
    $parts = explode('.', substr($tok, 4));
    if (count($parts) !== 2) return null;
    $body = $parts[0];
    $sig  = $parts[1];
    $attendu = vrt_b64url_encode(hash_hmac('sha256', 'invite|' . $body, VRT_HMAC_KEY, true));
    if (!hash_equals($attendu, $sig)) return null;
    $p = json_decode(vrt_b64url_decode($body), true);
    if (!is_array($p)) return null;
    if ((int) ($p['exp'] ?? 0) < time()) return null;
    $id  = (string) ($p['id'] ?? '');
    $cle = (string) ($p['d'] ?? '');
    if ($id === '' || $cle === '') return null;
    return ['id' => $id, 'cle' => $cle, 'volatile' => !empty($p['v'])];
}

/** Adresse IP rangée : un registre d'invités n'a pas à conserver des adresses
    en clair, et un compteur n'a besoin que d'un discriminant stable. */
function plat_inv_ip(): string
{
    return substr(hash('sha256', 'ip$' . vrt_client_ip()), 0, 24);
}

/**
 * Ouvre (ou retrouve) l'invité d'un appareil.
 *
 * Renvoie ['id','cle','neuf'] ou ['erreur' => 'plafond_ip'] quand le plafond
 * quotidien d'ouvertures pour cette adresse est atteint.
 */
function plat_inv_ouvrir(string $cleBrute, int $plafondIp): array
{
    $cle = plat_inv_cle($cleBrute);
    $ip  = plat_inv_ip();
    $res = plat_inv_muter(function (array $reg) use ($cle, $ip, $plafondIp) {
        $maintenant = time();
        if (isset($reg['appareils'][$cle]) && is_array($reg['appareils'][$cle])) {
            $a = $reg['appareils'][$cle];
            /* On n'écrit `vu` qu'une fois par jour : sans cela chaque
               ouverture de page réécrirait tout le registre sous verrou. */
            if ($maintenant - (int) ($a['vu'] ?? 0) > 86400) {
                $reg['appareils'][$cle]['vu'] = $maintenant;
            }
            return [$reg, ['id' => (string) ($a['id'] ?? ''), 'cle' => $cle, 'neuf' => false]];
        }

        $jour = date('Y-m-d');
        $c    = $reg['ip'][$ip] ?? null;
        $n    = (is_array($c) && (string) ($c['j'] ?? '') === $jour) ? (int) $c['n'] : 0;
        if ($plafondIp > 0 && $n >= $plafondIp) {
            return [$reg, ['erreur' => 'plafond_ip']];
        }
        $reg['ip'][$ip] = ['j' => $jour, 'n' => $n + 1];

        $id = 'inv_' . dechex($maintenant) . '_' . bin2hex(random_bytes(4));
        $reg['appareils'][$cle] = [
            'id'    => $id,
            'ne'    => $maintenant,
            'vu'    => $maintenant,
            'essai' => 0,          // 0 = l'essai n'est pas encore entamé
            'q'     => [],
        ];
        return [$reg, ['id' => $id, 'cle' => $cle, 'neuf' => true]];
    });
    if (!is_array($res)) {
        /* Registre inaccessible : on rend quand même un invité, non persisté.
           Il travaillera ; refuser l'accès sur un incident d'écriture
           coûterait bien plus cher que de laisser un essai se rouvrir. */
        return ['id' => 'inv_' . dechex(time()) . '_' . bin2hex(random_bytes(4)),
                'cle' => $cle, 'neuf' => true, 'volatile' => true];
    }
    return $res;
}

/**
 * Pseudo-compte d'un invité, de la forme que lisent plat_droit() et la suite.
 * `plans` est TOUJOURS vide : un invité n'a pas d'abonnement — s'il en achète
 * un, il cesse d'être invité (voir ?action=promouvoir).
 */
function plat_inv_compte(string $id, string $cle, ?array $reg = null): array
{
    if ($reg === null) $reg = plat_inv_lire();
    $a   = $reg['appareils'][$cle] ?? [];
    return [
        'id'             => $id,
        'user'           => '',
        'nom'            => '',
        'plans'          => [],
        'platInvite'     => true,
        'platEssaiDebut' => (int) ($a['essai'] ?? 0),
    ];
}

/** Code de reprise : douze caractères sans ambiguïté typographique (ni O/0,
    ni I/1), présentés en trois groupes. C'est un secret porteur — il se lit
    au téléphone et se recopie sans se tromper. */
function plat_code_reprise(): string
{
    $alpha = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';   // 32 signes, sans I O 0 1
    $out   = '';
    for ($i = 0; $i < 12; $i++) {
        $out .= $alpha[random_int(0, 31)];
        if ($i === 3 || $i === 7) $out .= '-';
    }
    return $out;
}

/** Le code ne se range jamais en clair : la base est lue par d'autres outils,
    et un code de reprise ouvre un abonnement payé. */
function plat_code_hash(string $code): string
{
    $norm = strtoupper((string) preg_replace('/[^A-Za-z0-9]/', '', $code));
    return hash_hmac('sha256', 'reprise|' . $norm, VRT_HMAC_KEY);
}

/**
 * Pose la date d'ouverture de l'essai — au bon endroit selon le porteur.
 *
 * ⚠️ Elle ne se pose PLUS à l'entrée. L'essai démarrait à la première
 * connexion ; maintenant que l'entrée est libre, il aurait démarré au premier
 * coup d'œil, et sept jours plus tard l'enseignant qui prenait son temps
 * n'aurait plus rien eu à essayer. Il démarre au premier geste qui consomme
 * vraiment : ouvrir un texte sous droits, exporter, appeler Ambassa.
 */
function plat_essai_stamp(array $v): void
{
    if (($v['type'] ?? '') === 'invite') {
        $cle = (string) ($v['cle'] ?? '');
        if ($cle === '') return;
        plat_inv_muter(function (array $reg) use ($cle) {
            if (!isset($reg['appareils'][$cle])) return null;
            if ((int) ($reg['appareils'][$cle]['essai'] ?? 0) > 0) return null;
            $reg['appareils'][$cle]['essai'] = time();
            return [$reg, true];
        });
        return;
    }
    $acc = $v['acc'] ?? [];
    plat_essai_ouvrir((string) ($acc['id'] ?? ''), (int) ($acc['platEssaiDebut'] ?? 0));
}

/**
 * Compteur mensuel d'un invité. Mêmes plafonds que pour un compte
 * (`plat_paliers` reste la seule table) ; seul le rangement diffère, pour que
 * la base ne porte pas une ligne par visiteur.
 */
function plat_inv_quota(string $cle, string $genre, int $plafond, string $mois): array
{
    $res = plat_inv_muter(function (array $reg) use ($cle, $genre, $plafond, $mois) {
        /* Appareil absent = refus, pas « registre inaccessible » : rendre
           null ici tombait sur le repli qui ACCORDE. */
        if (!isset($reg['appareils'][$cle]) || !is_array($reg['appareils'][$cle])) {
            return [$reg, ['accorde' => false, 'utilise' => 0, 'plafond' => $plafond]];
        }
        $q = $reg['appareils'][$cle]['q'] ?? [];
        if (!is_array($q)) $q = [];
        $c = $q[$genre] ?? null;
        if (!is_array($c) || (string) ($c['mois'] ?? '') !== $mois) $c = ['mois' => $mois, 'utilise' => 0];
        if ($plafond >= 0 && (int) $c['utilise'] >= $plafond) {
            // Rien n'est écrit : un refus ne consomme pas.
            return [$reg, ['accorde' => false, 'utilise' => (int) $c['utilise'], 'plafond' => $plafond]];
        }
        $c['utilise'] = (int) $c['utilise'] + 1;
        $q[$genre] = $c;
        $reg['appareils'][$cle]['q'] = $q;
        return [$reg, ['accorde' => true, 'utilise' => (int) $c['utilise'], 'plafond' => $plafond]];
    });
    if (!is_array($res)) {
        /* Registre inaccessible : on accorde. Refuser sur un incident
           d'écriture punirait l'enseignant d'une panne de disque. */
        return ['accorde' => true, 'utilise' => 0, 'plafond' => $plafond];
    }
    return $res;
}

/**
 * Tarif public de chaque plan de l'Atelier.
 *
 * ⚠️ On ne recopie PAS la table des prix ici. Le prix qui fait foi est celui
 * que `vrt_prix_catalogue()` oppose au paiement ; un miroir de plus, c'est un
 * miroir qui finira par diverger, et l'écart entre le prix AFFICHÉ et le prix
 * EXIGÉ se paie en abonnements refusés au guichet sans que personne comprenne.
 * On interroge donc la seule autorité, avec le repli codé en dur pour le seul
 * cas où la fonction ne serait pas chargée.
 */
function plat_tarifs(array $db): array
{
    $repli = ['ens_mois' => 800, 'ens' => 5000, 'etab' => 30000, 'pro' => 70000];
    $out   = [];
    foreach (plat_plans_atelier() as $id) {
        $v = null;
        if (function_exists('vrt_prix_catalogue')) {
            $v = vrt_prix_catalogue($db, 'subscription', $id);
        }
        $out[$id] = ($v !== null && (int) $v > 0) ? (int) $v : $repli[$id];
    }
    return $out;
}

/** Politique d'essai et de cadeaux, réglée par l'administration. */
function plat_offres(array $db): array
{
    $o = $db['plateforme']['offres'] ?? [];
    return [
        'joursEssai'       => max(0, (int) ($o['joursEssai']       ?? 7)),
        'cadeauBienvenue'  => max(0, (int) ($o['cadeauBienvenue']  ?? 0)),
        'bonusReabo'       => max(0, (int) ($o['bonusReabo']       ?? 0)),
        'quotaEssai'       => max(0, (int) ($o['quotaEssai']       ?? 10)),
        /* Nouveaux essais ouverts par adresse IP et par jour. Une salle des
           professeurs derrière un seul routeur en consomme quelques-uns dans
           l'après-midi ; en farmer trente pour ne jamais payer bute ici.
           0 = sans plafond (à ne poser qu'en connaissance de cause). */
        'essaisParIp'      => max(0, (int) ($o['essaisParIp']      ?? 8)),
        'message'          => (string) ($o['message'] ?? ''),
    ];
}

/** Identifiants des plans de l'Atelier (miroir de this.plans côté client). */
function plat_plans_atelier(): array
{
    /* `ens_mois` : le plan Enseignant paye au MOIS. Même service, même
       quota mensuel — seul le mode de paiement change.
       ⚠️ Un plan ne vit qu'inscrit AUX QUATRE ENDROITS : ici,
       plat_paliers(), vrt_prix_catalogue() et le miroir de durée de
       vrt_grant_entitlement(). En oublier un ne lève aucune erreur : le
       plan se vend et n'ouvre rien, ou s'ouvre et ne se facture pas. */
    return ['ens_mois', 'ens', 'etab', 'pro'];
}

/**
 * Plafonds par palier. -1 = sans limite.
 *
 * Le palier « demo » n'est pas un abonnement : c'est ce que voit un compte
 * sans droit, une fois l'essai terminé. Il garde volontairement un accès —
 * un catalogue entièrement muet ne donne envie de rien.
 */
function plat_paliers(array $db): array
{
    $def = [
        /* MISE EN BOUCHE. Le domaine public (1 014 textes) est ouvert à tout
           le monde et ne passe pas par ces plafonds : ils ne comptent que le
           répertoire MINESEC, sous droits. On en laisse goûter cinq, un seul
           export et deux questions à Ambassa — de quoi juger sur pièce, pas
           de quoi se passer d'un abonnement. */
        // `epreuves` de « demo » n'est PAS lu : ce palier garde son réglage
        // historique, DB.plateforme.offres.quotaEssai (10 par défaut), que
        // l'administration connaît déjà. La clé est là pour que la table reste
        // de même forme partout.
        'demo' => ['textes' => 5,   'citations' => 3,   'exports' => 1,   'ia' => 2,   'epreuves' => 10],

        /* ESSAI — JUGER SUR PIÈCE, PAS SE SERVIR.
           L'essai empruntait le palier « ens » : textes illimités et
           **30 exports**. Or 30 épreuves en .docx, c'est une année scolaire
           entière de travail — un enseignant pouvait faire sa rentrée en sept
           jours gratuits et ne jamais revenir. Le produit se vend précisément
           sur ces exports ; les offrir par trentaines, c'est l'offrir tout court.

           On garde la LECTURE large — c'est elle qui donne envie, et un
           répertoire qu'on ne peut pas parcourir ne convainc personne — mais on
           borne ce qui SORT de l'outil : quelques exports, de quoi juger la
           qualité d'une épreuve rendue, pas de quoi équiper un trimestre.
           Réglable en base (DB.plateforme.paliers.essai) sans redéploiement. */
        /* ⚠️ `textes` valait -1 : l'essai ouvrait les 1 040 textes SOUS DROITS.
           Sept jours suffisaient alors à tout parcourir, et il n'y avait qu'à
           recréer un compte la semaine suivante pour ne jamais payer. L'essai
           doit convaincre, pas équiper.
           Les 1 014 textes du DOMAINE PUBLIC ne passent pas par ce plafond :
           ils restent entiers, pour tout le monde et pour toujours. C'est eux
           qui donnent de quoi travailler tout de suite ; l'échantillon
           protégé, lui, montre ce qu'on achète.
           Réglable en base : DB.plateforme.paliers.essai.textes. */
        /* RESSERRÉ le 09/09/2026, en même temps que l'entrée s'ouvrait.
           Tant qu'il fallait créer un compte pour entrer, l'essai était le
           prix d'un formulaire : on pouvait être large. L'entrée est
           désormais libre — l'essai n'est plus mérité par personne, et c'est
           lui, seul, qui sépare le visiteur de l'abonné. Il montre la
           qualité ; il n'équipe pas un trimestre.
           En contrepartie il ne s'ouvre plus à l'entrée mais au premier geste
           payant (plat_essai_stamp) : celui qui prend son temps ne le brûle
           plus à parcourir le répertoire.
           Toutes ces valeurs se règlent en base (DB.plateforme.paliers.essai)
           sans redéploiement. */
        'essai' => ['textes' => 12,  'citations' => 5,   'exports' => 2,   'ia' => 5,   'epreuves' => 5],

        /* `epreuves` valait -1 (illimite) sur les trois paliers payants, alors
           que les cartes annoncent « 30 / 120 / 400 epreuves par mois ». Un
           plafond qu on affiche et qu on n applique pas n est pas un plafond :
           un mois paye ouvrait un nombre d epreuves sans borne. Les valeurs
           sont desormais celles des cartes, et restent reglables en base. */
        /* Mensuel : rigoureusement les mêmes plafonds que l'annuel. Les
           brider davantage ferait payer plus cher au mois pour moins de
           service — l'inverse de ce qu'on cherche, qui est d'ouvrir la
           porte à qui ne peut pas sortir 5 000 F d'un coup. */
        'ens_mois' => ['textes' => -1,  'citations' => -1,  'exports' => 30,  'ia' => 30,  'epreuves' => 30],
        'ens'  => ['textes' => -1,  'citations' => -1,  'exports' => 30,  'ia' => 30,  'epreuves' => 30],
        'etab' => ['textes' => -1,  'citations' => -1,  'exports' => 120, 'ia' => 120, 'epreuves' => 120],
        'pro'  => ['textes' => -1,  'citations' => -1,  'exports' => 400, 'ia' => 400, 'epreuves' => 400],
    ];
    $sur = $db['plateforme']['paliers'] ?? [];
    if (!is_array($sur)) return $def;
    foreach ($def as $cle => $vals) {
        if (!isset($sur[$cle]) || !is_array($sur[$cle])) continue;
        foreach ($vals as $k => $v) {
            if (isset($sur[$cle][$k]) && is_numeric($sur[$cle][$k])) {
                $def[$cle][$k] = (int) $sur[$cle][$k];
            }
        }
    }
    return $def;
}

/** Palier effectif d'un compte : son plan actif, sinon « demo ». */
function plat_palier_de(array $droit): string
{
    if (($droit['motif'] ?? '') === 'abonnement') return (string) ($droit['plan'] ?? 'ens');
    /* L'essai a désormais SON palier. Il renvoyait « ens » — le plan payant —
       donc l'essai gratuit et l'abonnement à 5 000 F ouvraient exactement les
       mêmes droits, exports compris. Il n'y avait littéralement rien à acheter
       pendant sept jours. La lecture reste large ; seuls les exports et l'IA
       sont bornés (voir plat_paliers). */
    if (in_array($droit['motif'] ?? '', ['essai', 'essai_ouverture'], true)) return 'essai';
    return 'demo';
}

/**
 * Numéros des textes offerts, étalés sur toute la base.
 *
 * Prendre les N premiers donnerait N textes du seul Module 1 : le visiteur en
 * conclurait que la base ne couvre que la 6e. Un pas régulier fait tomber
 * l'échantillon dans tous les cycles et tous les usages, et il est
 * DÉTERMINISTE — le même pour tout le monde, donc explicable et cachable.
 */
function plat_offerts(array $items, int $combien, string $champ = 'n'): array
{
    $total = count($items);
    if ($combien <= 0 || $total === 0) return [];
    if ($combien >= $total) {
        return array_map(static fn($t) => (int) ($t[$champ] ?? 0), $items);
    }
    $pas = $total / $combien;
    $out = [];
    for ($k = 0; $k < $combien; $k++) {
        $idx = (int) floor($k * $pas);
        if ($idx >= $total) $idx = $total - 1;
        $out[] = (int) ($items[$idx][$champ] ?? 0);
    }
    return array_values(array_unique($out));
}

/**
 * Droit d'accès au corpus. Renvoie toujours un tableau explicite : l'appelant
 * ne devine pas, il lit `ok` et `motif`.
 */
function plat_droit(array $acc, array $db, array $offres): array
{
    // 1. Abonnement actif ?
    $actifs = vrt_account_active_plans($acc, $db);
    foreach (plat_plans_atelier() as $p) {
        if (in_array($p, $actifs, true)) {
            return ['ok' => true, 'motif' => 'abonnement', 'plan' => $p, 'resteJours' => null];
        }
    }

    // 1bis. Enseignant-partenaire (grille du 16/10/2026) : l'Atelier au palier
    //       « ens » tant que son accès court. La date de fin vit dans le
    //       registre du Code ami, que la synchronisation de la base ne touche pas.
    $accIdP = (string) ($acc['id'] ?? '');
    if ($accIdP !== '' && function_exists('vrt_parr_partenaire_de')) {
        try {
            $eP = vrt_parr_partenaire_de(vrt_parr_lire(), 'acc:' . $accIdP);
            if (vrt_parr_partenaire_ouvert($eP)) {
                return ['ok' => true, 'motif' => 'abonnement', 'plan' => 'ens', 'partenaire' => true,
                        'fin' => date('Y-m-d', (int) $eP['fin']), 'resteJours' => null];
            }
        } catch (\Throwable $e) { /* registre illisible : on retombe sur l'essai, sans rien ouvrir */ }
    }

    // 2. Période d'essai. Le point de départ est horodaté CÔTÉ SERVEUR :
    //    compter depuis le navigateur laisserait relancer l'essai en vidant
    //    son stockage local. On lit le registre dédié, et à défaut la valeur
    //    héritée qui vivait sur le compte (essais déjà entamés avant le
    //    changement de rangement — ils ne doivent pas repartir à zéro).
    $accId   = (string) ($acc['id'] ?? '');
    $registre = plat_essais_lire();
    $debut = (int) ($registre[$accId] ?? 0);
    if ($debut <= 0) $debut = (int) ($acc['platEssaiDebut'] ?? 0);
    $jours = $offres['joursEssai'] + $offres['cadeauBienvenue'];
    if ($jours <= 0) {
        return ['ok' => false, 'motif' => 'sans_essai', 'resteJours' => 0];
    }
    if ($debut <= 0) {
        return ['ok' => true, 'motif' => 'essai_ouverture', 'resteJours' => $jours];
    }
    $ecoule = (int) floor((time() - $debut) / 86400);
    $reste  = $jours - $ecoule;
    if ($reste > 0) {
        return ['ok' => true, 'motif' => 'essai', 'resteJours' => $reste];
    }
    return ['ok' => false, 'motif' => 'essai_termine', 'resteJours' => 0];
}

/**
 * Lecture-modification-écriture de la base sous verrou exclusif, avec
 * sauvegarde horodatée. Le mutateur reçoit la base et la renvoie modifiée ;
 * s'il renvoie null, rien n'est écrit.
 */
function plat_muter(callable $mutateur, bool $obligatoire = true)
{
    global $DB_FILE, $DATA_DIR;
    $fp = fopen($DB_FILE, 'c+');
    if (!$fp) {
        if (!$obligatoire) return null;
        jsonResponse(['ok' => false, 'error' => 'Ouverture impossible'], 500);
    }

    /* VERROU BORNÉ, jamais bloquant.
       `flock($fp, LOCK_EX)` sans LOCK_NB attend INDÉFINIMENT que le verrou se
       libère, et sur Unix cette attente ne compte pas dans max_execution_time :
       PHP ne l'interrompt donc jamais. Or db.php écrit dans ce même fichier à
       chaque synchronisation admin. Constaté en production le 21/08/2026 :
       l'Atelier est resté cinq minutes sur « Chargement du répertoire… », sans
       message ni bouton, parce que la requête n'a simplement jamais rendu la
       main. On tente le verrou pendant deux secondes, puis on abandonne. */
    $obtenu = false;
    for ($essai = 0; $essai < 60; $essai++) {   // 6 s : une synchro admin (db.php) tient le verrou le temps de sa relecture
        if (flock($fp, LOCK_EX | LOCK_NB)) { $obtenu = true; break; }
        usleep(100000); // 100 ms
    }
    if (!$obtenu) {
        fclose($fp);
        if (!$obligatoire) return null;
        jsonResponse(['ok' => false, 'error' => 'Base occupée — réessayez'], 503);
    }
    if (($fp = vrt_db_suivre($fp, $DB_FILE, true)) === false) {
        if (!$obligatoire) return null;
        jsonResponse(['ok' => false, 'error' => 'Base occupée — réessayez'], 503);
    }
    $brut = stream_get_contents($fp);
    $db   = json_decode((string) $brut, true);
    if (!is_array($db)) {
        flock($fp, LOCK_UN);
        fclose($fp);
        jsonResponse(['ok' => false, 'error' => 'Base illisible'], 503);
    }

    $sortie = $mutateur($db);
    if ($sortie === null) {
        flock($fp, LOCK_UN);
        fclose($fp);
        return null;
    }
    [$db, $resultat] = $sortie;

    // Sauvegarde avant écrasement, et purge des plus anciennes.
    $bkDir = $DATA_DIR . '/_backups';
    if (!is_dir($bkDir)) @mkdir($bkDir, 0750, true);
    @file_put_contents(
        $bkDir . '/veritas_db.' . date('Ymd_His') . '.' . bin2hex(random_bytes(3)) . '.plat.json',
        $brut
    );
    $bks = glob($bkDir . '/veritas_db.*.json');
    if ($bks && count($bks) > 40) {
        sort($bks);
        foreach (array_slice($bks, 0, count($bks) - 40) as $vieux) { @unlink($vieux); }
    }

    $encode = json_encode($db, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($encode === false) {
        flock($fp, LOCK_UN);
        fclose($fp);
        jsonResponse(['ok' => false, 'error' => 'Encodage impossible'], 500);
    }
    ftruncate($fp, 0);
    rewind($fp);
    fwrite($fp, $encode);
    fflush($fp);
    flock($fp, LOCK_UN);
    fclose($fp);
    return $resultat;
}

/** Écrit une valeur sur le compte, quelle que soit la collection qui le porte. */
function plat_ecrire_compte(array &$db, string $accId, array $champs): void
{
    foreach (['visitorAccounts', 'studentAccounts'] as $coll) {
        if (!isset($db[$coll]) || !is_array($db[$coll])) continue;
        foreach ($db[$coll] as $i => $a) {
            if (!is_array($a) || (string) ($a['id'] ?? '') !== $accId) continue;
            foreach ($champs as $k => $v) { $db[$coll][$i][$k] = $v; }
            return;
        }
    }
}

/* ─────────────────────────────────────────────────────────────────────────
   Limitation de débit — avant toute lecture de base
   ───────────────────────────────────────────────────────────────────────── */

$rateDir = $DATA_DIR . '/_rate';
if (!is_dir($rateDir)) @mkdir($rateDir, 0750, true);
/* Le corpus se sert par pages : un plafond trop bas arrêterait un enseignant
   au milieu de sa recherche. 120/min laisse la place au parcours normal tout
   en fermant l'aspiration automatisée. */
if (vrt_rate_exceeded('plat', 120)) {
    jsonResponse(['ok' => false, 'error' => 'Trop de requêtes — patientez une minute'], 429);
}

/* ─────────────────────────────────────────────────────────────────────────
   1. SONDE PUBLIQUE — dit ce que le serveur sait faire, sans rien livrer
   ───────────────────────────────────────────────────────────────────────── */

if ($action === 'config') {
    $db     = vrt_load_db();
    $offres = is_array($db) ? plat_offres($db) : plat_offres([]);

    /* Les DEUX répertoires sont rapportés, pas seulement le corpus.
       Ils se déposent à la main par FTP (ils sont hors dépôt : c'est la
       marchandise et le dépôt est public), donc l'un peut arriver sans
       l'autre. Tant que cette sonde ne parlait que du corpus, un
       citations_minesec.json oublié restait invisible jusqu'à ce qu'un
       abonné ouvre la section des citations et reçoive un 503 — le seul
       endroit prévu pour vérifier un déploiement ne rendait pas compte de
       la moitié de ce qu'il fallait vérifier.
       On lit la taille, pas le contenu : décoder 2,8 Mo à chaque sonde
       coûterait cher pour ne rien dire de plus. */
    $etat = static function (string $f): array {
        $ok = is_file($f);
        return ['disponible' => $ok, 'octets' => $ok ? (int) filesize($f) : 0];
    };
    jsonResponse([
        'ok'         => true,
        'service'    => 'plateforme',
        'version'    => '1.0.1',
        'corpus'     => $etat($CORPUS_FILE),
        'citations'  => $etat($CITATIONS_FILE),
        /* Il se dépose à la main, comme les deux autres : un fichier oublié
           doit se voir ici et non au 503 reçu par un abonné. */
        'libre'      => $etat($LIBRE_FILE),
        'essai'      => ['jours' => $offres['joursEssai'], 'cadeau' => $offres['cadeauBienvenue']],
        /* LE PARAMÉTRAGE RÉELLEMENT APPLIQUÉ, rendu en clair.
           Les cartes d'abonnement de l'Atelier portaient leurs prix et leurs
           quotas ÉCRITS EN DUR dans la page. L'administration pouvait donc
           baisser un plafond ou relever un tarif sans que la carte change :
           l'enseignant lisait « 30 exports » et s'en voyait refuser le
           sixième, ou payait le montant affiché et se faisait rejeter parce
           que le prix de référence avait bougé. Ce qu'on applique et ce qu'on
           annonce partent maintenant du même endroit.
           Ces valeurs sont publiques par nature : c'est le tarif affiché et
           le service promis. */
        'tarifs'     => plat_tarifs($db),
        'paliers'    => is_array($db) ? plat_paliers($db) : plat_paliers([]),
        'places'     => is_array($db) ? plat_places_palier($db) : plat_places_palier([]),
        /* L'ENTRÉE EST LIBRE — le client le lit ici plutôt que de le supposer.
           Un vieux navigateur en cache qui n'aurait pas la nouvelle page
           continue d'afficher le formulaire ; ce drapeau permet de le
           reconnaître au lieu de deviner. */
        'entree'     => ['libre' => true, 'version' => 2],
        /* `essaisParIp` est retiré : c'est un garde-fou, et un garde-fou dont
           on publie le chiffre se contourne à coup sûr. L'administration le
           règle par ?action=offres, où elle est authentifiée. */
        'offres'     => array_diff_key($offres, ['essaisParIp' => 1]),
        'baseLisible' => is_array($db),
    ]);
}

/* ─────────────────────────────────────────────────────────────────────────
   2. SESSION — identifiants contre la base, jeton en retour
   ───────────────────────────────────────────────────────────────────────── */

if ($action === 'session' && $method === 'POST') {
    if (vrt_rate_exceeded('plat_login', 10)) {
        jsonResponse(['ok' => false, 'error' => 'Trop de tentatives — patientez'], 429);
    }
    $in    = plat_input(4096);
    $login = trim((string) ($in['login'] ?? ''));
    $mdp   = (string) ($in['motDePasse'] ?? $in['password'] ?? '');

    /* ══ REPRENDRE LA SESSION DU SITE PRINCIPAL ═══════════════════════════════
       Mesuré le 12/09/2026 : un enseignant connecté sur veritas-school.com, son
       abonnement « ens » ACTIF, ouvrait /plateforme/ dans le même navigateur et
       recevait un jeton `inv.` — invité d'appareil, en essai. Il avait payé, il
       était connecté, et l'Atelier ne le reconnaissait pas : les deux modules
       ne se lisent pas (0 occurrence de VERITAS_SES côté Atelier, 0 de
       minesec_token côté application). D'où l'impression de deux sites.

       Le pont n'accorde AUCUNE confiance au navigateur. Ce qu'il accepte est le
       jeton que le SERVEUR a émis à la connexion (vrt_issue_token, le même
       ici et dans student_data.php) : signé HMAC, daté, et révocable par
       `tokenVer`. Un client qui fabrique une session dans son sessionStorage
       n'obtient rien — la signature ne tient pas.

       Les identifiants restent acceptés : l'Atelier s'ouvre aussi seul, depuis
       un autre appareil, sans passer par le site. */
    $jeton = trim((string) ($in['jeton'] ?? $in['token'] ?? ''));
    if ($jeton === '') {
        $entete = (string) ($_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '');
        if (stripos($entete, 'Bearer ') === 0) $jeton = trim(substr($entete, 7));
    }

    if ($jeton === '' && ($login === '' || $mdp === '')) {
        jsonResponse(['ok' => false, 'error' => 'Identifiant et mot de passe requis'], 400);
    }
    $db = vrt_load_db();
    if (!is_array($db)) jsonResponse(['ok' => false, 'error' => 'Base indisponible'], 503);

    if ($jeton !== '') {
        $v = vrt_verify_token($jeton, $db);
        /* Un jeton périmé ou révoqué n'est PAS une erreur d'identifiants : le
           client doit savoir qu'il peut retomber sur l'entrée libre plutôt que
           d'afficher « identifiants invalides » à quelqu'un qui n'a rien tapé. */
        if (!$v) jsonResponse(['ok' => false, 'error' => 'Session expirée', 'code' => 'jeton'], 401);
        $trouve = ['acc' => $v['acc'], 'type' => $v['type']];
        $acc    = $v['acc'];
    } else {
        $trouve = vrt_find_account($db, $login);
        // Message identique dans les deux cas : ne pas révéler quels comptes existent.
        if (!$trouve) jsonResponse(['ok' => false, 'error' => 'Identifiants invalides'], 401);

        $acc      = $trouve['acc'];
        $besoinMaj = false;
        $ok = vrt_verify_password($mdp, (string) ($acc['pwd'] ?? ''), (string) ($acc['user'] ?? ''), $besoinMaj);
        if (!$ok) jsonResponse(['ok' => false, 'error' => 'Identifiants invalides'], 401);

        /* Le drapeau était levé et personne ne le lisait : le compte restait en
           SHA-256 un tour pour toujours. On le migre ici, une seule fois, et sans
           jamais faire dépendre la connexion du succès de cette écriture. */
        if ($besoinMaj) { @vrt_upgrade_password_bcrypt((string) ($acc['user'] ?? ''), $mdp); }
    }

    $offres = plat_offres($db);
    $droit  = plat_droit($acc, $db, $offres);

    jsonResponse([
        'ok'      => true,
        'token'   => vrt_issue_token($acc, (string) $trouve['type']),
        'compte'  => [
            'id'   => (string) ($acc['id'] ?? ''),
            'nom'  => (string) ($acc['nom'] ?? $acc['user'] ?? ''),
            'type' => (string) $trouve['type'],
        ],
        'droit'   => $droit,
    ]);
}

/* ─────────────────────────────────────────────────────────────────────────
   2bis. ENTRÉE LIBRE — un jeton contre une empreinte d'appareil

   Aucun mot de passe, aucune adresse, aucun formulaire. Le navigateur tire une
   empreinte au hasard, la garde, et la présente : il retrouve son invité, donc
   son essai et ses compteurs. Vider son navigateur en fabrique un autre — c'est
   le plafond par adresse IP, plus bas, qui empêche d'en fabriquer à la chaîne.

   ⚠️ PLAFOND ATTEINT = HTTP 200 AVEC ok:false, PAS 429.
   LWS bannit l'adresse à six mauvaises requêtes par minute, et cette sanction
   ferme le site ENTIER. Un visiteur qui bute sur le plafond ne doit pas, en
   rafraîchissant trois fois, faire tomber veritas-school.com pour son quartier.
   ───────────────────────────────────────────────────────────────────────── */

if ($action === 'invite' && $method === 'POST') {
    $in  = plat_input(1024);
    $cle = trim((string) ($in['appareil'] ?? ''));
    /* L'empreinte vient du navigateur et ne prouve rien : elle ne sert qu'à se
       reconnaître. On impose sa forme pour qu'elle ne serve pas à autre chose
       (une clé trop longue ferait un registre trop lourd, une clé choisie
       ferait deviner celle d'autrui). */
    if (!preg_match('/^[A-Za-z0-9_-]{16,64}$/', $cle)) {
        jsonResponse(['ok' => false, 'error' => 'Empreinte d’appareil invalide'], 400);
    }

    $db     = vrt_load_db();
    $offres = is_array($db) ? plat_offres($db) : plat_offres([]);
    $res    = plat_inv_ouvrir($cle, (int) $offres['essaisParIp']);

    if (!empty($res['erreur'])) {
        jsonResponse([
            'ok'      => false,
            'code'    => 'plafond_ip',
            'error'   => 'Trop d’accès ouverts depuis cette connexion aujourd’hui. '
                       . 'Réessayez demain, ou entrez votre code de reprise si vous êtes déjà abonné.',
        ]);
    }

    $acc   = plat_inv_compte((string) $res['id'], (string) $res['cle']);
    $droit = is_array($db) ? plat_droit($acc, $db, $offres) : ['ok' => true, 'motif' => 'essai_ouverture'];

    jsonResponse([
        'ok'     => true,
        'token'  => plat_inv_jeton((string) $res['id'], (string) $res['cle'], !empty($res['volatile'])),
        'compte' => ['id' => (string) $res['id'], 'nom' => '', 'type' => 'invite'],
        'neuf'   => !empty($res['neuf']),
        'droit'  => $droit,
    ]);
}

/* ─────────────────────────────────────────────────────────────────────────
   2ter. CODE DE REPRISE — retrouver son abonnement sans mot de passe

   Un abonné change de téléphone, réinstalle son navigateur, travaille au
   collège puis chez lui. Sans mot de passe, il lui faut autre chose que sa
   mémoire : le code remis au moment du paiement. C'est un secret porteur, pas
   un identifiant — celui qui l'a, a l'abonnement. D'où le débit très serré et
   le rangement sous empreinte.

   ⚠️ CODE INCONNU = HTTP 200 AVEC ok:false (même raison que ci-dessus : se
   tromper de code est l'erreur la plus banale qui soit, et six fautes de
   frappe ne doivent pas fermer le site).
   ───────────────────────────────────────────────────────────────────────── */

if ($action === 'reprise' && $method === 'POST') {
    /* Un code fait 60 bits : le deviner demande des milliards d'essais. Le
       débit sert surtout à ce que personne n'essaie de le vérifier. */
    if (vrt_rate_exceeded('plat_reprise', 8)) {
        jsonResponse(['ok' => false, 'error' => 'Trop de tentatives — patientez une minute.']);
    }
    $in   = plat_input(1024);
    $code = trim((string) ($in['code'] ?? ''));
    if ($code === '' || strlen($code) > 40) {
        jsonResponse(['ok' => false, 'error' => 'Entrez le code de reprise reçu lors de votre abonnement.']);
    }

    $db = vrt_load_db();
    if (!is_array($db)) jsonResponse(['ok' => false, 'error' => 'Base indisponible'], 503);

    $empreinte = plat_code_hash($code);
    $trouve    = null;
    foreach (['visitorAccounts', 'studentAccounts'] as $coll) {
        foreach (($db[$coll] ?? []) as $a) {
            if (!is_array($a)) continue;
            $h = (string) ($a['platCode'] ?? '');
            /* hash_equals des deux côtés : comparer un secret avec == laisse
               fuir sa longueur de préfixe par le temps de réponse. */
            if ($h !== '' && hash_equals($h, $empreinte)) {
                $trouve = ['acc' => $a, 'type' => ($coll === 'studentAccounts' ? 'eleve' : 'visiteur')];
                break 2;
            }
        }
    }
    /* ENSEIGNANT-PARTENAIRE dont le compte a disparu de la base (une
       synchronisation administrateur plus ancienne l'a écrasé) : le registre
       du Code ami a gardé son identité et l'empreinte de son code — on
       recrée le compte à l'identique, sous le même identifiant, pour que ses
       filleuls, ses commissions et son accès le retrouvent. */
    if ($trouve === null && function_exists('vrt_parr_partenaire_par_reprise')) {
        $pr = vrt_parr_partenaire_par_reprise(vrt_parr_lire(), $empreinte);
        if ($pr !== null) {
            $accIdR = (string) substr($pr['benef'], 4);
            $accR = [
                'id' => $accIdR, 'user' => 'atl-' . bin2hex(random_bytes(6)), 'pwd' => '',
                'nom' => (string) ($pr['e']['nom'] ?? ''), 'pre' => '', 'tel' => (string) ($pr['e']['tel'] ?? ''),
                'email' => '', 'role' => 'enseignant', 'isTeacher' => true, 'plans' => [], 'statut' => 'actif',
                'inscriptionPayee' => true, 'dateInscription' => date('d/m/Y'),
                'platAtelier' => true, 'platCode' => $empreinte, 'platCodeLe' => time(),
                'codeParrain' => (string) ($pr['e']['code'] ?? ''), 'partenaireEnseignant' => true,
                'srvAt' => (int) round(microtime(true) * 1000), 'srvCreated' => true,
            ];
            $resR = plat_muter(function (array $db2) use ($accR, $empreinte) {
                $c = vrt_resoudre_compte($db2, (string) $accR['id']);
                if ($c !== null) {
                    // Le compte existe, mais une synchro a remis une ancienne empreinte : on repose la bonne.
                    $db2[$c['coll']][$c['idx']]['platCode'] = $empreinte;
                    $db2[$c['coll']][$c['idx']]['platCodeLe'] = time();
                    return [$db2, $db2[$c['coll']][$c['idx']]];
                }
                if (!isset($db2['visitorAccounts']) || !is_array($db2['visitorAccounts'])) $db2['visitorAccounts'] = [];
                $db2['visitorAccounts'][] = $accR;
                return [$db2, $accR];
            }, false);
            if (is_array($resR)) {
                $trouve = ['acc' => $resR, 'type' => 'visiteur'];
                $db = vrt_load_db() ?: $db;
                @file_put_contents(__DIR__ . '/data/_access_log.txt',
                    date('c') . ' PLAT_PARTENAIRE_RECREE acc=' . $accIdR . "\n", FILE_APPEND);
            }
        }
    }

    if ($trouve === null) {
        jsonResponse(['ok' => false, 'error' => 'Ce code ne correspond à aucun abonnement. '
            . 'Vérifiez-le, ou écrivez au centre.']);
    }

    $acc    = $trouve['acc'];
    $offres = plat_offres($db);
    jsonResponse([
        'ok'     => true,
        'token'  => vrt_issue_token($acc, (string) $trouve['type']),
        'compte' => [
            'id'   => (string) ($acc['id'] ?? ''),
            'nom'  => (string) ($acc['nom'] ?? $acc['user'] ?? ''),
            'type' => (string) $trouve['type'],
        ],
        'droit'  => plat_droit($acc, $db, $offres),
    ]);
}

/* ─────────────────────────────────────────────────────────────────────────
   2quater. PROMOTION — l'invité devient titulaire, au moment de payer

   POURQUOI ICI ET PAS À L'ENTRÉE
     Un abonnement se rattache à quelqu'un : `vrt_grant_entitlement()` écrit
     le plan dans `acc.plans`, et sans compte il n'écrit nulle part — le client
     aurait payé pour rien. Mais demander qui l'on est AVANT d'avoir montré
     l'outil, c'est le mur qu'on vient d'enlever. On le demande donc au seul
     moment où c'est utile et où l'enseignant le donne sans y penser : il tape
     déjà son nom et son numéro Mobile Money pour payer.

   TOUJOURS SANS MOT DE PASSE
     Le compte créé porte `pwd` vide. `vrt_verify_password()` refuse
     explicitement une empreinte vide : personne ne peut donc s'y connecter par
     mot de passe, ni son titulaire ni un autre. Ce qui le rouvre ailleurs,
     c'est le CODE DE REPRISE rendu ci-dessous — à noter, il n'est plus jamais
     réaffiché en clair.

   CE QUI SUIT L'INVITÉ
     Son essai et ses compteurs du mois. Sans ce report, s'abonner remettrait
     les compteurs à zéro : payer le lendemain d'un essai épuisé donnerait le
     mois en cours en double, et abandonner en cours de route rouvrirait un
     essai neuf. Le droit acheté s'ajoute ; il n'efface pas ce qui a été
     consommé.
   ───────────────────────────────────────────────────────────────────────── */

if ($action === 'promouvoir' && $method === 'POST') {
    if (vrt_rate_exceeded('plat_promo', 10)) {
        jsonResponse(['ok' => false, 'error' => 'Trop de demandes — patientez une minute.'], 200);
    }
    $db = vrt_load_db();
    if (!is_array($db)) jsonResponse(['ok' => false, 'error' => 'Base indisponible'], 503);

    $v = plat_compte($db);

    /* Déjà titulaire d'un compte : rien à créer. On lui rend son identité et,
       s'il n'en a pas encore, un code de reprise — c'est le même geste. */
    if (($v['type'] ?? '') !== 'invite') {
        $acc = $v['acc'];
        jsonResponse([
            'ok'     => true,
            'deja'   => true,
            'compte' => ['id' => (string) ($acc['id'] ?? ''),
                         'nom' => (string) ($acc['nom'] ?? $acc['user'] ?? '')],
        ]);
    }

    $in  = plat_input(2048);
    $nom = plat_texte_court($in['nom'] ?? '', 80);
    $tel = plat_texte_court($in['tel'] ?? '', 30);

    $invId  = (string) ($v['acc']['id'] ?? '');
    $invCle = (string) ($v['cle'] ?? '');

    /* Ce que l'invité a déjà consommé, relu AVANT l'écriture : c'est ce qui
       va suivre son compte. */
    $regInv   = plat_inv_lire();
    $ancien   = $regInv['appareils'][$invCle] ?? [];
    $essaiInv = (int) ($ancien['essai'] ?? 0);
    $qInv     = is_array($ancien['q'] ?? null) ? $ancien['q'] : [];

    $code   = plat_code_reprise();
    $accId  = 'va_' . round(microtime(true) * 1000) . '_' . bin2hex(random_bytes(3));
    /* L'identifiant technique n'est jamais montré ni saisi : il n'existe que
       parce que `vrt_find_account()` cherche par `user`. Le rendre lisible
       inviterait à le prendre pour un identifiant de connexion — il n'y en a
       plus. */
    $user   = 'atl-' . bin2hex(random_bytes(6));

    $acc = [
        'id'    => $accId,
        'user'  => $user,
        'pwd'   => '',                     // ← jamais de mot de passe, par construction
        'nom'   => $nom,
        'pre'   => '',
        'tel'   => $tel,
        'email' => '',
        'role'  => 'enseignant',
        'isTeacher' => true,
        'plans' => [],                     // ← le plan viendra de vrt_grant_entitlement
        'statut' => 'actif',
        'inscriptionPayee' => true,
        'dateInscription'  => date('d/m/Y'),
        'platAtelier' => true,             // né dans l'Atelier, sans mot de passe
        'platCode'    => plat_code_hash($code),
        'platCodeLe'  => time(),
        /* Horodatage de naissance CÔTÉ SERVEUR : c'est lui que db.php compare
           au `lastModified` d'une synchronisation administrateur pour ne pas
           effacer un compte né entre-temps. Sans ces deux champs, le premier
           enregistrement de l'administration supprimerait l'abonné. */
        'srvAt'      => (int) round(microtime(true) * 1000),
        'srvCreated' => true,
    ];

    $res = plat_muter(function (array $db2) use ($acc, $qInv, $accId) {
        if (!isset($db2['visitorAccounts']) || !is_array($db2['visitorAccounts'])) {
            $db2['visitorAccounts'] = [];
        }
        foreach ($db2['visitorAccounts'] as $a) {
            if (is_array($a) && (string) ($a['user'] ?? '') === (string) $acc['user']) {
                return null;               // collision : 1 chance sur 2^48, mais on ne l'écrase pas
            }
        }
        $db2['visitorAccounts'][] = $acc;

        /* Report des compteurs du mois en cours. */
        if (!isset($db2['plateforme']) || !is_array($db2['plateforme'])) $db2['plateforme'] = [];
        if (!isset($db2['plateforme']['quotas']) || !is_array($db2['plateforme']['quotas'])) {
            $db2['plateforme']['quotas'] = [];
        }
        $mois = date('Y-m');
        foreach (['epreuve', 'ia', 'export'] as $genre) {
            $c = $qInv[$genre] ?? null;
            if (!is_array($c) || (string) ($c['mois'] ?? '') !== $mois) continue;
            $db2['plateforme']['quotas'][$accId . '|' . $genre] =
                ['mois' => $mois, 'utilise' => (int) ($c['utilise'] ?? 0)];
        }
        return [$db2, true];
    }, false);

    if ($res === null) {
        jsonResponse(['ok' => false,
            'error' => 'Le compte n’a pas pu être créé. Réessayez dans un instant.'], 503);
    }

    /* Report de l'essai : le compte hérite de la date d'ouverture de l'invité.
       Sans cela, s'abonner après un essai épuisé rouvrirait un essai neuf. */
    if ($essaiInv > 0) plat_essai_ouvrir($accId, $essaiInv);

    /* L'appareil ne redevient pas invité : il porte désormais un compte. On
       efface son entrée pour qu'un jeton d'invité resté en cache ne rouvre pas
       un essai parallèle sur la même machine. */
    if ($invCle !== '') {
        plat_inv_muter(function (array $reg) use ($invCle) {
            if (!isset($reg['appareils'][$invCle])) return null;
            unset($reg['appareils'][$invCle]);
            return [$reg, true];
        });
    }

    @file_put_contents(__DIR__ . '/data/_access_log.txt',
        date('c') . ' PLAT_PROMO acc=' . $accId . ' de=' . $invId
        . ' ip=' . vrt_client_ip() . "\n", FILE_APPEND);

    jsonResponse([
        'ok'     => true,
        'token'  => vrt_issue_token($acc, 'visiteur'),
        'compte' => ['id' => $accId, 'nom' => $nom, 'type' => 'visiteur'],
        /* LE SEUL MOMENT OÙ LE CODE EXISTE EN CLAIR. Il n'est pas rangé : la
           base n'en garde qu'une empreinte. Perdu, il se remplace (?action=code
           en repose un nouveau) ; il ne se retrouve pas. */
        'code'   => $code,
    ], 201);
}

/* ─────────────────────────────────────────────────────────────────────────
   2quinquies. CODE DE REPRISE D'UN COMPTE EXISTANT

   Deux usages : l'abonné qui veut revoir sa clé (elle n'est pas conservée en
   clair : on en pose une NEUVE, et l'ancienne cesse de valoir), et l'abonné de
   longue date, arrivé par mot de passe, qui n'en a jamais eu.
   ───────────────────────────────────────────────────────────────────────── */

if ($action === 'code' && $method === 'POST') {
    if (vrt_rate_exceeded('plat_code', 6)) {
        jsonResponse(['ok' => false, 'error' => 'Trop de demandes — patientez une minute.']);
    }
    $db = vrt_load_db();
    if (!is_array($db)) jsonResponse(['ok' => false, 'error' => 'Base indisponible'], 503);

    $v = plat_compte($db);
    if (($v['type'] ?? '') === 'invite') {
        jsonResponse(['ok' => false,
            'error' => 'Un code de reprise accompagne un abonnement. Abonnez-vous d’abord.']);
    }

    $accId = (string) ($v['acc']['id'] ?? '');
    $code  = plat_code_reprise();
    $emp   = plat_code_hash($code);

    $res = plat_muter(function (array $db2) use ($accId, $emp) {
        $cible = vrt_resoudre_compte($db2, $accId);
        if ($cible === null) return null;
        $db2[$cible['coll']][$cible['idx']]['platCode']   = $emp;
        $db2[$cible['coll']][$cible['idx']]['platCodeLe'] = time();
        return [$db2, true];
    }, false);

    if ($res === null) {
        jsonResponse(['ok' => false, 'error' => 'Le code n’a pas pu être posé. Réessayez.'], 503);
    }
    jsonResponse(['ok' => true, 'code' => $code]);
}

/**
 * Ce que le porteur a déjà consommé CE MOIS-CI pour un genre de quota, lu
 * au même endroit que ?action=quota l'incrémente : le registre des invités
 * pour un invité, `plateforme.quotas` pour un compte. Lecture seule.
 */
function plat_consomme(array $v, array $db, string $genre): int
{
    $mois = date('Y-m');
    if (($v['type'] ?? '') === 'invite') {
        $c = plat_inv_lire()['appareils'][(string) ($v['cle'] ?? '')]['q'][$genre] ?? null;
    } else {
        $c = $db['plateforme']['quotas'][(string) ($v['acc']['id'] ?? '') . '|' . $genre] ?? null;
    }
    return (is_array($c) && (string) ($c['mois'] ?? '') === $mois) ? (int) ($c['utilise'] ?? 0) : 0;
}

/* ─────────────────────────────────────────────────────────────────────────
   3. CORPUS — sous condition de droit
   ───────────────────────────────────────────────────────────────────────── */

if (($action === 'corpus' || $action === 'citations') && $method === 'GET') {
    $db = vrt_load_db();
    if (!is_array($db)) jsonResponse(['ok' => false, 'error' => 'Base indisponible'], 503);
    $v      = plat_compte($db);
    $acc    = $v['acc'];
    $offres = plat_offres($db);
    $droit  = plat_droit($acc, $db, $offres);
    $palier = plat_palier_de($droit);
    $caps   = plat_paliers($db)[$palier] ?? plat_paliers($db)['demo'];

    /* ⚠️ L'ESSAI NE S'OUVRE PLUS ICI. Il s'ouvrait au premier appel du
       répertoire, index compris : depuis que l'entrée est libre, cela
       revenait à le déclencher au premier coup d'œil. Quelqu'un qui découvre
       l'outil un vendredi et revient le travailler la semaine suivante
       aurait trouvé son essai déjà consommé, sans avoir rien ouvert.
       Il s'ouvre maintenant au premier geste qui consomme vraiment : un
       texte sous droits (plus bas), un export ou un appel à Ambassa
       (?action=quota). Voir plat_essai_stamp(). */

    $estCitation = ($action === 'citations');
    $fichier = $estCitation ? $GLOBALS['CITATIONS_FILE'] : $GLOBALS['CORPUS_FILE'];
    if (!is_file($fichier)) {
        jsonResponse(['ok' => false, 'error' => 'Répertoire absent du serveur'], 503);
    }
    $items = json_decode((string) file_get_contents($fichier), true);
    if (!is_array($items)) jsonResponse(['ok' => false, 'error' => 'Répertoire illisible'], 503);

    $plafond = (int) ($estCitation ? $caps['citations'] : $caps['textes']);
    $offerts = $plafond < 0 ? null : plat_offerts($items, $plafond);
    $estLibre = static function (int $num) use ($offerts): bool {
        return $offerts === null || in_array($num, $offerts, true);
    };

    $mode = (string) ($_GET['mode'] ?? 'index');

    /* ---- Contenu intégral : c'est ICI que le droit se vérifie ---- */
    if ($mode === 'complet') {
        $num = (int) ($_GET['n'] ?? 0);
        /* FICHE LIBRE DE DROITS. Servie en entier, sans condition : les
           droits patrimoniaux sont éteints, il n'y a personne à qui payer.
           Le mur d'abonnement ne s'applique qu'au répertoire MINESEC, dont
           les auteurs sont vivants ou récents. */
        if (!$estCitation && $num >= VRT_LIBRE_OFFSET) {
            if (!is_file($GLOBALS['LIBRE_FILE'])) {
                jsonResponse(['ok' => false, 'error' => 'Répertoire libre absent du serveur'], 503);
            }
            $libres = json_decode((string) file_get_contents($GLOBALS['LIBRE_FILE']), true);
            if (!is_array($libres)) jsonResponse(['ok' => false, 'error' => 'Répertoire libre illisible'], 503);
            $cible = $num - VRT_LIBRE_OFFSET;
            foreach ($libres as $t) {
                if ((int) ($t['n'] ?? 0) !== $cible) continue;
                $t['n'] = $num;              // le client ne connaît que le numéro décalé
                $t['src'] = 'libre';
                $t['libre'] = true;
                jsonResponse(['ok' => true, 'texte' => $t, 'droit' => $droit, 'palier' => $palier]);
            }
            jsonResponse(['ok' => false, 'error' => 'Introuvable'], 404);
        }
        foreach ($items as $t) {
            if ((int) ($t['n'] ?? 0) !== $num) continue;
            if (!$estLibre($num)) {
                /* Le nombre vient du répertoire servi (10/11/2026) : écrit en dur,
                   il annonçait « 1040 textes » quand le répertoire en compte
                   près de 4 000 — la promesse du mur restait celle de l'été. */
                $nbRep = number_format(count($items), 0, ',', "\u{202F}");
                jsonResponse([
                    'ok'       => false,
                    'error'    => 'Abonnement requis',
                    'motif'    => $droit['motif'] ?? 'palier',
                    'palier'   => $palier,
                    'message'  => $offres['message'] !== '' ? $offres['message']
                        : ($estCitation
                            ? 'Cette citation fait partie du répertoire complet. Abonnez-vous pour lire les ' . $nbRep . ' citations et leurs sources vérifiées.'
                            : 'Ce texte fait partie du répertoire complet. Abonnez-vous pour ouvrir les ' . $nbRep . ' textes, leurs questions et leurs faits de langue.'),
                ], 402);
            }
            /* C'EST ICI que l'essai peut commencer — mais SEULEMENT si c'est
               l'essai, et lui seul, qui vient d'ouvrir ce texte.
               Les tout premiers textes sont offerts à TOUT LE MONDE, essai
               terminé compris (palier « demo ») : les compter reviendrait à
               tendre un piège à qui vient simplement regarder, et à faire
               mentir la promesse « parcourir ne consomme rien ». Mesuré au
               banc le 09/09/2026 — c'est le contrôle ③ de
               tests/banc_entree_libre.cjs qui a levé ce défaut.
               Ce qui déclenche, c'est donc : un texte que l'essai a rendu
               lisible et que « demo » ne donnait pas ; un export, un appel à
               Ambassa ou une épreuve (?action=quota). */
            if (($droit['motif'] ?? '') === 'essai_ouverture') {
                $capDemo = (int) ((plat_paliers($db)['demo'] ?? [])[$estCitation ? 'citations' : 'textes'] ?? 0);
                $offertsDemo = $capDemo < 0 ? null : plat_offerts($items, $capDemo);
                $sansEssai = ($offertsDemo === null) || in_array($num, $offertsDemo, true);
                if (!$sansEssai) plat_essai_stamp($v);
            }
            jsonResponse(['ok' => true, ($estCitation ? 'citation' : 'texte') => $t,
                          'droit' => $droit, 'palier' => $palier]);
        }
        jsonResponse(['ok' => false, 'error' => 'Introuvable'], 404);
    }

    /* ---- Index : ouvert à tout compte ----
       L'auteur et les premières lignes restent visibles, et l'entrée remonte
       dans les recherches. C'est délibéré : un catalogue muet ne donne envie
       de rien, tandis qu'un extrait qu'on ne peut pas finir donne envie de
       s'abonner. Le champ `libre` dit à l'interface où poser le cadenas. */
    $index = [];
    foreach ($items as $t) {
        $num = (int) ($t['n'] ?? 0);
        $ouvert = $estLibre($num);
        if ($estCitation) {
            $entier = (string) ($t['texte'] ?? '');
            $index[] = [
                'n' => $num, 'auteur' => (string) ($t['auteur'] ?? ''),
                'theme' => (string) ($t['theme'] ?? ''),
                'statut' => (string) ($t['statut'] ?? ''),
                'mention' => (string) ($t['mention'] ?? ''),
                'libre' => $ouvert,
                'texte' => $ouvert ? $entier : mb_substr($entier, 0, 70),
                'note'  => $ouvert ? (string) ($t['note'] ?? '') : '',
            ];
            continue;
        }
        $index[] = [
            'n' => $num,
            'src'       => 'minesec',
            'type'      => (string) ($t['type'] ?? ''),
            'words'     => (int) ($t['words'] ?? 0),
            'level'     => (string) ($t['level'] ?? ''),
            'cycle'     => (string) ($t['cycle'] ?? ''),
            'group'     => (string) ($t['group'] ?? ''),
            'groupKind' => (string) ($t['groupKind'] ?? ''),
            'subkind'   => (string) ($t['subkind'] ?? ''),
            'usage'     => (string) ($t['usage'] ?? ''),
            'author'    => (string) ($t['author'] ?? ''),
            'title'     => (string) ($t['title'] ?? ''),
            'reference' => (string) ($t['reference'] ?? ''),
            'faits'     => $ouvert ? (string) ($t['faits'] ?? '') : '',
            // Note pour l'enseignant (texte au contenu sensible repêché en octobre 2026) :
            // un conseil de lecture, pas du contenu — servie même fiche fermée.
            'note'      => (string) ($t['note'] ?? ''),
            'libre'     => $ouvert,
            // Les premières lignes, pour reconnaître le texte et le retrouver
            // dans une recherche. Jamais de quoi composer une épreuve avec.
            'extrait'   => mb_substr((string) ($t['text'] ?? ''), 0, 180),
        ];
    }

    /* ---- Le répertoire LIBRE DE DROITS, ajouté au même index ----
       Domaine public strict : servi EN ENTIER à tout compte, essai compris.
       On l'ajoute ici plutôt que sur un second appel — LWS bannit l'IP à six
       mauvaises requêtes par minute, et une file d'envoi trop bavarde a déjà
       fermé le site entier. Deux répertoires, un transfert.
       `extrait` porte le texte COMPLET : rien à cacher, et cela évite au
       client d'aller le rechercher fiche par fiche. */
    $nLibres = 0;
    if (!$estCitation && is_file($GLOBALS['LIBRE_FILE'])) {
        $libres = json_decode((string) file_get_contents($GLOBALS['LIBRE_FILE']), true);
        if (is_array($libres)) {
            foreach ($libres as $t) {
                $index[] = [
                    'n'         => VRT_LIBRE_OFFSET + (int) ($t['n'] ?? 0),
                    'src'       => 'libre',
                    'type'      => (string) ($t['type'] ?? ''),
                    'words'     => (int) ($t['words'] ?? 0),
                    'level'     => (string) ($t['level'] ?? ''),
                    'cycle'     => (string) ($t['cycle'] ?? ''),
                    'group'     => (string) ($t['group'] ?? ''),
                    'groupKind' => (string) ($t['groupKind'] ?? ''),
                    'subkind'   => (string) ($t['subkind'] ?? ''),
                    'usage'     => (string) ($t['usage'] ?? ''),
                    'author'    => (string) ($t['author'] ?? ''),
                    'title'     => (string) ($t['title'] ?? ''),
                    'reference' => (string) ($t['reference'] ?? ''),
                    'faits'     => (string) ($t['faits'] ?? ''),
                    'note'      => (string) ($t['note'] ?? ''),
                    'libre'     => true,
                    'extrait'   => (string) ($t['text'] ?? ''),
                ];
                $nLibres++;
            }
        }
    }

    jsonResponse([
        'ok'      => true,
        'total'   => count($index),
        /* Deux comptes distincts : ce qui est ouvert PAR L'ABONNEMENT
           (échantillon du répertoire protégé) et ce qui l'est PAR LE DROIT
           (le domaine public). Les confondre ferait croire à l'abonné qu'il
           a débloqué 1 014 textes qui n'ont jamais été fermés. */
        'libres'  => ($offerts === null ? count($index) - $nLibres : count($offerts)) + $nLibres,
        'libresDroit' => $nLibres,
        'palier'  => $palier,
        'plafonds' => $caps,
        /* Le solde d'analyses IA dès l'ouverture (27/10/2026) : sans lui,
           l'Atelier affichait un défaut du navigateur (20) jusqu'à la
           première question, puis le vrai solde (9 sur 10 en essai). */
        'consomme' => ['ia' => plat_consomme($v, $db, 'ia')],
        ($estCitation ? 'citations' : 'textes') => $index,
        'droit'   => $droit,
    ]);
}

/* ─────────────────────────────────────────────────────────────────────────
   4. ÉTAT DU GROUPE — épreuves, cours et annotations partagés
   ───────────────────────────────────────────────────────────────────────── */

/* ──────────────────────────────────────────────────────────────
   CASIER PERSONNEL (28/12/2026) — GET|POST ?action=perso

   Un enseignant SANS équipe ne synchronisait rien : `etat` exige un groupe.
   Ses cours et ses épreuves restaient dans un seul navigateur, sans qu'aucun
   voyant ne le dise ; changer de téléphone les perdait. Chaque compte a
   maintenant son casier, un fichier à part (la console d'administration
   pousse la base entière et l'écraserait), nommé d'après le JETON vérifié,
   jamais d'après la requête. Même fusion que l'équipe : le plus récent gagne,
   rien ne s'efface par omission. Le jeton d'appareil (invité) n'y a pas
   droit : il ne se retrouve pas d'un appareil à l'autre.
   ────────────────────────────────────────────────────────────── */
if ($action === 'perso') {
    $db = vrt_load_db();
    if (!is_array($db)) jsonResponse(['ok' => false, 'error' => 'Base indisponible'], 503);
    $v     = plat_compte($db);
    $accId = (string) ($v['acc']['id'] ?? '');
    if (($v['type'] ?? '') === 'invite' || $accId === '') {
        jsonResponse(['ok' => false, 'error' => 'Un compte est nécessaire.', 'code' => 'invite'], 403);
    }
    if (!in_array($method, ['GET', 'POST'], true)) jsonResponse(['ok' => false, 'error' => 'Méthode non permise'], 405);
    $dossier = __DIR__ . '/data/_atelier_perso';
    if (!is_dir($dossier)) @mkdir($dossier, 0750, true);
    if (!is_file($dossier . '/.htaccess')) @file_put_contents($dossier . '/.htaccess', "Require all denied\n");
    $chemin = $dossier . '/' . hash('sha256', 'atelier|' . ($v['type'] ?? '') . '|' . $accId) . '.json';

    if ($method === 'GET') {
        $etat = is_file($chemin) ? json_decode((string) @file_get_contents($chemin), true) : null;
        jsonResponse(['ok' => true, 'etat' => is_array($etat) ? $etat : null]);
    }
    $in = plat_input();
    if (!isset($in['etat']) || !is_array($in['etat'])) jsonResponse(['ok' => false, 'error' => 'État manquant'], 400);
    // Seulement ce qu'un enseignant seul produit : ni discussions ni propositions.
    $recu = array_intersect_key($in['etat'], ['epreuves' => 1, 'cours' => 1, 'annot' => 1, 'epSuppr' => 1, 'prefsComptes' => 1]);
    $fp = @fopen($chemin, 'c+');
    if (!$fp || !flock($fp, LOCK_EX)) jsonResponse(['ok' => false, 'error' => 'Service momentanément indisponible'], 503);
    $brut = (string) stream_get_contents($fp);
    $etat = json_decode($brut, true);
    if ($brut !== '' && !is_array($etat)) {   // fichier abîmé : on ne l'écrase pas
        flock($fp, LOCK_UN); fclose($fp);
        jsonResponse(['ok' => false, 'error' => 'Casier illisible'], 503);
    }
    $avant = is_array($etat['contenu'] ?? null) ? $etat['contenu'] : null;
    [$contenu, , $fusionnes, $suppRefusees] = plat_garder_statuts($recu, $avant, $accId, true, true);
    foreach (['annot', 'prefsComptes'] as $k) {
        $contenu[$k] = (object) array_replace((array) ($avant[$k] ?? []), is_array($contenu[$k] ?? null) ? $contenu[$k] : []);
    }
    // Les classes tenues : la date la plus récente décide, pas le dernier poste à écrire.
    foreach ((array) ($avant['prefsComptes'] ?? []) as $id => $x) {
        $n = ((array) $contenu['prefsComptes'])[$id] ?? null;
        if (is_array($x) && is_array($n) && (int) ($x['le'] ?? 0) > (int) ($n['le'] ?? 0)) $contenu['prefsComptes']->{$id} = $x;
    }
    $rev = (int) ($etat['revision'] ?? 0) + 1;
    $enc = json_encode(['contenu' => $contenu, 'majLe' => time(), 'revision' => $rev], JSON_UNESCAPED_UNICODE);
    if ($enc === false || strlen($enc) > 4000000) {
        flock($fp, LOCK_UN); fclose($fp);
        jsonResponse(['ok' => false, 'error' => 'Casier plein', 'code' => 'plein'], 413);
    }
    ftruncate($fp, 0); rewind($fp);
    $ecrit = fwrite($fp, $enc); fflush($fp);
    flock($fp, LOCK_UN); fclose($fp);
    if ($ecrit !== strlen($enc)) jsonResponse(['ok' => false, 'error' => 'Écriture incomplète'], 503);
    jsonResponse(['ok' => true, 'revision' => $rev, 'corriges' => 0, 'fusionnes' => $fusionnes, 'suppRefusees' => $suppRefusees]);
}

if ($action === 'etat') {
    $db = vrt_load_db();
    if (!is_array($db)) jsonResponse(['ok' => false, 'error' => 'Base indisponible'], 503);
    $v     = plat_compte($db);
    $accId = (string) ($v['acc']['id'] ?? '');
    $gid   = plat_gid((string) ($_GET['groupe'] ?? ''));
    if ($gid === '') jsonResponse(['ok' => false, 'error' => 'Groupe non précisé'], 400);

    $groupe = plat_groupe_par_id($db, $gid);

    /* ⚠️ UNE ÉQUIPE NE NAÎT PLUS ICI — mesure du 26/08/2026.
       Elle naissait à la première écriture, avec la liste de membres que le
       NAVIGATEUR envoyait. Or cette liste était celle des profils de
       démonstration (u1…u6) : l'identifiant du compte réel n'y figurait
       jamais. Séquence observée sur banc, deux comptes distincts :

           POST  ?action=etat&groupe=g1   → 200  {"revision":1}   (l'équipe naît)
           POST  ?action=etat&groupe=g1   → 403  « Vous n'êtes pas membre »
           GET   ?action=etat&groupe=g1   → 403  « Ce groupe est fermé »

       Un envoi passait, puis plus jamais rien — pour l'auteur du groupe
       lui-même. Le navigateur affichait une pastille « refus » et le travail
       restait dans un seul poste, ce que la synchro était censée corriger.

       La création passe désormais par ?action=groupe&op=creer, qui inscrit le
       créateur comme membre et propriétaire. */
    if (!$groupe) {
        jsonResponse(['ok' => false, 'error' => 'Équipe inconnue.',
                      'code' => 'groupe_inconnu'], 404);
    }

    $membre = plat_est_membre($groupe, $accId);
    $ouvert = ((string) ($groupe['type'] ?? 'ferme')) === 'ouvert';

    if ($method === 'GET') {
        if (!$membre && !$ouvert) {
            jsonResponse(['ok' => false, 'error' => 'Cette équipe est fermée.',
                          'code' => 'non_membre'], 403);
        }
        /* Le groupe est rendu ENRICHI, exactement comme par op=lister.
           `plat_groupe_public` seul rendait `places` = 1 (la valeur n'est pas
           stockee sur le groupe, elle se deduit du plan du proprietaire) : le
           navigateur remplacant son groupe par celui-ci a chaque relecture,
           une equipe College de quinze places se serait affichee « 4 membres
           sur 1 place » quatre-vingt-dix secondes apres son ouverture. */
        $pub = plat_groupe_public($groupe);
        $pub['places'] = plat_places_de($db, (string) ($groupe['proprietaire'] ?? ''));
        jsonResponse([
            'ok'       => true,
            'etat'     => $db['plateforme']['etats'][$gid] ?? null,
            'groupe'   => $pub,
            'annuaire' => plat_annuaire($db, $groupe),
        ]);
    }

    if ($method === 'PUT' || $method === 'POST') {
        if (!$membre) {
            jsonResponse(['ok' => false, 'error' => 'Vous n’êtes pas membre de cette équipe.',
                          'code' => 'non_membre'], 403);
        }
        $in = plat_input();
        if (!isset($in['etat']) || !is_array($in['etat'])) {
            jsonResponse(['ok' => false, 'error' => 'État manquant'], 400);
        }
        /* ⚠️ L'OBJET `groupe` DU CLIENT N'EST PLUS LU.
           Il était recopié tel quel dans la base. Éprouvé sur banc : un membre
           quelconque renvoyait `{membres:[lui], type:'ouvert', nom:'…'}` et
           obtenait 200 — il expulsait les autres, renommait l'équipe, et la
           rendait lisible par n'importe quel compte de la plateforme. Ce qui
           touche à l'appartenance passe par ?action=groupe, où le
           propriétaire est vérifié. */
        $res = plat_muter(function (array $db2) use ($gid, $in, $accId) {
            if (!isset($db2['plateforme']) || !is_array($db2['plateforme'])) $db2['plateforme'] = [];
            if (!isset($db2['plateforme']['etats']) || !is_array($db2['plateforme']['etats'])) {
                $db2['plateforme']['etats'] = [];
            }
            /* Deuxième lecture de l'appartenance, SOUS VERROU : entre la
               vérification ci-dessus et l'écriture ici, le propriétaire a pu
               retirer ce membre. Sans elle, un exclu de la seconde d'avant
               écrase encore l'état de toute l'équipe. */
            $g2 = plat_groupe_par_id($db2, $gid);
            if (!$g2 || !plat_est_membre($g2, $accId)) return null;
            /* Ce qu'il n'a pas le droit de décider est ramené à l'état connu,
               avec les rôles relus SOUS VERROU (contre-expertise du 28/10, X2). */
            $avant = $db2['plateforme']['etats'][$gid]['contenu'] ?? null;
            [$contenu, $corriges, $fusionnes, $suppRefusees] = plat_garder_statuts($in['etat'], is_array($avant) ? $avant : null, $accId,
                                                       plat_peut_valider($g2, $accId), plat_peut_publier($g2, $accId));
            // Journal à part : le journal des paiements se tronque, il ne doit pas perdre une trace de paiement pour ceci.
            if ($corriges > 0 && function_exists('vrt_log_borne')) {
                vrt_log_borne($GLOBALS['DATA_DIR'] . '/_atelier_log.txt', date('c') . ' [STATUT_CORRIGE] groupe=' . $gid
                    . ' acc=' . $accId . ' objets=' . $corriges, 262144);
            }
            $db2['plateforme']['etats'][$gid] = [
                'contenu'  => $contenu,
                'majPar'   => $accId,
                'majLe'    => time(),
                'revision' => (int) ($db2['plateforme']['etats'][$gid]['revision'] ?? 0) + 1,
            ];
            return [$db2, ['revision' => $db2['plateforme']['etats'][$gid]['revision'], 'corriges' => $corriges, 'fusionnes' => $fusionnes,
                          // Le navigateur retire ces entrées de son registre : sinon il les renverrait à chaque envoi.
                          'suppRefusees' => $suppRefusees]];
        }, false);
        if ($res === null) {
            jsonResponse(['ok' => false, 'error' => 'Vous n’êtes plus membre de cette équipe.',
                          'code' => 'non_membre'], 403);
        }
        jsonResponse(['ok' => true] + (is_array($res) ? $res : []));
    }

    jsonResponse(['ok' => false, 'error' => 'Méthode non permise'], 405);
}

/* ─────────────────────────────────────────────────────────────────────────
   4bis. ÉQUIPES — l'appartenance se décide ICI, jamais dans le navigateur

   Trois choses ne peuvent pas vivre côté client, et c'est pour cela que cette
   section existe :

     • L'IDENTIFIANT D'UNE ÉQUIPE. Il était codé en dur (`g1`) dans le
       navigateur : toutes les installations de la Terre poussaient donc dans
       le même casier. Le serveur le tire au sort et le rend.
     • LE CODE D'INVITATION. Le collègue invité ne connaît que le code ; son
       navigateur, lui, ne connaît aucune équipe. `_rejoindreEquipe` cherchait
       le code dans la liste LOCALE — il n'y était jamais, et l'invitation
       répondait « Ce code ne correspond à aucune équipe connue » à tout le
       monde. Il fallait un endroit qui sache résoudre code → équipe.
     • LE NOMBRE DE PLACES. Les cartes d'abonnement promettent « 1 utilisateur »,
       « jusqu'à 15 enseignants », « illimité ». Un plafond qu'on affiche et
       qu'on n'applique nulle part n'est pas un plafond.

   ⚠️ CODE INCONNU = HTTP 200 avec ok:false, PAS 404.
   LWS bannit l'adresse IP à six mauvaises requêtes par minute, et cette
   sanction ferme le site ENTIER, pas seulement l'Atelier. Or se tromper de
   code est l'erreur la plus banale qui soit : six fautes de frappe suffiraient.
   La réponse reste donc un 200 qui dit non.
   ───────────────────────────────────────────────────────────────────────── */

/**
 * Texte court venu du navigateur : borné, sans balises ni caractères de
 * commande. Le nom d'une équipe s'affiche chez tous ses membres — c'est
 * exactement le genre de champ par lequel on essaie de faire passer autre
 * chose que du texte.
 */
function plat_texte_court($v, int $max = 200): string
{
    $s = is_string($v) ? $v : '';
    $s = strip_tags($s);
    $s = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $s);
    $s = preg_replace('/\s+/u', ' ', (string) $s);
    $s = trim((string) $s);
    return function_exists('mb_substr') ? mb_substr($s, 0, $max, 'UTF-8') : substr($s, 0, $max);
}

/** Identifiant d'équipe assaini : seul l'alphabet que nous émettons passe. */
function plat_gid($v): string
{
    return (string) preg_replace('/[^A-Za-z0-9_-]/', '', substr((string) $v, 0, 64));
}

function plat_groupe_par_id(array $db, string $gid): ?array
{
    foreach (($db['plateforme']['groupes'] ?? []) as $g) {
        if (is_array($g) && (string) ($g['id'] ?? '') === $gid) return $g;
    }
    return null;
}

function plat_groupe_par_code(array $db, string $code): ?array
{
    $c = strtoupper(trim($code));
    if ($c === '') return null;
    foreach (($db['plateforme']['groupes'] ?? []) as $g) {
        if (is_array($g) && strtoupper((string) ($g['code'] ?? '')) === $c) return $g;
    }
    return null;
}

function plat_est_membre(?array $groupe, string $accId): bool
{
    if (!$groupe || $accId === '') return false;
    foreach ((array) ($groupe['membres'] ?? []) as $m) {
        if ((string) $m === $accId) return true;
    }
    return false;
}

/**
 * Ce qu'une équipe montre au navigateur. Volontairement pauvre : des
 * identifiants et un nom. Les adresses et les mots de passe des membres
 * n'ont rien à faire dans une réponse que lit un collègue.
 */
function plat_groupe_public(?array $g): ?array
{
    if (!$g) return null;
    return [
        'id'           => (string) ($g['id'] ?? ''),
        'nom'          => (string) ($g['nom'] ?? ''),
        'code'         => (string) ($g['code'] ?? ''),
        'type'         => (string) ($g['type'] ?? 'ferme'),
        'proprietaire' => (string) ($g['proprietaire'] ?? ''),
        'membres'      => array_values(array_map('strval', (array) ($g['membres'] ?? []))),
        'cree'         => (int) ($g['cree'] ?? 0),
        'places'       => (int) ($g['places'] ?? 1),
        // Le rôle de chacun, tel que le serveur l'applique (voir plat_role_de).
        'roles'        => (object) plat_roles_publics($g),
    ];
}

/* ─────────────────────────────────────────────────────────────────────────
   RÔLES D'ÉQUIPE — tenus ICI, attribués par le responsable (28/10/2026)

   Contre-expertise du 28/10 (X2) : le statut d'une épreuve voyageait dans
   l'instantané que chaque membre renvoie, et le serveur l'enregistrait tel
   quel. Les rôles ne vivaient que dans le navigateur : un enseignant pouvait
   passer une épreuve à « validé » ou la publier en bibliothèque, et toute
   l'équipe la recevait ainsi. Le rôle se fixe désormais par ?action=groupe&
   op=role (le responsable seul) et ?action=etat corrige ce qu'un membre n'a
   pas le droit de décider. Miroir de ROLES dans plateforme/index.html.
   ───────────────────────────────────────────────────────────────────────── */
function plat_roles_equipe(): array
{
    return ['enseignant', 'chef', 'inspecteur', 'relecteur', 'admin', 'eleve'];
}

/** Rôle appliqué : le responsable est chef (ou inspecteur s'il l'a choisi) ; les autres, enseignant par défaut. */
function plat_role_de(?array $g, string $accId): string
{
    if (!$g || $accId === '' || !plat_est_membre($g, $accId)) return '';
    $r = (string) (((array) ($g['roles'] ?? []))[$accId] ?? '');
    if ((string) ($g['proprietaire'] ?? '') === $accId) return $r === 'inspecteur' ? 'inspecteur' : 'chef';
    return in_array($r, plat_roles_equipe(), true) ? $r : 'enseignant';
}

function plat_roles_publics(array $g): array
{
    $out = [];
    foreach ((array) ($g['membres'] ?? []) as $m) {
        $m = (string) $m;
        if ($m !== '') $out[$m] = plat_role_de($g, $m);
    }
    return $out;
}

function plat_peut_valider(?array $g, string $accId): bool
{
    return in_array(plat_role_de($g, $accId), ['chef', 'inspecteur', 'relecteur'], true);
}

function plat_peut_publier(?array $g, string $accId): bool
{
    return in_array(plat_role_de($g, $accId), ['chef', 'inspecteur'], true);
}

/**
 * Valeur « vraie » au sens de JavaScript : le navigateur teste `e.inLibrary`
 * tel quel. "0", [] et {} sont faux pour empty() mais vrais pour lui.
 */
function plat_vrai_js($v): bool
{
    return !($v === null || $v === false || $v === 0 || $v === 0.0 || $v === '');
}

function plat_est_liste($a): bool
{
    return is_array($a) && ($a === [] || array_keys($a) === range(0, count($a) - 1));
}

/** Le circuit de relecture d'un objet, normalisé comme _revueDe() du navigateur. */
function plat_revue(?array $o): array
{
    $r = (isset($o['revue']) && is_array($o['revue'])) ? $o['revue'] : [];
    $dec = [];
    foreach ((array) ($r['decisions'] ?? []) as $d) {
        if (!is_array($d) || !is_scalar($d['uid'] ?? null) || !is_scalar($d['verdict'] ?? null)) continue;
        $d['uid'] = (string) $d['uid'];
        $d['verdict'] = (string) $d['verdict'];
        $d['tour'] = max(1, (int) ($d['tour'] ?? 1));
        $d['ts'] = is_numeric($d['ts'] ?? null) ? (int) $d['ts'] : 0;
        $dec[] = $d;
    }
    return array_merge($r, ['tour' => max(1, (int) ($r['tour'] ?? 1)),
        'requis' => max(1, (int) ($r['requis'] ?? 1)), 'decisions' => $dec]);
}

/** Miroir de _statutRevue() (plateforme/index.html). */
function plat_statut_revue(array $r): string
{
    $cur = array_filter($r['decisions'], static function ($d) use ($r) { return $d['tour'] === $r['tour']; });
    $v = array_column($cur, 'verdict');
    if (in_array('rejete', $v, true)) return 'rejete';
    if (in_array('ajustement', $v, true)) return 'ajustement';
    return (count(array_keys($v, 'valide', true)) >= $r['requis']) ? 'valide' : 'relecture';
}

/**
 * Deux versions d'un même objet diffèrent-elles par leur CONTENU ?
 * Toute clé de l'ancienne version doit se retrouver, à l'identique, dans la
 * nouvelle — vider un champ est une retouche. Une clé seulement AJOUTÉE (un
 * navigateur plus récent) ne compte pas, sinon chaque envoi d'un poste à
 * jour déclasserait les épreuves validées de toute l'équipe.
 */
function plat_contenu_change(array $avant, array $apres): bool
{
    $hors = ['status' => 1, 'inLibrary' => 1, 'updatedAt' => 1, 'activity' => 1, 'comments' => 1,
             'history' => 1, 'revue' => 1, 'solo' => 1, 'editorIds' => 1];
    foreach ($avant as $k => $v) {
        if (isset($hors[$k])) continue;
        if (!array_key_exists($k, $apres) || json_encode($v) !== json_encode($apres[$k])) return true;
    }
    return false;
}

/**
 * L'instantané d'un membre, FUSIONNÉ avec celui du serveur et ramené à ce
 * qu'il a le droit de décider.
 *
 * ⚠️ Le serveur écrasait l'instantané entier : un poste en retard effaçait la
 * décision d'un relecteur, un objet omis disparaissait. Il fusionne désormais
 * par objet, comme _fusionner() du navigateur (le plus récent gagne, les
 * décisions de relecture s'additionnent), puis applique les droits :
 *
 *   · une décision NOUVELLE n'entre que si son auteur peut valider et la
 *     signe de son propre identifiant — le navigateur RECALCULE le statut à
 *     partir des décisions, du `tour` et du `requis` ;
 *   · un non-valideur garde le tour ou passe au suivant (une soumission),
 *     jamais un autre ; `requis` se fige à la première décision du tour ;
 *   · une épreuve qu'il retouche alors qu'elle est validée, publiée, ou
 *     qu'un relecteur a dit « valide » au tour courant passe au tour
 *     suivant : ces décisions portaient sur un autre texte ;
 *   · il ne pose pas « valide », et ne retire pas le statut d'une épreuve
 *     d'autrui ; l'auteur peut retirer la sienne ;
 *   · publier (`inLibrary`, jugé comme en JavaScript) : chef ou inspecteur ;
 *   · supprimer (`epSuppr`) une épreuve validée ou publiée : chef ou
 *     inspecteur ; un brouillon : son auteur ou un valideur.
 * Un objet corrigé prend la date juste au-dessus des dates connues (jamais
 * l'heure du serveur) : la fusion des navigateurs reprend la version du
 * serveur, et une édition faite pendant l'aller-retour gagne encore. Les
 * dates sont écrêtées à un jour dans le futur.
 *
 * Renvoie [contenu, REFUS, FUSIONS, suppressions refusées] : un refus est ce
 * que ce rôle n'avait pas le droit de décider (le navigateur le signale) ; une
 * fusion, un rattrapage ou une conséquence (poste en retard, statut dérivé
 * des décisions, nouveau tour après une retouche).
 */
function plat_garder_statuts(array $contenu, ?array $avant, string $accId, bool $valider, bool $publier): array
{
    $n = 0; $fusions = 0; $suppRefusees = [];
    $maintenant = (int) round(microtime(true) * 1000);
    /* Une date au-delà d'un jour est une horloge fausse ou une date forgée :
       à 9e15, plus aucune édition normale n'aurait jamais « gagné ». */
    $plafond = $maintenant + 86400000;
    $date = static function ($o) use ($plafond) { return min((int) ($o['updatedAt'] ?? 0), $plafond); };
    $avant = is_array($avant) ? $avant : [];
    $connus = [];
    foreach ((array) ($avant['epreuves'] ?? []) as $p) {
        if (is_array($p) && isset($p['id']) && is_scalar($p['id']) && (string) $p['id'] !== '') $connus[(string) $p['id']] = $p;
    }

    /* SUPPRESSIONS d'abord : elles décident aussi de ce qui reste dans l'état.
       Seule une épreuve que le serveur CONNAÎT se supprime (un identifiant
       inconnu n'a rien à effacer chez personne) ; le registre est plafonné. */
    $reg = [];
    foreach ((array) ($avant['epSuppr'] ?? []) as $id => $t) if (is_numeric($t)) $reg[(string) $id] = (int) $t;
    $recuSuppr = (isset($contenu['epSuppr']) && is_array($contenu['epSuppr'])) ? $contenu['epSuppr'] : [];
    $vusSuppr = 0;
    foreach ($recuSuppr as $id => $t) {
        $id = (string) $id;
        if (!is_numeric($t) || !preg_match('/^[A-Za-z0-9_-]{1,64}$/', $id) || !isset($connus[$id])) continue;
        if (++$vusSuppr > 200) break;
        $t = min((int) $t, $plafond);
        if (isset($reg[$id]) && $reg[$id] >= $t) continue;
        $e = $connus[$id];
        $verrouille = (string) ($e['status'] ?? '') === 'valide' || plat_vrai_js($e['inLibrary'] ?? false);
        if ($publier || (!$verrouille && ($valider || (string) ($e['ownerId'] ?? '') === $accId))) {
            $reg[$id] = $t;
        } else {
            $suppRefusees[] = $id;
            $n++;
        }
    }
    if (count($reg) > 3000) { arsort($reg); $reg = array_slice($reg, 0, 3000, true); }

    foreach (['epreuves', 'cours'] as $coll) {
        if (!array_key_exists($coll, $contenu) && !isset($avant[$coll])) continue;
        $prec = [];
        foreach ((array) ($avant[$coll] ?? []) as $p) {
            if (is_array($p) && isset($p['id']) && is_scalar($p['id']) && (string) $p['id'] !== '') $prec[(string) $p['id']] = $p;
        }
        $recu = is_array($contenu[$coll] ?? null) ? array_values($contenu[$coll]) : [];
        if (!plat_est_liste($contenu[$coll] ?? [])) $n++;
        $sortie = []; $vus = [];

        foreach ($recu as $o) {
            if (!is_array($o) || !isset($o['id']) || !is_scalar($o['id']) || (string) $o['id'] === '') { $n++; continue; }
            $id = (string) $o['id'];
            if (isset($vus[$id])) { $n++; continue; }
            $vus[$id] = 1;
            $o['id'] = $id;
            $original = $o;
            if (array_key_exists('updatedAt', $o)) $o['updatedAt'] = $date($o);
            $p = $prec[$id] ?? null;
            $refus = false;
            $rp = $p !== null ? plat_revue($p) : null;
            $ri = plat_revue($o);

            /* Décisions : union ; une décision nouvelle n'entre que signée par
               un valideur. Sur un objet NEUF (une copie qui a gardé celles de
               l'original), on les retire sans le compter comme un refus. */
            $dec = [];
            foreach (($rp['decisions'] ?? []) as $d) $dec[$d['uid'] . '|' . $d['tour']] = $d;
            foreach ($ri['decisions'] as $d) {
                $k = $d['uid'] . '|' . $d['tour'];
                if (isset($dec[$k]) && $d['ts'] <= $dec[$k]['ts']) continue;
                if ($valider && $d['uid'] === $accId) $dec[$k] = $d;
                elseif ($p !== null) $refus = true;
            }
            $dec = array_values($dec);
            usort($dec, static function ($a, $b) { return $a['ts'] <=> $b['ts']; });

            // Le plus récent gagne, comme dans le navigateur ; un envoi en retard garde la version du serveur.
            if ($p !== null && $date($p) > $date($o)) {
                $o = $p;
                if (json_encode($dec) !== json_encode($rp['decisions'])) {
                    $o['revue'] = array_merge($rp, ['decisions' => $dec]);
                    if ((string) ($o['status'] ?? '') !== 'brouillon') $o['status'] = plat_statut_revue($o['revue']);
                    $o['updatedAt'] = $date($p) + 1;
                }
                if ($refus) $n++; else $fusions++;   // le poste en retard relit la version du serveur
                $sortie[] = $o;
                continue;
            }

            $tour = $ri['tour']; $requis = $ri['requis'];
            $statut = is_string($o['status'] ?? null) ? $o['status'] : 'brouillon';
            $statutDemande = $statut;
            $garde = false;   // statut d'autrui laissé tel quel : rien à recalculer
            $change = $p !== null && plat_contenu_change($p, $o);
            if (!$valider && $rp !== null) {
                if ($tour !== $rp['tour'] && $tour !== $rp['tour'] + 1) { $tour = $rp['tour']; $refus = true; }
                /* `requis` se fixe à la soumission : libre tant que le tour n'a
                   reçu aucune décision (_soumettreRelecture garde alors le même
                   tour), figé dès la première — l'abaisser ensuite validerait. */
                $tourDecide = false; $tourValide = false;
                foreach ($rp['decisions'] as $d) {
                    if ($d['tour'] !== $rp['tour']) continue;
                    $tourDecide = true;
                    if ($d['verdict'] === 'valide') $tourValide = true;
                }
                if ($tour === $rp['tour'] && $tourDecide && $requis !== $rp['requis']) { $requis = $rp['requis']; $refus = true; }

                $avantStatut = is_string($p['status'] ?? null) ? $p['status'] : null;
                $avantPublie = plat_vrai_js($p['inLibrary'] ?? false);
                if ($change && ($avantStatut === 'valide' || $avantPublie || $tourValide)) {
                    /* Retouché après qu'un relecteur a dit « valide » — que le
                       statut l'affiche encore ou que l'auteur l'ait retiré entre-
                       temps : ces décisions portaient sur un AUTRE texte. Tour
                       suivant, et la relecture recommence. */
                    $tour = $rp['tour'] + 1;
                    $requis = $ri['requis'];
                    if ($statut !== 'brouillon') $statut = 'relecture';
                } elseif ($avantStatut === 'valide' || $avantPublie) {
                    $auteur = (string) ($p['ownerId'] ?? '') === $accId;
                    if (!($auteur && in_array($statut, ['brouillon', 'relecture'], true))) {
                        if ($statut !== $avantStatut || $tour !== $rp['tour'] || $requis !== $rp['requis']) $refus = true;
                        $statut = $avantStatut;   // le statut d'autrui ne se retire pas
                        $tour = $rp['tour']; $requis = $rp['requis'];
                        $garde = true;
                    }
                } elseif (!in_array($statut, ['brouillon', 'relecture'], true)) {
                    $statut = ($avantStatut !== null && $avantStatut !== 'valide') ? $avantStatut : 'relecture';
                }
            } elseif (!$valider && !in_array($statut, ['brouillon', 'relecture'], true)) {
                $statut = 'relecture';   // objet neuf : un non-valideur n'y pose ni avis ni validation
            }
            if (isset($original['revue']) || $dec || $tour !== 1 || $requis !== 1) {
                $o['revue'] = array_merge($ri, ['tour' => $tour, 'requis' => $requis, 'decisions' => $dec]);
            }
            if (!$valider && !$garde && $dec && $statut !== 'brouillon') $statut = plat_statut_revue($o['revue']);
            if (!$valider && $statutDemande === 'valide' && $statut !== 'valide') $refus = true;
            // On n'ajoute pas une clé que l'objet ne portait pas : ce serait une « correction » à chaque envoi.
            if (array_key_exists('status', $original) || $statut !== 'brouillon') $o['status'] = $statut;

            $publieDemande = plat_vrai_js($original['inLibrary'] ?? false);
            $publie = $publieDemande;
            if (!$publier) {
                $publie = $p !== null && plat_vrai_js($p['inLibrary'] ?? false) && !$change && $statut === 'valide';
                if ($publie !== $publieDemande && !$change) $refus = true;
            }
            if (array_key_exists('inLibrary', $original) || $publie) $o['inLibrary'] = $publie;

            if (json_encode($o) !== json_encode($original)) {
                /* Juste au-dessus des dates connues, jamais l'heure du serveur :
                   une édition faite pendant l'aller-retour doit encore gagner. */
                $o['updatedAt'] = max($date($o), $p !== null ? $date($p) : 0) + 1;
                if ($refus) $n++; else $fusions++;
            } elseif ($refus) {
                $n++;
            }
            $sortie[] = $o;
        }
        // Un objet que l'envoi ne porte pas n'est pas effacé : les navigateurs ne suppriment que par `epSuppr`.
        foreach ($prec as $id => $p) if (!isset($vus[$id])) $sortie[] = $p;
        // Ce que le registre a supprimé quitte l'état — même règle que _sansSupprimees().
        if ($coll === 'epreuves' && $reg) {
            $sortie = array_values(array_filter($sortie, static function ($e) use ($reg, $date) {
                $id = (string) ($e['id'] ?? '');
                return !(isset($reg[$id]) && $reg[$id] >= $date($e));
            }));
        }
        $contenu[$coll] = $sortie;
    }
    if ($reg || array_key_exists('epSuppr', $contenu)) $contenu['epSuppr'] = (object) $reg;

    return [$contenu, $n, $fusions, $suppRefusees];
}

/** Nom affichable d'un compte, sans jamais rendre son adresse de connexion. */
function plat_nom_compte(array $db, string $accId): string
{
    foreach (['visitorAccounts', 'studentAccounts'] as $coll) {
        foreach (($db[$coll] ?? []) as $a) {
            if (!is_array($a) || (string) ($a['id'] ?? '') !== $accId) continue;
            $nom = trim((string) ($a['nom'] ?? ''));
            $pre = trim((string) ($a['pre'] ?? $a['prenom'] ?? ''));
            $ens = trim($pre . ' ' . $nom);
            if ($ens !== '') return $ens;
            /* Dernier recours : la partie gauche de l'adresse. Le domaine est
               retiré — il désigne l'établissement ou l'opérateur, pas la
               personne, et n'a aucune raison de circuler. */
            $u = (string) ($a['user'] ?? '');
            $p = strpos($u, '@');
            return $p === false ? $u : substr($u, 0, $p);
        }
    }
    return '';
}

/**
 * ANNUAIRE DE L'ÉQUIPE — id de compte → nom.
 *
 * Sans lui, le travail d'un collègue redescend signé d'un identifiant que le
 * navigateur ne sait pas nommer : il le résolvait alors contre sa table de
 * DÉMONSTRATION et affichait « Mme Nadège Fotso », voire le nom du lecteur
 * lui-même. Une remarque de relecture attribuée à la mauvaise personne est
 * pire qu'une remarque anonyme.
 */
function plat_annuaire(array $db, ?array $groupe): array
{
    $out = [];
    foreach ((array) (($groupe['membres'] ?? [])) as $m) {
        $id = (string) $m;
        if ($id === '') continue;
        $out[$id] = ['nom' => plat_nom_compte($db, $id)];
    }
    return $out;
}

/**
 * Places d'une équipe = celles du plan de son PROPRIÉTAIRE.
 * Miroir des cartes d'abonnement (this.plans, plateforme/index.html) :
 * Enseignant « 1 utilisateur », Collège « jusqu'à 15 enseignants »,
 * Bassin « illimité ». Réglable en base sans redéploiement.
 */
function plat_places_palier(array $db): array
{
    $def = ['demo' => 1, 'essai' => 1, 'ens_mois' => 1, 'ens' => 1, 'etab' => 15, 'pro' => -1];
    $sur = $db['plateforme']['places'] ?? [];
    if (is_array($sur)) {
        foreach ($def as $k => $v) {
            if (isset($sur[$k]) && is_numeric($sur[$k])) $def[$k] = (int) $sur[$k];
        }
    }
    return $def;
}

function plat_places_de(array $db, string $proprietaire): int
{
    $acc = null;
    foreach (['visitorAccounts', 'studentAccounts'] as $coll) {
        foreach (($db[$coll] ?? []) as $a) {
            if (is_array($a) && (string) ($a['id'] ?? '') === $proprietaire) { $acc = $a; break 2; }
        }
    }
    if (!$acc) return 1;
    $palier = plat_palier_de(plat_droit($acc, $db, plat_offres($db)));
    $table  = plat_places_palier($db);
    return isset($table[$palier]) ? (int) $table[$palier] : 1;
}

/** Code d'équipe lisible à voix haute : ni I/O/0/1, qui se confondent. */
function plat_code_equipe(array $db): string
{
    $L = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
    $C = '23456789';
    for ($essai = 0; $essai < 500; $essai++) {
        $c = '';
        for ($i = 0; $i < 4; $i++) $c .= $L[random_int(0, strlen($L) - 1)];
        $c .= '-';
        for ($i = 0; $i < 3; $i++) $c .= $C[random_int(0, strlen($C) - 1)];
        if (!plat_groupe_par_code($db, $c)) return $c;
    }
    return 'EQ-' . strtoupper(bin2hex(random_bytes(4)));
}

if ($action === 'groupe') {
    $db = vrt_load_db();
    if (!is_array($db)) jsonResponse(['ok' => false, 'error' => 'Base indisponible'], 503);
    $v     = plat_compte($db);
    $accId = (string) ($v['acc']['id'] ?? '');
    if ($accId === '') jsonResponse(['ok' => false, 'error' => 'Compte sans identifiant'], 403);
    $op = strtolower((string) ($_GET['op'] ?? 'lister'));

    /* UN INVITÉ N'A PAS D'ÉQUIPE. Une équipe rassemble des personnes et son
       nombre de places dépend d'un abonnement : les deux supposent un
       titulaire. `lister` reste ouvert — il rend une liste vide, ce qui évite
       au navigateur un cas particulier — mais rien ne se crée ni ne se rejoint
       sous une identité d'appareil. Sans cette garde, une équipe naîtrait au
       nom d'un invité, et disparaîtrait avec son navigateur. */
    if (($v['type'] ?? '') === 'invite' && $op !== 'lister') {
        jsonResponse(['ok' => false, 'code' => 'invite',
            'error' => 'Les espaces de travail partagés demandent un abonnement. '
                     . 'Abonnez-vous pour créer votre équipe et y inviter vos collègues.']);
    }

    /* LISTER — la seule vérité sur « à quelles équipes j'appartiens ».
       Le navigateur ne s'en souvient plus : il demande. */
    if ($op === 'lister') {
        $mes = [];
        foreach (($db['plateforme']['groupes'] ?? []) as $g) {
            if (!is_array($g) || !plat_est_membre($g, $accId)) continue;
            $pub = plat_groupe_public($g);
            $pub['places']   = plat_places_de($db, (string) ($g['proprietaire'] ?? ''));
            $pub['annuaire'] = plat_annuaire($db, $g);
            $mes[] = $pub;
        }
        jsonResponse(['ok' => true, 'groupes' => $mes]);
    }

    if ($method !== 'POST' && $method !== 'PUT') {
        jsonResponse(['ok' => false, 'error' => 'Méthode non permise'], 405);
    }
    $in = plat_input(8192);

    if ($op === 'creer') {
        $nom = trim(plat_texte_court((string) ($in['nom'] ?? ''), 80));
        if ($nom === '') $nom = 'Mon établissement';
        /* Anti-abus discret : nul besoin de cinquante équipes. Le compteur
           porte sur celles qu'on POSSÈDE, pas sur celles qu'on a rejointes. */
        $miennes = 0;
        foreach (($db['plateforme']['groupes'] ?? []) as $g) {
            if (is_array($g) && (string) ($g['proprietaire'] ?? '') === $accId) $miennes++;
        }
        if ($miennes >= 5) {
            jsonResponse(['ok' => true, 'cree' => false,
                          'error' => 'Vous avez déjà cinq espaces de travail.',
                          'code' => 'trop_d_equipes']);
        }
        $res = plat_muter(function (array $db2) use ($accId, $nom) {
            if (!isset($db2['plateforme']) || !is_array($db2['plateforme'])) $db2['plateforme'] = [];
            if (!isset($db2['plateforme']['groupes']) || !is_array($db2['plateforme']['groupes'])) {
                $db2['plateforme']['groupes'] = [];
            }
            $g = [
                'id'           => 'eq_' . bin2hex(random_bytes(6)),
                'nom'          => $nom,
                'code'         => plat_code_equipe($db2),
                'type'         => 'ferme',
                'proprietaire' => $accId,
                'membres'      => [$accId],
                'cree'         => time(),
            ];
            $db2['plateforme']['groupes'][] = $g;
            return [$db2, ['groupe' => $g]];
        });
        $g = is_array($res) ? ($res['groupe'] ?? null) : null;
        $pub = plat_groupe_public($g);
        if ($pub) {
            $pub['places']   = plat_places_de($db, $accId);
            $pub['annuaire'] = [$accId => ['nom' => plat_nom_compte($db, $accId)]];
        }
        jsonResponse(['ok' => true, 'cree' => true, 'groupe' => $pub]);
    }

    if ($op === 'rejoindre') {
        /* Le seul chemin par lequel un inconnu touche à une équipe : on le
           borne. Huit essais par minute et par adresse, largement au-dessus
           d'une faute de frappe, très en dessous d'un balayage de codes. */
        if (vrt_rate_exceeded('plat_join', 8)) {
            jsonResponse(['ok' => true, 'rejoint' => false,
                          'error' => 'Trop de tentatives. Patientez une minute.',
                          'code' => 'trop_de_tentatives']);
        }
        $code = strtoupper(trim(plat_texte_court((string) ($in['code'] ?? ''), 32)));
        if ($code === '') {
            jsonResponse(['ok' => true, 'rejoint' => false,
                          'error' => 'Saisissez le code reçu.', 'code' => 'code_vide']);
        }
        $g = plat_groupe_par_code($db, $code);
        if (!$g) {
            jsonResponse(['ok' => true, 'rejoint' => false,
                          'error' => 'Ce code ne correspond à aucune équipe. '
                                   . 'Vérifiez-le auprès de la personne qui vous l’a envoyé.',
                          'code' => 'code_inconnu']);
        }
        $gid = (string) ($g['id'] ?? '');
        if (plat_est_membre($g, $accId)) {
            $pub = plat_groupe_public($g);
            $pub['places']   = plat_places_de($db, (string) ($g['proprietaire'] ?? ''));
            $pub['annuaire'] = plat_annuaire($db, $g);
            jsonResponse(['ok' => true, 'rejoint' => true, 'deja' => true, 'groupe' => $pub]);
        }
        $places = plat_places_de($db, (string) ($g['proprietaire'] ?? ''));
        if ($places >= 0 && count((array) ($g['membres'] ?? [])) >= $places) {
            jsonResponse(['ok' => true, 'rejoint' => false,
                          'error' => 'Cette équipe a atteint son nombre de places ('
                                   . $places . '). L’abonnement Collège en ouvre quinze.',
                          'code' => 'plus_de_place']);
        }
        $res = plat_muter(function (array $db2) use ($gid, $accId) {
            foreach (($db2['plateforme']['groupes'] ?? []) as $i => $g2) {
                if (!is_array($g2) || (string) ($g2['id'] ?? '') !== $gid) continue;
                $mem = array_values(array_map('strval', (array) ($g2['membres'] ?? [])));
                /* Le plafond est REVÉRIFIÉ sous verrou : deux invités qui
                   cliquent en même temps sur la quinzième place passeraient
                   tous deux le contrôle d'avant, et l'équipe compterait seize. */
                $pl = plat_places_de($db2, (string) ($g2['proprietaire'] ?? ''));
                if ($pl >= 0 && count($mem) >= $pl) return null;
                if (!in_array($accId, $mem, true)) $mem[] = $accId;
                $db2['plateforme']['groupes'][$i]['membres'] = $mem;
                return [$db2, ['groupe' => $db2['plateforme']['groupes'][$i]]];
            }
            return null;
        }, false);
        if ($res === null) {
            jsonResponse(['ok' => true, 'rejoint' => false,
                          'error' => 'Cette équipe n’a plus de place libre.',
                          'code' => 'plus_de_place']);
        }
        $db3 = vrt_load_db() ?: $db;
        $g3  = plat_groupe_par_id($db3, $gid);
        $pub = plat_groupe_public($g3);
        if ($pub) {
            $pub['places']   = plat_places_de($db3, (string) ($g3['proprietaire'] ?? ''));
            $pub['annuaire'] = plat_annuaire($db3, $g3);
        }
        jsonResponse(['ok' => true, 'rejoint' => true, 'groupe' => $pub]);
    }

    if ($op === 'renommer') {
        $gid = plat_gid((string) ($in['groupe'] ?? ''));
        $nom = trim(plat_texte_court((string) ($in['nom'] ?? ''), 80));
        $g   = plat_groupe_par_id($db, $gid);
        if (!$g) jsonResponse(['ok' => false, 'error' => 'Équipe inconnue.', 'code' => 'groupe_inconnu'], 404);
        if ((string) ($g['proprietaire'] ?? '') !== $accId) {
            jsonResponse(['ok' => false, 'error' => 'Seul le responsable de l’équipe peut la renommer.',
                          'code' => 'non_proprietaire'], 403);
        }
        if ($nom === '') jsonResponse(['ok' => false, 'error' => 'Nom vide.'], 400);
        plat_muter(function (array $db2) use ($gid, $nom) {
            foreach (($db2['plateforme']['groupes'] ?? []) as $i => $g2) {
                if (is_array($g2) && (string) ($g2['id'] ?? '') === $gid) {
                    $db2['plateforme']['groupes'][$i]['nom'] = $nom;
                    return [$db2, ['ok' => true]];
                }
            }
            return null;
        }, false);
        jsonResponse(['ok' => true, 'nom' => $nom]);
    }

    /* RÔLE D'UN MEMBRE — le responsable seul l'attribue, et le serveur
       l'applique à ?action=etat (contre-expertise du 28/10, X2). Le
       responsable lui-même ne peut être que chef ou inspecteur. */
    if ($op === 'role') {
        $gid   = plat_gid((string) ($in['groupe'] ?? ''));
        $cible = is_scalar($in['membre'] ?? null) ? (string) $in['membre'] : '';
        $role  = is_scalar($in['role'] ?? null) ? strtolower(trim((string) $in['role'])) : '';
        $g     = plat_groupe_par_id($db, $gid);
        if (!$g) jsonResponse(['ok' => false, 'error' => 'Équipe inconnue.', 'code' => 'groupe_inconnu'], 404);
        if ((string) ($g['proprietaire'] ?? '') !== $accId) {
            jsonResponse(['ok' => false, 'error' => 'Seul le responsable de l’équipe attribue les rôles.',
                          'code' => 'non_proprietaire'], 403);
        }
        if (!plat_est_membre($g, $cible)) jsonResponse(['ok' => false, 'error' => 'Ce compte n’est pas membre de l’équipe.'], 400);
        if (!in_array($role, plat_roles_equipe(), true)) jsonResponse(['ok' => false, 'error' => 'Rôle inconnu.'], 400);
        if ($cible === $accId && !in_array($role, ['chef', 'inspecteur'], true)) {
            jsonResponse(['ok' => false, 'error' => 'Le responsable garde un rôle qui dirige l’équipe (chef ou inspecteur).',
                          'code' => 'proprietaire'], 400);
        }
        $res = plat_muter(function (array $db2) use ($gid, $cible, $role, $accId) {
            foreach (($db2['plateforme']['groupes'] ?? []) as $i => $g2) {
                if (!is_array($g2) || (string) ($g2['id'] ?? '') !== $gid) continue;
                // Relu sous verrou : l'équipe a pu changer de main ou perdre ce membre.
                if ((string) ($g2['proprietaire'] ?? '') !== $accId || !plat_est_membre($g2, $cible)) return null;
                $roles = (array) ($g2['roles'] ?? []);
                $roles[$cible] = $role;
                $db2['plateforme']['groupes'][$i]['roles'] = $roles;
                return [$db2, ['roles' => plat_roles_publics($db2['plateforme']['groupes'][$i])]];
            }
            return null;
        }, false);
        if (!is_array($res)) jsonResponse(['ok' => false, 'error' => 'Rôle non enregistré : actualisez l’équipe puis réessayez.'], 409);
        jsonResponse(['ok' => true, 'membre' => $cible, 'role' => $role, 'roles' => (object) ($res['roles'] ?? [])]);
    }

    if ($op === 'retirer') {
        /* Quitter soi-même, ou retirer quelqu'un quand on est responsable.
           Un seul verbe pour les deux : c'est la même écriture, et deux
           chemins auraient fini par diverger. */
        $gid  = plat_gid((string) ($in['groupe'] ?? ''));
        $cible = (string) ($in['membre'] ?? $accId);
        $g    = plat_groupe_par_id($db, $gid);
        if (!$g) jsonResponse(['ok' => false, 'error' => 'Équipe inconnue.', 'code' => 'groupe_inconnu'], 404);
        $proprio = (string) ($g['proprietaire'] ?? '');
        if ($cible !== $accId && $proprio !== $accId) {
            jsonResponse(['ok' => false, 'error' => 'Seul le responsable peut retirer un membre.',
                          'code' => 'non_proprietaire'], 403);
        }
        if ($cible === $proprio) {
            jsonResponse(['ok' => false, 'error' => 'Le responsable ne peut pas quitter son équipe. '
                                                  . 'Supprimez-la ou transmettez-la d’abord.',
                          'code' => 'proprietaire'], 400);
        }
        plat_muter(function (array $db2) use ($gid, $cible) {
            foreach (($db2['plateforme']['groupes'] ?? []) as $i => $g2) {
                if (!is_array($g2) || (string) ($g2['id'] ?? '') !== $gid) continue;
                $db2['plateforme']['groupes'][$i]['membres'] = array_values(array_filter(
                    array_map('strval', (array) ($g2['membres'] ?? [])),
                    static function ($m) use ($cible) { return $m !== $cible; }
                ));
                // Le rôle part avec le membre : revenu plus tard, il repart enseignant.
                if (isset($g2['roles']) && is_array($g2['roles'])) {
                    unset($g2['roles'][$cible]);
                    $db2['plateforme']['groupes'][$i]['roles'] = $g2['roles'];
                }
                return [$db2, ['ok' => true]];
            }
            return null;
        }, false);
        jsonResponse(['ok' => true, 'retire' => $cible]);
    }

    if ($op === 'supprimer') {
        $gid = plat_gid((string) ($in['groupe'] ?? ''));
        $g   = plat_groupe_par_id($db, $gid);
        if (!$g) jsonResponse(['ok' => false, 'error' => 'Équipe inconnue.', 'code' => 'groupe_inconnu'], 404);
        if ((string) ($g['proprietaire'] ?? '') !== $accId) {
            jsonResponse(['ok' => false, 'error' => 'Seul le responsable de l’équipe peut la supprimer.',
                          'code' => 'non_proprietaire'], 403);
        }
        plat_muter(function (array $db2) use ($gid) {
            $db2['plateforme']['groupes'] = array_values(array_filter(
                (array) ($db2['plateforme']['groupes'] ?? []),
                static function ($g2) use ($gid) {
                    return !(is_array($g2) && (string) ($g2['id'] ?? '') === $gid);
                }
            ));
            /* L'état partagé s'en va avec l'équipe : le garder ferait vivre
               indéfiniment des épreuves que plus personne ne peut lire. */
            if (isset($db2['plateforme']['etats'][$gid])) unset($db2['plateforme']['etats'][$gid]);
            return [$db2, ['ok' => true]];
        }, false);
        jsonResponse(['ok' => true, 'supprime' => $gid]);
    }

    jsonResponse(['ok' => false, 'error' => 'Opération inconnue.', 'code' => 'op'], 400);
}

/* ─────────────────────────────────────────────────────────────────────────
   5. QUOTA — incrément atomique, remis à zéro chaque mois
   ───────────────────────────────────────────────────────────────────────── */

if ($action === 'quota' && $method === 'POST') {
    $db = vrt_load_db();
    if (!is_array($db)) jsonResponse(['ok' => false, 'error' => 'Base indisponible'], 503);
    $v      = plat_compte($db);
    $acc    = $v['acc'];
    $accId  = (string) ($acc['id'] ?? '');
    $offres = plat_offres($db);
    $droit  = plat_droit($acc, $db, $offres);

    $in    = plat_input(2048);
    $genre = (string) ($in['genre'] ?? 'epreuve');   // epreuve | ia | export
    if (!in_array($genre, ['epreuve', 'ia', 'export'], true)) {
        jsonResponse(['ok' => false, 'error' => 'Genre de quota inconnu'], 400);
    }

    /* Le plafond dépend du droit : en essai on applique celui de l'essai, sinon
       celui du plan. Un plafond nul signifie « illimité » seulement quand il
       vaut -1 ; à 0 on refuse, sinon une erreur de saisie ouvrirait tout. */
    /* Le plafond vient de la table des paliers : c'est la MEME table que
       celle qui borne le corpus, donc un seul endroit a regler. */
    $palier = plat_palier_de($droit);
    $caps   = plat_paliers($db)[$palier] ?? plat_paliers($db)['demo'];
    /* Le genre demandé et la clé de la table ne portent pas le même nom
       (« export » contre « exports ») : sans cette table de correspondance,
       le ?? -1 rendait le quota ILLIMITÉ au lieu de 2, en silence. On refuse
       donc explicitement un genre dont on ne connaît pas la clé. */
    $CLE = ['ia' => 'ia', 'export' => 'exports', 'epreuve' => 'epreuves'];
    if ($genre === 'epreuve') {
        /* Le palier « demo » garde son réglage historique (DB.plateforme.offres
           .quotaEssai), que l'administration connaît déjà. Les autres lisent la
           TABLE — et c'est ce qui manquait : hors « demo », le plafond valait
           -1, c'est-à-dire ILLIMITÉ. Un compte en essai pouvait donc composer
           autant d'épreuves qu'il voulait ; seul l'export le freinait, et il ne
           le freinait pas non plus (30). */
        $plafond = ($palier === 'demo')
            ? (int) $offres['quotaEssai']
            : (array_key_exists('epreuves', $caps) ? (int) $caps['epreuves'] : -1);
    } elseif (isset($CLE[$genre]) && array_key_exists($CLE[$genre], $caps)) {
        $plafond = (int) $caps[$CLE[$genre]];
    } else {
        jsonResponse(['ok' => false, 'error' => 'Plafond inconnu pour ce genre'], 400);
    }

    /* PREMIER GESTE PAYANT = OUVERTURE DE L'ESSAI.
       Exporter, appeler Ambassa ou ouvrir une épreuve, c'est consommer le
       produit ; c'est donc là que le décompte commence — pas à l'entrée,
       qui est libre depuis le 09/09/2026. On stampe AVANT de décompter :
       un essai qui s'ouvrirait après le refus de quota serait un essai
       ouvert pour rien. */
    if (($droit['motif'] ?? '') === 'essai_ouverture') {
        plat_essai_stamp($v);
    }

    $mois = date('Y-m');

    /* L'INVITÉ NE COMPTE PAS DANS LA BASE. Une ligne de quota par visiteur
       ferait enfler `veritas_db.json`, que le navigateur de l'administration
       repousse en entier à chaque synchronisation. Le plafond appliqué est le
       MÊME (plat_paliers reste la seule table) ; seul le tiroir diffère. */
    if (($v['type'] ?? '') === 'invite') {
        /* Invité volatile : pas d'entrée où compter. Comportement d'avant le
           27/10 — on accorde, son jeton ne vit qu'un jour. */
        if (!empty($v['volatile'])) {
            jsonResponse(['ok' => true, 'accorde' => true, 'utilise' => 0, 'plafond' => $plafond]);
        }
        $r = plat_inv_quota((string) ($v['cle'] ?? ''), $genre, $plafond, $mois);
        if (!$r['accorde']) {
            jsonResponse(['ok' => false, 'error' => 'Quota épuisé'] + $r, 402);
        }
        jsonResponse(['ok' => true] + $r);
    }

    $res  = plat_muter(function (array $db2) use ($accId, $genre, $mois, $plafond) {
        if (!isset($db2['plateforme']) || !is_array($db2['plateforme'])) $db2['plateforme'] = [];
        if (!isset($db2['plateforme']['quotas']) || !is_array($db2['plateforme']['quotas'])) {
            $db2['plateforme']['quotas'] = [];
        }
        $cle = $accId . '|' . $genre;
        $q   = $db2['plateforme']['quotas'][$cle] ?? null;
        if (!is_array($q) || (string) ($q['mois'] ?? '') !== $mois) {
            $q = ['mois' => $mois, 'utilise' => 0];
        }
        if ($plafond >= 0 && (int) $q['utilise'] >= $plafond) {
            // Rien n'est écrit : le refus ne doit pas consommer.
            return [$db2, ['accorde' => false, 'utilise' => (int) $q['utilise'], 'plafond' => $plafond]];
        }
        $q['utilise'] = (int) $q['utilise'] + 1;
        $db2['plateforme']['quotas'][$cle] = $q;
        return [$db2, ['accorde' => true, 'utilise' => (int) $q['utilise'], 'plafond' => $plafond]];
    });

    if (!is_array($res)) jsonResponse(['ok' => false, 'error' => 'Écriture impossible'], 500);
    if (!$res['accorde']) {
        jsonResponse(['ok' => false, 'error' => 'Quota épuisé'] + $res, 402);
    }
    jsonResponse(['ok' => true] + $res);
}

/* ─────────────────────────────────────────────────────────────────────────
   6. OFFRES — lecture publique, écriture réservée à l'administration
   ───────────────────────────────────────────────────────────────────────── */

if ($action === 'offres') {
    $db = vrt_load_db();
    if (!is_array($db)) jsonResponse(['ok' => false, 'error' => 'Base indisponible'], 503);

    if ($method === 'GET') {
        // Lecture publique : le plafond anti-farming n'en fait pas partie.
        jsonResponse(['ok' => true,
            'offres' => array_diff_key(plat_offres($db), ['essaisParIp' => 1])]);
    }

    if ($method === 'POST' || $method === 'PUT') {
        // Écriture réservée : c'est la clé d'administration qui tranche, pas un
        // rôle déclaré par le navigateur.
        requireAuth();
        $in  = plat_input(8192);
        $res = plat_muter(function (array $db2) use ($in) {
            if (!isset($db2['plateforme']) || !is_array($db2['plateforme'])) $db2['plateforme'] = [];
            $ancien = $db2['plateforme']['offres'] ?? [];
            $db2['plateforme']['offres'] = [
                'joursEssai'      => max(0, min(365, (int) ($in['joursEssai']      ?? $ancien['joursEssai']      ?? 7))),
                'cadeauBienvenue' => max(0, min(365, (int) ($in['cadeauBienvenue'] ?? $ancien['cadeauBienvenue'] ?? 0))),
                'bonusReabo'      => max(0, min(365, (int) ($in['bonusReabo']      ?? $ancien['bonusReabo']      ?? 0))),
                'quotaEssai'      => max(0, min(9999, (int) ($in['quotaEssai']     ?? $ancien['quotaEssai']      ?? 10))),
                /* Nouveaux essais par adresse IP et par jour. 0 = sans
                   plafond : à ne poser que si l'on accepte qu'un seul
                   navigateur en rouvre un à volonté. */
                'essaisParIp'     => max(0, min(500,  (int) ($in['essaisParIp']    ?? $ancien['essaisParIp']     ?? 8))),
                'message'         => mb_substr((string) ($in['message'] ?? $ancien['message'] ?? ''), 0, 400),
            ];
            return [$db2, $db2['plateforme']['offres']];
        });
        jsonResponse(['ok' => true, 'offres' => $res]);
    }

    jsonResponse(['ok' => false, 'error' => 'Méthode non permise'], 405);
}

/* ─────────────────────────────────────────────────────────────────────────
   7. PALIERS — les plafonds, réglables sans redéploiement

   ILS ÉTAIENT ANNONCÉS RÉGLABLES ET NE L'ÉTAIENT PAS.
   `plat_paliers()` laisse depuis toujours la base primer sur le code — c'est
   voulu : un plafond doit pouvoir changer sans attendre un déploiement. Mais
   RIEN n'écrivait `DB.plateforme.paliers` : ni cet endpoint, ni l'admin. Le
   seul moyen était d'éditer à la main un JSON de plusieurs centaines de
   kilo-octets sur le serveur.

   Le coût, mesuré en production le 09/09/2026 : un réglage déposé fin août y
   dormait, et il ÉCRASAIT les nouveaux plafonds d'essai qu'on venait de
   resserrer. Le code disait 12 textes et 2 exports ; le serveur en servait 20
   et 3, sans que rien ne le signale. Un défaut qu'on ne peut pas remplacer est
   un défaut qui gagne toujours.

   ⚠️ ÉCRITURE FUSIONNANTE, jamais un remplacement. On n'écrit que les paliers
   et les clés effectivement transmis : envoyer `{"essai":{"exports":2}}` ne
   doit pas effacer les quatre autres plafonds de l'essai, ni les cinq autres
   paliers. Sans cela, régler un chiffre en ouvrirait quatre.
   ───────────────────────────────────────────────────────────────────────── */

if ($action === 'paliers') {
    $db = vrt_load_db();
    if (!is_array($db)) jsonResponse(['ok' => false, 'error' => 'Base indisponible'], 503);

    if ($method === 'GET') {
        // Ce qui est RÉELLEMENT appliqué, défauts et surcharges fusionnés.
        jsonResponse(['ok' => true, 'paliers' => plat_paliers($db)]);
    }

    if ($method === 'POST' || $method === 'PUT') {
        requireAuth();
        $in = plat_input(8192);
        $vx = is_array($in['paliers'] ?? null) ? $in['paliers'] : $in;

        /* Liste blanche des deux côtés : un palier inconnu ne se crée pas (il
           ne serait lu par personne), et une clé inconnue non plus. */
        $palOk = array_keys(plat_paliers([]));
        $cleOk = ['textes', 'citations', 'exports', 'ia', 'epreuves'];

        $vus = [];
        $res = plat_muter(function (array $db2) use ($vx, $palOk, $cleOk, &$vus) {
            if (!isset($db2['plateforme']) || !is_array($db2['plateforme'])) $db2['plateforme'] = [];
            $sur = $db2['plateforme']['paliers'] ?? [];
            if (!is_array($sur)) $sur = [];

            foreach ($vx as $pal => $vals) {
                if (!in_array($pal, $palOk, true) || !is_array($vals)) continue;
                if (!isset($sur[$pal]) || !is_array($sur[$pal])) $sur[$pal] = [];
                foreach ($vals as $k => $v) {
                    if (!in_array($k, $cleOk, true) || !is_numeric($v)) continue;
                    /* -1 = sans limite ; en deçà, c'est une faute de frappe qui
                       ouvrirait tout. Plafond haut pour ne pas brider une
                       offre future. */
                    $n = (int) $v;
                    if ($n < -1) $n = -1;
                    if ($n > 100000) $n = 100000;
                    $sur[$pal][$k] = $n;
                    $vus[] = $pal . '.' . $k;
                }
            }
            $db2['plateforme']['paliers'] = $sur;
            return [$db2, $sur];
        }, false);

        if ($res === null) {
            jsonResponse(['ok' => false, 'error' => 'Écriture impossible — réessayez'], 503);
        }
        /* On rend ce qui est appliqué, pas ce qu'on a reçu : c'est la seule
           réponse qui permette de vérifier sans redemander. */
        jsonResponse(['ok' => true, 'ecrits' => $vus,
                      'paliers' => plat_paliers(vrt_load_db() ?: [])]);
    }

    /* ⚠️ Effacer la surcharge et revenir aux défauts du code. C'est la sortie
       de secours du piège ci-dessus : sans elle, un réglage déposé une fois
       ne peut plus JAMAIS être rendu au code, et chaque nouvelle valeur par
       défaut serait muette pour toujours. */
    if ($method === 'DELETE') {
        requireAuth();
        $res = plat_muter(function (array $db2) {
            if (isset($db2['plateforme']['paliers'])) unset($db2['plateforme']['paliers']);
            return [$db2, true];
        }, false);
        if ($res === null) {
            jsonResponse(['ok' => false, 'error' => 'Écriture impossible — réessayez'], 503);
        }
        jsonResponse(['ok' => true, 'rendus_au_code' => true,
                      'paliers' => plat_paliers(vrt_load_db() ?: [])]);
    }

    jsonResponse(['ok' => false, 'error' => 'Méthode non permise'], 405);
}

/* ─────────────────────────────────────────────────────────────────────────
   ENSEIGNANTS-PARTENAIRES (grille du 16/10/2026) — réservé à l'administration

   Un enseignant-partenaire reçoit, en un geste de l'administrateur :
     · un COMPTE de l'Atelier (titulaire, sans mot de passe), retrouvé par son
       numéro s'il en a déjà un ;
     · un CODE DE REPRISE (rendu en clair ici, une seule fois) qui rouvre ce
       compte sur son téléphone ou son ordinateur ;
     · un CODE PUBLIC à partager : −10 % pour l'apprenant, 20 % pour lui ;
     · l'Atelier au palier Enseignant pendant 60 jours (2 mois), reconduit de 60 jours
       à chaque groupe de 5 nouveaux filleuls payants (ou à la main).

   GET                         → la liste
   POST {op:'creer', nom, tel, code}
   POST {op:'reconduire', accId, jours} · {op:'suspendre'|'reactiver', accId}
   POST {op:'code_reprise', accId}   → un code de reprise NEUF (l'ancien cesse)
   ───────────────────────────────────────────────────────────────────────── */

if ($action === 'partenaires') {
    requireAuth();
    $db = vrt_load_db();
    if (!is_array($db)) jsonResponse(['ok' => false, 'error' => 'Base indisponible'], 503);

    if ($method === 'GET') {
        jsonResponse(['ok' => true, 'regle' => vrt_parr_cfg($db),
                      'partenaires' => vrt_parr_partenaires_admin($db, vrt_parr_lire())]);
    }
    if ($method !== 'POST') jsonResponse(['ok' => false, 'error' => 'Méthode non permise'], 405);

    $in = plat_input(4096);
    $op = (string) ($in['op'] ?? '');

    if ($op === 'creer') {
        $nom  = plat_texte_court($in['nom'] ?? '', 80);
        $tel9 = vrt_parr_tel9((string) ($in['tel'] ?? ''));
        $code = vrt_parr_normaliser((string) ($in['code'] ?? ''));
        if ($nom === '') jsonResponse(['ok' => false, 'error' => 'Nom requis']);
        if (!preg_match('/^6\d{8}$/', $tel9)) jsonResponse(['ok' => false, 'error' => 'Numéro camerounais à 9 chiffres requis (6XXXXXXXX)']);
        if (!vrt_parr_code_partenaire_valide($code)) {
            jsonResponse(['ok' => false, 'error' => 'Code : 4 à 20 lettres, chiffres ou tirets (ex. PROF-ESSOME)']);
        }
        $reg = vrt_parr_lire();

        // Déjà partenaire sous ce numéro ? On met à jour, on ne double pas.
        $accId = '';
        foreach (($reg['partenaires'] ?? []) as $b => $e) {
            if (is_array($e) && vrt_parr_tel9((string) ($e['tel'] ?? '')) === $tel9) { $accId = (string) substr((string) $b, 4); break; }
        }
        // Sinon, un compte UNIQUE déjà porteur de ce numéro (abonné de l'Atelier, visiteur…).
        if ($accId === '') {
            $memes = [];
            foreach (($db['visitorAccounts'] ?? []) as $a) {
                if (is_array($a) && !empty($a['id']) && vrt_parr_tel9((string) ($a['tel'] ?? '')) === $tel9) $memes[] = (string) $a['id'];
            }
            if (count($memes) === 1) $accId = $memes[0];
        }
        if ($accId !== '' && !vrt_parr_code_libre($db, $reg, $code, 'acc:' . $accId)) {
            jsonResponse(['ok' => false, 'error' => 'Le code ' . $code . ' désigne déjà quelqu’un d’autre']);
        }
        if ($accId === '' && vrt_parr_resoudre($db, $reg, $code) !== null) {
            jsonResponse(['ok' => false, 'error' => 'Le code ' . $code . ' désigne déjà quelqu’un d’autre']);
        }

        $reprise = plat_code_reprise();
        $emp     = plat_code_hash($reprise);
        $cree    = false;
        if ($accId === '') {
            $accId = 'va_' . round(microtime(true) * 1000) . '_' . bin2hex(random_bytes(3));
            $cree  = true;
        }
        $acc = [
            'id' => $accId, 'user' => 'atl-' . bin2hex(random_bytes(6)), 'pwd' => '',
            'nom' => $nom, 'pre' => '', 'tel' => $tel9, 'email' => '',
            'role' => 'enseignant', 'isTeacher' => true, 'plans' => [], 'statut' => 'actif',
            'inscriptionPayee' => true, 'dateInscription' => date('d/m/Y'),
            'platAtelier' => true, 'platCode' => $emp, 'platCodeLe' => time(),
            'codeParrain' => $code, 'partenaireEnseignant' => true,
            'srvAt' => (int) round(microtime(true) * 1000), 'srvCreated' => true,
        ];
        $res = plat_muter(function (array $db2) use ($acc, $cree, $emp, $code) {
            if (!isset($db2['visitorAccounts']) || !is_array($db2['visitorAccounts'])) $db2['visitorAccounts'] = [];
            if ($cree) { $db2['visitorAccounts'][] = $acc; return [$db2, true]; }
            $cible = vrt_resoudre_compte($db2, (string) $acc['id']);
            if ($cible === null) return null;
            $a = &$db2[$cible['coll']][$cible['idx']];
            $a['platCode'] = $emp; $a['platCodeLe'] = time();
            $a['codeParrain'] = $code; $a['partenaireEnseignant'] = true;
            if (empty($a['statut']) || $a['statut'] === 'suspendu') $a['statut'] = 'actif';
            unset($a);
            return [$db2, true];
        }, false);
        if ($res === null) jsonResponse(['ok' => false, 'error' => 'Écriture impossible — réessayez'], 503);

        $e = vrt_parr_partenaire_inscrire('acc:' . $accId, $code, $nom, $tel9, vrt_parr_cfg($db), $emp);
        @file_put_contents(__DIR__ . '/data/_access_log.txt',
            date('c') . ' PLAT_PARTENAIRE acc=' . $accId . ' code=' . $code . ($cree ? ' cree' : ' rattache') . "\n", FILE_APPEND);
        jsonResponse(['ok' => true, 'accId' => $accId, 'cree' => $cree, 'neuf' => !empty($e['neuf']),
                      'code' => $code, 'reprise' => $reprise, 'fin' => date('Y-m-d', (int) $e['fin'])], 201);
    }

    $accId = plat_texte_court($in['accId'] ?? '', 64);
    if ($accId === '') jsonResponse(['ok' => false, 'error' => 'accId requis']);

    if ($op === 'reconduire' || $op === 'suspendre' || $op === 'reactiver') {
        $jours = (int) ($in['jours'] ?? vrt_parr_cfg($db)['partenaireJours']);
        $e = vrt_parr_partenaire_agir('acc:' . $accId, $op, $jours);
        if ($e === null) jsonResponse(['ok' => false, 'error' => 'Partenaire inconnu']);
        vrt_pay_log('[PARTENAIRE_' . strtoupper($op) . '] acc=' . $accId . ($op === 'reconduire' ? ' jours=' . $jours : ''));
        jsonResponse(['ok' => true, 'fin' => date('Y-m-d', (int) ($e['fin'] ?? 0)), 'actif' => !empty($e['actif'])]);
    }

    if ($op === 'code_reprise') {
        if (!vrt_parr_partenaire_de(vrt_parr_lire(), 'acc:' . $accId)) jsonResponse(['ok' => false, 'error' => 'Partenaire inconnu']);
        $reprise = plat_code_reprise();
        $emp = plat_code_hash($reprise);
        $res = plat_muter(function (array $db2) use ($accId, $emp) {
            $cible = vrt_resoudre_compte($db2, $accId);
            if ($cible === null) return null;
            $db2[$cible['coll']][$cible['idx']]['platCode']   = $emp;
            $db2[$cible['coll']][$cible['idx']]['platCodeLe'] = time();
            return [$db2, true];
        }, false);
        if ($res === null) jsonResponse(['ok' => false, 'error' => 'Compte introuvable'], 404);
        vrt_parr_partenaire_reprise('acc:' . $accId, $emp);
        jsonResponse(['ok' => true, 'reprise' => $reprise]);
    }

    jsonResponse(['ok' => false, 'error' => 'Opération inconnue'], 400);
}

/* ───────────────────────────────────────────────────────────────────────── */

jsonResponse(['ok' => false, 'error' => 'Action inconnue'], 404);
