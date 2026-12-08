<?php
/**
 * tests/banc_verrou_base.php — la base remplacée par rename() pendant qu'un
 * écrivain attend son verrou (03/12/2026).
 *
 * db.php écrit la base dans un fichier temporaire puis la renomme. Celui qui
 * tenait déjà un handle sur l'ancien fichier lit l'ANCIENNE base et écrit dans
 * un fichier détaché : son écriture (octroi payé, crédit du Code ami, message)
 * disparaît sans un mot. vrt_db_suivre() doit le ramener sur la base courante.
 *
 * Le banc montre d'abord le défaut (handle brut : ancienne base, écriture
 * perdue), puis le correctif. Linux seulement : Windows refuse de renommer
 * sur un fichier ouvert, le cas ne s'y produit pas.
 *
 *   php tests/banc_verrou_base.php
 */
declare(strict_types=1);

if (PHP_OS_FAMILY === 'Windows') { echo "banc_verrou_base : Windows, cas impossible ici — ignoré (tourne en CI, Linux).\n"; exit(0); }

$dir = sys_get_temp_dir() . '/banc_verrou_' . bin2hex(random_bytes(4));
mkdir($dir . '/data', 0700, true);
$base = $dir . '/data/veritas_db.json';
define('VRT_DB_FICHIER', $base);
require __DIR__ . '/../api/_auth_lib.php';

$ok = 0; $ko = 0;
$t = function (bool $c, string $m) use (&$ok, &$ko) { if ($c) { $ok++; echo "  ✓ $m\n"; } else { $ko++; echo "  ✗ $m\n"; } };
$remplacer = function (string $contenu) use ($base) {   // ce que fait db.php
    file_put_contents($base . '.tmp', $contenu);
    rename($base . '.tmp', $base);
};

/* 1. Le défaut, sans correctif. */
file_put_contents($base, '{"v":"ancienne"}');
$h = fopen($base, 'c+'); flock($h, LOCK_EX);
$remplacer('{"v":"nouvelle","paiement":"admin"}');
$lu = json_decode((string) stream_get_contents($h), true);
ftruncate($h, 0); rewind($h); fwrite($h, '{"v":"octroi"}'); fflush($h); flock($h, LOCK_UN); fclose($h);
$t(($lu['v'] ?? '') === 'ancienne' && strpos((string) file_get_contents($base), 'octroi') === false,
   'sans suivi : l\'écrivain lit l\'ancienne base et son écriture se perd (le défaut est réel)');

/* 2. Le correctif. */
file_put_contents($base, '{"v":"ancienne"}');
$h = fopen($base, 'c+'); flock($h, LOCK_EX);
$remplacer('{"v":"nouvelle","paiement":"admin"}');
$h = vrt_db_suivre($h, $base);
$t($h !== false, 'vrt_db_suivre rend un handle verrouillé');
$lu = json_decode((string) stream_get_contents($h), true);
$t(($lu['v'] ?? '') === 'nouvelle', 'il lit la base COURANTE, celle que db.php vient d\'écrire');
$lu['octroi'] = true;
ftruncate($h, 0); rewind($h); fwrite($h, json_encode($lu)); fflush($h); flock($h, LOCK_UN); fclose($h);
$fin = json_decode((string) file_get_contents($base), true);
$t(!empty($fin['octroi']) && ($fin['paiement'] ?? '') === 'admin', 'son écriture arrive dans la base, sans effacer celle de db.php');

/* 3. Base inchangée : même handle, rien à faire. */
$h = fopen($base, 'c+'); flock($h, LOCK_EX);
$h2 = vrt_db_suivre($h, $base);
$t($h2 === $h, 'base non remplacée : le même handle est rendu');
flock($h, LOCK_UN); fclose($h);

/* 4. db.php attend le verrou d'un écrivain, puis relit la base qu'il a écrite. */
file_put_contents($base, '{"v":"avant"}');
if (!function_exists('pcntl_fork')) { echo "  (pcntl absent : cas 4 ignoré)\n"; goto fin; }
$pid = pcntl_fork();
if ($pid === 0) {   // l'écrivain : tient le verrou 0,4 s, écrit un octroi
    $h = fopen($base, 'c+'); flock($h, LOCK_EX);
    usleep(400000);
    $d = json_decode((string) stream_get_contents($h), true); $d['octroi'] = true;
    ftruncate($h, 0); rewind($h); fwrite($h, json_encode($d)); fflush($h); flock($h, LOCK_UN); fclose($h);
    exit(0);
}
usleep(100000);
/* Même protocole que db.php : verrou sur le fichier courant, relecture, rename. */
$h = fopen($base, 'c+');
$debut = microtime(true); flock($h, LOCK_EX); $attente = microtime(true) - $debut;
$d = json_decode((string) file_get_contents($base), true);
$d['admin'] = true;
file_put_contents($base . '.tmp', json_encode($d)); rename($base . '.tmp', $base);
flock($h, LOCK_UN); fclose($h);
pcntl_waitpid($pid, $st);
$fin = json_decode((string) file_get_contents($base), true);
$t($attente > 0.2 && !empty($fin['octroi']) && !empty($fin['admin']), 'db.php attend l\'écrivain puis garde son octroi');

fin:
exec('rm -rf ' . escapeshellarg($dir));
echo "\n$ok contrôle(s) au vert, $ko au rouge.\n";
exit($ko ? 1 : 0);
