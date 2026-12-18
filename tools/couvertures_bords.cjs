#!/usr/bin/env node
/* Couvertures des cahiers « Bord » de français (4e, 3e, 2nde, 1re, Tle),
   composées sur le modèle de la couverture « Mon livret de PHILOSOPHIE » (Jacques, 18/12/2026).
   Usage : node tools/couvertures_bords.cjs [4e 3e …]   → uploads/oeuvres/livret_bord-<n>.jpg (+ _v.jpg),
   puis supprimer livret_bord-<n>_v.webp et lancer python tools/vignettes_couvertures.py.
   Remplace tools/rendu_couvertures.cjs (pages de titre typographiques).
   Rien d'inventé : contenus tirés des cahiers (semaines, leçons, « Je retiens », exercices,
   intégrations, corrigés modèles) ; auteurs et titres tels que sur les cahiers. */
'use strict';
const fs = require('fs'), path = require('path');
const W = path.resolve(__dirname, '..');
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const SORTIE = path.join(W, 'uploads', 'oeuvres');
const L = 1200, H = 1600;

const A = W + '/assets/';
const PHOTO = (f) => 'data:image/webp;base64,' + fs.readFileSync(A + f).toString('base64');
const N = {
  '4e':   { cl: '4<sup>ème</sup>', nom: 'quatrième', exam: 'Préparer le BEPC dès la 4<sup>e</sup>&nbsp;!', integ: 'Mini-intégrations', photo: 'hero-maison.webp', pos: '38% 60%',
            livres: ['Grammaire', 'Conjugaison', 'Orthographe', 'Lecture suivie'] },
  '3e':   { cl: '3<sup>ème</sup>', nom: 'troisième', exam: 'Réussir le BEPC, c’est possible&nbsp;!', integ: 'Mini-intégrations', photo: 'hero-maison.webp', pos: '38% 60%',
            livres: ['Grammaire', 'Conjugaison', 'Vocabulaire', 'Expression écrite'] },
  '2nde': { cl: '2<sup>nde</sup>', nom: 'seconde', exam: 'Bien entrer au lycée, c’est possible&nbsp;!', integ: 'Modules du programme', photo: 'apprendre-classe.webp', pos: '70% 60%',
            livres: ['Langue française', 'Lecture méthodique', 'Œuvres intégrales', 'Expression écrite'] },
  '1ere': { cl: '1<sup>ère</sup>', nom: 'première', exam: 'Réussir le Probatoire, c’est possible&nbsp;!', integ: 'Modules du programme', photo: 'apprendre-classe.webp', pos: '70% 60%',
            livres: ['Langue française', 'Commentaire composé', 'Œuvres intégrales', 'Dissertation'] },
  'tle':  { cl: 'T<sup>le</sup>', nom: 'terminale', exam: 'Réussir le BAC, c’est possible&nbsp;!', integ: 'Modules du programme', photo: 'apprendre-classe.webp', pos: '70% 60%',
            livres: ['Langue française', 'Œuvres intégrales', 'Dissertation', 'Commentaire composé'] },
};
const IC = {
  livre: '<path d="M12 7c-2-1.5-5-2-8-1.5v12c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-12c-3-.5-6 0-8 1.5zm0 0v12" />',
  cible: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8"/>',
  ampoule: '<path d="M9 17h6M10 20h4M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"/>',
  crayon: '<path d="M4 20l4-1 11-11-3-3L5 16l-1 4zM14 6l3 3"/>',
  coche: '<circle cx="12" cy="12" r="8.5"/><path d="M8 12.3l2.7 2.7L16 9.6"/>',
  ecran: '<rect x="3" y="4.5" width="18" height="12" rx="1.5"/><path d="M9 20h6M12 16.5V20"/>',
};
function rubriques(n) {
  return [
    ['#1F6FD1', 'livre', 'Des leçons semaine par semaine', 'Objectif, corpus d’étude<br>et notions expliquées'],
    ['#E2541B', 'cible', 'Je retiens', 'L’essentiel de chaque leçon,<br>à revoir avant l’évaluation'],
    ['#1E8A5A', 'crayon', 'Des exercices', 'Pour s’entraîner<br>et vérifier ses acquis'],
    ['#7A3FB8', 'ampoule', n.integ, 'Des situations pour mobiliser<br>ses compétences'],
    ['#D99A00', 'coche', 'Des corrigés modèles', 'Pour savoir ce qu’on<br>attend de toi'],
    ['#0E8A9A', 'ecran', 'Le cahier interactif', 'Leçons et corrigés en ligne<br>sur www.veritas-school.com'],
  ];
}
function svgIc(k) { return `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`; }
const PILE = ['#2251A3', '#1E8A5A', '#E8930C', '#16284F'];

