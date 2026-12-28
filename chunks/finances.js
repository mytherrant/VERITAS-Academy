/* ════════════════════════════════════════════════════════════════════════════
   chunks/finances.js — L'ESPACE FINANCES DE L'ADMINISTRATION (28/12/2026)
   © 2024-2026 Jacques Miterand TAKOU (Mythe Errant). Tous droits réservés.

   Demande de Jacques : « superviser tous les paiements, visualiser toutes les
   entrées, planifier et modifier tout ». Avant, l'argent était réparti sur huit
   écrans qui ne se recoupaient pas : les ventes en ligne au serveur, la scolarité,
   les manuels du comptoir et les dépenses dans la base du poste.

   UNE SEULE LISTE D'ENTRÉES (fcEntrees) :
     · en ligne  : SkySMS et code marchand, lus au serveur (api/parrainage.php) ;
     · au centre : scolarité, manuels vendus au comptoir, autres entrées saisies.
   Un même paiement ne compte qu'UNE fois : une ligne locale née d'un paiement en
   ligne porte sa référence, et s'efface devant celle du serveur.

   CE QUI SE MODIFIE : tout ce qui a été saisi à la main, avec trace (avant/après).
   Le montant et l'état d'un paiement en ligne viennent de l'opérateur : on peut
   l'annoter, le valider, le classer — jamais le réécrire.

   Chargé à la demande par _lazyChunk('finances') : un élève ne le télécharge pas.
   ════════════════════════════════════════════════════════════════════════════ */
window._FT = window._FT || { data:null, journal:null, vers:null, erreur:'', f:{ mois:'', statut:'reussi', source:'', q:'' } };

var FC_ONGLETS = [
  ['fin_transactions', 'Vue d’ensemble'], ['fin_entrees', 'Entrées'], ['a_valider', 'À traiter'],
  ['fin_plan', 'Planning'], ['autredep', 'Dépenses'], ['fin_versements', 'Partenaires'],
  ['suivi_skysms', 'Codes et SMS'], ['fin_journal', 'Journal']
];
var FC_CAT_REC = ['Cours particuliers', 'Vente au comptoir', 'Cahiers et livrets', 'Inscription', 'Don ou subvention', 'Location', 'Autre entrée'];
var FC_CAT_DEP = ['Loyer', 'Salaires', 'Fournitures', 'Réparations', 'Électricité', 'Eau', 'Communication', 'Partenaires', 'Transport', 'Autres'];
var FC_MODES = ['Espèces', 'Mobile Money', 'Virement', 'Chèque'];
var FC_REP = { non:'Une seule fois', semaine:'Chaque semaine', mois:'Chaque mois', trimestre:'Tous les trois mois', an:'Chaque année' };
var FC_MOIS = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];

