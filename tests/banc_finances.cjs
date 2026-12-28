#!/usr/bin/env node
/* tests/banc_finances.cjs — L'ARGENT EST-IL COMPTÉ JUSTE, ET UNE SEULE FOIS ? (28/12/2026)
   © 2024-2026 Jacques Miterand TAKOU (Mythe Errant).
   Exécute le vrai chunks/finances.js sur une base et des paiements d'essai. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const lire = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
let ok = 0, ko = 0; const dire = (b, m, d) => { b ? ok++ : ko++; console.log('  ' + (b ? '✓ ' : '✗ ') + m + (!b && d !== undefined ? '  → ' + JSON.stringify(d) : '')); };
const j0 = new Date(); const fr = d => d.toLocaleDateString('fr-FR'), t = Math.floor(j0 / 1000);
const champs = {}, noop = () => {};
const w = { console, Date, Math, JSON, setTimeout: noop, clearTimeout: noop, toast: noop, save: noop, cm: noop, re: noop, M: noop, confirm: () => true,
  iA: () => true, isSA: () => true, na: () => 'refus', pg: 'x', SES: { nom: 'Test' }, gid: () => 'g' + Math.random().toString(36).slice(2, 8),
  _esc: s => String(s), _si: noop, _ge: i => (i in champs ? { value: champs[i] } : null), fmt: n => n + ' F', _dOut: fr,
  _dFR: s => { let m = /^(\d\d?)\/(\d\d?)\/(\d{4})/.exec(s || ''); if (m) return new Date(+m[3], m[2] - 1, +m[1]); m = /^(\d{4})-(\d\d)-(\d\d)/.exec(s || ''); return m ? new Date(+m[1], m[2] - 1, +m[3]) : null; },
  _echDateVersement: (d, r, n) => r === 'semaine' ? new Date(d.getFullYear(), d.getMonth(), d.getDate() + 7 * n) : new Date(d.getFullYear(), d.getMonth() + n, d.getDate()) };
w.window = w; vm.createContext(w); vm.runInContext(lire('chunks/finances.js'), w);
const tx = (ref, m, x) => Object.assign({ ref, t, montant: m, statut: 'reussi', accorde: true, source: 'SkySMS', intent: 'subscription', payeLe: '' }, x);
w.DB = { students: [], teachers: [{ sal: 40000 }], books: [], depenses: [{ id: 'd1', cat: 'Loyer', desc: 'Loyer', mnt: 1000, dt: fr(j0) }], finPlan: [{ id: 'f1', sens: 'sortie', lib: 'Loyer', cat: 'Loyer', mnt: 25000, date: '2026-03-05', rep: 'mois' }],
  payments: [{ id: 'p1', mnt: 15000, stat: 'Payé', mode: 'Espèces', dt: fr(j0) }, { id: 'p2', mnt: 9000, stat: 'Payé', mode: 'SkySMS', ref: 'S2', via: 'webhook_serveur', dt: fr(j0) }, { id: 'p3', enom: 'Awa', mnt: 7000, stat: 'Impayé', dt: '01/01/2020' }, { id: 'p4', mnt: 6000, stat: 'Impayé' }],
  bookPurchases: [{ id: 'b1', mnt: 3500, statut: 'Payé', date: fr(j0) }, { id: 'b2', mnt: 2000, statut: 'Payé', ref: 'S3', date: fr(j0) }], recettes: [{ id: 'r1', lib: 'Don', mnt: 500, dt: fr(j0) }],
  echeanciers: [{ id: 'e1', eid: 'x', enom: 'Paul', motif: 'Scolarité', nb: 1, versements: [{ n: 1, mnt: 5000, stat: 'À payer', date: fr(j0) }] }] };
const jeu = [tx('S1', 2500), tx('S2', 9000, { intent: 'echeance', cible: 'pay:p2' }), tx('S3', 2000, { intent: 'book' }), tx('S4', 100, { test: true }), tx('S5', 800, { statut: 'attente', t: t - 7200 }), tx('M1', 1500, { source: 'Code marchand', statut: 'attente' }), tx('S6', 700, { accorde: false }),
  tx('S7', 6000, { intent: 'echeance', cible: 'pay:p4' }), tx('S8', 5000, { intent: 'echeance', cible: 'e1:1' })];
w._FT.data = { transactions: jeu, commissionsDues: 0 };
const som = () => w._fcSomme(w._fcPaye(w.fcEntrees()));
const attendu = 2500 + 9000 + 2000 + 700 + 6000 + 5000 + 15000 + 3500 + 500;
dire(som() === attendu, 'en ligne + centre = ' + attendu + ' F : rien en double, ni test ni attente', som());
w._fcReconcilier(jeu); w._fcReconcilier(jeu);
dire(w.DB.payments.find(p => p.id === 'p4').stat === 'Payé' && w.DB.echeanciers[0].versements[0].stat === 'Payé' && w.DB.payments.filter(p => p.ref === 'S8').length === 1, 'une scolarité payée en ligne est reportée ici, une seule fois');
dire(som() === attendu, 'le report ne gonfle pas le total', som());
const a = w.fcATraiter(); dire(a.marchand.length === 1 && a.bloques.length === 1 && a.muets.length === 1, 'à traiter : code marchand, accès bloqué et demande muette sont séparés');
const P = w.fcEcheances(); dire(P.some(x => x.type === 'paie' && x.mnt === 40000) && P.some(x => x.id === 'p3') && !P.some(x => x.id === 'p4'), 'planning : paie et impayés, sans ce qui est réglé');
const z = n => ('0' + n).slice(-2), iso = j0.getFullYear() + '-' + z(j0.getMonth() + 1) + '-' + z(j0.getDate());
const saisir = o => { for (const k in champs) delete champs[k]; Object.assign(champs, o); };
w.fcFait('plan', 'f1'); saisir({ fxLib: 'Loyer', fxCat: 'Loyer', fxMnt: '25000', fxDt: iso }); w.fcEnregistrer('dep', '');
dire(w.DB.depenses.length === 2 && w.DB.finPlan[0].date === '2026-04-05', 'prévision mensuelle payée : dépense créée, date avancée d’un mois', w.DB.finPlan);
saisir({ fxLib: 'Don', fxCat: 'Autre entrée', fxMnt: '900', fxDt: iso }); w.fcEnregistrer('rec', 'r1');
const tr = w.DB.finTraces.slice(-1)[0]; dire(w.DB.recettes[0].mnt === 900 && /500 F/.test(tr.avant) && /900 F/.test(tr.apres), 'une modification garde l’avant et l’après', tr);
saisir({ fxMnt: '-5', fxDt: iso, fxLib: 'x' }); w.fcEnregistrer('rec', 'r1'); dire(w.DB.recettes[0].mnt === 900, 'un montant négatif est refusé');
w._FT.data = null; dire(som() === 15000 + 9000 + 6000 + 5000 + 3500 + 2000 + 900, 'serveur muet : les paiements en ligne connus du poste restent comptés', som());
w.iA = () => false; dire(w.fcPage('fin_transactions') === 'refus', 'réservé à l’administration');
const app = lire('app.js'); dire(!/_payInitMtn|_payInitOrange|function pgFinance\(/.test(app), 'plus de liaison directe MTN ou Orange, ni d’ancien bilan estimé');
console.log(ko ? `\n  ✗ ${ko} au rouge` : `\n  ✓ ${ok}/${ok} — chaque franc compté une fois.`); process.exit(ko ? 1 : 0);