function gabarit(n) {
  const r = rubriques(n);
  return `<!doctype html><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,600&family=Kaushan+Script&display=swap">
<style>
*{box-sizing:border-box;margin:0}
body{width:${L}px;height:${H}px;overflow:hidden;font-family:Poppins,sans-serif;color:#16284F;position:relative;
 background:linear-gradient(180deg,#fff 0,#F6F8FC 55%,#EEF2F9 100%)}
.haut{position:absolute;left:0;top:0;right:0;height:150px;background:#16284F}
.haut:after{content:"";position:absolute;left:-20px;right:-20px;bottom:-26px;height:40px;background:#fff;border-top:9px solid #F7C623;border-radius:50% 50% 0 0/100% 100% 0 0}
.coll{position:absolute;left:40px;top:22px;width:300px;height:112px;background:#F7C623;transform:rotate(-3deg);
 clip-path:polygon(2% 8%,98% 0,100% 88%,4% 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:2}
.coll small{font-weight:800;font-size:27px;letter-spacing:.06em;line-height:1}.coll b{font-weight:900;font-size:58px;line-height:1;letter-spacing:.01em}
.aut{position:absolute;top:36px;color:#fff;font-size:22px;line-height:1.35;padding-left:28px;border-left:2px solid rgba(255,255,255,.45)}
.aut b{font-weight:700;font-size:23px;display:block}
.a1{left:385px}.a2{left:850px}
.mon{position:absolute;left:70px;top:205px;font-family:'Kaushan Script',cursive;font-size:118px;color:#16284F;transform:rotate(-4deg);line-height:1}
.mon:after{content:"";position:absolute;left:150px;right:-10px;bottom:-14px;height:13px;background:#F7C623;border-radius:8px;transform:rotate(-1.5deg)}
.mat{position:absolute;left:62px;top:355px;font-weight:900;font-size:168px;letter-spacing:-.02em;line-height:1;color:#16284F}
.niv{position:absolute;left:55px;top:545px;width:700px;height:150px;background:#F7C623;transform:rotate(-2deg);
 clip-path:polygon(0 18%,97% 0,100% 80%,3% 100%)}
.cl{position:absolute;left:95px;top:540px;font-weight:900;font-size:128px;line-height:1;color:#16284F}
.cl sup{font-size:.5em;vertical-align:.95em;margin-left:4px}
.prog{position:absolute;left:330px;top:600px;font-weight:600;font-style:italic;font-size:30px;line-height:1.2;transform:rotate(-2deg)}
.slogan{z-index:3;position:absolute;left:790px;top:540px;width:390px;font-family:'Kaushan Script';font-size:40px;line-height:1.15;transform:rotate(-8deg);text-align:left;color:#16284F}
.slogan:after{content:"";display:block;width:260px;height:9px;background:#F7C623;border-radius:6px;margin-top:6px}
.meth{z-index:3;text-shadow:0 0 12px #fff,0 0 4px #fff;position:absolute;left:52px;top:735px;font-family:'Kaushan Script';font-size:46px;line-height:1.12;transform:rotate(-14deg)}
.meth:after{content:"";display:block;width:220px;height:8px;background:#F7C623;border-radius:6px;margin-top:6px}
.carte{z-index:4;position:absolute;right:38px;top:722px;width:490px;background:#fff;border-radius:22px;box-shadow:0 10px 30px rgba(22,40,79,.16);padding:12px 22px}
.it{display:flex;align-items:center;gap:18px;padding:7px 0;border-bottom:1.5px solid #E7ECF4}.it:last-child{border:0}
.ro{flex:0 0 64px;height:64px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 -4px 0 rgba(0,0,0,.15)}
.ro svg{width:36px;height:36px}
.it b{display:block;font-size:23px;font-weight:700;line-height:1.15}.it span{display:block;font-size:18px;color:#4A5568;line-height:1.28;margin-top:2px}
.photo{position:absolute;left:0;top:690px;width:820px;height:640px;background-size:cover;-webkit-mask-image:radial-gradient(ellipse 62% 60% at 44% 54%,#000 52%,transparent 100%);z-index:0}
.scene{position:absolute;left:14px;top:990px;width:480px;height:316px;z-index:3}
.brosse{filter:url(#rugueux)}.fond{color:transparent}
.conf{z-index:4;position:absolute;left:46px;top:1300px;display:flex;align-items:center;gap:26px}
.badge{background:#16284F;color:#fff;padding:18px 34px 18px 26px;transform:rotate(-4deg);clip-path:polygon(0 10%,100% 0,97% 100%,3% 92%);display:flex;align-items:center;gap:16px}
.badge i{font-family:'Kaushan Script';font-style:normal;font-size:31px;line-height:1.1}
.drap{display:flex;width:64px;height:44px;border-radius:3px;overflow:hidden;position:relative}.drap span{flex:1}
.drap em{position:absolute;left:50%;top:50%;transform:translate(-50%,-55%);color:#F7C623;font-size:22px;font-style:normal}
.minesec{font-size:18px;font-weight:600;line-height:1.25;border-left:2px solid #16284F;padding-left:18px;display:flex;gap:14px;align-items:center}
.bas{position:absolute;left:0;right:0;bottom:0;height:175px;background:#16284F}
.bas:before{content:"";position:absolute;left:-20px;right:-20px;top:-30px;height:44px;background:#EEF2F9;border-bottom:9px solid #F7C623;border-radius:0 0 50% 50%/0 0 100% 100%}
.logo{position:absolute;left:60px;bottom:38px;display:flex;align-items:center;gap:20px;color:#fff}
.logo b{font-size:54px;font-weight:800;letter-spacing:.02em;line-height:1}.logo span{font-size:24px;display:block}
.cri{position:absolute;left:520px;bottom:40px;width:390px;height:100px;background:#F7C623;transform:rotate(-5deg);clip-path:polygon(3% 12%,100% 0,96% 92%,0 100%);
 display:flex;align-items:center;justify-content:center;text-align:center;font-family:'Kaushan Script';font-size:30px;line-height:1.1;padding:0 26px}
.cri sup{font-size:.6em}
.ed{position:absolute;right:58px;bottom:30px;width:180px;height:130px;color:#fff;text-align:center}
.ed small{display:block;font-size:22px;margin-top:34px}.ed b{display:block;font-size:21px;font-weight:800;line-height:1.05}
</style>
<div class="haut"></div>
<svg width="0" height="0" style="position:absolute"><filter id="rugueux"><feTurbulence type="fractalNoise" baseFrequency=".035 .09" numOctaves="3" seed="7"/><feDisplacementMap in="SourceGraphic" scale="16"/></filter></svg>
<div class="coll fond brosse"></div><div class="coll" style="background:none"><small>COLLECTION</small><b>VERITAS</b></div>
<div class="aut a1"><b>Jacques Miterand TAKOU</b>PLEG LMF (Lycée Bilingue de Nyalla)</div>
<div class="aut a2"><b>Dominique Ambassa</b>Doctorant en Lettres</div>
<div class="mon">Mon cahier de</div>
<div class="mat">FRANÇAIS</div>
<div class="niv brosse"></div><div class="cl">${n.cl}</div>
<div class="prog">Toutes les semaines<br>du programme</div>
<div class="slogan">Lire, écrire,<br>s’exprimer :<br>la langue en action</div>
<div class="meth">Leçons<br>Exercices<br>Intégration<br>Corrigés</div>
<div class="carte">${r.map(([c, k, t, s]) => `<div class="it"><div class="ro" style="background:${c}">${svgIc(k)}</div><div><b>${t}</b><span>${s}</span></div></div>`).join('')}</div>
<div class="photo" style="background-image:url(${PHOTO(n.photo)});background-position:${n.pos}"></div>
<svg class="scene" viewBox="0 0 640 420">
 <ellipse cx="330" cy="395" rx="300" ry="20" fill="#16284F" opacity=".10"/>
 ${n.livres.map((t, i) => { const y = 330 - i * 62, x = 40 + (i % 2) * 16; return `<g transform="rotate(${[-1.5,1,-0.5,2][i]} ${x+165} ${y+28})"><rect x="${x}" y="${y}" width="330" height="56" rx="8" fill="${PILE[i]}"/><rect x="${x + 312}" y="${y + 6}" width="12" height="44" fill="#fff" opacity=".85"/><text x="${x + 22}" y="${y + 38}" font-family="Poppins" font-weight="700" font-size="${t.length > 15 ? 23 : 27}" fill="#fff">${t}</text></g>`; }).join('')}
</svg>
<div class="conf"><div class="badge"><svg width="58" height="58" viewBox="0 0 24 24" fill="#fff"><path d="M12 4L1 9l11 5 9-4.1V16h2V9L12 4z"/><path d="M5 12.5V16c0 1.7 3.1 3 7 3s7-1.3 7-3v-3.5l-7 3.2-7-3.2z"/></svg><i>100 % conforme<br>au programme</i></div>
 <div class="minesec"><div class="drap"><span style="background:#007A3D"></span><span style="background:#CE1126"></span><span style="background:#FCD116"></span><em>★</em></div><div>Conforme à la progression<br>officielle du MINESEC<br><i style="font-weight:400">Cameroun</i></div></div></div>
<div class="bas"></div>
<div class="logo"><svg width="96" height="70" viewBox="0 0 24 18" fill="none" stroke="#fff" stroke-width="1.6"><path d="M12 3C9 1 5 .8 1 1.5v14c4-.7 8-.5 11 1.5 3-2 7-2.2 11-1.5v-14C19 .8 15 1 12 3zm0 0v14"/></svg><div><b>VERITAS</b><span>L’excellence en éducation</span></div></div>
<div class="cri fond brosse"></div><div class="cri" style="background:none">${n.exam}</div>
<div class="ed"><svg width="180" height="130" viewBox="0 0 180 130" style="position:absolute;left:0;top:0" fill="none" stroke="#fff" stroke-width="3"><path d="M40 115 C10 90 10 45 35 20"/><path d="M140 115 C170 90 170 45 145 20"/>${[30, 50, 70, 90].map((y) => `<path d="M${22 + (y - 30) / 6} ${y} l-14 -8"/><path d="M${158 - (y - 30) / 6} ${y} l14 -8"/>`).join('')}<path d="M75 14 l8 -10 l7 8 l7 -8 l8 10 z" fill="#fff"/></svg><small>Édition</small><b>2026-2027</b></div>`;
}