var FC_MC = ['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];

function _fcStyle(){
  if(document.getElementById('fcStyle')) return;
  var s = document.createElement('style'); s.id = 'fcStyle';
  s.textContent = '.fc{--fcn:#142554;--fcv:#0F7A52;--fco:#A85B08;--fcr:#B3261E;color:var(--ink)}'
    + '.fc-tabs{display:flex;gap:4px;overflow-x:auto;border-bottom:1px solid var(--bg3,#E2E8F0);margin-bottom:20px;scrollbar-width:none}.fc-tabs::-webkit-scrollbar{display:none}'
    + '.fc-tabs button{flex:none;background:none;border:0;border-bottom:3px solid transparent;padding:12px 12px 10px;font:600 14px/1.2 inherit;font-family:inherit;color:var(--ink3);cursor:pointer;min-height:44px}'
    + '.fc-tabs button.on{color:var(--fcn);border-bottom-color:#FFC93C;font-weight:800}.fc-n{display:inline-block;min-width:20px;padding:2px 6px;margin-left:6px;border-radius:99px;background:var(--fcr);color:#fff;font-size:12px;line-height:16px;text-align:center}'
    + '.fc-kpi{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:20px 28px;margin-bottom:26px}'
    + '.fc-kpi{align-items:start}.fc-kpi>*{display:block;text-align:left;background:none;border:0;padding:0;font:inherit;color:inherit}.fc-kpi button{cursor:pointer}.fc-kpi button:hover b{text-decoration:underline;text-underline-offset:4px}'
    + '.fc-kpi span{display:block;font-size:13px;color:var(--ink3)}.fc-kpi b{display:block;font-size:25px;line-height:1.25;font-weight:800;color:var(--fcn);margin:2px 0;white-space:nowrap}.fc-kpi i{font-style:normal;font-size:12.5px;color:var(--ink3)}'
    + '.fc-sec{margin:0 0 28px}.fc-h{display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:0 0 10px}.fc-h h2{font-size:17px;font-weight:800;color:var(--fcn);margin:0}'
    + '.fc-lien{background:none;border:0;padding:6px 0;font:600 13.5px inherit;font-family:inherit;color:#1F4FBF;cursor:pointer}.fc-lien:hover{text-decoration:underline}.fc-lien.r{color:var(--fcr)}'
    + '.fc-l{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 14px;align-items:center;padding:12px 0;border-top:1px solid var(--bg3,#E2E8F0)}.fc-l:first-child{border-top:0}'
    + '.fc-l .t{font-weight:700;font-size:14.5px;overflow-wrap:anywhere}.fc-l .d{font-size:13px;color:var(--ink3);overflow-wrap:anywhere}.fc-l .m{font-weight:800;font-size:15px;white-space:nowrap;text-align:right}.fc-l .a{grid-column:1/-1;display:flex;gap:4px 16px;flex-wrap:wrap}'
    + '.fc-2{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:8px 40px}@media(max-width:900px){.fc-2{grid-template-columns:minmax(0,1fr)}}'
    + '.fc-v{color:var(--fcv)}.fc-o{color:var(--fco)}.fc-r{color:var(--fcr)}.fc-st{font-weight:700;font-size:13px;white-space:nowrap}'
    + '.fc-t{width:100%;border-collapse:collapse;font-size:14px}.fc-t th{text-align:left;font-size:12.5px;font-weight:600;color:var(--ink3);padding:6px 10px 6px 0;border-bottom:1px solid var(--bg3,#E2E8F0);background:none}.fc-t td{padding:9px 10px 9px 0;border-bottom:1px solid var(--bg3,#E2E8F0)}.fc .fc-t .n{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}'
    + '.fc-g{display:flex;align-items:flex-end;gap:14px;height:190px;overflow-x:auto}.fc-g>div{flex:1;min-width:44px;text-align:center}.fc-g .b{display:flex;gap:2px;align-items:flex-end;justify-content:center;height:128px}.fc-g .b i{display:block;width:16px;border-radius:4px 4px 0 0;min-height:2px}.fc-g small{display:block;font-size:12px;color:var(--ink3)}.fc-g small.v{font-weight:700;color:var(--ink);white-space:nowrap}'
    + '.fc-leg{display:flex;gap:16px;font-size:12.5px;color:var(--ink3)}.fc-leg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px}'
    + '.fc-bar{height:8px;border-radius:99px;background:var(--bg3,#E2E8F0);overflow:hidden}.fc-bar i{display:block;height:100%;background:#FFC93C}'
    + '.fc-f{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:14px}.fc-f .fi{width:auto;min-height:44px}.fc-f input[type=search]{flex:1 1 220px}'
    + '.fc #pmSrvListe>div{border:0!important;background:none!important;padding:0!important}.fc #pmSrvListe>div>div:first-child{color:var(--fcn)!important;font-size:17px}.fc #pmSrvListe>div>div:nth-child(2){color:var(--ink3)!important;font-size:13.5px!important}.fc #pmSrvListe>div>div{border-color:var(--bg3,#E2E8F0)!important}.fc{padding-bottom:80px}#fcAccueil .fc{padding-bottom:0}'
    + '.fc-msg{padding:12px 0 12px 14px;border-left:3px solid #FFC93C;margin-bottom:20px;font-size:14px}.fc-vide{padding:18px 0;color:var(--ink3);font-size:14px}'
    + '@media(max-width:560px){.fc-kpi{grid-template-columns:1fr 1fr;gap:18px 14px}.fc-kpi b{font-size:19px}.fc-f .fi{flex:1 1 46%}.fc-f .btn{flex:1 1 100%;justify-content:center}}';
  document.head.appendChild(s);
}

/* ── Petits outils ───────────────────────────────────────────────────────── */
function _fcN(v){ var x = typeof v === 'number' ? v : parseFloat(String(v == null ? '' : v).replace(/[^0-9.-]/g, '')); return isFinite(x) ? x : 0; }
function _fcJs(s){ return String(s == null ? '' : s).replace(/[^A-Za-z0-9._:#-]/g, ''); }        // va dans un onclick
function _fcD(d){ return d ? d.toLocaleDateString('fr-FR', { day:'numeric', month:'short', year: d.getFullYear() === new Date().getFullYear() ? undefined : 'numeric' }) : 'sans date'; }
function _fcIso(d){ var z = function(n){ return ('0' + n).slice(-2); }; return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); }
function _fcMois(d){ return _fcIso(d).slice(0, 7); }
function _fcMoisLib(k){ return FC_MOIS[+k.slice(5) - 1] + ' ' + k.slice(0, 4); }
function _fcJour0(){ var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
function _fcSomme(l, f){ return l.reduce(function(s, x){ return s + _fcN(f ? f(x) : x.mnt); }, 0); }
function _fcTel(t){ t = String(t || '').replace(/\D/g, '').slice(-9); return t.length === 9 ? t : ''; }
function _fcWa(tel, msg){ return 'https://wa.me/' + (_fcTel(tel) ? '237' + _fcTel(tel) : '') + '?text=' + encodeURIComponent(msg); }
function _fcListe(k){ if(!Array.isArray(DB[k])) DB[k] = []; return DB[k]; }
function _fcEleve(id){ return (DB.students || []).find(function(s){ return s.id === id; }) || null; }

/* Une modification d'argent laisse une trace : qui, quand, avant, après. */
function _fcTrace(quoi, avant, apres){
  var l = _fcListe('finTraces');
  l.push({ t:Date.now(), qui:((SES && (SES.pre || '')) + ' ' + (SES && SES.nom || '')).trim() || (SES && SES.user) || 'administration', quoi:quoi, avant:avant || '', apres:apres || '' });
  if(l.length > 400) DB.finTraces = l.slice(-400);
}

/* ── La lecture du serveur ───────────────────────────────────────────────── */
function _fcLire(force){
  if(force){ _FT.data = null; _FT.vers = null; _FT.journal = null; _FT.P = null; }
  if(_FT.P) return _FT.P;
  if(!(DB.cloudConfig && DB.cloudConfig.secret)){
    _FT.erreur = 'La clé du serveur manque sur cet appareil (Paramètres, partie Cloud). Seuls les paiements reçus au centre s’affichent : les paiements SkySMS et par code marchand n’y sont pas.';
    return Promise.resolve(null);
  }
  _FT.P = _codeAmiApi('transactions', { admin:true, query:{ jours:400 } }).then(function(j){
    if(!j || !j.ok){ _FT.erreur = 'Les paiements en ligne n’ont pas pu être lus : ' + ((j && j.error) || 'le serveur n’a pas répondu') + '. Les totaux ci-dessous sont incomplets.'; _FT.P = null; return null; }
    _FT.erreur = ''; _FT.data = j; _FT.lu = Date.now();
    _fcReconcilier(j.transactions || []);
    return j;
  });
  return _FT.P;
}

/* Un parent a payé sa scolarité en ligne : le serveur l'a noté, mais ce poste a
   pu garder une copie plus ancienne de la base et la renvoyer. On remet l'échéance
   à « Payé » ici, avec la même référence — jamais deux fois. */
function _fcReconcilier(tx){
  var n = 0;
  tx.forEach(function(r){
    if(r.intent !== 'echeance' || r.statut !== 'reussi' || r.test || !r.cible) return;
    var p = String(r.cible).split(':'), le = new Date(r.t * 1000).toLocaleDateString('fr-FR');
    if(p[0] === 'pay'){
      var d = (DB.payments || []).find(function(x){ return x.id === p[1]; });
      if(d && d.stat !== 'Payé' && !d.rouvert){ d.stat = 'Payé'; d.mode = 'SkySMS'; d.dt = le; d.ref = r.ref; d.via = 'webhook_serveur'; n++; }
      return;
    }
    var plan = (DB.echeanciers || []).find(function(x){ return x.id === p[0]; });
    var v = plan && plan.versements.find(function(x){ return x.n === +p[1]; });
    if(!v || v.stat === 'Payé') return;
    v.stat = 'Payé'; v.paye = le; v.ref = r.ref; n++;
    if(!(DB.payments || []).some(function(x){ return x.ref === r.ref; }))
      _fcListe('payments').push({ id:gid(), eid:plan.eid, enom:plan.enom, cls:plan.cls, mo:plan.motif + ' — versement ' + v.n + '/' + plan.nb, mnt:v.mnt, mode:'SkySMS', dt:le, stat:'Payé', ref:r.ref, via:'webhook_serveur' });
  });
  if(n){ save(); toast('✓ ' + n + ' versement(s) de scolarité payé(s) en ligne reporté(s) ici'); }
}

/* ── TOUTES LES ENTRÉES ──────────────────────────────────────────────────── */
function fcEntrees(){
  var out = [], refs = {}, srv = !!_FT.data, notes = DB.finNotes || {};
  ((_FT.data || {}).transactions || []).forEach(function(r){
    if(r.test) return;
    if(r.ref) refs[r.ref] = 1;
    var paye = r.payeLe ? Date.parse(r.payeLe) : 0, n = notes[r.ref] || {};
    out.push({ ligne:1, ref:r.ref, t:(r.statut === 'reussi' && paye) ? paye : r.t * 1000, src:r.source, op:r.operateur, nom:r.nom, tel:r.tel, quoi:r.quoi || r.intent, cat:_fcGenre(r.intent),
      mnt:_fcN(r.montant), frais:_fcN(r.frais), statut:r.statut, aRegler:r.aRegler, accorde:r.accorde, motif:r.motif, code:r.code, commission:r.commission, intent:r.intent, note:n.note || '', classe:!!n.classe });
  });
  // Le serveur a répondu : une ligne locale née d'un paiement en ligne y est déjà.
  var enLigne = function(p){ return refs[p.ref] || (srv && (p.via === 'webhook_serveur' || /^(SkySMS|CamerPay|CamPay)$/.test(p.mode || ''))); };
  (DB.payments || []).forEach(function(p){
    if(p.stat !== 'Payé' || enLigne(p)) return;
    var d = _dFR(p.dt), e = _fcEleve(p.eid);
    out.push({ type:'pay', id:p.id, ref:p.ref || '', t:d ? d.getTime() : 0, src:'Scolarité au centre', op:p.mode || '', nom:p.enom || '', tel:e ? (e.ptel || e.tel || '') : '', quoi:p.mo || 'Scolarité', cat:'Scolarité', mnt:_fcN(p.mnt), statut:'reussi', note:p.note || '' });
  });
  (DB.bookPurchases || []).forEach(function(b){
    if(b.statut !== 'Payé' || enLigne(b)) return;
    var d = _dFR(b.date), e = _fcEleve(b.eid), l = (DB.books || []).find(function(x){ return x.id === b.bid; });
    out.push({ type:'book', id:b.id, ref:b.ref || '', t:d ? d.getTime() : 0, src:'Manuels au comptoir', op:'', nom:e ? ((e.pre || '') + ' ' + (e.nom || '')).trim() : '', tel:e ? (e.ptel || e.tel || '') : '', quoi:l ? l.titre : 'Manuel', cat:'Livres et cahiers', mnt:_fcN(b.mnt), statut:'reussi', note:b.note || '' });
  });
  (DB.recettes || []).forEach(function(r){
    var d = _dFR(r.dt);
    out.push({ type:'rec', id:r.id, ref:'', t:d ? d.getTime() : 0, src:'Autres entrées', op:r.mode || '', nom:r.nom || '', tel:r.tel || '', quoi:r.lib || r.cat, cat:r.cat || 'Autre entrée', mnt:_fcN(r.mnt), statut:'reussi', note:r.note || '' });
  });
  return out.sort(function(a, b){ return b.t - a.t; });
}
function _fcGenre(i){
  return { subscription:'Abonnements', echeance:'Scolarité', livret:'Livres et cahiers', livret_pack:'Livres et cahiers', book:'Livres et cahiers', digitalbook:'Livres et cahiers', cart:'Boutique', product:'Boutique',
    ia:'Achats à l’unité', epreuve:'Achats à l’unité', chapitre:'Achats à l’unité', fiche:'Achats à l’unité', labo:'Achats à l’unité', sequentielle:'Achats à l’unité', inscription:'Inscriptions', classroom:'Cours en direct', whatsapp_group:'Cours en direct' }[i] || 'Autres ventes en ligne';
}
function fcSorties(){
  return (DB.depenses || []).map(function(d){ var x = _dFR(d.dt); return { id:d.id, t:x ? x.getTime() : 0, lib:d.desc || '', cat:d.cat || 'Autres', mnt:_fcN(d.mnt), note:d.note || '' }; })
    .sort(function(a, b){ return b.t - a.t; });
}
var _fcPaye = function(l){ return l.filter(function(e){ return e.statut === 'reussi'; }); };
var _fcDuMois = function(l, k){ return l.filter(function(e){ return e.t && _fcMois(new Date(e.t)) === k; }); };

/* ── CE QUI ATTEND UNE DÉCISION ──────────────────────────────────────────── */
function fcATraiter(E){
  E = E || fcEntrees();
  var h = Date.now() - 3600e3;
  return {
    marchand: E.filter(function(e){ return e.src === 'Code marchand' && e.statut === 'attente' && !e.classe; }),
    bloques:  E.filter(function(e){ return e.ligne && e.statut === 'reussi' && (e.aRegler || !e.accorde) && !e.classe; }),
    muets:    E.filter(function(e){ return e.src === 'SkySMS' && e.statut === 'attente' && e.t < h && !e.classe; }),
    echecs:   E.filter(function(e){ return e.ligne && e.statut === 'echoue' && e.t > Date.now() - 7 * 864e5 && e.tel && !e.classe; })
  };
}
function _fcNb(){ var a = fcATraiter(); return a.marchand.length + a.bloques.length; }

/* ── LE PLANNING : ce qui doit entrer et sortir ──────────────────────────── */
function fcEcheances(){
  var L = [], auj = _fcJour0();
  (DB.echeanciers || []).forEach(function(p){
    var e = _fcEleve(p.eid);
    (p.versements || []).forEach(function(v){
      if(v.stat === 'Payé') return;
      L.push({ type:'ech', id:p.id + ':' + v.n, d:_dFR(v.date), sens:'entree', lib:p.enom, sous:p.motif + ', versement ' + v.n + ' sur ' + p.nb, mnt:_fcN(v.mnt), tel:e ? (e.ptel || e.tel || '') : '' });
    });
  });
  (DB.payments || []).forEach(function(p){
    if(p.stat === 'Payé') return;
    var e = _fcEleve(p.eid);
    L.push({ type:'pay', id:p.id, d:_dFR(p.dt), sens:'entree', lib:p.enom || 'Élève', sous:'Scolarité ' + (p.mo || ''), mnt:_fcN(p.mnt), tel:e ? (e.ptel || e.tel || '') : '' });
  });
  _fcListe('finPlan').forEach(function(x){
    L.push({ type:'plan', id:x.id, d:_dFR(x.date), sens:x.sens, lib:x.lib, sous:(x.cat || '') + (x.rep && x.rep !== 'non' ? ', ' + FC_REP[x.rep].toLowerCase() : '') + (x.note ? ' — ' + x.note : ''), mnt:_fcN(x.mnt), tel:x.tel || '' });
  });
  var fin = new Date(auj.getFullYear(), auj.getMonth() + 1, 0), k = _fcMois(auj);
  var paie = _fcSomme(DB.teachers || [], function(t){ return t.sal; });
  var salOk = fcSorties().some(function(d){ return d.cat === 'Salaires' && d.t && _fcMois(new Date(d.t)) === k; });
  if(paie > 0 && !salOk) L.push({ type:'paie', id:k, d:fin, sens:'sortie', lib:'Paie des enseignants', sous:(DB.teachers || []).length + ' enseignant(s), ' + _fcMoisLib(k), mnt:paie });
  var du = _fcN((_FT.data || {}).commissionsDues);
  if(du > 0) L.push({ type:'vers', id:k, d:fin, sens:'sortie', lib:'Commissions des partenaires', sous:'solde de tous les bénéficiaires', mnt:du });
  return L.sort(function(a, b){ return (a.d ? a.d.getTime() : 0) - (b.d ? b.d.getTime() : 0); });
}

/* ── LA PAGE ─────────────────────────────────────────────────────────────── */
window.fcPage = function(k){
  if(!iA()) return na();
  _fcStyle();
  setTimeout(function(){ _fcPeindre(k); _fcLire().then(function(){ _fcPeindre(k); }); }, 0);
  return '<div class="fc"><div class="fc-tabs" role="tablist" id="fcTabs">' + _fcTabs(k) + '</div><div id="fcAlerte"></div><div id="ftZone"><div class="fc-vide">Lecture des paiements…</div></div></div>';
};
function _fcTabs(k){
  var n = _fcNb();
  return FC_ONGLETS.map(function(o){
    return '<button type="button" role="tab" aria-selected="' + (o[0] === k) + '" class="' + (o[0] === k ? 'on' : '') + '" onclick="goTo(\'' + o[0] + '\')">' + o[1] + (o[0] === 'a_valider' && n ? '<span class="fc-n">' + n + '</span>' : '') + '</button>';
  }).join('');
}
function _fcPeindre(k){
  if(!_ge('ftZone') || pg !== k) return;
  _si('fcTabs', _fcTabs(k));
  var on = document.querySelector('#fcTabs .on'); if(on && on.offsetLeft > 200) _ge('fcTabs').scrollLeft = on.offsetLeft - 80;
  _si('fcAlerte', _FT.erreur ? '<div class="fc-msg">' + _esc(_FT.erreur) + ' <button class="fc-lien" onclick="fcActualiser()">Réessayer</button></div>' : '');
  ({ fin_transactions:_fcBord, fin_entrees:_fcListeEntrees, a_valider:_fcTraiter, fin_plan:_fcPlanning, autredep:_fcDepenses, fin_versements:_fcVers, suivi_skysms:_fcCodes, fin_journal:_fcJournal }[k] || _fcBord)();
}
window.fcActualiser = function(){ _fcLire(true).then(function(){ re(); }); };
function _fcApres(msg){ save(); cm(); re(); toast(msg || '✓ Enregistré'); }
function _fcH(t, act){ return '<div class="fc-h"><h2>' + t + '</h2>' + (act || '') + '</div>'; }
function _fcLien(t, js, c){ return '<button type="button" class="fc-lien' + (c ? ' ' + c : '') + '" onclick="' + js + '">' + t + '</button>'; }
function _fcK(l, v, n, page, c){
  var i = '<span>' + l + '</span><b' + (c ? ' class="' + c + '"' : '') + '>' + v + '</b><i>' + (n || '') + '</i>';
  return page ? '<button type="button" onclick="goTo(\'' + page + '\')">' + i + '</button>' : '<div>' + i + '</div>';
}
function _fcL(t, d, m, a, c){
  return '<div class="fc-l"><div><div class="t">' + t + '</div><div class="d">' + d + '</div></div><div class="m' + (c ? ' ' + c : '') + '">' + m + '</div>' + (a ? '<div class="a">' + a + '</div>' : '') + '</div>';
}
function _fcEtat(e){
  var m = { reussi:['Reçu', 'fc-v'], attente:['En attente', 'fc-o'], echoue:['Échoué', 'fc-r'], rembourse:['Remboursé', ''] }[e.statut] || [e.statut, ''];
  return '<span class="fc-st ' + m[1] + '">' + m[0] + '</span>';
}
function _fcEcart(b){ return b ? fmt(b) + ' à la même date le mois dernier' : ''; }

/* ── 1. Vue d'ensemble ───────────────────────────────────────────────────── */
function _fcChiffres(){
  var E = _fcPaye(fcEntrees()), S = fcSorties(), auj = _fcJour0(), k = _fcMois(auj), prec = new Date(auj.getFullYear(), auj.getMonth() - 1, 1), kp = _fcMois(prec);
  var em = _fcDuMois(E, k), sm = _fcDuMois(S, k), J = new Date().getDate();
  var ep = _fcDuMois(E, kp).filter(function(e){ return new Date(e.t).getDate() <= J; });
  var P = fcEcheances(), ent = P.filter(function(x){ return x.sens === 'entree'; });
  return { E:E, S:S, k:k, jour:_fcSomme(E.filter(function(e){ return e.t >= auj.getTime(); })), nJour:E.filter(function(e){ return e.t >= auj.getTime(); }).length,
    in:_fcSomme(em), nIn:em.length, out:_fcSomme(sm), nOut:sm.length, prec:_fcSomme(ep), em:em,
    P:P, retard:ent.filter(function(x){ return x.d && x.d < auj; }), du:_fcSomme(ent) };
}
function _fcGraphe(E, S){
  var auj = new Date(), m = [], mx = 1, i;
  for(i = 5; i >= 0; i--){ var k = _fcMois(new Date(auj.getFullYear(), auj.getMonth() - i, 1)); m.push({ k:k, e:_fcSomme(_fcDuMois(E, k)), s:_fcSomme(_fcDuMois(S, k)) }); }
  m.forEach(function(x){ mx = Math.max(mx, x.e, x.s); });
  var court = function(n){ return n >= 1e6 ? (Math.round(n / 1e5) / 10 + ' M').replace('.', ',') : n >= 1000 ? Math.round(n / 1000) + ' k' : String(n); };
  return '<div class="fc-g">' + m.map(function(x){
    return '<div title="' + _fcMoisLib(x.k) + ' : ' + fmt(x.e) + ' reçus, ' + fmt(x.s) + ' dépensés"><small class="v">' + (x.e ? court(x.e) : '') + '</small><div class="b"><i style="height:' + Math.round(x.e / mx * 100) + '%;background:#142554"></i><i style="height:' + Math.round(x.s / mx * 100) + '%;background:#D08A1E"></i></div><small>' + FC_MC[+x.k.slice(5) - 1] + '</small></div>';
  }).join('') + '</div><div class="fc-leg" style="margin-top:8px"><span><i style="background:#142554"></i>Entrées</span><span><i style="background:#D08A1E"></i>Dépenses</span></div>';
}
function _fcTableau(L, cle, titre){
  var o = {}; L.forEach(function(e){ var c = e[cle]; o[c] = o[c] || { n:0, m:0 }; o[c].n++; o[c].m += e.mnt; });
  var ks = Object.keys(o).sort(function(a, b){ return o[b].m - o[a].m; }), tot = _fcSomme(L) || 1;
  if(!ks.length) return '<div class="fc-vide">Rien de reçu ce mois-ci pour l’instant.</div>';
  return '<table class="fc-t"><thead><tr><th>' + titre + '</th><th class="n">Paiements</th><th class="n">Montant</th><th class="n">Part</th></tr></thead><tbody>' + ks.map(function(k){
    return '<tr><td>' + _esc(k) + '</td><td class="n">' + o[k].n + '</td><td class="n"><b>' + fmt(o[k].m) + '</b></td><td class="n">' + Math.round(o[k].m / tot * 100) + ' %</td></tr>'; }).join('') + '</tbody></table>';
}
function _fcObjectif(c){
  var o = _fcN(DB.finObjectif);
  if(!o) return _fcLien('Fixer un objectif de recettes pour le mois', 'fcObjectif()');
  var p = Math.min(100, Math.round(c.in / o * 100));
  return '<div style="max-width:520px"><div class="fc-h" style="margin-bottom:6px"><span style="font-size:14px">Objectif du mois : <b>' + fmt(c.in) + '</b> sur ' + fmt(o) + ' (' + Math.round(c.in / o * 100) + ' %)</span>' + _fcLien('Modifier', 'fcObjectif()') + '</div><div class="fc-bar"><i style="width:' + p + '%"></i></div></div>';
}
window.fcObjectif = function(){
  M('Objectif du mois', 'Le montant que vous visez chaque mois, toutes entrées confondues.', '<div class="fg"><span class="fl">Montant (FCFA)</span><input class="fi" id="fcObj" type="number" min="0" step="5000" value="' + (_fcN(DB.finObjectif) || '') + '"></div>',
    '<button class="btn bo" onclick="cm()">Annuler</button><button class="btn bi" onclick="DB.finObjectif=Math.max(0,+_ge(\'fcObj\').value||0);_fcApres()">Enregistrer</button>');
};
function _fcBord(){
  var c = _fcChiffres(), n = _fcNb(), auj = _fcJour0(), lim = new Date(auj.getTime() + 15 * 864e5);
  var proch = c.P.filter(function(x){ return x.d && x.d <= lim; }).slice(0, 6);
  var h = '<div class="fc-kpi">'
    + _fcK('Reçu ce mois-ci', fmt(c.in), _fcEcart(c.prec) || c.nIn + ' paiement(s)', 'fin_entrees', 'fc-v')
    + _fcK('Dépensé ce mois-ci', fmt(c.out), c.nOut + ' dépense(s)', 'autredep')
    + _fcK('Reste', fmt(c.in - c.out), 'reçu moins dépensé', '', c.in - c.out < 0 ? 'fc-r' : '')
    + _fcK('Reste à encaisser', fmt(c.du), c.retard.length ? '<span class="fc-r" style="font-size:12.5px">' + c.retard.length + ' en retard</span>' : 'scolarité et prévisions', 'fin_plan')
    + _fcK('À traiter', n, n ? 'décision attendue' : 'rien en attente', 'a_valider', n ? 'fc-r' : '') + '</div>'
    + '<div class="fc-sec">' + _fcObjectif(c) + '</div>'
    + '<div class="fc-2"><div><div class="fc-sec">' + _fcH('Six derniers mois') + _fcGraphe(c.E, c.S) + '</div>'
    + '<div class="fc-sec">' + _fcH('D’où vient l’argent, ce mois-ci') + '<div class="tw">' + _fcTableau(c.em, 'src', 'Canal') + '</div></div>'
    + '<div class="fc-sec">' + _fcH('Ce qui se vend, ce mois-ci') + '<div class="tw">' + _fcTableau(c.em, 'cat', 'Type') + '</div></div></div>'
    + '<div><div class="fc-sec">' + _fcH('Derniers paiements', _fcLien('Tout voir', 'goTo(\'fin_entrees\')')) + (c.E.slice(0, 6).map(_fcLigneCourte).join('') || '<div class="fc-vide">Aucun paiement enregistré.</div>') + '</div>'
    + '<div class="fc-sec">' + _fcH('Dans les 15 jours', _fcLien('Voir le planning', 'goTo(\'fin_plan\')')) + (proch.map(function(x){
        return _fcL(_esc(x.lib), _fcD(x.d) + (x.d < auj ? ' <b class="fc-r">en retard</b>' : '') + ' · ' + _esc(x.sous), (x.sens === 'entree' ? '+ ' : '− ') + fmt(x.mnt)); }).join('') || '<div class="fc-vide">Rien de prévu.</div>') + '</div></div></div>'
    + '<div class="fc-f"><button class="btn bi" onclick="fcEditer(\'rec\')">Ajouter une entrée</button><button class="btn bo" onclick="fcEditer(\'dep\')">Ajouter une dépense</button><button class="btn bo" onclick="fcBilan()">Bilan à imprimer</button><button class="btn bo" onclick="fcActualiser()">Actualiser</button></div>';
  _si('ftZone', h);
}
function _fcLigneCourte(e){ return _fcL(_esc(e.quoi), _fcD(e.t ? new Date(e.t) : null) + ' · ' + _esc([e.nom, e.src].filter(Boolean).join(' · ')), fmt(e.mnt)); }

/* ── 2. Entrées ──────────────────────────────────────────────────────────── */
function _fcFiltrees(){
  var f = _FT.f, q = _navNorm(f.q).replace(/\s+/g, '');
  return fcEntrees().filter(function(e){
    return (!f.mois || (e.t && _fcMois(new Date(e.t)) === f.mois)) && (!f.statut || e.statut === f.statut) && (!f.source || e.src === f.source)
      && (!q || _navNorm([e.ref, e.tel, e.nom, e.quoi, e.code, e.note, e.cat].join(' ')).replace(/\s+/g, '').indexOf(q) >= 0);
  });
}
function _fcCle(e){ return e.ligne ? 'web:' + _fcJs(e.ref) : e.type + ':' + _fcJs(e.id); }
window.fcFiltre = function(k, v){ _FT.f[k] = v; _FT.max = 0; _fcTableEntrees(); };
function _fcListeEntrees(){
  var f = _FT.f, T = fcEntrees(), ms = {}, ss = {};
  T.forEach(function(e){ if(e.t) ms[_fcMois(new Date(e.t))] = 1; ss[e.src] = 1; });
  var sel = function(k, l, tous){ return '<select class="fi" aria-label="' + tous + '" onchange="fcFiltre(\'' + k + '\',this.value)"><option value="">' + tous + '</option>' + l.map(function(o){ return '<option value="' + _esc(o[0]) + '"' + (f[k] === o[0] ? ' selected' : '') + '>' + _esc(o[1]) + '</option>'; }).join('') + '</select>'; };
  _si('ftZone', '<div class="fc-f"><input class="fi" type="search" placeholder="Nom, téléphone, référence, achat…" aria-label="Chercher un paiement" value="' + _esc(f.q) + '" oninput="_FT.f.q=this.value;clearTimeout(window._ftT);window._ftT=setTimeout(_fcTableEntrees,200)">'
    + sel('mois', Object.keys(ms).sort().reverse().map(function(k){ return [k, _fcMoisLib(k)]; }), 'Tous les mois')
    + sel('source', Object.keys(ss).sort().map(function(s){ return [s, s]; }), 'Tous les canaux')
    + sel('statut', [['reussi', 'Reçus'], ['attente', 'En attente'], ['echoue', 'Échoués'], ['rembourse', 'Remboursés']], 'Tous les états')
    + '<button class="btn bi" onclick="fcEditer(\'rec\')">Ajouter une entrée</button></div><div id="fcTable"></div>');
  _fcTableEntrees();
}
function _fcTableEntrees(){
  var L = _fcFiltrees(), max = _FT.max || 60, recus = _fcPaye(L);
  _si('fcTable', '<div class="fc-h"><span style="font-size:14px"><b>' + L.length + '</b> ligne(s), <b class="fc-v">' + fmt(_fcSomme(recus)) + '</b> reçus</span>' + _fcLien('Télécharger pour Excel', 'fcExport()') + '</div>'
    + (L.length ? '<div class="fc-sec">' + L.slice(0, max).map(function(e){
        return _fcL(_esc(e.quoi), [_fcD(e.t ? new Date(e.t) : null), _esc(e.nom), _esc(e.tel), _esc(e.src + (e.op ? ' (' + e.op + ')' : ''))].filter(Boolean).join(' · ') + (e.note ? '<br>Note : ' + _esc(e.note) : ''),
          fmt(e.mnt) + '<br>' + _fcEtat(e), _fcLien(e.ligne ? 'Détails' : 'Modifier', 'fcFiche(\'' + _fcCle(e) + '\')')
          + (e.type === 'pay' ? _fcLien('Reçu', 'printRec(\'' + _fcJs(e.id) + '\')') : '')); }).join('') + '</div>' : '<div class="fc-vide">Aucun paiement ne correspond à cette recherche.</div>')
    + (L.length > max ? '<button class="btn bo" onclick="_FT.max=' + (max + 100) + ';_fcTableEntrees()">Voir la suite (' + (L.length - max) + ')</button>' : ''));
}
window.fcExport = function(){
  var lib = { reussi:'reçu', echoue:'échoué', attente:'en attente', rembourse:'remboursé' };
  _ftCsv('entrees_veritas_' + _fcIso(new Date()) + '.csv', ['Date', 'Achat', 'Type', 'Client', 'Téléphone', 'Canal', 'Moyen', 'Montant (F)', 'Frais estimés (F)', 'État', 'Référence', 'Code partenaire', 'Commission (F)', 'Note'],
    _fcFiltrees().map(function(e){ return [e.t ? new Date(e.t).toLocaleDateString('fr-FR') : '', e.quoi, e.cat, e.nom, e.tel, e.src, e.op, e.mnt, e.frais || '', lib[e.statut] || e.statut, e.ref, e.code || '', e.commission || '', e.note]; }));
};

/* La fiche d'un paiement en ligne : ce qu'en dit l'opérateur, et ce qu'on peut en faire. */
window.fcFiche = function(cle){
  var i = cle.indexOf(':'), ty = cle.slice(0, i), id = cle.slice(i + 1);
  if(ty !== 'web') return fcEditer(ty, id);
  var e = fcEntrees().find(function(x){ return x.ligne && _fcJs(x.ref) === id; }); if(!e) return;
  var l = function(a, b){ return b ? '<tr><td style="color:var(--ink3)">' + a + '</td><td style="overflow-wrap:anywhere">' + b + '</td></tr>' : ''; };
  var act = '';
  if(e.src === 'SkySMS' && e.statut === 'attente') act += '<button class="btn bi" onclick="fcValider(\'' + id + '\')">Valider ce paiement</button>';
  if(e.src === 'Code marchand' && !e.accorde) act += '<button class="btn bi" onclick="cm();goTo(\'a_valider\')">Ouvrir dans À traiter</button>';
  if(e.src === 'SkySMS' && e.statut === 'reussi' && !e.accorde) act += '<button class="btn bi" onclick="fcRejouer()">Ouvrir l’accès du client</button>';
  M(_esc(e.quoi), fmt(e.mnt), '<div class="fc"><table class="fc-t"><tbody>' + l('État', _fcEtat(e) + (e.motif ? ' ' + _esc(e.motif) : '')) + l('Date', new Date(e.t).toLocaleString('fr-FR')) + l('Client', _esc(e.nom)) + l('Téléphone', _esc(e.tel)) + l('Canal', _esc(e.src + (e.op ? ', ' + e.op : '')))
    + l('Référence', _esc(e.ref)) + l('Accès', e.statut === 'reussi' ? (e.accorde ? 'ouvert' : 'pas encore ouvert') : '') + l('Frais estimés', e.frais ? fmt(e.frais) : '') + l('Code partenaire', e.code ? _esc(e.code) + (e.commission ? ', commission ' + fmt(e.commission) : '') : '') + '</tbody></table>'
    + '<div class="fg mt12"><span class="fl">Votre note</span><input class="fi" id="fcNote" maxlength="200" value="' + _esc(e.note) + '"></div><div class="d" style="font-size:13px;color:var(--ink3)">Le montant et l’état viennent de l’opérateur : ils ne se modifient pas ici.</div></div>',
    '<button class="btn bo" onclick="cm()">Fermer</button>' + (e.tel ? '<a class="btn bo" target="_blank" rel="noopener" href="' + _esc(_fcWa(e.tel, 'Bonjour ' + (e.nom || '') + ', au sujet de votre paiement VÉRITAS ' + e.ref + ' (' + fmt(e.mnt) + ') : ')) + '">WhatsApp</a>' : '') + '<button class="btn bo" onclick="fcNoter(\'' + id + '\',{note:_ge(\'fcNote\').value.trim()})">Enregistrer la note</button>' + act);
};
window.fcNoter = function(id, v){
  var e = fcEntrees().find(function(x){ return x.ligne && _fcJs(x.ref) === id; }); if(!e) return;
  if(!DB.finNotes || typeof DB.finNotes !== 'object') DB.finNotes = {};
  DB.finNotes[e.ref] = Object.assign({}, DB.finNotes[e.ref], v);
  _fcApres(v.classe ? '✓ Ligne classée' : '✓ Note enregistrée');
};
window.fcValider = function(ref){
  if(!confirm('Avez-vous vu ce paiement encaissé sur votre compte SkySMS ?\n\nRéférence ' + ref + '\n\nValider ouvre l’accès du client.')) return;
  _skysmsPost('skysms_confirmer', { ref:ref }).then(function(j){
    if(j && j.ok) toast('✓ ' + (j.granted ? 'Paiement validé, accès ouvert' : 'Paiement validé, mais accès à régler : ' + (j.grant_msg || j.status)), j.granted ? 'ok' : 'warn'); else toast((j && j.error) || 'Refusé par le serveur', 'err');
    cm(); fcActualiser();
  }).catch(function(e){ if(e && e.message !== 'config') toast('Le serveur n’a pas répondu. Réessayez.', 'err'); });
};
// La lecture « list » du serveur rejoue elle-même les accès restés bloqués (cinq par passage).
window.fcRejouer = function(){
  var cc = DB.cloudConfig || {}; toast('Nouvel essai en cours…', 'info');
  fetch(cc.url.replace(/\/+$/, '') + '/payment_camerpay.php?action=list', { headers:{ Authorization:'Bearer ' + cc.secret } }).then(function(r){ return r.json(); }).then(function(){ cm(); fcActualiser(); toast('✓ Accès rejoués : vérifiez la liste'); }).catch(function(){ toast('Le serveur n’a pas répondu. Réessayez.', 'err'); });
};

/* ── 3. À traiter ────────────────────────────────────────────────────────── */
function _fcTraiter(){
  var a = fcATraiter(), li = function(e, act, info){ return _fcL(_esc(e.quoi), [_fcD(new Date(e.t)), _esc(e.nom), _esc(e.tel), _esc(e.ref)].filter(Boolean).join(' · ') + (info ? '<br>' + _esc(info) : ''), fmt(e.mnt), act + _fcLien('Classer', 'fcNoter(\'' + _fcJs(e.ref) + '\',{classe:true})')); };
  var h = '<div class="fc-sec"><div id="pmSrvListe"><div class="fc-vide">Lecture des paiements par code marchand…</div></div></div>'
    + '<div class="fc-sec">' + _fcH('Payés, mais accès pas encore ouvert (' + a.bloques.length + ')', a.bloques.some(function(e){ return e.src === 'SkySMS'; }) ? _fcLien('Tout réessayer', 'fcRejouer()') : '')
    + (a.bloques.map(function(e){ return li(e, _fcLien('Détails', 'fcFiche(\'' + _fcCle(e) + '\')'), e.motif); }).join('') || '<div class="fc-vide">Tous les clients qui ont payé ont leur accès.</div>') + '</div>'
    + '<div class="fc-sec">' + _fcH('Demandes SkySMS sans confirmation (' + a.muets.length + ')') + '<div class="d" style="font-size:13.5px;color:var(--ink3);margin-bottom:4px">Le plus souvent, le client n’a pas saisi son code secret. Ne validez que si vous voyez l’argent sur votre compte SkySMS.</div>'
    + (a.muets.slice(0, 30).map(function(e){ return li(e, _fcLien('Valider', 'fcValider(\'' + _fcJs(e.ref) + '\')') + (e.tel ? _fcRelance(e) : '')); }).join('') || '<div class="fc-vide">Aucune.</div>')
    + (a.muets.length > 1 ? _fcLien('Classer toutes ces demandes', 'fcClasserMuets()') : '') + '</div>'
    + '<div class="fc-sec">' + _fcH('Paiements échoués cette semaine (' + a.echecs.length + ')')
    + (a.echecs.slice(0, 30).map(function(e){ return li(e, _fcRelance(e), e.motif); }).join('') || '<div class="fc-vide">Aucun.</div>') + '</div>';
  _si('ftZone', h);
  _pmChargerCommandes();
}
function _fcRelance(e){ return '<a class="fc-lien" target="_blank" rel="noopener" href="' + _esc(_fcWa(e.tel, 'Bonjour ' + (e.nom || '') + ', votre paiement « ' + e.quoi + ' » (' + fmt(e.mnt) + ') sur VÉRITAS n’a pas abouti. Vous pouvez recommencer sur https://veritas-school.com. Besoin d’aide ? Répondez à ce message.')) + '">Relancer sur WhatsApp</a>'; }
window.fcClasserMuets = function(){
  var l = fcATraiter().muets; if(!confirm('Classer ' + l.length + ' demande(s) sans confirmation ?\n\nElles quittent cette liste mais restent visibles dans Entrées.')) return;
  if(!DB.finNotes || typeof DB.finNotes !== 'object') DB.finNotes = {};
  l.forEach(function(e){ DB.finNotes[e.ref] = Object.assign({}, DB.finNotes[e.ref], { classe:true }); });
  _fcApres('✓ ' + l.length + ' demande(s) classée(s)');
};

/* ── 4. Planning ─────────────────────────────────────────────────────────── */
function _fcPlanning(){
  var P = fcEcheances(), auj = _fcJour0(), dim = new Date(auj.getTime() + 7 * 864e5), t30 = new Date(auj.getTime() + 30 * 864e5), c = _fcChiffres();
  var G = [['En retard', [], 'fc-r'], ['Dans les 7 jours', []], ['Dans les 30 jours', []], ['Plus tard', []], ['Sans date', []]];
  P.forEach(function(x){ G[!x.d ? 4 : x.d < auj ? 0 : x.d <= dim ? 1 : x.d <= t30 ? 2 : 3][1].push(x); });
  var m30 = P.filter(function(x){ return x.d && x.d <= t30; }), e30 = _fcSomme(m30.filter(function(x){ return x.sens === 'entree'; })), s30 = _fcSomme(m30.filter(function(x){ return x.sens !== 'entree'; }));
  var h = '<div class="fc-kpi">' + _fcK('Attendu sous 30 jours', fmt(e30), 'retards compris', '', 'fc-v') + _fcK('À payer sous 30 jours', fmt(s30), 'paie et partenaires compris') + _fcK('Solde prévu', fmt(e30 - s30), 'si tout est réglé', '', e30 < s30 ? 'fc-r' : '') + '</div>'
    + '<div class="fc-sec">' + _fcObjectif(c) + '</div>'
    + '<div class="fc-f"><button class="btn bi" onclick="fcEditer(\'plan\')">Planifier une entrée ou une dépense</button><button class="btn bo" onclick="mEcheancierNew()">Échelonner une scolarité</button><button class="btn bo" onclick="mEcheanciers()">Voir les échéanciers</button></div>';
  h += G.map(function(g){
    if(!g[1].length) return '';
    var n = _FT['g' + g[0]] || 25;
    return '<div class="fc-sec">' + _fcH('<span class="' + (g[2] || '') + '">' + g[0] + '</span> (' + g[1].length + ')') + g[1].slice(0, n).map(_fcLignePlan).join('')
      + (g[1].length > n ? _fcLien('Voir la suite (' + (g[1].length - n) + ')', '_FT[\'g' + g[0] + '\']=' + (n + 100) + ';re()') : '') + '</div>';
  }).join('') || '<div class="fc-vide">Rien de prévu. Ajoutez le loyer, les factures ou une rentrée attendue : ils reviendront d’eux-mêmes chaque mois.</div>';
  _si('ftZone', h);
}
function _fcLignePlan(x){
  var id = _fcJs(x.id), a = '';
  if(x.type === 'vers') a = _fcLien('Préparer les versements', 'goTo(\'fin_versements\')');
  else {
    a = _fcLien(x.sens === 'entree' ? 'Marquer reçu' : 'Marquer payé', 'fcFait(\'' + x.type + '\',\'' + id + '\')');
    if(x.type === 'ech' || x.type === 'pay') a += _fcLien('Demander par SkySMS', 'fcDemander(\'' + x.type + '\',\'' + id + '\')');
    if(x.type === 'plan' || x.type === 'pay') a += _fcLien('Modifier', 'fcEditer(\'' + x.type + '\',\'' + id + '\')');
    if(x.type === 'ech') a += _fcLien('Changer la date', 'fcReporter(\'' + id + '\')');
    if(x.type === 'paie') a += _fcLien('Voir les salaires', 'goTo(\'teachers\')');
  }
  return _fcL(_esc(x.lib), _fcD(x.d) + ' · ' + _esc(x.sous), (x.sens === 'entree' ? '+ ' : '− ') + fmt(x.mnt), a, x.sens === 'entree' ? 'fc-v' : '');
}
window.fcFait = function(ty, id){
  if(ty === 'ech'){
    var b = id.split(':'), p = _echPlan(b[0]), v = p && p.versements.find(function(x){ return x.n === +b[1]; }); if(!v) return;
    if(!confirm('Vous avez reçu ' + fmt(v.mnt) + ' de ' + p.enom + ' au centre ?')) return;
    return _echMarkPaid(b[0], +b[1], 'Espèces');
  }
  if(ty === 'pay'){
    var d = (DB.payments || []).find(function(x){ return x.id === id; }); if(!d || !confirm('Vous avez reçu ' + fmt(d.mnt) + ' de ' + d.enom + ' ?')) return;
    _fcTrace('Scolarité encaissée : ' + d.enom, d.stat, 'Payé, ' + fmt(d.mnt)); return markP(id);
  }
  if(ty === 'paie') return fcEditer('dep', '', { cat:'Salaires', lib:'Paie des enseignants, ' + _fcMoisLib(id), mnt:_fcSomme(DB.teachers || [], function(t){ return t.sal; }) });
  var x = _fcListe('finPlan').find(function(q){ return q.id === id; }); if(!x) return;
  fcEditer(x.sens === 'entree' ? 'rec' : 'dep', '', { cat:x.cat, lib:x.lib, mnt:x.mnt, tel:x.tel, plan:x.id });
};
function _fcSuivante(x){
  var d = _dFR(x.date) || _fcJour0();
  return _fcIso(x.rep === 'semaine' ? _echDateVersement(d, 'semaine', 1) : _echDateVersement(d, 'mois', { mois:1, trimestre:3, an:12 }[x.rep] || 1));
}
window.fcReporter = function(id){
  var b = id.split(':'), p = _echPlan(b[0]), v = p && p.versements.find(function(x){ return x.n === +b[1]; }); if(!v) return;
  M('Changer la date', _esc(p.enom) + ', ' + fmt(v.mnt), '<div class="fg"><span class="fl">Nouvelle date</span><input class="fi" id="fcRep" type="date" value="' + _fcIso(_dFR(v.date) || new Date()) + '"></div>',
    '<button class="btn bo" onclick="cm()">Annuler</button><button class="btn bi" onclick="fcReporterOk(\'' + _fcJs(id) + '\')">Enregistrer</button>');
};
window.fcReporterOk = function(id){
  var b = id.split(':'), p = _echPlan(b[0]), v = p && p.versements.find(function(x){ return x.n === +b[1]; }), d = _dFR((_ge('fcRep') || {}).value); if(!v || !d) return toast('Choisissez une date', 'warn');
  var av = v.date; v.date = _dOut(d); _fcTrace('Échéance déplacée : ' + p.enom + ' n° ' + v.n, av, v.date); _fcApres('✓ Date changée');
};

/* Demande de paiement : le lien SkySMS du montant dû, à envoyer au parent. */
window.fcDemander = function(ty, id){
  var x = fcEcheances().find(function(q){ return q.type === ty && _fcJs(q.id) === id; }); if(!x) return;
  toast('Préparation du lien de paiement…', 'info');
  _payCampayProbe().then(function(c){
    if(!c || c.provider !== 'skysms' || !c.canCollect) throw new Error('SkySMS n’est pas disponible pour le moment.');
    return fetch(_payApiBase() + '/payment_camerpay.php?action=init', { method:'POST', headers:{ 'Content-Type':'application/json', Authorization:'Bearer ' + c.publicInitToken },
      body:JSON.stringify({ ref:_payRef('SCO'), montant:x.mnt, label:x.sous + ' (' + x.lib + ')', intent:'echeance', targetId:(ty === 'pay' ? 'pay:' : '') + x.id, accountId:'', clientNom:x.lib, clientTel:_fcTel(x.tel) }) });
  }).then(function(r){ return r.json(); }).then(function(j){
    if(!j.pay_url) throw new Error(j.error || 'Le lien n’a pas pu être créé.');
    var u = new URL(j.pay_url, location.href).href, msg = 'Bonjour, voici le lien pour régler « ' + x.sous + ' » de ' + x.lib + ' : ' + fmt(x.mnt) + '.\n' + u + '\nVous payez par MTN MoMo ou Orange Money, avec votre code secret. ' + ((DB.school && DB.school.nom) || 'Centre VÉRITAS');
    M('Demande de paiement prête', _esc(x.lib) + ', ' + fmt(x.mnt), '<div class="fg"><span class="fl">Message pour le parent</span><textarea class="fi" id="fcMsg" rows="6">' + _esc(msg) + '</textarea></div><div style="font-size:13px;color:var(--ink3)">Dès que le parent paie, l’échéance passe à « Payé ».</div>',
      '<button class="btn bo" onclick="cm()">Fermer</button><button class="btn bo" onclick="navigator.clipboard.writeText(_ge(\'fcMsg\').value).then(function(){toast(\'✓ Copié\')})">Copier</button><button class="btn bi" onclick="window.open(_fcWa(\'' + _fcTel(x.tel) + '\',_ge(\'fcMsg\').value),\'_blank\',\'noopener\')">Envoyer par WhatsApp</button>');
  }).catch(function(e){ toast(e.message || 'Le serveur n’a pas répondu.', 'err'); });
};

/* ── 5. Dépenses ─────────────────────────────────────────────────────────── */
function _fcDepenses(){
  var S = fcSorties(), k = _FT.dm === undefined ? _fcMois(new Date()) : _FT.dm, ms = {}; S.forEach(function(d){ if(d.t) ms[_fcMois(new Date(d.t))] = 1; }); ms[_fcMois(new Date())] = 1;
  var L = k ? _fcDuMois(S, k) : S;
  _si('ftZone', '<div class="fc-f"><select class="fi" aria-label="Mois" onchange="_FT.dm=this.value;_fcDepenses()"><option value="">Tous les mois</option>' + Object.keys(ms).sort().reverse().map(function(m){ return '<option value="' + m + '"' + (m === k ? ' selected' : '') + '>' + _fcMoisLib(m) + '</option>'; }).join('') + '</select><button class="btn bi" onclick="fcEditer(\'dep\')">Ajouter une dépense</button><button class="btn bo" onclick="fcEditer(\'plan\',\'\',{sens:\'sortie\'})">Planifier une dépense</button></div>'
    + '<div class="fc-2"><div class="fc-sec">' + _fcH(L.length + ' dépense(s), ' + fmt(_fcSomme(L))) + (L.map(function(d){ return _fcL(_esc(d.lib), _fcD(d.t ? new Date(d.t) : null) + ' · ' + _esc(d.cat) + (d.note ? '<br>Note : ' + _esc(d.note) : ''), fmt(d.mnt), _fcLien('Modifier', 'fcEditer(\'dep\',\'' + _fcJs(d.id) + '\')')); }).join('') || '<div class="fc-vide">Aucune dépense sur cette période.</div>') + '</div>'
    + '<div class="fc-sec">' + _fcH('Par catégorie') + (L.length ? '<div class="tw">' + _fcTableau(L, 'cat', 'Catégorie').replace('>Paiements<', '>Nombre<') + '</div>' : '<div class="fc-vide">—</div>') + '</div></div>');
}

/* ── 6-8. Partenaires, codes, journal ────────────────────────────────────── */
function _fcVers(){
  if(_FT.vers) return _ftVersements();
  if(!(DB.cloudConfig && DB.cloudConfig.secret)) return _si('ftZone', '');
  _codeAmiApi('versements_mois', { admin:true }).then(function(j){ if(pg !== 'fin_versements') return; if(!j || !j.ok) return _ftErreur(j); _FT.vers = j; _ftVersements(); });
}
function _ftCharger(){ _fcLire(true).then(function(){ re(); }); }
function _fcCodes(){
  if(_ge('suiviSkysmsZone')) return;
  _si('ftZone', '<div style="font-size:14px;color:var(--ink3);margin-bottom:14px">Pour chaque achat : le paiement, le code remis au client, et le SMS qui le porte.</div><div id="suiviSkysmsZone"><div class="fc-vide">Lecture…</div></div>');
  _skysmsSuivi(14);
}
function _fcJournal(){
  var T = (DB.finTraces || []).slice().reverse().slice(0, _FT.nt || 15);
  _si('ftZone', '<div class="fc-sec">' + _fcH('Modifications faites par l’administration') + (T.map(function(x){ return _fcL(_esc(x.quoi), new Date(x.t).toLocaleString('fr-FR') + ' · ' + _esc(x.qui) + (x.avant || x.apres ? '<br>' + _esc(x.avant || '—') + ' → ' + _esc(x.apres || '—') : ''), ''); }).join('') || '<div class="fc-vide">Aucune modification pour l’instant.</div>')
    + ((DB.finTraces || []).length > T.length ? _fcLien('Voir plus', '_FT.nt=400;re()') : '') + '</div>' + _fcH('Journal du serveur') + '<div id="fcSrvJ"><div class="fc-vide">Lecture…</div></div>');
  if(!(DB.cloudConfig && DB.cloudConfig.secret)) return _si('fcSrvJ', '');
  if(_FT.journal) return _ftJournal();
  _codeAmiApi('journal', { admin:true, query:{ n:600 } }).then(function(j){ if(!j || !j.ok) return _si('fcSrvJ', '<div class="fc-vide">' + _esc((j && j.error) || 'Le serveur n’a pas répondu.') + '</div>'); _FT.journal = j; _ftJournal(); });
}

/* ── AJOUTER, MODIFIER, SUPPRIMER ────────────────────────────────────────── */
window.fcEditer = function(ty, id, pre){
  if(ty === 'pay' && !id) return mAddPay();
  var K = { rec:'recettes', dep:'depenses', plan:'finPlan', pay:'payments', book:'bookPurchases' }[ty], x = id ? _fcListe(K).find(function(q){ return _fcJs(q.id) === id; }) : null;
  if(id && !x) return toast('Ligne introuvable', 'warn');
  pre = pre || {}; x = x || {};
  var v = { lib:x.lib || x.desc || x.mo || pre.lib || '', cat:x.cat || pre.cat || '', mnt:x.mnt != null ? x.mnt : (pre.mnt || ''), d:_dFR(x.dt || x.date) || (id && ty === 'pay' ? null : new Date()), sens:x.sens || pre.sens || 'sortie' };
  var ch = function(l, inner, plein){ return '<div class="fg' + (plein ? ' full' : '') + '"><span class="fl">' + l + '</span>' + inner + '</div>'; };
  var sel = function(i, l, c, js){ return '<select class="fi" id="' + i + '"' + (js || '') + '>' + (c && l.indexOf(c) < 0 ? [c].concat(l) : l).map(function(o){ return '<option' + (o === c ? ' selected' : '') + '>' + _esc(o) + '</option>'; }).join('') + '</select>'; };
  var txt = function(i, val, ph){ return '<input class="fi" id="' + i + '" maxlength="200" value="' + _esc(val || '') + '" placeholder="' + (ph || '') + '">'; };
  var F = '';
  if(ty === 'plan') F += ch('Sens', '<select class="fi" id="fxSens" onchange="fcCatPlan()"><option value="sortie"' + (v.sens === 'sortie' ? ' selected' : '') + '>Dépense à payer</option><option value="entree"' + (v.sens === 'entree' ? ' selected' : '') + '>Argent attendu</option></select>');
  if(ty === 'book') F += ch('Manuel', '<div class="s">' + _esc((((DB.books || []).find(function(b){ return b.id === x.bid; })) || {}).titre || '') + '</div>', 1);
  if(ty === 'pay') F += ch('Élève', '<div class="s bold">' + _esc(x.enom || '') + ' ' + _esc(x.cls || '') + '</div>', 1);
  if(ty !== 'book') F += ch(ty === 'pay' ? 'Période' : 'Libellé', txt('fxLib', v.lib, ty === 'dep' ? 'Ex. : facture d’électricité' : ty === 'rec' ? 'Ex. : cours particuliers de novembre' : ''), 1);
  if(ty === 'rec' || ty === 'dep' || ty === 'plan') F += ch('Catégorie', sel('fxCat', ty === 'rec' || (ty === 'plan' && v.sens === 'entree') ? FC_CAT_REC : FC_CAT_DEP, v.cat));
  F += ch('Montant (FCFA)', '<input class="fi" id="fxMnt" type="number" inputmode="numeric" min="1" value="' + _esc(String(v.mnt)) + '">');
  F += ch(ty === 'plan' ? 'Date prévue' : 'Date', '<input class="fi" id="fxDt" type="date" value="' + (v.d ? _fcIso(v.d) : '') + '">');
  if(ty === 'rec' || ty === 'pay') F += ch('Moyen', sel('fxMode', FC_MODES, x.mode || 'Espèces'));
  if(ty === 'pay') F += ch('État', sel('fxStat', ['Payé', 'En attente', 'Impayé'], x.stat));
  if(ty === 'plan') F += ch('Répétition', '<select class="fi" id="fxRep">' + Object.keys(FC_REP).map(function(k){ return '<option value="' + k + '"' + ((x.rep || 'non') === k ? ' selected' : '') + '>' + FC_REP[k] + '</option>'; }).join('') + '</select>');
  if(ty === 'rec') F += ch('Payé par', txt('fxNom', x.nom)) + ch('Téléphone', txt('fxTel', x.tel || pre.tel));
  F += ch('Note', txt('fxNote', x.note), 1);
  var T = { rec:'entrée', dep:'dépense', plan:'prévision', pay:'scolarité', book:'vente de manuel' }[ty];
  window._fcPlanEnCours = pre.plan || '';
  M(id ? 'Modifier : ' + T : (ty === 'plan' ? 'Planifier' : 'Ajouter une ' + T), id ? 'La modification est notée dans le Journal.' : '', '<div class="fg2">' + F + '</div>',
    (id && (ty !== 'pay' || isSA()) ? '<button class="btn br2" onclick="fcSupprimer(\'' + ty + '\',\'' + id + '\')">Supprimer</button>' : '') + '<button class="btn bo" onclick="cm()">Annuler</button><button class="btn bi" onclick="fcEnregistrer(\'' + ty + '\',\'' + (id || '') + '\')">Enregistrer</button>');
};
window.fcCatPlan = function(){ _ge('fxCat').innerHTML = (_ge('fxSens').value === 'entree' ? FC_CAT_REC : FC_CAT_DEP).map(function(o){ return '<option>' + _esc(o) + '</option>'; }).join(''); };
function _fcResume(ty, x){ return [x.lib || x.desc || x.mo || '', fmt(_fcN(x.mnt)), x.dt || x.date || 'sans date', x.stat || '', x.cat || ''].filter(Boolean).join(', '); }
window.fcEnregistrer = function(ty, id){
  var g = function(i){ return ((_ge(i) || {}).value || '').trim(); }, mnt = Math.round(+g('fxMnt')), d = _dFR(g('fxDt'));
  if(!(mnt > 0)) return toast('Indiquez un montant', 'warn');
  if(ty !== 'book' && ty !== 'pay' && !g('fxLib')) return toast('Indiquez un libellé', 'warn');
  if(!d && ty !== 'pay') return toast('Choisissez une date', 'warn');
  if(ty === 'pay' && g('fxStat') === 'Payé' && !d) return toast('Indiquez la date du paiement', 'warn');
  if(ty !== 'plan' && d && d > new Date() && !(ty === 'pay' && g('fxStat') !== 'Payé')) return toast('Cette date est à venir : utilisez Planifier', 'warn');
  var K = { rec:'recettes', dep:'depenses', plan:'finPlan', pay:'payments', book:'bookPurchases' }[ty], L = _fcListe(K), x = id ? L.find(function(q){ return _fcJs(q.id) === id; }) : { id:gid() };
  if(!x) return;
  var av = id ? _fcResume(ty, x) : '';
  x.mnt = mnt; x.note = g('fxNote');
  if(ty === 'rec'){ x.lib = g('fxLib'); x.cat = g('fxCat'); x.mode = g('fxMode'); x.nom = g('fxNom'); x.tel = g('fxTel'); x.dt = _dOut(d); }
  if(ty === 'dep'){ x.desc = g('fxLib'); x.cat = g('fxCat'); x.dt = _dOut(d); }
  if(ty === 'plan'){ x.sens = g('fxSens'); x.lib = g('fxLib'); x.cat = g('fxCat'); x.date = _fcIso(d); x.rep = g('fxRep'); }
  if(ty === 'book') x.date = _dOut(d);
  if(ty === 'pay'){
    if(x.stat === 'Payé' && g('fxStat') !== 'Payé') x.rouvert = true;
    x.mo = g('fxLib'); x.mode = g('fxMode'); x.stat = g('fxStat'); x.dt = d ? _dOut(d) : '';
    var s = _fcEleve(x.eid); if(s && x.stat === 'Payé') s.stat = 'Payé';
  }
  if(!id) L.push(x);
  var pl = window._fcPlanEnCours && _fcListe('finPlan').find(function(q){ return q.id === window._fcPlanEnCours; });
  if(pl && !id){ if(pl.rep && pl.rep !== 'non') pl.date = _fcSuivante(pl); else DB.finPlan = DB.finPlan.filter(function(q){ return q !== pl; }); }
  window._fcPlanEnCours = '';
  _fcTrace((id ? 'Modification' : 'Ajout') + ' : ' + { rec:'entrée', dep:'dépense', plan:'prévision', pay:'scolarité de ' + (x.enom || ''), book:'vente de manuel' }[ty], av, _fcResume(ty, x));
  _fcApres(pl && pl.rep && pl.rep !== 'non' ? '✓ Enregistré. Prochaine échéance : ' + _fcD(_dFR(pl.date)) : '✓ Enregistré');
};
window.fcSupprimer = function(ty, id){
  if(!confirm('Supprimer définitivement cette ligne ?\n\nUne trace reste dans le Journal.')) return;
  var K = { rec:'recettes', dep:'depenses', plan:'finPlan', pay:'payments', book:'bookPurchases' }[ty], x = _fcListe(K).find(function(q){ return _fcJs(q.id) === id; }); if(!x) return;
  DB[K] = DB[K].filter(function(q){ return q !== x; });
  if(ty === 'book'){ var b = (DB.books || []).find(function(q){ return q.id === x.bid; }); if(b){ b.vendu = Math.max(0, _fcN(b.vendu) - 1); b.stock = _fcN(b.stock) + 1; } }
  _fcTrace('Suppression : ' + (x.enom || x.lib || x.desc || 'vente de manuel'), _fcResume(ty, x), 'supprimé'); _fcApres('✓ Supprimé');
};

/* ── LE BILAN À IMPRIMER ─────────────────────────────────────────────────── */
window.fcBilan = function(k){
  if(!k){
    var o = '', a = new Date(); for(var i = 0; i < 12; i++){ var q = _fcMois(new Date(a.getFullYear(), a.getMonth() - i, 1)); o += '<option value="' + q + '">' + _fcMoisLib(q) + '</option>'; }
    return M('Bilan à imprimer', 'Entrées réellement reçues et dépenses du mois choisi.', '<div class="fg"><span class="fl">Mois</span><select class="fi" id="fcBm">' + o + '</select></div>', '<button class="btn bo" onclick="cm()">Annuler</button><button class="btn bi" onclick="var m=_ge(\'fcBm\').value;cm();fcBilan(m)">Imprimer</button>');
  }
  var E = _fcDuMois(_fcPaye(fcEntrees()), k), S = _fcDuMois(fcSorties(), k), e = _fcSomme(E), s = _fcSomme(S);
  printDoc('<div style="max-width:660px;margin:0 auto;font-family:Inter,sans-serif">' + docHeader('Bilan de ' + _fcMoisLib(k)) + '<div class="fc" style="padding:20px 26px">'
    + '<h3>Entrées : ' + fmt(e) + '</h3>' + _fcTableau(E, 'src', 'Canal') + '<h3 style="margin-top:22px">Dépenses : ' + fmt(s) + '</h3>' + (S.length ? _fcTableau(S, 'cat', 'Catégorie').replace('>Paiements<', '>Nombre<') : '<p>Aucune dépense enregistrée.</p>')
    + '<h2 style="margin-top:26px">Reste : ' + fmt(e - s) + '</h2><p style="font-size:12px;color:#555">Établi le ' + today() + (_FT.erreur ? '. Attention : paiements en ligne non lus, bilan incomplet.' : '. Frais de l’opérateur non déduits.') + '</p></div></div>', 'Bilan ' + _fcMoisLib(k));
};

/* ── LE BLOC ARGENT DE L'ACCUEIL ─────────────────────────────────────────── */
window.fcAccueil = function(){
  _fcStyle();
  var peindre = function(){
    if(!_ge('fcAccueil')) return;
    var c = _fcChiffres(), n = _fcNb();
    _si('fcAccueil', '<div class="fc"><div class="fc-kpi" style="margin-bottom:18px">'
      + _fcK('Reçu aujourd’hui', fmt(c.jour), c.nJour + ' paiement(s)', 'fin_entrees', c.jour ? 'fc-v' : '') + _fcK('Reçu ce mois-ci', fmt(c.in), _fcEcart(c.prec) || c.nIn + ' paiement(s)', 'fin_transactions', 'fc-v')
      + _fcK('Dépensé ce mois-ci', fmt(c.out), 'reste ' + fmt(c.in - c.out), 'autredep') + _fcK('Scolarité en retard', fmt(_fcSomme(c.retard)), c.retard.length + ' échéance(s)', 'fin_plan', c.retard.length ? 'fc-r' : '') + _fcK('Paiements à traiter', n, n ? 'décision attendue' : 'rien en attente', 'a_valider', n ? 'fc-r' : '') + '</div>'
      + (_FT.erreur ? '<div class="fc-msg">' + _esc(_FT.erreur) + '</div>' : '')
      + '<div class="fc-2"><div>' + _fcH('Six derniers mois', _fcLien('Ouvrir les finances', 'goTo(\'fin_transactions\')')) + _fcGraphe(c.E, c.S) + '</div><div>' + _fcH('Derniers paiements', _fcLien('Tout voir', 'goTo(\'fin_entrees\')')) + (c.E.slice(0, 4).map(_fcLigneCourte).join('') || '<div class="fc-vide">Aucun paiement enregistré.</div>') + '</div></div></div>');
  };
  peindre(); _fcLire().then(peindre);
};


window._ftErreur = function(j){
  var z = _ge('ftZone'); if(z) z.innerHTML = '<div class="ib ibr"><span>⚠️</span><span>' + _esc((j && j.error) || 'Le serveur n’a pas répondu.') + '</span></div>';
};
var _ftF = function(n){ return fmt(n || 0); };
var _ftDate = function(ts){ if(!ts) return '—'; var d = new Date(ts * 1000); return d.toLocaleDateString('fr-FR') + ' ' + d.toLocaleTimeString('fr-FR', { hour:'2-digit', minute:'2-digit' }); };

var _ftTuile = function(ico, v, l, n, c){
  return '<div class="card" style="margin:0;padding:14px"><div style="font-size:12.5px;color:var(--ink3)">' + ico + ' ' + l + '</div>'
    + '<div style="font-size:22px;font-weight:800;color:' + (c || 'var(--ink)') + ';margin-top:4px">' + v + '</div>'
    + (n ? '<div style="font-size:11.5px;color:var(--ink4);margin-top:2px">' + n + '</div>' : '') + '</div>';
};


/* CSV au point-virgule, avec BOM : il s'ouvre tel quel dans Excel en français. */
window._ftCsv = function(nom, entetes, lignes){
  var c = function(v){ v = String(v == null ? '' : v); return /[";\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
  var txt = '\ufeff' + [entetes].concat(lignes).map(function(l){ return l.map(c).join(';'); }).join('\r\n');
  var a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([txt], { type:'text/csv;charset=utf-8' }));
  a.download = nom; document.body.appendChild(a); a.click();
  setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 500);
};

/* ── 3. Versements de fin de mois ────────────────────────────────────── */
window._ftVersements = function(){
  var d = _FT.vers, z = _ge('ftZone'); if(!z || !d) return;
  var L = d.lignes || [];
  var h = '<div class="ib ibi mb12"><span>🗓️</span><span><b>Versements du mois — échéance le ' + new Date(d.echeance + 'T12:00:00').toLocaleDateString('fr-FR') + '.</b> '
    + 'Aucun fournisseur ne verse automatiquement. 1) Demandez le paiement de votre solde chez SkySMS / Nexah ; '
    + '2) envoyez à chaque personne cochée son montant par Mobile Money ; 3) cliquez « Marquer comme versés » : leur solde baisse et leur espace partenaire l’affiche. '
    + 'Seuil de versement : <b>' + _ftF(d.seuil) + '</b> (en dessous, le solde est reporté).</span></div>';
  h += '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin-bottom:14px">'
    + _ftTuile('💸', _ftF(d.aPayer), 'À verser ce mois', 'seuil atteint', '#B8860B')
    + _ftTuile('🧾', _ftF(d.total), 'Total des soldes dus', L.length + ' bénéficiaire(s)')
    + _ftTuile('☑️', '<span id="ftSel">0 F</span>', 'Sélection', 'ce que vous allez marquer versé') + '</div>';
  h += '<div class="card"><div class="tw"><table style="font-size:13px"><thead><tr><th><input type="checkbox" onchange="document.querySelectorAll(\'.ftChk\').forEach(function(c){c.checked=this.checked}.bind(this));_ftSel()"></th>'
    + '<th>Bénéficiaire</th><th>Code</th><th>Mobile Money</th><th style="text-align:right">Gagné</th><th style="text-align:right">Déjà versé</th><th style="text-align:right">À verser</th></tr></thead><tbody>'
    + (L.length ? L.map(function(l, i){
        var coche = l.seuilAtteint && l.tel && !l.enCours;
        return '<tr' + (l.seuilAtteint ? '' : ' style="opacity:.6"') + '><td><input type="checkbox" class="ftChk" data-i="' + i + '"' + (coche ? ' checked' : '') + (l.enCours ? ' disabled' : '') + ' onchange="_ftSel()"></td>'
          + '<td><b>' + _esc(l.nom) + '</b>' + (l.partenaire ? ' <span class="xs2" style="color:#B8860B">enseignant-partenaire</span>' : '')
          + (l.seuilAtteint ? '' : '<div class="xs2 mut">sous le seuil : reporté</div>') + (l.blocage && !l.tel ? '<div class="xs2" style="color:#B91C1C">' + _esc(l.blocage) + '</div>' : '') + '</td>'
          + '<td style="font-family:monospace">' + _esc(l.code) + '</td>'
          + '<td>' + (l.tel ? '<span style="font-family:monospace">' + _esc(l.tel) + '</span><div class="xs2 mut">' + _esc(l.operateur) + '</div>' : '<span style="color:#B91C1C">aucun numéro</span>') + '</td>'
          + '<td style="text-align:right">' + _ftF(l.gagne) + '</td><td style="text-align:right">' + _ftF(l.verse) + '</td>'
          + '<td style="text-align:right"><input class="fi ftMt" data-i="' + i + '" type="number" min="1" max="' + l.solde + '" value="' + l.solde + '" style="width:110px;text-align:right" oninput="_ftSel()"></td></tr>';
      }).join('') : '<tr><td colspan="7" style="text-align:center;padding:18px;color:var(--ink3)">Aucun solde à verser.</td></tr>')
    + '</tbody></table></div>'
    + '<div class="fl2 g8 fw fic mt12"><input class="fi" id="ftNote" placeholder="Référence ou note (ex. versements octobre 2026)" style="flex:1;min-width:220px">'
    + '<button class="btn bo" onclick="_ftVersExport()">⬇ Liste à payer (CSV)</button>'
    + '<button class="btn bi" onclick="_ftVersMarquer()">✓ Marquer comme versés</button></div></div>';
  z.innerHTML = h;
  _ftSel();
};
window._ftSelection = function(){
  var L = (_FT.vers || {}).lignes || [], out = [];
  document.querySelectorAll('.ftChk').forEach(function(c){
    if(!c.checked) return;
    var i = +c.dataset.i, mt = document.querySelector('.ftMt[data-i="' + i + '"]');
    var m = Math.min(L[i].solde, Math.max(0, parseInt(mt && mt.value, 10) || 0));
    if(m > 0) out.push({ l:L[i], montant:m });
  });
  return out;
};
window._ftSel = function(){ var e = _ge('ftSel'); if(e) e.textContent = _ftF(_ftSelection().reduce(function(s, x){ return s + x.montant; }, 0)); };
window._ftVersExport = function(){
  var s = _ftSelection(); if(!s.length){ toast('Cochez au moins une ligne', 'warn'); return; }
  _ftCsv('versements_' + (_FT.vers.mois || '') + '.csv', ['Bénéficiaire','Code','Numéro','Opérateur','Montant (F)'],
    s.map(function(x){ return [x.l.nom, x.l.code, x.l.tel, x.l.operateur, x.montant]; }));
};
window._ftVersMarquer = function(){
  var s = _ftSelection(); if(!s.length){ toast('Cochez au moins une ligne', 'warn'); return; }
  var tot = s.reduce(function(a, x){ return a + x.montant; }, 0);
  if(!confirm('Confirmer que vous avez ENVOYÉ ces ' + s.length + ' versement(s), pour ' + fmt(tot) + ' au total ?\n\nLeur solde baissera d’autant. Ne cochez que ce qui est réellement parti.')) return;
  var note = (_ge('ftNote') || {}).value || ('Versement de fin de mois ' + (_FT.vers.mois || ''));
  _codeAmiApi('versements_mois', { admin:true, body:{ lignes:s.map(function(x){ return { benef:x.l.benef, montant:x.montant, note:note }; }) } }).then(function(j){
    if(!j || !j.ok){ toast((j && j.error) || 'Refusé', 'err'); return; }
    var ko = (j.resultats || []).filter(function(r){ return !r.ok; });
    toast(ko.length ? (ko.length + ' ligne(s) refusée(s) : ' + ko.map(function(r){ return r.error; }).join(' · ')) : '✓ ' + s.length + ' versement(s) enregistré(s)', ko.length ? 'warn' : 'ok');
    _ftCharger();
  });
};

/* ── 4. Journal ──────────────────────────────────────────────────────── */
window._ftJournal = function(){
  var d = _FT.journal, z = _ge('fcSrvJ'); if(!z || !d) return;
  var q = (_FT.jq || '').toLowerCase(), ty = _FT.jt || '';
  var L = (d.lignes || []).filter(function(l){ return (!ty || l.type === ty) && (!q || l.texte.toLowerCase().indexOf(q) >= 0); });
  var types = d.types || {};
  var h = '<div class="card"><div class="fl2 g8 fw fic"><input class="fi" style="flex:1;min-width:220px" placeholder="Filtrer : référence, numéro, type…" value="' + _esc(_FT.jq || '') + '" oninput="_FT.jq=this.value;clearTimeout(window._ftT);window._ftT=setTimeout(_ftJournal,250)">'
    + '<select class="fi" style="width:auto" onchange="_FT.jt=this.value;_ftJournal()"><option value="">Tous les événements</option>'
    + Object.keys(types).map(function(k){ return '<option value="' + _esc(k) + '"' + (ty === k ? ' selected' : '') + '>' + _esc(k) + ' (' + types[k] + ')</option>'; }).join('') + '</select></div>'
    + '<div class="s mt8">' + L.length + ' ligne(s) — journaux des paiements et des commissions écrits par le serveur.</div></div>';
  h += '<div class="card"><div class="tw" style="max-height:66vh;overflow:auto"><table style="font-size:12px"><thead><tr style="position:sticky;top:0;background:var(--card,#fff)"><th>Quand</th><th>Journal</th><th>Événement</th><th>Détail</th></tr></thead><tbody>'
    + (L.length ? L.map(function(l){
        var err = /ERR|KO|REJECT|REFUS|ECHEC|MISMATCH|UNKNOWN/.test(l.type);
        return '<tr><td style="white-space:nowrap">' + _ftDate(l.t) + '</td><td>' + _esc(l.source) + '</td>'
          + '<td><span style="font-family:monospace;font-size:11px;color:' + (err ? '#B91C1C' : 'var(--ink)') + '">' + _esc(l.type || '—') + '</span></td>'
          + '<td style="font-family:monospace;font-size:11px;word-break:break-all">' + _esc(l.texte.replace(/^\S+\s/, '')) + '</td></tr>';
      }).join('') : '<tr><td colspan="4" style="text-align:center;padding:18px;color:var(--ink3)">Rien à afficher.</td></tr>')
    + '</tbody></table></div></div>';
  z.innerHTML = h;
};
