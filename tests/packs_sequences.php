<?php
/**
 * tests/packs_sequences.php — PACKS PAR PÉRIODE, PROMOTIONS, ACCÈS ADMIN (01/12/2026)
 *
 *     php tests/packs_sequences.php
 *
 *   1. catalogue : 6 packs séquence, 3 trimestre, 1 examen, aux prix par défaut ;
 *   2. les formules élève au mois/à l'année ne se vendent plus (prix null = refus),
 *      sauf remise en vente explicite ; les formules enseignant restent ;
 *   3. prix réglé en base, promotion (prix ou %), soldes, plancher à 50 %, dates ;
 *   4. tolérance de 48 h après la fin d'une promotion au moment du paiement ;
 *   5. droits : séquences ouvertes selon les packs actifs, pack examen = révision,
 *      formule au temps = toutes les séquences, pack expiré = rien ;
 *   6. fin d'année scolaire (31 juillet) ;
 *   7. carte des séquences : présente, à jour, et cohérente ;
 *   8. interrupteurs d'accès de l'administration.
 */
declare(strict_types=1);

$TMP = sys_get_temp_dir() . '/vrt_packs_banc_' . getmypid();
@mkdir("$TMP/classes", 0700, true);
@mkdir("$TMP/rate", 0700, true);
define('VRT_CLASSES_DIR', "$TMP/classes");
define('VRT_RATE_DIR', "$TMP/rate");
define('VRT_DB_FICHIER', "$TMP/veritas_db.json");
register_shutdown_function(function () use ($TMP) {
    if (!is_dir($TMP)) return;
    $it = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($TMP, FilesystemIterator::SKIP_DOTS), RecursiveIteratorIterator::CHILD_FIRST);
    foreach ($it as $f) { $f->isDir() ? @rmdir($f->getPathname()) : @unlink($f->getPathname()); }
    @rmdir($TMP);
});

require_once __DIR__ . '/../api/_auth_lib.php';

$T = ['ok' => 0, 'ko' => 0];
function ok(string $titre, bool $cond, string $detail = ''): void {
    global $T;
    if ($cond) { $T['ok']++; echo "  \033[32m✓\033[0m $titre\n"; return; }
    $T['ko']++;
    echo "  \033[31m✗\033[0m $titre" . ($detail !== '' ? "\n      \033[33m$detail\033[0m" : '') . "\n";
}
function titre(string $t): void { echo "\n\033[1m$t\033[0m\n"; }
function jour(int $decalage): string { return (new DateTime('now', new DateTimeZone('Africa/Douala')))->modify(($decalage >= 0 ? '+' : '') . $decalage . ' day')->format('Y-m-d'); }

titre('① Catalogue des packs');
$P = vrt_plans_packs();
ok('10 packs (6 séquences, 3 trimestres, 1 examen)', count($P) === 10, implode(',', array_keys($P)));
ok('Séquence 1 500 F, trimestre 3 000 F, examen 5 000 F',
   $P['pack_seq3']['prix'] === 1500 && $P['pack_trim2']['prix'] === 3000 && $P['pack_examen']['prix'] === 5000);
ok('Trimestre 2 = séquences 3 et 4', $P['pack_trim2']['sequences'] === [3, 4]);
ok('Durée : fin de l’année scolaire', $P['pack_seq1']['duree'] === 'fin_annee_scolaire');
ok('Les packs sont connus du catalogue du code', isset(vrt_plans_catalogue_code()['pack_examen']) && isset(vrt_plans_catalogue_code()['abo_profmat1_m']));

