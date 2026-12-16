<?php
/**
 * e.php — PAGE DE L'ÉLÈVE d'une évaluation par lien (03/12/2026).
 * © 2024-2026 Jacques Miterand TAKOU (Mythe Errant). Tous droits réservés.
 *
 * /e/<jeton> (réécrit par .htaccess) : l'élève compose, AVEC OU SANS COMPTE.
 * /e/?c=<CODE> : un élève rejoint la classe de son enseignant (forum privé).
 *
 * Pourquoi du PHP pour une page d'application : l'aperçu d'un lien dans
 * WhatsApp est fabriqué par un robot qui n'exécute AUCUN JavaScript. Une page
 * statique ne lui montrerait que « VÉRITAS ». Ici les balises og: portent la
 * matière, la classe, la durée, l'échéance et le nom de l'enseignant — le
 * sujet, lui, ne sort jamais avant le clic sur « Commencer » (api/evaluer.php).
 */
declare(strict_types=1);
require_once __DIR__ . '/api/_evaluer_lib.php';

header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: private, no-store');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');
header('X-Robots-Tag: noindex, nofollow');

$jeton = (string) ($_GET['j'] ?? '');
$codeClasse = ev_code_norm((string) ($_GET['c'] ?? ''));
$ev = ev_jeton_ok($jeton) ? ev_charger($jeton) : null;
if ($ev !== null && !empty($ev['supprimee'])) $ev = null;

$h = function (string $s): string { return htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); };
$jours = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
$mois = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
/* Heure du Cameroun (UTC+1, sans heure d'été) : le robot de WhatsApp n'a pas de fuseau. */
$date = function (int $t) use ($jours, $mois): string {
    $d = new DateTime('@' . $t); $d->setTimezone(new DateTimeZone('Africa/Douala'));
    return $jours[(int) $d->format('w')] . ' ' . $d->format('j') . ' ' . $mois[(int) $d->format('n') - 1] . ' à ' . $d->format('G') . ' h ' . $d->format('i');
};
$duree = function (int $min): string { return $min >= 60 ? intdiv($min, 60) . ' h' . ($min % 60 ? ' ' . sprintf('%02d', $min % 60) : '') : $min . ' min'; };

if ($ev !== null) {
    $interro = (string) ($ev['type'] ?? '') === 'interro';
    $titreOg = ($interro ? 'Interro express de ' : 'Évaluation de ') . mb_strtolower((string) $ev['matiere'], 'UTF-8') . ' · ' . $ev['classe'];
    $descOg = ($interro ? (int) ($ev['nbQuestions'] ?? 0) . ' questions, note immédiate · ' : '') . 'Durée ' . $duree((int) $ev['duree']) . ' dès que tu cliques sur Commencer'
        . ((int) $ev['ouverture'] > time() + 60 ? ' · ouverte le ' . $date((int) $ev['ouverture']) : '')
        . ' · à rendre avant le ' . $date((int) $ev['echeance']) . ' · proposée par ' . $ev['proprioNom'] . '. Sans compte : ton nom suffit.';
    $titrePage = $ev['titre'] . ' — VÉRITAS';
} elseif ($codeClasse !== '') {
    /* Titre GÉNÉRIQUE : afficher le nom de la classe pour un code valide ferait
       de cette page un oracle (codes devinables sans limite de débit). */
    $titreOg = 'Rejoindre ta classe sur VÉRITAS';
    $descOg = 'Évaluations, annonces et forum de ta classe. Connecte-toi pour entrer avec le code de ton enseignant.';
    $titrePage = $titreOg;
} else {
    $titreOg = 'Évaluation VÉRITAS'; $descOg = 'Ce lien d\'évaluation n\'existe pas ou n\'est plus disponible.'; $titrePage = 'Évaluation — VÉRITAS';
}
$conf = ['jeton' => $ev !== null ? $jeton : '', 'classe' => $codeClasse, 'api' => '/api/evaluer.php'];
?><!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title><?= $h($titrePage) ?></title>
<meta name="robots" content="noindex, nofollow">
<meta name="description" content="<?= $h($descOg) ?>">
<meta property="og:type" content="website">
<meta property="og:site_name" content="VÉRITAS">
<meta property="og:title" content="<?= $h($titreOg) ?>">
<meta property="og:description" content="<?= $h($descOg) ?>">
<meta property="og:image" content="https://veritas-school.com/og-image.jpg">
<meta property="og:locale" content="fr_FR">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1E499B">
<link rel="icon" href="/VERITAS_favicon_512.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
<link rel="stylesheet" href="/assets/evaluer-sujet.css?v=2">
<link rel="stylesheet" href="/assets/evaluer.css?v=m20261216a">
</head>
<body class="ev-eleve">
<header class="ev-barre"><a class="ev-marque" href="/" aria-label="VÉRITAS, accueil"><img src="/assets/veritas-logo-96.webp" alt="" width="28" height="28"><span>VÉRITAS</span></a><span class="ev-barre-titre" id="evBarreTitre">Évaluation</span><span class="ev-chrono" id="evChrono" hidden></span></header>
<main id="ev" class="ev-page" aria-live="polite">
<noscript><p class="ev-carte">Cette évaluation a besoin de JavaScript. Ouvre le lien dans Chrome ou dans le navigateur de ton téléphone.</p></noscript>
<p class="ev-chargement">Chargement de l'évaluation…</p>
</main>
<script>window.VRT_EVAL = <?= json_encode($conf, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP) ?>;</script>
<script src="/assets/evaluer-eleve.js?v=m20261216a" defer></script>
</body>
</html>