(async () => {
  const dem = process.argv.slice(2);
  const cibles = Object.keys(N).filter((k) => !dem.length || dem.includes(k));
  fs.mkdirSync(SORTIE, { recursive: true });
  const nav = await chromium.launch();
  for (const k of cibles) {
    const p = await nav.newPage({ viewport: { width: L, height: H } });
    await p.setContent(gabarit(N[k]), { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => document.fonts.size > 3, null, { timeout: 20000 }).catch(() => {});
    await Promise.race([p.evaluate(async () => { await document.fonts.load('40px "Kaushan Script"'); await document.fonts.load('900 100px Poppins'); await document.fonts.load('italic 600 30px Poppins'); await document.fonts.ready; }), p.waitForTimeout(15000)]);
    const ok = await p.evaluate(() => [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/"/g, '')).filter((f, i, a) => a.indexOf(f) === i).length >= 2);
    if (!ok) { console.log(`✗ ${k} polices non chargées`, await p.evaluate(() => [...document.fonts].map((f) => f.family + ':' + f.status + ':' + f.weight).join(' '))); await p.close(); continue; }
    await p.waitForTimeout(400);
    const tmp = path.join(SORTIE, `_tmp_${k}.png`);
    await p.screenshot({ path: tmp }); await p.close();
    const slug = `bord-${k}`;
    execFileSync('python', ['-c', `
from PIL import Image, ImageFilter
im=Image.open(r"${tmp}").convert("RGB")
for (l,h,suf) in ((1200,1600,""),(460,613,"_v")):
    c=im.copy(); c.thumbnail((l,h), Image.LANCZOS); c=c.filter(ImageFilter.UnsharpMask(radius=0.7,percent=85,threshold=3))
    c.save(r"${path.join(SORTIE, 'livret_' + slug)}"+suf+".jpg","JPEG",quality=92,optimize=True,progressive=True,subsampling=0)
`]);
    fs.unlinkSync(tmp); console.log(`✓ ${slug}`);
  }
  await nav.close();
})();