titre('② Formules élève retirées de la vente');
$db = ['elearning' => ['plans' => []]];
ok('abo_starter_m : plus de prix (refus)', vrt_prix_catalogue($db, 'subscription', 'abo_starter_m') === null);
ok('abo_famille_a : plus de prix (refus)', vrt_prix_catalogue($db, 'subscription', 'abo_famille_a') === null);
ok('abo_profmat2_m (enseignant) : toujours en vente', vrt_prix_catalogue($db, 'subscription', 'abo_profmat2_m') === 2500);
$dbR = ['elearning' => ['plans' => [['id' => 'abo_pro_m', 'formule' => true, 'prix' => 1600, 'grille' => '20261112', 'venteApresPacks' => true]]]];
ok('Remise en vente explicite par l’administration (venteApresPacks)', vrt_prix_catalogue($dbR, 'subscription', 'abo_pro_m') === 1600);
$dbV = ['elearning' => ['plans' => [['id' => 'abo_pro_m', 'formule' => true, 'prix' => 1600, 'grille' => '20261112', 'enVente' => true]]]];
ok('Un ancien « enVente: true » ne suffit pas à revendre une formule retirée', vrt_prix_catalogue($dbV, 'subscription', 'abo_pro_m') === null);

titre('③ Prix réglé, promotions et soldes');
ok('Pack sans ligne en base : prix du code', vrt_prix_catalogue($db, 'subscription', 'pack_seq2') === 1500);
$dbP = ['elearning' => ['plans' => [['id' => 'pack_seq2', 'prix' => 2000]]]];
ok('Prix réglé en base : il l’emporte', vrt_prix_catalogue($dbP, 'subscription', 'pack_seq2') === 2000);
$dbOff = ['elearning' => ['plans' => [['id' => 'pack_seq2', 'enVente' => false]]]];
ok('Pack retiré de la vente : refus', vrt_prix_catalogue($dbOff, 'subscription', 'pack_seq2') === null);
$dbPr = ['elearning' => ['plans' => [['id' => 'pack_trim1', 'promoPrix' => 2500, 'promoDebut' => jour(-1), 'promoFin' => jour(3), 'promoLibelle' => 'Rentrée']]]];
ok('Promotion en cours (prix) : 2 500 F exigés', vrt_prix_catalogue($dbPr, 'subscription', 'pack_trim1') === 2500);
$e = vrt_plan_prix_effectif(vrt_plan_formule($dbPr, 'pack_trim1'), $dbPr);
ok('…avec son libellé et sa base', $e['libelle'] === 'Rentrée' && $e['base'] === 3000 && $e['fin'] === jour(3));
$dbFut = ['elearning' => ['plans' => [['id' => 'pack_trim1', 'promoPrix' => 2500, 'promoDebut' => jour(2), 'promoFin' => jour(9)]]]];
ok('Promotion à venir : pas encore appliquée', vrt_prix_catalogue($dbFut, 'subscription', 'pack_trim1') === 3000);
$dbFin = ['elearning' => ['plans' => [['id' => 'pack_trim1', 'promoPrix' => 2500, 'promoFin' => jour(-1)]]]];
ok('Promotion finie hier : prix plein', vrt_prix_catalogue($dbFin, 'subscription', 'pack_trim1') === 3000);
$dbPct = ['elearning' => ['plans' => [['id' => 'pack_examen', 'promoPct' => 20]]]];
ok('Promotion en % : −20 % → 4 000 F', vrt_prix_catalogue($dbPct, 'subscription', 'pack_examen') === 4000);
$dbBas = ['elearning' => ['plans' => [['id' => 'pack_examen', 'promoPrix' => 100]]]];
ok('Plancher : jamais sous 50 % (faute de frappe à 100 F → 2 500 F)', vrt_prix_catalogue($dbBas, 'subscription', 'pack_examen') === 2500);
$dbS = ['tarifs' => ['soldesPacks' => ['actif' => true, 'pct' => 30, 'debut' => jour(0), 'fin' => jour(5), 'libelle' => 'Soldes de Noël']], 'elearning' => ['plans' => []]];
ok('Soldes −30 % sur tous les packs : séquence 1 050 F', vrt_prix_catalogue($dbS, 'subscription', 'pack_seq1') === 1050);
ok('Les soldes ne touchent pas les formules enseignant', vrt_prix_catalogue($dbS, 'subscription', 'abo_profmat1_m') === 2000);
$dbS2 = $dbS; $dbS2['tarifs']['soldesPacks']['actif'] = false;
ok('Soldes désactivées : prix plein', vrt_prix_catalogue($dbS2, 'subscription', 'pack_seq1') === 1500);
$dbSP = $dbS; $dbSP['elearning']['plans'] = [['id' => 'pack_seq1', 'promoPrix' => 1200]];
ok('Promo et soldes : la plus basse l’emporte (1 050 < 1 200)', vrt_prix_catalogue($dbSP, 'subscription', 'pack_seq1') === 1050);

