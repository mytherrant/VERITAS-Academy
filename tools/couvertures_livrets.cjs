#!/usr/bin/env node
/* tools/couvertures_livrets.cjs — couvertures des livrets de la 6e à la 2nde (26/12/2026, modèle fourni par Jacques).
     node tools/couvertures_livrets.cjs [maths-6e anglais-4e…]        → uploads/oeuvres/livret_livret-<id>.jpg (990 × 1400)
     node tools/couvertures_livrets.cjs --impression <dossier> […]    → PNG 2480 × 3507 (A4, 300 points par pouce)
   Une teinte et des objets par matière (couvertures_livrets/motifs.cjs), une photo par livret (couvertures_livrets/photos).
   Vignettes ensuite : python tools/vignettes_couvertures.py. Demande Playwright et le réseau (Poppins, Kaushan Script). */
'use strict';
const fs = require('fs'), path = require('path'), M = require('./couvertures_livrets/motifs.cjs');
const R = path.join(__dirname, '..'), PH = path.join(__dirname, 'couvertures_livrets/photos');
const COL = {
  maths: { p: '#C2185B', s: '#6A0D3A', a: '#FFC93C', k: '#F8BBD0' }, anglais: { p: '#1565C0', s: '#0D2F6B', a: '#FFC93C', k: '#BBDCF7' }, allemand: { p: '#B71C1C', s: '#2B2B33', a: '#FFC93C', k: '#F3C9C9' },
  espagnol: { p: '#E8590C', s: '#8A2A06', a: '#FFC93C', k: '#FFD9BF', j: 'NOTICIAS' }, francais: { p: '#6D32C9', s: '#35126F', a: '#FFC93C', k: '#DCCBF7', j: 'LA PRESSE' }, pct: { p: '#00897B', s: '#00423B', a: '#FFB81C', k: '#B8E6E0' }, physique: { p: '#0E7FA6', s: '#07394C', a: '#FFB81C', k: '#BCE3F0' }
};
const IC = { livre: 'M4 5q4-2 8 1 4-3 8-1v13q-4-2-8 1-4-3-8-1zM12 6v13', crayon: 'M4 20l1-5L16 4l4 4L9 19zM13 7l4 4', cible: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 8a4 4 0 100 8 4 4 0 000-8z', coche: 'M4 12l5 5L20 6', idee: 'M9 18h6M10 21h4M12 3a6 6 0 00-3.500 11q.5.6.5 2h6q0-1.400.5-2A6 6 0 0012 3z', bulle: 'M4 5h16v11H11l-5 4v-4H4z', fiole: 'M10 3v6l-5 9q-1 3 2 3h10q3 0 2-3l-5-9V3M8 3h8M8 15h8', figure: 'M4 20L12 4l8 16zM12 4v16', son: 'M4 14v-3a8 8 0 0116 0v3M4 14h3v6H4zM17 14h3v6h-3z' };
/* rang de la graine des traits : allemand-2nde, ajouté après coup, prend la suite pour ne pas changer les autres */
const ORDRE = id => { const k = Object.keys(L).filter(x => x !== 'allemand-2nde'); return id === 'allemand-2nde' ? k.length : k.indexOf(id); };
const TE = ['#1E63D0', '#1F9147', '#F07C12', '#7B37C4', '#0E9AA7'];
const F = {
  maths: [['livre', 'L’essentiel du cours', 'Leçon après leçon'], ['idee', 'Exemples résolus', 'La méthode, pas à pas'], ['crayon', 'Exercices gradués', 'Du simple au difficile'], ['figure', 'Situations de compétence', 'Les maths de tous les jours'], ['coche', 'Évaluations corrigées', 'Tous les corrigés']],
  langue: [['livre', 'Grammaire', 'La règle, expliquée simplement'], ['bulle', 'Vocabulaire', 'Les mots de chaque thème'], ['crayon', 'Exercices gradués', 'Du simple au difficile'], ['son', 'Communication', 'Des situations de la vie réelle'], ['coche', 'Évaluations corrigées', 'Tous les corrigés']],
  francais: [['livre', 'Lecture', 'Des textes d’auteurs'], ['idee', 'Langue', 'L’essentiel de chaque leçon'], ['crayon', 'Exercices gradués', 'Du simple au difficile'], ['bulle', 'Expression', 'Des situations de compétence'], ['coche', 'Évaluations corrigées', 'Tous les corrigés']],
  sciences: [['livre', 'L’essentiel du cours', 'Leçon après leçon'], ['fiole', 'Expériences', 'Des schémas clairs'], ['crayon', 'Exercices gradués', 'Du simple au difficile'], ['idee', 'Situations de compétence', 'La science au quotidien'], ['coche', 'Évaluations corrigées', 'Tous les corrigés']]
};
/* id : [matière, titre, avant, classe, exposant, série, photo (cadrage), mots du trait, dos des livres, objets] */
const L = {
  'maths-6e': ['maths', 'Mathématiques', 'de', '6', 'e', '', '30% 40%', 'Compter,Mesurer,Réussir', 'Nombres,Figures,Mesures', 'fraction equerre compas cube regle'],
  'maths-5e': ['maths', 'Mathématiques', 'de', '5', 'e', '', '60% 30%', 'Chercher,Calculer,Réussir', 'Nombres,Angles,Solides', 'rapporteur calculatrice cube fraction regle'],
  'maths-4e': ['maths', 'Mathématiques', 'de', '4', 'e', '', '40% 0%', 'Observer,Démontrer,Réussir', 'Calcul,Géométrie,Statistiques', 'pythagore calculatrice compas cone equerre'],
  'maths-2ndea': ['maths', 'Mathématiques', 'de', '2', 'nde', 'Série A', '50% 0%', 'Lire,Calculer,Réussir', 'Calcul,Statistiques,Graphiques', 'barres camembert de calculatrice courbe'],
  'maths-2ndec': ['maths', 'Mathématiques', 'de', '2', 'nde', 'Série C', '50% 0%', 'Raisonner,Démontrer,Réussir', 'Algèbre,Géométrie,Fonctions', 'courbe vecteurs compas cone calculatrice'],
  'anglais-6e': ['anglais', 'Anglais', 'd’', '6', 'e', '', '60% 0%', 'Listen,Speak,Succeed', 'Grammar,Vocabulary,Reading', 'hello cubes crayon casque famille'],
  'anglais-5e': ['anglais', 'Anglais', 'd’', '5', 'e', '', '60% 0%', 'Listen,Speak,Succeed', 'Grammar,Vocabulary,Reading', 'goodm panier horloge bus casque'],
  'anglais-4e': ['anglais', 'Anglais', 'd’', '4', 'e', '', '30% 30%', 'Listen,Speak,Succeed', 'Grammar,Vocabulary,Writing', 'journal bigben hello bus plan'],
  'anglais-2nde': ['anglais', 'Anglais', 'd’', '2', 'nde', 'Séries A et C', '100% 0%', 'Listen,Speak,Succeed', 'Grammar,Vocabulary,Writing', 'help telephone plan panneaux casque'],
  'allemand-4e': ['allemand', 'Allemand', 'd’', '4', 'e', 'LV II', '50% 30%', 'Hören,Sprechen,Verstehen', 'Grammatik,Wortschatz,Lesen', 'guten brandebourg drapeauDE bretzel nombres'],
  'allemand-2nde': ['allemand', 'Allemand', 'd’', '2', 'nde', 'Série A · LV II', '60% 20%', 'Hören,Sprechen,Verstehen', 'Grammatik,Wortschatz,Lesen', 'guten casque journal drapeauDE brandebourg'],
  'espagnol-4e': ['espagnol', 'Espagnol', 'd’', '4', 'e', 'LV II', '50% 10%', 'Escuchar,Hablar,Escribir', 'Gramática,Vocabulario,Lectura', 'hola guitare soleil eventail maracas'],
  'espagnol-2nde': ['espagnol', 'Espagnol', 'd’', '2', 'nde', 'Série A', '40% 40%', 'Escuchar,Hablar,Escribir', 'Gramática,Vocabulario,Lectura', 'hablo famille guitare journal soleil'],
  'francais-6e': ['francais', 'Français', 'de', '6', 'e', '', '50% 0%', 'Lire,Écrire,Réussir', 'Lecture,Grammaire,Expression', 'aa livre crayon cubes masques'],
  'francais-5e': ['francais', 'Français', 'de', '5', 'e', '', '40% 0%', 'Lire,Écrire,Réussir', 'Lecture,Grammaire,Expression', 'lettre plume livre dico aa'],
  'francais-4e': ['francais', 'Français', 'de', '4', 'e', '', '40% 0%', 'Lire,Écrire,Réussir', 'Lecture,Grammaire,Expression', 'plume masques livre dico journal'],
  'pct-4e': ['pct', 'PCT', 'de', '4', 'e', 'Physique · Chimie · Technologie', '50% 40%', 'Observer,Expérimenter,Comprendre', 'Matière,Électricité,Technologie', 'ampoule circuit erlen engrenages thermo'],
  'physique-2ndec': ['physique', 'Physique-Chimie', 'de', '2', 'nde', 'Série C', '60% 20%', 'Observer,Expérimenter,Comprendre', 'Mécanique,Optique,Chimie', 'atome lentille tubes molecule aimant']
};
/* photos reprises d'une couverture : un trait blanc couvre les mots imprimés en haut à gauche */
const CACHE = ['maths-4e', 'maths-2ndea', 'maths-2ndec'];
/* auteurs : ceux des livrets d'examen de la même discipline (Jacques, 26/12/2026), noms et qualités relevés sur
   leurs couvertures. Anglais et allemand : nom donné par Jacques le 28/12/2026. */
const SCI = [['Noulepong Martial', 'Ingénieur de conception en génie maritime et portuaire'], ['Kennyié Jules Ferry', 'PLET, ingénieur mathématicien']];
const AUT = {
  maths: SCI, pct: SCI, physique: SCI, espagnol: [['Señor Gueya']], anglais: [['Augustin TCHAKOUNTE']], allemand: [['Augustin TCHAKOUNTE']],
  francais: ['Ndzié Nathan', 'Soppo Malobe', 'Sissako Lovia', 'Claude Michel Essome', 'Jacques Miterand Takou', 'Baltazard Ambassa D.'].map(x => [x])
};
const auteurs = m => { const a = AUT[m]; return a ? `<div class="aut n${a.length}"><em>Auteur${a.length > 1 ? 's' : ''}</em><div>${a.map(x => `<span>${x[0]}${x[1] ? `<small>${x[1]}</small>` : ''}</span>`).join('')}</div></div>` : ''; };
/* trait de pinceau : bords effilochés, toujours le même pour une même graine */
const alea = g => () => (g = (g * 16807) % 2147483647) / 2147483647;
function trait(w, h, f, g, o = '') {
  const r = alea(g), n = Math.max(7, Math.round(h / 9)), a = [], b = [];
  for (let i = 0; i <= n; i++) { const y = h * i / n; a.push([r() * w * .06 + (i % 2 ? w * .03 : 0), y]); b.push([w - r() * w * .07 - (i % 2 ? 0 : w * .035), y]); }
  const fin = Array.from({ length: 5 }, (_, i) => { const y = i < 2 ? -5 - r() * 7 : h + 3 + r() * 9, x = w * (.05 + r() * .4), l = w * (.2 + r() * .35); return `<path d="M${x} ${y}l${l} ${r() * 4 - 2}" stroke="${f}" stroke-width="${1.500 + r() * 3}" stroke-linecap="round"/>`; }).join('');
  return `<svg class="tr" style="${o}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><path d="M${a.concat(b.reverse()).map(p => p.map(v => v.toFixed(1)).join(' ')).join('L')}z" fill="${f}" stroke="${f}" stroke-width="3" stroke-linejoin="round"/>${fin}</svg>`;
}
const LOGO = f => `<svg width="66" height="56" viewBox="0 0 66 56"><path d="M33 12Q20 2 3 6v36q17-4 30 7 13-11 30-7V6Q46 2 33 12z" fill="none" stroke="${f}" stroke-width="4.500" stroke-linejoin="round"/><path d="M33 12v37M10 14q9-1 16 4M10 23q9-1 16 4M10 32q9-1 16 4M56 14q-9-1-16 4M56 23q-9-1-16 4M56 32q-9-1-16 4" stroke="${f}" stroke-width="3" fill="none"/></svg>`;
function page(id) {
  const [m, titre, av, cl, ex, serie, cad, mots, dos, obj] = L[id], c = COL[m], f = F[m === 'maths' || m === 'francais' ? m : m === 'pct' || m === 'physique' ? 'sciences' : 'langue'], g = 7 + ORDRE(id) * 97;
  const img = 'data:image/webp;base64,' + fs.readFileSync(path.join(PH, id + '.webp')).toString('base64');
  const lg = titre.length > 9, B = lg ? [214, 134] : [226, 196], mt = Math.min(35, 262 / Math.max(...mots.split(',').map(x => x.length)));
  const T3 = [c.p, '#1F9147', '#F07C12'], X = [[14, 20, 206, -7], [212, -6, 190, 5], [398, 16, 196, -4], [590, -8, 194, 6], [778, 18, 196, -5]];
  return `<!doctype html><html lang="fr"><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,500;0,600;0,700;0,800;0,900;1,700;1,800;1,900&family=Kaushan+Script&display=block"><style>
*{box-sizing:border-box;margin:0}body{width:990px;height:1400px;overflow:hidden;position:relative;font-family:Poppins;color:#16244A;background:linear-gradient(#fff 0,#FFFDF7 45%,#FFF7E6 100%)}
body>*{position:absolute}.tr{position:absolute;left:0;top:0;overflow:visible}.k{font-family:'Kaushan Script'}
.col{left:34px;top:26px;width:236px;height:92px;text-align:center;color:${c.s};transform:rotate(-2deg);padding-top:9px}.col b,.col small{position:relative}.col b{display:block;font-weight:900;font-size:45px;line-height:.95;letter-spacing:.01em}.col small{display:block;font-weight:800;font-size:18px;letter-spacing:.2em}
.ent{left:312px;top:34px;color:#fff;border-left:2px solid #fff8;padding-left:22px;font-size:20px;line-height:1.4;font-weight:500}.ent b{font-weight:700}
.dev{right:36px;top:${lg ? 30 : 34}px;font-size:${mots.length > 26 ? 21 : 27}px;color:#FFE9A8;transform:rotate(-2deg);white-space:nowrap}
.mon{left:62px;top:164px;font-size:74px;line-height:1;color:${c.s};transform:rotate(-4deg);transform-origin:0 100%}
.tit{left:50px;top:252px;white-space:nowrap;font-weight:900;font-size:120px;line-height:1;letter-spacing:-.02em;text-transform:uppercase;transform:rotate(-3deg);transform-origin:0 calc(100% - 36px);color:${c.p};background:linear-gradient(180deg,${c.p},${c.s});-webkit-background-clip:text;-webkit-text-fill-color:transparent;padding:14px 12px 40px 0;margin-bottom:-36px;filter:drop-shadow(0 4px 0 ${c.k})}
.cl{left:${lg ? 744 : 728}px;top:${lg ? 112 : 150}px;width:${B[0]}px;height:${B[1]}px;transform:rotate(-5deg);text-align:center;color:${c.s}}.cl b{position:relative;display:block;font-weight:900;font-style:italic;font-size:${lg ? 108 : ex === 'e' ? 154 : 136}px;line-height:${B[1]}px;letter-spacing:-.04em;white-space:nowrap}.cl sup{font-size:${ex === 'e' ? .52 : .38}em;line-height:0;vertical-align:${ex === 'e' ? .7 : 1.05}em;letter-spacing:0;margin-left:4px}
.rub{left:52px;top:410px;width:652px;height:50px;transform:rotate(-2deg);text-align:center;font-weight:800;font-size:21.500px;line-height:50px;color:${c.s}}.rub span{position:relative}
.ser{left:${serie.length > 20 ? 560 : 716}px;top:${serie.length > 20 ? 336 : 412}px;width:${serie.length > 20 ? 396 : 236}px;height:54px;transform:rotate(-4deg);text-align:center;color:#fff;font-weight:800;font-style:italic;font-size:${serie.length > 20 ? 21 : 27}px;line-height:54px}.ser span{position:relative}
.ph{left:0;top:470px;width:672px;height:560px}.ph image{}.pan{left:646px;top:496px;width:316px;height:496px;background:#fffffff2;border-radius:24px;box-shadow:0 14px 40px #1a245030;padding:14px 18px 14px 20px;display:flex;flex-direction:column;justify-content:space-between}
.pan div{display:grid;grid-template-columns:62px 1fr;gap:14px;align-items:center}.pan i{width:62px;height:62px;border-radius:50%;display:grid;place-items:center;box-shadow:inset 0 -6px 10px #0002,0 4px 10px #0002}.pan strong{display:block;font-weight:800;font-size:19px;line-height:1.15;color:${c.s}}.pan small{display:block;font-weight:500;font-size:15.500px;line-height:1.25;margin-top:3px;color:#3B4766}
.mot{left:-10px;top:478px;width:212px;height:200px;transform:rotate(-7deg);padding:14px 0 0 40px;font-size:${mt.toFixed(1)}px;line-height:${(47 / mt).toFixed(3)};color:${c.s}}.mot span{position:relative;display:block}
.dos{left:-14px;top:852px;width:300px;transform:rotate(-2deg)}.dos p{height:56px;margin-bottom:0;border-radius:9px 5px 5px 9px;color:#fff;font-weight:700;font-size:23px;line-height:56px;padding-left:44px;box-shadow:0 5px 10px #0004,inset 0 9px 0 #ffffff2e,inset 0 -9px 0 #0000002b;position:relative}.dos p:after{content:"";position:absolute;right:0;top:8px;bottom:8px;width:13px;background:repeating-linear-gradient(#fff 0 2px,#d5d9e4 2px 4px);border-radius:0 4px 4px 0}
.vag{left:0;top:968px}.obj{left:0;top:1014px;width:990px;height:200px}.obj svg{position:absolute;filter:drop-shadow(0 9px 9px #1a245038);overflow:visible}
.bas{left:0;top:1212px;width:990px;height:188px;color:#fff}.bas>*{position:absolute}
.ann{left:42px;top:14px;width:226px;height:62px;transform:rotate(-4deg);text-align:center;color:${c.s};font-weight:800;font-size:21px;line-height:62px}.ann span{position:relative}
.dr{left:316px;top:22px;display:flex;align-items:center;gap:15px;font-weight:700;font-size:18px;line-height:1.25}.dv{right:44px;top:20px;font-size:36px;color:#FFE08A;transform:rotate(-3deg)}
.lg{left:0;right:0;bottom:24px;display:flex;justify-content:center;align-items:center;gap:16px}.lg b{display:block;font-weight:900;font-size:38px;line-height:1;letter-spacing:.03em}.lg small{font-weight:500;font-size:16.500px}.w{left:46px;bottom:36px;font-weight:600;font-size:16.500px}.sv{right:46px;bottom:32px;font-size:22px}
.aut{left:44px;right:44px;top:84px;height:54px;display:flex;align-items:center;gap:20px;color:#fff}.aut em{font-style:normal;font-weight:800;font-size:18px;color:#FFE08A}.aut div{flex:1;display:grid;column-gap:22px;grid-template-columns:1fr}.aut.n2 div{grid-template-columns:1.35fr 1fr}.aut.n6 div{grid-template-columns:repeat(3,auto)}.aut span{font-weight:700;font-size:19px;line-height:1.35;white-space:nowrap}.aut.n2 span{font-size:21px}.aut small{display:block;font-weight:500;font-size:15.500px;line-height:1.25}
.au .ann{top:2px}.au .dr{top:10px}.au .dv{top:8px}.au .lg{bottom:8px}.au .lg svg{width:46px;height:39px}.au .lg b{font-size:26px}.au .lg small{font-size:13px;display:block;line-height:1.2}.au .w{bottom:16px}.au .sv{bottom:12px}
</style><body>
<svg width="990" height="190" viewBox="0 0 990 190" style="left:0;top:0"><defs><linearGradient id="hb" x2="1"><stop offset="0" stop-color="${c.s}"/><stop offset="1" stop-color="${c.p}"/></linearGradient></defs><path d="M0 0h990v104Q760 60 470 122T0 178z" fill="${c.a}"/><path d="M0 0h990v92Q760 50 470 110T0 160z" fill="url(#hb)"/></svg>
<div class="col">${trait(236, 92, c.a, g)}<small style="padding-top:2px">COLLECTION</small><b>VERITAS</b></div>
<div class="ent"><b>Livret d’activités</b><br>Cours, exercices et corrigés</div>
${CACHE.includes(id) ? '' : `<div class="dev k">${mots.split(',').join(' · ')}</div>`}
<div class="mon k">Mon livret ${av}</div><div class="tit" id="t">${titre}</div>
<div class="cl">${trait(B[0], B[1], c.a, g + 3)}<b>${cl}<sup>${ex}</sup></b></div>
<div class="ph"><svg width="672" height="560" viewBox="0 0 672 560"><defs><linearGradient id="fd"><stop offset=".9" stop-color="#fff"/><stop offset=".985" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><mask id="mq"><g fill="url(#fd)"><path d="M0 46Q60 34 120 40T250 24 400 28 540 16 672 22V560H0z"/><path d="M96 26Q250 6 380 13T610 4" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M0 32l70-9" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g></mask><foreignObject width="672" height="560" mask="url(#mq)"><img xmlns="http://www.w3.org/1999/xhtml" src="${img}" style="width:672px;height:560px;object-fit:cover;object-position:${cad};display:block"/></foreignObject></svg></div>
${CACHE.includes(id) ? `<div class="mot k">${trait(212, 200, '#fff', g + 11)}${mots.split(',').map(x => `<span>${x}</span>`).join('')}<svg width="150" height="12" style="position:relative;display:block"><path d="M3 9Q70 1 146 5" stroke="${c.a}" stroke-width="6" stroke-linecap="round" fill="none"/></svg></div>` : ''}
<div class="rub">${trait(652, 50, c.a, g + 5)}<span>Conforme à la progression harmonisée du MINESEC</span></div>
${serie ? `<div class="ser">${trait(serie.length > 20 ? 396 : 236, 54, '#D9202B', g + 7)}<span>${serie}</span></div>` : ''}
<div class="pan">${f.map((x, i) => `<div><i style="background:${TE[i]}"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${IC[x[0]]}"/></svg></i><span><strong>${x[1]}</strong><small>${x[2]}</small></span></div>`).join('')}</div>
<div class="dos">${dos.split(',').map((x, i) => `<p style="background:${T3[i]};margin-left:${[14, 0, 8][i]}px;margin-right:${[22, 6, 0][i]}px">${x}</p>`).join('')}</div>
<svg class="vag" width="990" height="432" viewBox="0 0 990 432"><path d="M0 62Q230 4 470 40T990 26V432H0z" fill="${c.a}"/><path d="M0 74Q230 16 470 52T990 38V432H0z" fill="#FFFBF1"/><path d="M0 236Q250 196 520 226T990 196V432H0z" fill="${c.a}"/><path d="M0 248Q250 208 520 238T990 208V432H0z" fill="url(#hb)"/></svg>
<div class="obj">${obj.split(' ').map((o, i) => `<svg style="left:${X[i][0]}px;top:${X[i][1]}px;transform:rotate(${X[i][3]}deg)" width="${X[i][2] * .92}" height="${X[i][2] * .92}" viewBox="0 0 200 200">${M[o](c)}</svg>`).join('')}</div>
<div class="bas${AUT[m] ? ' au' : ''}"><div class="ann">${trait(226, 62, c.a, g + 13)}<span>Édition 2026-2027</span></div>
<div class="dr"><svg width="54" height="37" viewBox="0 0 54 37"><path d="M0 0h18v37H0z" fill="#007A5E"/><path d="M18 0h18v37H18z" fill="#CE1126"/><path d="M36 0h18v37H36z" fill="#FCD116"/><path d="M27 10l2.200 6.400h6.700l-5.400 4 2 6.500-5.500-3.900-5.500 3.900 2-6.500-5.400-4h6.700z" fill="#FCD116"/></svg><span>Programme officiel<br>MINESEC, Cameroun</span></div><div class="dv k">Je m’entraîne, je réussis !</div>
${auteurs(m)}
<div class="w">www.veritas-school.com</div><div class="lg">${LOGO('#fff')}<span><b>VERITAS</b><small>L’excellence en éducation</small></span></div><div class="sv k">Le savoir ouvre l’avenir</div></div>
<script>document.fonts.ready.then(()=>{const t=document.getElementById('t');let s=132;t.style.fontSize=s+'px';while(t.scrollWidth>${lg ? 880 : 640}&&s>50)t.style.fontSize=--s+'px';t.style.top=(${lg ? 404 : 408}-s*1.16)+'px';document.title='pret'})</script>`;
}
module.exports = { LIVRETS: Object.keys(L), page };
if (require.main === module) (async () => {
  const A = process.argv.slice(2), k = A.indexOf('--impression'), imp = k >= 0 ? A.splice(k, 2)[1] : null, ids = A.length ? A : Object.keys(L);
  const b = await require('playwright').chromium.launch(), p0 = await b.newContext({ viewport: { width: 990, height: 1400 }, deviceScaleFactor: imp ? 2480 / 990 : 1 }), file = ids.slice(); let mal = 0;
  if (imp) fs.mkdirSync(imp, { recursive: true });
  await Promise.all([0, 1, 2].map(async () => { const p = await p0.newPage(); for (let id; (id = file.shift());) {
    await p.setContent(page(id), { waitUntil: 'networkidle' }); await p.waitForFunction(() => document.title === 'pret');
    const v = await p.evaluate(() => ({ police: document.fonts.check('40px "Kaushan Script"') && document.fonts.check('900 40px Poppins'), hors: [...document.querySelectorAll('.pan strong,.pan small,.rub span,.dos p,.ser span,.ann span,.mot span')].filter(e => e.scrollWidth > e.clientWidth + 1 && e.clientWidth).map(e => e.textContent), pan: (e => e.scrollHeight > e.clientHeight + 1)(document.querySelector('.pan')) }));
    if (!v.police || v.hors.length || v.pan) { mal++; console.log('✗', id, JSON.stringify(v)); }
    await p.screenshot(imp ? { path: path.join(imp, 'couverture_livret-' + id + '.png') } : { path: path.join(R, 'uploads/oeuvres/livret_livret-' + id + '.jpg'), type: 'jpeg', quality: 86 });
  } })); await b.close(); console.log(ids.length + ' couverture(s)' + (mal ? ', ' + mal + ' à revoir' : '')); process.exitCode = mal ? 1 : 0;
})();