$dbBad = ['elearning' => ['plans' => [['id' => 'pack_trim1', 'promoPrix' => 2500, 'promoFin' => '2026-13-45']]], 'tarifs' => ['soldesPacks' => ['actif' => true, 'pct' => 30, 'debut' => '2026-02-30']]];
ok('Date de promo invalide (2026-13-45, 30 février) : pas d’erreur, promotion ignorée', vrt_prix_catalogue($dbBad, 'subscription', 'pack_trim1') === 3000);

titre('④ Paiement confirmé juste après la fin de la promotion');
$dbG = ['elearning' => ['plans' => [['id' => 'pack_trim1', 'promoPrix' => 2500, 'promoFin' => jour(-1)]]]];
$v = vrt_verifier_prix($dbG, ['intent' => 'subscription', 'targetId' => 'pack_trim1', 'montant' => 2500]);
ok('2 500 F payés, promo finie hier : admis (48 h)', !empty($v['ok']), json_encode($v, JSON_UNESCAPED_UNICODE));
$dbG2 = ['elearning' => ['plans' => [['id' => 'pack_trim1', 'promoPrix' => 2500, 'promoFin' => jour(-4)]]]];
$v = vrt_verifier_prix($dbG2, ['intent' => 'subscription', 'targetId' => 'pack_trim1', 'montant' => 2500]);
ok('Promo finie il y a 4 jours : sous-paiement refusé', empty($v['ok']));
$v = vrt_verifier_prix($db, ['intent' => 'subscription', 'targetId' => 'abo_starter_m', 'montant' => 1200]);
ok('Formule retirée : paiement refusé (inconnue au catalogue)', empty($v['ok']));

titre('⑤ Période ouverte par les packs');
$fin = (int) round(microtime(true) * 1000) + 86400000;
$compte = function (array $plans, array $abos) {
    $acc = ['id' => 'v1', 'user' => 'eleve', 'plans' => $plans];
    $db = ['elearning' => ['plans' => [], 'abonnements' => $abos], 'visitorAccounts' => [$acc]];
    return vrt_sequences_compte($acc, $db);
};
$abo = function (string $plan, int $fin, string $st = 'Activé') { return ['accountId' => 'v1', 'plan' => $plan, 'statut' => $st, 'dateFinTs' => $fin]; };
$s = $compte(['pack_seq3'], [$abo('pack_seq3', $fin)]);
ok('Pack séquence 3 → [3], pas toutes', $s['seq'] === [3] && !$s['toutes'] && !$s['revision']);
$s = $compte(['pack_trim1', 'pack_seq4'], [$abo('pack_trim1', $fin), $abo('pack_seq4', $fin)]);
ok('Trimestre 1 + séquence 4 → [1,2,4]', $s['seq'] === [1, 2, 4]);
$s = $compte(['pack_examen'], [$abo('pack_examen', $fin)]);
ok('Pack examen → révision', $s['revision'] && !$s['toutes']);
$s = $compte(['abo_pro_m'], [$abo('abo_pro_m', $fin)]);
ok('Ancienne formule encore active → toutes les séquences', $s['toutes']);
$s = $compte(['pack_seq1'], [$abo('pack_seq1', $fin - 2 * 86400000)]);
ok('Pack expiré → aucune séquence', $s['seq'] === [] && !$s['toutes']);
ok('Groupes de droits : séquence = starter, examen = pro',
   vrt_groupe_droits('pack_seq5') === 'starter' && vrt_groupe_droits('pack_trim3') === 'starter' && vrt_groupe_droits('pack_examen') === 'pro');

titre('⑥ Fin de l’année scolaire');
$tz = new DateTimeZone('Africa/Douala');
$f1 = vrt_fin_annee_scolaire_ms((new DateTime('2026-12-01 10:00:00', $tz))->getTimestamp());
ok('1er décembre 2026 → 31 juillet 2027', (new DateTime('@' . intdiv($f1, 1000)))->setTimezone($tz)->format('Y-m-d H:i') === '2027-07-31 23:59');
$f2 = vrt_fin_annee_scolaire_ms((new DateTime('2027-08-15 10:00:00', $tz))->getTimestamp());
ok('15 août 2027 → 31 juillet 2028', (new DateTime('@' . intdiv($f2, 1000)))->setTimezone($tz)->format('Y-m-d') === '2028-07-31');

titre('⑦ Carte des séquences');
$carte = vrt_table_sequences();
ok('api/_lecons_sequences.php chargée (plus de 1 000 leçons)', count($carte) > 1000, (string) count($carte));
$valeurs = array_unique(array_values($carte));
ok('Valeurs comprises entre 0 et 6', min($valeurs) >= 0 && max($valeurs) <= 6);
ok('Les six séquences sont représentées', count(array_intersect([1, 2, 3, 4, 5, 6], $valeurs)) === 6);
ok('Une leçon connue : 3e-maths-thales située au 1er trimestre', in_array(vrt_sequence_de_lecon('3e-maths-thales'), [1, 2], true), (string) vrt_sequence_de_lecon('3e-maths-thales'));
ok('Un identifiant inconnu n’est pas une leçon', !vrt_est_lecon('epreuve-qui-n-existe-pas'));

titre('⑦ bis Épreuves et examens blancs selon les packs');
$P1 = ['toutes' => false, 'seq' => [3], 'revision' => false];
$T2 = ['toutes' => false, 'seq' => [3, 4], 'revision' => false];
$EX = ['toutes' => false, 'seq' => [], 'revision' => true];
ok('Pack séquence 3 : épreuve de la séquence 3 ouverte', vrt_epreuve_dans_periode('3e-seq3-mathematiques', $P1));
ok('Pack séquence 3 : épreuve de la séquence 4 fermée', !vrt_epreuve_dans_periode('3e-seq4-mathematiques', $P1));
ok('Pack séquence 3 seul : examen blanc du 2ᵉ trimestre fermé', !vrt_epreuve_dans_periode('3e-blanc-t2-1-mathematiques', $P1));
ok('Pack 2ᵉ trimestre : ses 3 examens blancs ouverts', vrt_epreuve_dans_periode('3e-blanc-t2-3-mathematiques', $T2));
ok('Pack 2ᵉ trimestre : examen blanc du 1ᵉʳ trimestre fermé', !vrt_epreuve_dans_periode('3e-blanc-t1-1-mathematiques', $T2));
ok('Pack 2ᵉ trimestre : examen blanc de fin d’année fermé', !vrt_epreuve_dans_periode('3e-blanc-mathematiques', $T2));
ok('Pack examen : tout est ouvert', vrt_epreuve_dans_periode('3e-blanc-mathematiques', $EX) && vrt_epreuve_dans_periode('3e-seq1-svt', $EX));
ok('Identifiant qui n’est pas une épreuve : non concerné', vrt_epreuve_dans_periode('labo-ohm', $P1));

titre('⑧ Interrupteurs d’accès de l’administration');
ok('Par défaut : normal', vrt_acces_ressource([], 'lecons') === 'normal');
ok('Réglé : ferme', vrt_acces_ressource(['paywall' => ['acces' => ['scenes' => 'ferme']]], 'scenes') === 'ferme');
ok('Valeur inconnue → normal', vrt_acces_ressource(['paywall' => ['acces' => ['lecons' => 'nimporte']]], 'lecons') === 'normal');

echo "\n" . ($T['ko'] ? "\033[31m" : "\033[32m") . $T['ok'] . ' réussis, ' . $T['ko'] . " échoué(s)\033[0m\n";
exit($T['ko'] ? 1 : 0);
