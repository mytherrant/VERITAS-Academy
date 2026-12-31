/* VÉRITAS — catalogue des jeux éducatifs (chargé à la demande).
   47 Ko, ouvert uniquement depuis la page Jeux & Œuvres. Le module REMPLIT
   le tableau déjà déclaré dans app.js (push) au lieu de le remplacer : les
   44 points de lecture du code restent inchangés. */
/* 12/11/2026 : TOUS les jeux intégrés sont gratuits (« pour mieux captiver et
   attirer les apprenants », Jacques) : Conjugaison, Figures de rhétorique et les
   quiz Physique, Géographie, Maths, SVT ne l'étaient pas. */
Array.prototype.push.apply(window.JEUX_CATALOGUE, [
  {id:"j1",titre:"Calcul Mental",emoji:"🔢",matiere:"Maths",niveau:"6eme-3eme",
   desc:"Additions, soustractions, multiplications et divisions chronometrees",gratuit:true,
   action:"lancerCalculMental"},
  {id:"j2",titre:"Devinette Personnages",emoji:"🧩",matiere:"Histoire-Geo",niveau:"3eme-Tle",
   desc:"Retrouvez les grands personnages de l'histoire africaine et mondiale",gratuit:true,
   action:"lancerDevinette"},
  {id:"j3",titre:"Orthographe Challenge",emoji:"✍️",matiere:"Francais",niveau:"6eme-3eme",
   desc:"Ecrivez correctement les mots difficiles du programme camerounais",gratuit:true,
   action:"lancerOrthographe"},
  {id:"j4",titre:"Geographie Cameroun",emoji:"🗺️",matiere:"Geographie",niveau:"5eme-3eme",
   desc:"Situez les regions, villes et fleuves du Cameroun sur la carte",gratuit:true,
   action:"lancerCarteGeo"},
  {id:"j5",titre:"Conjugaison Express",emoji:"📝",matiere:"Francais",niveau:"6eme-Tle",
   desc:"Conjuguez rapidement les verbes irreguliers et les temps composes",gratuit:true,
   action:"lancerConjugaison"},
  {id:"j6",titre:"Figures de Rhetorique",emoji:"📖",matiere:"Litterature",niveau:"3eme-1ere",
   desc:"Identifiez metaphores, allegories et autres figures de style",gratuit:true,
   action:"lancerFigures"},
  {id:"j7",titre:"Tableau Periodique",emoji:"⚗️",matiere:"Physique-Chimie",niveau:"3eme-2nde",
   desc:"Retrouvez les elements chimiques par leur symbole et numero atomique",gratuit:true,
   action:"lancerTableauPeriodique"},
  {id:"j8",titre:"Mots Caches Scientifiques",emoji:"🔬",matiere:"SVT",niveau:"4eme-1ere",
   desc:"Retrouvez les termes scientifiques caches dans la grille",gratuit:true,
   action:"lancerMotsCaches"},
  // ── OEUVRES LITTERAIRES 3ème ──
  {id:"j_3e_enfant_noir_qcm",titre:"L'Enfant Noir — Quiz 3ème",emoji:"📚",matiere:"Litterature",niveau:"3eme",
   desc:"QCM sur l'œuvre de Camara Laye au programme de 3ème",gratuit:true,type:"qcm",action:"lancerJLitL3e_enfant_noir",
   questions:[
    {q:"Qui est l'auteur de 'L'Enfant Noir' ?",opts:["Mongo Beti","Ferdinand Oyono","Camara Laye","Sembène Ousmane"],ans:2,exp:"Camara Laye (1928-1980), auteur guinéen. Roman autobiographique publié en 1953."},
    {q:"Dans quelle ville de Guinée est né le narrateur de 'L'Enfant Noir' ?",opts:["Conakry","Kouroussa","Kankan","Kindia"],ans:1,exp:"Le narrateur est né à Kouroussa, ville de Haute-Guinée."},
    {q:"Quel est le métier du père dans 'L'Enfant Noir' ?",opts:["Cultivateur","Forgeron","Pêcheur","Enseignant"],ans:1,exp:"Le père est forgeron et travaille l'or. Il a un don mystique lié à son totem : un serpent noir."},
    {q:"Quel animal symbolise le don mystique du père ?",opts:["Le lion","Le serpent noir","L'aigle","Le crocodile"],ans:1,exp:"Un petit serpent noir se glisse dans l'atelier du père — c'est son génie protecteur."},
    {q:"Où le narrateur est-il envoyé pour poursuivre ses études ?",opts:["Abidjan","Dakar","Paris","Conakry"],ans:2,exp:"Le roman se termine par le départ du narrateur pour Paris, symbole du déchirement culturel."},
    {q:"Quel thème central traverse 'L'Enfant Noir' ?",opts:["La guerre coloniale","Le conflit tradition/modernité","L'amour romantique","La révolte politique"],ans:1,exp:"Le roman explore la tension entre les traditions africaines et l'éducation occidentale imposée par la colonisation."},
    {q:"Quel est le prénom du narrateur ?",opts:["Kofi","Laye","Amadou","Toundi"],ans:1,exp:"Le narrateur se prénomme Laye, comme l'auteur lui-même — confirmant le caractère autobiographique."},
    {q:"Comment s'appelle l'ami d'enfance du narrateur ?",opts:["Kouyaté","Fanta","Check","Sidafa"],ans:3,exp:"Sidafa est le meilleur ami de Laye, avec qui il partage les jeux et les aventures du village."},
   ]},
  {id:"j_3e_enfant_noir_pendu",titre:"L'Enfant Noir — Pendu",emoji:"✏️",matiere:"Litterature",niveau:"3eme",
   desc:"Retrouvez les mots-clés de l'œuvre de Camara Laye",gratuit:true,type:"pendu",action:"lancerJLitP3e_enfant_noir",
   questions:[
    {mot:"KOUROUSSA",ind:"Ville natale du narrateur en Guinée"},
    {mot:"FORGERON",ind:"Métier du père dans l'œuvre"},
    {mot:"TOTEM",ind:"Animal spirituel protecteur"},
    {mot:"GUINEE",ind:"Pays d'origine de Camara Laye"},
    {mot:"AUTOBIOGRAPHIQUE",ind:"Genre de ce roman"},
    {mot:"TRADITION",ind:"Valeur défendue face à la modernité"},
    {mot:"PARIS",ind:"Destination finale du narrateur"},
   ]},
  {id:"j_3e_vieux_negre_qcm",titre:"Le Vieux Nègre et la Médaille — Quiz Tle",emoji:"🏅",matiere:"Litterature",niveau:"Terminale",
   desc:"QCM sur l'œuvre de Ferdinand Oyono",gratuit:true,type:"qcm",action:"lancerJLitL3e_vieux_negre",
   questions:[
    {q:"Qui est l'auteur du 'Vieux Nègre et la Médaille' ?",opts:["Camara Laye","Mongo Beti","Ferdinand Oyono","Cheikh Hamidou Kane"],ans:2,exp:"Ferdinand Oyono (1929-2010), écrivain camerounais né à Ebolowa. Roman publié en 1956, satire du colonialisme."},
    {q:"Quel est le nom du personnage principal ?",opts:["Toundi","Meka","Medza","Samba Diallo"],ans:1,exp:"Meka est le vieux paysan catholique du village de Doum, personnage central dont la naïveté révèle le cynisme colonial."},
    {q:"Pourquoi Meka reçoit-il une médaille ?",opts:["Pour ses exploits militaires","Pour avoir donné ses fils à la guerre et ses terres aux missionnaires","Pour être le chef du village","Pour son travail à l'administration"],ans:1,exp:"Meka a perdu ses deux fils à la guerre et cédé ses terres aux missionnaires — des sacrifices colossaux que la médaille coloniale compense dérisoi­rement."},
    {q:"Comment s'appelle la femme de Meka ?",opts:["Mami Titi","Amalia","Kelara","Doumba"],ans:2,exp:"Kelara est la femme aimante et fidèle de Meka, qui partage ses espoirs et leur désillusion commune après la cérémonie."},
    {q:"Dans quel village vivent Meka et sa femme ?",opts:["Ebolowa","Tanga","Doum","Mbalmayo"],ans:2,exp:"Meka habite le village de Doum, communauté rurale camerounaise dont la vie simple contraste avec l'absurdité du pouvoir colonial."},
    {q:"Qui est Mami Titi dans le roman ?",opts:["La femme du gouverneur","La fille de Meka","Une distillatrice d'arki du village","La cuisinière de l'administration coloniale"],ans:2,exp:"Mami Titi est une femme de Doum qui distille l'arki (eau-de-vie locale) — figure pittoresque et vivante de la communauté africaine."},
    {q:"Quelle mésaventure Meka vit-il la nuit de la remise de médaille ?",opts:["Il est félicité par le gouverneur","Il est arrêté et mis en prison par erreur","Il perd sa médaille dans la foule","Il rencontre le roi de France"],ans:1,exp:"Meka est arrêté par erreur par la police coloniale et passe la nuit en prison — cruelle ironie du sort pour celui qu'on vient de décorer."},
    {q:"Quelle est la tonalité dominante de ce roman ?",opts:["Tragique et épique","Ironique et satirique","Romantique et lyrique","Didactique et moralisatrice"],ans:1,exp:"Oyono use d'une ironie mordante pour critiquer l'administration coloniale et dénoncer l'hypocrisie de ses valeurs affichées."},
    {q:"Que symbolise la médaille dans le roman ?",opts:["La gloire africaine","La duperie et l'humiliation coloniale","Une récompense méritée","Le progrès social"],ans:1,exp:"La médaille symbolise le mensonge colonial : elle ne compense ni les sacrifices de Meka, ni la perte de ses fils et de ses terres."},
   ]},
  {id:"j_3e_vf_lit",titre:"Littérature 3ème — Vrai / Faux",emoji:"✅",matiere:"Litterature",niveau:"3eme",
   desc:"Vrai ou Faux sur les œuvres au programme de 3ème",gratuit:true,type:"vf",action:"lancerJLitVF3e",
   questions:[
    {q:"Camara Laye est un auteur camerounais.",opts:["Vrai","Faux"],ans:1,exp:"Faux. Camara Laye est guinéen, né à Kouroussa en 1928."},
    {q:"Dans 'L'Enfant Noir', le père du narrateur est forgeron.",opts:["Vrai","Faux"],ans:0,exp:"Vrai. Il travaille l'or et possède un don mystique symbolisé par le serpent noir."},
    {q:"'Le Vieux Nègre et la Médaille' est une œuvre de Mongo Beti.",opts:["Vrai","Faux"],ans:1,exp:"Faux. C'est Ferdinand Oyono qui est l'auteur (1956)."},
    {q:"'Mission Terminée' est l'œuvre de Mongo Beti.",opts:["Vrai","Faux"],ans:0,exp:"Vrai. Mongo Beti (Alexandre Biyidi) a publié 'Mission Terminée' en 1957."},
    {q:"Le narrateur de 'L'Enfant Noir' finit par rester en Guinée.",opts:["Vrai","Faux"],ans:1,exp:"Faux. Il part pour Paris poursuivre ses études, illustrant le déracinement culturel."},
   ]},
  // ── OEUVRES LITTERAIRES 1ère ──
  {id:"j_1e_antigone_qcm",titre:"Antigone (Anouilh) — Quiz 1ère",emoji:"🎭",matiere:"Litterature",niveau:"1ere",
   desc:"QCM sur Antigone de Jean Anouilh au programme de 1ère",gratuit:true,type:"qcm",action:"lancerJLitL1e_antigone",
   questions:[
    {q:"Qui est l'auteur de la pièce 'Antigone' au programme de 1ère ?",opts:["Sophocle","Jean Anouilh","Albert Camus","Jean Racine"],ans:1,exp:"Jean Anouilh (1910-1987) adapte le mythe grec de Sophocle dans une version moderne, créée en 1944 sous l'Occupation."},
    {q:"Contre quel décret Antigone se révolte-t-elle ?",opts:["L'interdiction du mariage","L'interdiction d'enterrer son frère Polynice","L'ordre de quitter Thèbes","La condamnation à mort de Créon"],ans:1,exp:"Créon interdit d'enterrer Polynice, considéré comme traître. Antigone transgresse ce décret par devoir filial et religieux."},
    {q:"Qui est Créon dans la pièce ?",opts:["Le père d'Antigone","L'amant d'Antigone","Le roi de Thèbes et oncle d'Antigone","Le frère d'Antigone"],ans:2,exp:"Créon est le roi de Thèbes, oncle d'Antigone. Il incarne le réalisme politique face à l'idéalisme d'Antigone."},
    {q:"Quel est le fiancé d'Antigone ?",opts:["Étéocle","Polynice","Hémon","Tirésias"],ans:2,exp:"Hémon, fils de Créon, est le fiancé d'Antigone. Il se suicidera après sa mort."},
    {q:"Comment Antigone meurt-elle ?",opts:["Décapitée","Empoisonnée","Emmurée vivante","Noyée"],ans:2,exp:"Créon la condamne à être emmurée vivante dans une caverne. Elle se suicide avant."},
    {q:"Quel thème oppose Antigone à Créon ?",opts:["La guerre et la paix","La loi divine vs la loi des hommes","L'amour et la haine","La richesse et la pauvreté"],ans:1,exp:"Antigone représente la loi divine (les dieux exigent l'enterrement) face à Créon et la raison d'État."},
    {q:"En quelle année Jean Anouilh crée-t-il sa version d'Antigone ?",opts:["1938","1944","1950","1962"],ans:1,exp:"Créée en 1944, sous l'Occupation allemande, la pièce résonne comme une allégorie de la résistance."},
   ]},
  {id:"j_1e_bouts_de_bois_qcm",titre:"Les Bouts de Bois de Dieu — Quiz 1ère",emoji:"🚂",matiere:"Litterature",niveau:"1ere",
   desc:"QCM sur l'œuvre de Sembène Ousmane",gratuit:true,type:"qcm",action:"lancerJLitL1e_bouts_bois",
   questions:[
    {q:"Qui a écrit 'Les Bouts de Bois de Dieu' ?",opts:["Mongo Beti","Ferdinand Oyono","Camara Laye","Sembène Ousmane"],ans:3,exp:"Sembène Ousmane (1923-2007), écrivain et cinéaste sénégalais. Roman publié en 1960."},
    {q:"Quel événement historique est au cœur du roman ?",opts:["La Première Guerre mondiale","La grève du chemin de fer Dakar-Niger (1947-1948)","L'indépendance du Sénégal","La Seconde Guerre mondiale"],ans:1,exp:"Le roman s'inspire de la grande grève des cheminots africains (oct. 1947 - mars 1948) sur la ligne Dakar-Niger."},
    {q:"Quel est le thème dominant du roman ?",opts:["L'amour romantique","La lutte collective ouvrière contre le colonialisme","La tradition africaine","La vie scolaire"],ans:1,exp:"La solidarité et la lutte collective face à l'exploitation coloniale : les travailleurs africains réclament l'égalité des droits."},
    {q:"Quel rôle jouent les femmes dans ce roman ?",opts:["Elles restent passives","Elles trahissent la grève","Elles sont actrices essentielles de la résistance","Elles sont absentes"],ans:2,exp:"Les femmes (Penda, Ramatoulaye, N'Deye Touti) jouent un rôle moteur : marche des femmes de Thiès à Dakar."},
    {q:"D'où vient le titre 'Les Bouts de Bois de Dieu' ?",opts:["D'une expression française","D'un proverbe wolof désignant les hommes","Du nom d'une locomotive","D'un conte peul"],ans:1,exp:"Expression wolof : 'les bouts de bois de Dieu' = les hommes, créés par Dieu, égaux en dignité."},
   ]},
  {id:"j_1e_vf_lit",titre:"Littérature 1ère — Vrai / Faux",emoji:"✅",matiere:"Litterature",niveau:"1ere",
   desc:"Vrai ou Faux sur les œuvres au programme de 1ère",gratuit:true,type:"vf",action:"lancerJLitVF1e",
   questions:[
    {q:"Jean Anouilh a écrit 'Antigone' en s'inspirant de Sophocle.",opts:["Vrai","Faux"],ans:0,exp:"Vrai. Anouilh reprend le mythe grec de Sophocle et le modernise (1944)."},
    {q:"'Les Bouts de Bois de Dieu' raconte la grève des enseignants.",opts:["Vrai","Faux"],ans:1,exp:"Faux. C'est la grève des cheminots sur la ligne Dakar-Niger (1947-1948)."},
    {q:"Dans Antigone, Hémon est le frère d'Antigone.",opts:["Vrai","Faux"],ans:1,exp:"Faux. Hémon est son fiancé, fils du roi Créon."},
    {q:"Sembène Ousmane est également cinéaste.",opts:["Vrai","Faux"],ans:0,exp:"Vrai. Il est considéré comme le père du cinéma africain."},
    {q:"Créon laisse finalement Antigone en vie.",opts:["Vrai","Faux"],ans:1,exp:"Faux. Créon la condamne à être emmurée vivante. Elle se suicide avant l'exécution."},
   ]},
  {id:"j_1e_antigone_trous",titre:"Antigone — Texte à trous",emoji:"✍️",matiere:"Litterature",niveau:"1ere",
   desc:"Complétez les phrases sur Antigone d'Anouilh",gratuit:true,type:"trous",action:"lancerJLitT1e_antigone",
   questions:[
    {q:"L'auteur de la pièce 'Antigone' adaptée en 1944 est Jean ___.",ans:"Anouilh",exp:"Jean Anouilh, dramaturge français (1910-1987)."},
    {q:"Antigone transgresse le décret de ___ en enterrant son frère.",ans:"Créon",exp:"Créon est le roi de Thèbes qui a interdit d'enterrer Polynice."},
    {q:"Le fiancé d'Antigone s'appelle ___.",ans:"Hémon",exp:"Hémon, fils de Créon, se suicide après la mort d'Antigone."},
    {q:"Antigone est condamnée à être ___ vivante.",ans:"emmurée",exp:"Elle sera emmurée dans une caverne — peine qu'elle devance en se suicidant."},
    {q:"La pièce d'Anouilh oppose la loi ___ à la loi des hommes.",ans:"divine",exp:"Antigone revendique une loi supérieure, divine et naturelle, contre la loi politique de Créon."},
   ]},
  // ── OEUVRES LITTERAIRES Terminale ──
  {id:"j_tle_huis_clos_qcm",titre:"Huis Clos (Sartre) — Quiz Tle",emoji:"🔐",matiere:"Litterature",niveau:"Terminale",
   desc:"QCM sur Huis Clos de Jean-Paul Sartre",gratuit:true,type:"qcm",action:"lancerJLitLTle_huis_clos",
   questions:[
    {q:"Qui est l'auteur de 'Huis Clos' ?",opts:["Albert Camus","Jean Anouilh","Jean-Paul Sartre","Simone de Beauvoir"],ans:2,exp:"Jean-Paul Sartre (1905-1980), philosophe existentialiste et dramaturge français. Pièce créée en 1944."},
    {q:"Quelle est la célèbre formule de 'Huis Clos' ?",opts:["'Je pense donc je suis'","'L'enfer, c'est les Autres'","'L'existence précède l'essence'","'Dieu est mort'"],ans:1,exp:"'L'enfer, c'est les Autres' : les personnages se torturent mutuellement pour l'éternité."},
    {q:"Combien de personnages principaux y a-t-il dans 'Huis Clos' ?",opts:["2","3","4","5"],ans:1,exp:"Trois personnages : Garcin, Inès et Estelle, enfermés dans un salon d'hôtel — leur enfer."},
    {q:"Qu'est-ce que le lieu de 'Huis Clos' représente ?",opts:["Une prison ordinaire","Un hôpital psychiatrique","L'enfer sous forme d'un salon d'hôtel","Le paradis"],ans:2,exp:"L'enfer est représenté comme un salon bourgeois banal — ni flammes ni torture physique, seulement la présence des autres."},
    {q:"Quel courant philosophique 'Huis Clos' illustre-t-il ?",opts:["Le structuralisme","L'existentialisme","Le marxisme","Le surréalisme"],ans:1,exp:"L'existentialisme sartrien : l'existence précède l'essence, l'homme est condamné à être libre et défini par ses actes."},
    {q:"Pourquoi les personnages ne peuvent-ils pas dormir ?",opts:["La lumière ne s'éteint jamais","Ils ont peur","Le bruit les empêche","La pièce est trop froide"],ans:0,exp:"La lumière électrique est constamment allumée — pas de sommeil, pas de répit, pas de fuite dans l'inconscience."},
   ]},
  {id:"j_tle_bouts_bois_qcm",titre:"Les Bouts de Bois de Dieu — Quiz Tle",emoji:"✊",matiere:"Litterature",niveau:"Terminale",
   desc:"Quiz approfondi sur Sembène Ousmane pour la Terminale",gratuit:true,type:"qcm",action:"lancerJLitLTle_bouts_bois",
   questions:[
    {q:"Quelle ville est le point de départ de la marche des femmes ?",opts:["Dakar","Saint-Louis","Thiès","Bamako"],ans:2,exp:"Les femmes partent de Thiès pour rejoindre Dakar à pied, symbole de résistance collective."},
    {q:"Qui est Penda dans le roman ?",opts:["La femme du chef syndicaliste","Une femme courageuse qui mène la marche","La secrétaire de l'administration","Une institutrice"],ans:1,exp:"Penda est une figure féminine centrale : rebelle, forte, elle dirige la marche des femmes de Thiès à Dakar."},
    {q:"Que signifie l'expression wolof 'Bouts de Bois de Dieu' ?",opts:["Les locomotives","Les rails du chemin de fer","Les êtres humains, créés égaux par Dieu","Les bâtons des policiers"],ans:2,exp:"Proverbe wolof : tous les hommes sont des 'bouts de bois de Dieu' — égaux en dignité devant le Créateur."},
    {q:"Quel personnage représente la jeunesse tiraillée entre tradition et modernité ?",opts:["Bakayoko","N'Deye Touti","Ramatoulaye","Lahbib"],ans:1,exp:"N'Deye Touti est instruite, admiratrice de la culture française, mais finit par rejoindre la lutte collective."},
    {q:"Comment se termine la grève ?",opts:["Par un échec total","Par une victoire partielle des grévistes","Par l'arrestation de tous les leaders","Par une répression militaire définitive"],ans:1,exp:"Les cheminots obtiennent des avancées (alignement des salaires) — victoire symbolique qui préfigure l'indépendance."},
   ]},
  {id:"j_tle_ville_cruelle_qcm",titre:"Ville Cruelle (Mongo Beti) — Quiz 3ème",emoji:"🌆",matiere:"Litterature",niveau:"3eme",
   desc:"QCM sur Ville Cruelle de Mongo Beti au programme Terminale",gratuit:true,type:"qcm",action:"lancerJLitLTle_ville_cruelle",
   questions:[
    {q:"Quel est le vrai nom de Mongo Beti ?",opts:["Ferdinand Oyono","Alexandre Biyidi-Awala","Rene Philombe","Patrice Ndedi Penda"],ans:1,exp:"Alexandre Biyidi-Awala, né à Mbalmayo (Cameroun) en 1932. Mongo Beti est son pseudonyme littéraire."},
    {q:"De quel pays est originaire Mongo Beti ?",opts:["Sénégal","Guinée","Cameroun","Congo"],ans:2,exp:"Mongo Beti est camerounais. Il est considéré comme l'un des pères de la littérature africaine francophone."},
    {q:"Quel est le thème central de 'Ville Cruelle' ?",opts:["L'amour impossible","L'exploitation coloniale et la corruption","La tradition orale africaine","La guerre de libération"],ans:1,exp:"Le roman dénonce l'exploitation économique coloniale, la corruption et la violence de la ville africaine colonisée."},
    {q:"Quel est le nom du personnage principal de 'Ville Cruelle' ?",opts:["Meka","Banda","Laye","Medza"],ans:1,exp:"Banda est un jeune paysan camerounais qui affronte la brutalité du système colonial pour vendre son cacao."},
    {q:"'Ville Cruelle' a d'abord été publié sous quel pseudonyme ?",opts:["Mongo Beti","Eza Boto","Alexandre Biyidi","Ferdinand Oyono"],ans:1,exp:"Publié en 1954 sous le pseudonyme 'Eza Boto' avant que Mongo Beti ne soit définitivement adopté."},
   ]},
  {id:"j_tle_vf_lit",titre:"Littérature Terminale — Vrai / Faux",emoji:"✅",matiere:"Litterature",niveau:"Terminale",
   desc:"Vrai ou Faux sur les œuvres littéraires au programme de Terminale",gratuit:true,type:"vf",action:"lancerJLitVFTle",
   questions:[
    {q:"'Huis Clos' de Sartre illustre le courant existentialiste.",opts:["Vrai","Faux"],ans:0,exp:"Vrai. La formule 'L'enfer, c'est les Autres' résume la vision existentialiste sartriennes de la liberté et de l'altérité."},
    {q:"Mongo Beti est sénégalais.",opts:["Vrai","Faux"],ans:1,exp:"Faux. Mongo Beti (Alexandre Biyidi) est camerounais, né à Mbalmayo en 1932."},
    {q:"Dans 'Huis Clos', les personnages peuvent dormir pour s'échapper.",opts:["Vrai","Faux"],ans:1,exp:"Faux. La lumière reste allumée en permanence — aucun répit possible."},
    {q:"'Ville Cruelle' dénonce l'exploitation coloniale au Cameroun.",opts:["Vrai","Faux"],ans:0,exp:"Vrai. Banda, le héros, subit la violence économique et morale du système colonial dans la ville."},
    {q:"Sembène Ousmane est à la fois romancier et cinéaste.",opts:["Vrai","Faux"],ans:0,exp:"Vrai. Il est le père du cinéma africain, auteur de films comme 'Xala' et 'Mandabi'."},
   ]},
  {id:"j_tle_lit_trous",titre:"Littérature Terminale — Texte à trous",emoji:"✍️",matiere:"Litterature",niveau:"Terminale",
   desc:"Complétez les phrases sur les œuvres de Terminale",gratuit:true,type:"trous",action:"lancerJLitTTle",
   questions:[
    {q:"L'auteur de 'Huis Clos' est Jean-Paul ___.",ans:"Sartre",exp:"Sartre (1905-1980), philosophe et dramaturge existentialiste."},
    {q:"La célèbre formule de Huis Clos est : 'L'enfer, c'est les ___'.",ans:"Autres",exp:"Cette formule résume l'idée que le regard des autres nous objectifie et nous emprisonne."},
    {q:"Le personnage principal de 'Ville Cruelle' se nomme ___.",ans:"Banda",exp:"Banda est un jeune paysan qui tente de vendre son cacao dans la ville coloniale."},
    {q:"'Les Bouts de Bois de Dieu' est une expression ___ qui signifie 'les hommes'.",ans:"wolof",exp:"Proverbe wolof : tous les êtres humains sont des 'bouts de bois de Dieu', égaux en dignité."},
    {q:"Mongo Beti a d'abord publié sous le pseudonyme Eza ___.",ans:"Boto",exp:"'Ville Cruelle' fut publié en 1954 sous 'Eza Boto', avant l'adoption définitive de 'Mongo Beti'."},
   ]},
  // ══════════════════════════════════════════════════════════════
  // ── NOUVEAUX JEUX v1.0 ── (Mathématiques, Sciences, Langues, Histoire du Cameroun)
  // ══════════════════════════════════════════════════════════════
  {id:"j_verbes_ang",titre:"Verbes Irréguliers Anglais",emoji:"🇬🇧",matiere:"Anglais",niveau:"6eme-Tle",
   desc:"Trouvez le prétérit et le participe passé des verbes irréguliers fréquents",gratuit:true,type:"qcm",action:"lancerJVerbesAng",
   questions:[
    {q:"Prétérit et participe passé de 'to be' ?",opts:["was/were - been","is - is","were - been","am - being"],ans:0,exp:"was/were (prétérit selon sujet) — been (participe passé). Ex: I was, you were, I have been."},
    {q:"Prétérit et participe passé de 'to go' ?",opts:["goed - goed","went - gone","gone - went","goes - going"],ans:1,exp:"went (prétérit irrégulier) — gone (participe passé). Ex: I went yesterday, I have gone home."},
    {q:"Prétérit de 'to buy' ?",opts:["buyed","bought","buied","bougt"],ans:1,exp:"bought. Se prononce /bɔːt/. Même forme au participe passé."},
    {q:"Participe passé de 'to write' ?",opts:["writed","wrote","written","writing"],ans:2,exp:"written. Prétérit = wrote, participe passé = written. Ex: I have written a letter."},
    {q:"Prétérit de 'to eat' ?",opts:["eated","ate","eaten","eat"],ans:1,exp:"ate (prétérit). Le participe passé est eaten. I ate an apple. I have eaten."},
    {q:"Participe passé de 'to take' ?",opts:["took","taked","taken","taking"],ans:2,exp:"taken. Prétérit = took, participe passé = taken. Ex: She has taken the book."},
    {q:"Prétérit de 'to see' ?",opts:["seed","seen","saw","see"],ans:2,exp:"saw (prétérit) — seen (participe passé). I saw a lion. I have seen it."},
    {q:"Prétérit et participe passé de 'to put' ?",opts:["put - put","putted - putted","puted - puted","put - putted"],ans:0,exp:"put — put — put (3 formes identiques). Autres verbes similaires : cut, hit, let, set."},
   ]},
  {id:"j_capitales_afrique",titre:"Capitales d'Afrique",emoji:"🌍",matiere:"Histoire-Geo",niveau:"6eme-Tle",
   desc:"Retrouvez les capitales des pays africains",gratuit:true,type:"qcm",action:"lancerJCapitalesAfr",
   questions:[
    {q:"Capitale du Cameroun ?",opts:["Douala","Yaoundé","Bafoussam","Garoua"],ans:1,exp:"Yaoundé est la capitale politique. Douala est la capitale économique et le principal port."},
    {q:"Capitale du Sénégal ?",opts:["Thiès","Saint-Louis","Dakar","Kaolack"],ans:2,exp:"Dakar, située sur la presqu'île du Cap-Vert, est la capitale et principale ville du Sénégal."},
    {q:"Capitale de la Côte d'Ivoire ?",opts:["Abidjan","Yamoussoukro","Bouaké","San-Pedro"],ans:1,exp:"Yamoussoukro est la capitale politique depuis 1983. Abidjan reste la capitale économique."},
    {q:"Capitale du Nigeria ?",opts:["Lagos","Kano","Abuja","Ibadan"],ans:2,exp:"Abuja est la capitale depuis 1991. Lagos reste la plus grande ville du pays (et d'Afrique)."},
    {q:"Capitale de l'Éthiopie ?",opts:["Addis-Abeba","Asmara","Djibouti","Mogadiscio"],ans:0,exp:"Addis-Abeba, siège de l'Union Africaine, située sur un plateau à 2400m d'altitude."},
    {q:"Capitale du Gabon ?",opts:["Port-Gentil","Libreville","Franceville","Oyem"],ans:1,exp:"Libreville, fondée en 1849 par des esclaves libérés (d'où son nom)."},
    {q:"Capitale du Tchad ?",opts:["Moundou","N'Djamena","Sarh","Abéché"],ans:1,exp:"N'Djamena, située au confluent du Chari et du Logone, à la frontière avec le Cameroun."},
    {q:"Capitale de la République Démocratique du Congo ?",opts:["Brazzaville","Kinshasa","Lubumbashi","Kisangani"],ans:1,exp:"Kinshasa (RDC). Ne pas confondre avec Brazzaville (République du Congo), situées face à face sur le fleuve Congo."},
    {q:"Capitale du Rwanda ?",opts:["Bujumbura","Kigali","Kampala","Nairobi"],ans:1,exp:"Kigali, située au centre du pays, bâtie sur plusieurs collines."},
    {q:"Capitale du Maroc ?",opts:["Casablanca","Marrakech","Fès","Rabat"],ans:3,exp:"Rabat est la capitale politique. Casablanca est la capitale économique et plus grande ville."},
   ]},
  {id:"j_histoire_cmr",titre:"Histoire du Cameroun — Dates-clés",emoji:"🇨🇲",matiere:"Histoire-Geo",niveau:"3eme-Tle",
   desc:"Testez vos connaissances sur l'histoire du Cameroun",gratuit:true,type:"qcm",action:"lancerJHistCmr",
   questions:[
    {q:"En quelle année le Cameroun obtient-il son indépendance ?",opts:["1958","1960","1961","1972"],ans:1,exp:"1er janvier 1960 : indépendance du Cameroun sous tutelle française. Ahmadou Ahidjo devient le premier président."},
    {q:"Qui fut le premier président du Cameroun indépendant ?",opts:["Paul Biya","Ahmadou Ahidjo","Ruben Um Nyobé","John Ngu Foncha"],ans:1,exp:"Ahmadou Ahidjo (1960-1982), premier président de la République du Cameroun."},
    {q:"En quelle année Paul Biya accède-t-il au pouvoir ?",opts:["1975","1982","1984","1990"],ans:1,exp:"6 novembre 1982 : Paul Biya succède à Ahmadou Ahidjo qui démissionne."},
    {q:"Qui était le leader de l'UPC assassiné en 1958 ?",opts:["Félix Moumié","Ruben Um Nyobé","Ernest Ouandié","Osendé Afana"],ans:1,exp:"Ruben Um Nyobé, fondateur et secrétaire général de l'UPC, assassiné le 13 septembre 1958 dans le maquis."},
    {q:"En quelle année a eu lieu la réunification du Cameroun français et anglais ?",opts:["1960","1961","1972","1984"],ans:1,exp:"1er octobre 1961 : réunification avec le Southern Cameroons (partie anglaise) suite au référendum du 11 février 1961."},
    {q:"Quel était le nom du Cameroun sous la République Unie ?",opts:["Kamerun","République Fédérale","République Unie du Cameroun","État du Cameroun"],ans:2,exp:"De 1972 à 1984 : République Unie du Cameroun. En 1984, elle devient la République du Cameroun."},
    {q:"Quel fleuve sépare traditionnellement le Grand Nord du Grand Sud ?",opts:["La Sanaga","Le Mbam","Le Wouri","Le Nyong"],ans:0,exp:"La Sanaga, plus long fleuve du Cameroun (918 km), sépare symboliquement les grandes régions."},
    {q:"En quelle année le multipartisme est-il rétabli au Cameroun ?",opts:["1990","1991","1992","1996"],ans:0,exp:"Loi du 19 décembre 1990 sur la liberté d'association, permettant la création de partis politiques."},
   ]},
  {id:"j_formules_phys",titre:"Formules de Physique",emoji:"⚡",matiere:"Physique-Chimie",niveau:"3eme-Tle",
   desc:"Retrouvez les formules fondamentales de physique",gratuit:true,type:"qcm",action:"lancerJFormulesPhys",
   questions:[
    {q:"Formule de la vitesse (mouvement rectiligne uniforme) ?",opts:["v = m/V","v = d × t","v = d / t","v = F × a"],ans:2,exp:"v = d/t où d = distance (m), t = temps (s), v = vitesse (m/s). Unités SI : mètres par seconde."},
    {q:"Loi d'Ohm ?",opts:["U = R × I","U = R + I","U = R / I","U = I / R"],ans:0,exp:"U = R × I où U = tension (V), R = résistance (Ω), I = intensité (A). Georg Simon Ohm, 1827."},
    {q:"Formule de l'énergie cinétique ?",opts:["Ec = m × v","Ec = m × g × h","Ec = (1/2) × m × v²","Ec = m × a²"],ans:2,exp:"Ec = ½ m v² où m = masse (kg), v = vitesse (m/s). Unité : joule (J)."},
    {q:"Formule de l'énergie potentielle de pesanteur ?",opts:["Ep = m × v²","Ep = m × g × h","Ep = F × d","Ep = (1/2) × k × x²"],ans:1,exp:"Ep = mgh où m = masse (kg), g ≈ 9,81 m/s² (Cameroun), h = hauteur (m)."},
    {q:"Deuxième loi de Newton ?",opts:["F = m + a","F = m / a","F = m × a","F = m × v²"],ans:2,exp:"F = m × a (Principe Fondamental de la Dynamique). F en Newton, m en kg, a en m/s²."},
    {q:"Formule de la puissance électrique ?",opts:["P = U / I","P = U × I","P = U + I","P = U² × I"],ans:1,exp:"P = U × I en Watts. Pour une résistance pure : P = RI² = U²/R."},
    {q:"Formule de la force de gravitation universelle ?",opts:["F = G × m × m'","F = G × (m × m') / r²","F = m × g","F = G / r²"],ans:1,exp:"F = G × m × m' / r² (loi de Newton). G = 6,67×10⁻¹¹ N·m²/kg²."},
    {q:"Quantité de mouvement ?",opts:["p = m × v","p = m × a","p = (1/2) × m × v²","p = F × t"],ans:0,exp:"p = mv (vecteur). En mécanique relativiste : p = γmv."},
   ]},
  {id:"j_equations",titre:"Équations du 2nd degré",emoji:"📐",matiere:"Maths",niveau:"2nde-1ere",
   desc:"Résolvez des équations du second degré ax² + bx + c = 0",gratuit:true,type:"qcm",action:"lancerJEquations",
   questions:[
    {q:"Solutions de x² - 5x + 6 = 0 ?",opts:["x = 1 ou x = 6","x = 2 ou x = 3","x = -2 ou x = -3","x = 0 ou x = 5"],ans:1,exp:"Δ = 25 - 24 = 1. x = (5±1)/2 donc x=3 ou x=2. Vérification : 2×3=6 et 2+3=5 ✓"},
    {q:"Discriminant de 2x² + 3x - 5 = 0 ?",opts:["Δ = 9 - 40 = -31","Δ = 9 + 40 = 49","Δ = 9 - 20 = -11","Δ = 9 + 10 = 19"],ans:1,exp:"Δ = b² - 4ac = 9 - 4(2)(-5) = 9 + 40 = 49. Δ > 0 donc 2 solutions réelles."},
    {q:"Combien de solutions a x² + 4x + 4 = 0 ?",opts:["0","1 (double)","2","Infini"],ans:1,exp:"Δ = 16 - 16 = 0. Solution double x = -2. C'est (x+2)² = 0, racine double."},
    {q:"Si Δ < 0, combien de solutions réelles ?",opts:["0","1","2","Ça dépend"],ans:0,exp:"Δ < 0 : aucune solution réelle. Mais 2 solutions complexes conjuguées (hors programme Tle D)."},
    {q:"Somme des racines de x² - 7x + 12 = 0 ?",opts:["5","7","12","-7"],ans:1,exp:"Somme = -b/a = 7. Produit = c/a = 12. Les racines sont 3 et 4 (3+4=7 ✓)."},
    {q:"Produit des racines de 2x² - 10x + 8 = 0 ?",opts:["5","4","8","-4"],ans:1,exp:"Produit = c/a = 8/2 = 4. Somme = -b/a = 10/2 = 5. Racines : 1 et 4."},
    {q:"Racine de x² = 49 ?",opts:["7 seulement","-7 seulement","7 ou -7","14"],ans:2,exp:"x² = 49 équivaut à |x| = 7, donc x = 7 ou x = -7. Toujours les deux signes !"},
   ]},
  {id:"j_svt_anatomie",titre:"Anatomie Humaine",emoji:"🫀",matiere:"SVT",niveau:"4eme-Tle",
   desc:"Testez vos connaissances sur le corps humain",gratuit:true,type:"qcm",action:"lancerJAnatomie",
   questions:[
    {q:"Combien d'os compte le squelette humain adulte ?",opts:["186","206","256","306"],ans:1,exp:"206 os chez l'adulte. Le nouveau-né en a ~270, certains fusionnent avec la croissance."},
    {q:"Quel est le plus grand os du corps humain ?",opts:["Le tibia","L'humérus","Le fémur","La colonne vertébrale"],ans:2,exp:"Le fémur (os de la cuisse) : environ 45 cm chez l'adulte. Il représente ~¼ de la taille."},
    {q:"Combien de chambres compte le cœur humain ?",opts:["2","3","4","5"],ans:2,exp:"4 chambres : 2 oreillettes (en haut) et 2 ventricules (en bas). Séparation gauche/droite."},
    {q:"Quel organe produit l'insuline ?",opts:["Le foie","Le pancréas","La rate","Les reins"],ans:1,exp:"Le pancréas (cellules β des îlots de Langerhans). L'insuline régule la glycémie."},
    {q:"Combien de paires de chromosomes chez l'humain ?",opts:["21","22","23","46"],ans:2,exp:"23 paires = 46 chromosomes au total. 22 paires autosomes + 1 paire sexuelle (XX ou XY)."},
    {q:"Quel est le plus grand organe du corps humain ?",opts:["Le foie","Les poumons","La peau","Le cerveau"],ans:2,exp:"La peau ! Surface d'environ 2 m² chez l'adulte, poids ~4-5 kg. Organe sensoriel et protecteur."},
    {q:"Quelle partie du cerveau contrôle l'équilibre ?",opts:["Le cortex","Le cervelet","Le bulbe rachidien","L'hypothalamus"],ans:1,exp:"Le cervelet coordonne les mouvements et l'équilibre. Situé à l'arrière du crâne, sous le cortex."},
    {q:"Combien de globules rouges produit-on par seconde ?",opts:["~2 000","~200 000","~2 000 000","~20 000 000"],ans:2,exp:"~2 millions par seconde (moelle osseuse). Ils vivent ~120 jours avant destruction dans la rate."},
   ]},
  {id:"j_participe_passe",titre:"Accord du Participe Passé",emoji:"✏️",matiere:"Francais",niveau:"5eme-3eme",
   desc:"Règles d'accord du participe passé avec avoir et être",gratuit:true,type:"qcm",action:"lancerJParticipePasse",
   questions:[
    {q:"'Les pommes que j'ai ___ sont mûres.' (manger)",opts:["mangé","mangés","mangées","manger"],ans:2,exp:"mangées. Avec 'avoir' : accord avec le COD s'il est placé avant. 'que' = COD féminin pluriel (les pommes)."},
    {q:"'Elle est ___ hier.' (venir)",opts:["venu","venue","venues","venir"],ans:1,exp:"venue. Avec 'être' : accord avec le sujet. 'Elle' = féminin singulier."},
    {q:"'Ils se sont ___ la main.' (serrer)",opts:["serré","serrés","serrées","serrer"],ans:0,exp:"serré. Verbe pronominal : 'la main' est COD placé après → pas d'accord. 'se' est ici COI (à eux-mêmes)."},
    {q:"'Les enfants ont ___ dehors.' (courir)",opts:["courus","couru","courues","couri"],ans:1,exp:"couru. Avec 'avoir' sans COD placé avant → pas d'accord. Le verbe 'courir' (sans objet) ne s'accorde pas."},
    {q:"'Quelle belle robe tu as ___ !' (choisir)",opts:["choisi","choisie","choisis","choisir"],ans:1,exp:"choisie. COD ('quelle robe', féminin singulier) placé avant l'auxiliaire 'avoir' → accord obligatoire."},
    {q:"'Elles se sont ___ de bonne heure.' (lever)",opts:["levé","levées","levés","lever"],ans:1,exp:"levées. Verbe pronominal réfléchi : 'se' est COD (elles ont levé elles-mêmes) → accord avec le sujet féminin pluriel."},
    {q:"'Les lettres ont été ___ ce matin.' (envoyer)",opts:["envoyé","envoyés","envoyées","envoyer"],ans:2,exp:"envoyées. Voix passive (être) → accord avec le sujet 'les lettres' (féminin pluriel)."},
   ]},
  {id:"j_tables_multi",titre:"Tables de Multiplication Express",emoji:"✖️",matiere:"Maths",niveau:"6eme-3eme",
   desc:"Révisez vos tables de multiplication en vitesse",gratuit:true,type:"qcm",action:"lancerJTablesMulti",
   questions:[
    {q:"7 × 8 = ?",opts:["54","56","58","63"],ans:1,exp:"56. Astuce : 7×8 = 7×(10-2) = 70-14 = 56."},
    {q:"9 × 6 = ?",opts:["54","56","58","64"],ans:0,exp:"54. Astuce 9 : 9×6 = 10×6 - 6 = 60-6 = 54."},
    {q:"12 × 7 = ?",opts:["74","84","94","104"],ans:1,exp:"84. 12×7 = 10×7 + 2×7 = 70+14 = 84."},
    {q:"8 × 9 = ?",opts:["71","72","81","89"],ans:1,exp:"72. 8×9 = 72. Vérifier : 72/8 = 9 ✓"},
    {q:"11 × 11 = ?",opts:["111","121","122","131"],ans:1,exp:"121 = 11². À retenir : 11×11=121, 12×12=144, 13×13=169."},
    {q:"25 × 4 = ?",opts:["75","90","100","125"],ans:2,exp:"100. Astuce : 25 × 4 = 100 (un quart de cent × 4 = cent entier)."},
    {q:"15 × 6 = ?",opts:["80","85","90","95"],ans:2,exp:"90. 15×6 = 10×6 + 5×6 = 60 + 30 = 90."},
    {q:"13 × 7 = ?",opts:["81","91","93","97"],ans:1,exp:"91. 13×7 = 13×7. Astuce : (10+3)×7 = 70+21 = 91."},
   ]},
  {id:"j_auteurs_cmr",titre:"Auteurs Camerounais & Africains",emoji:"✒️",matiere:"Litterature",niveau:"3eme-Tle",
   desc:"Qui a écrit quoi ? Les grands auteurs d'Afrique francophone",gratuit:true,type:"qcm",action:"lancerJAuteursCmr",
   questions:[
    {q:"Qui a écrit 'Une vie de boy' ?",opts:["Mongo Beti","Ferdinand Oyono","Camara Laye","Sembène Ousmane"],ans:1,exp:"Ferdinand Oyono (1956). Satire mordante du colonialisme à travers Toundi, jeune 'boy' camerounais."},
    {q:"Auteur de 'Le Vieux Nègre et la Médaille' ?",opts:["Mongo Beti","Ferdinand Oyono","René Philombe","Francis Bebey"],ans:1,exp:"Ferdinand Oyono (1956). Publié la même année qu'Une vie de boy."},
    {q:"Qui a écrit 'L'Enfant Noir' ?",opts:["Camara Laye","Cheikh Hamidou Kane","Ahmadou Kourouma","Mongo Beti"],ans:0,exp:"Camara Laye (1953). Roman autobiographique, écrivain guinéen."},
    {q:"Auteur de 'L'Aventure ambiguë' ?",opts:["Léopold Senghor","Cheikh Hamidou Kane","Birago Diop","Aminata Sow Fall"],ans:1,exp:"Cheikh Hamidou Kane (1961), sénégalais. Prix littéraire d'Afrique noire."},
    {q:"'Les Soleils des indépendances' est de...",opts:["Sembène Ousmane","Ahmadou Kourouma","Léopold Senghor","Ken Bugul"],ans:1,exp:"Ahmadou Kourouma (1968), ivoirien. Dénonce les régimes postcoloniaux africains."},
    {q:"Qui a écrit 'Ville Cruelle' sous le pseudo Eza Boto ?",opts:["Mongo Beti","Ferdinand Oyono","René Philombe","Francis Bebey"],ans:0,exp:"Mongo Beti (1954). Son vrai nom : Alexandre Biyidi-Awala, camerounais."},
    {q:"Auteur de 'Les Bouts de Bois de Dieu' ?",opts:["Sembène Ousmane","Aminata Sow Fall","Ousmane Soce","Birago Diop"],ans:0,exp:"Sembène Ousmane (1960), sénégalais. Récit de la grève des cheminots Dakar-Niger (1947-48)."},
    {q:"Qui a écrit 'Rencontres essentielles', premier roman d'une femme camerounaise ?",opts:["Calixthe Beyala","Werewere Liking","Thérèse Kuoh-Moukoury","Léonora Miano"],ans:2,exp:"Thérèse Kuoh-Moukoury (1969), pionnière de la littérature féminine camerounaise."},
   ]},
  {id:"j_voc_svt",titre:"Vocabulaire Scientifique SVT",emoji:"🔬",matiere:"SVT",niveau:"4eme-Tle",
   desc:"Définitions et termes techniques en biologie",gratuit:true,type:"qcm",action:"lancerJVocSVT",
   questions:[
    {q:"Qu'est-ce que la photosynthèse ?",opts:["Respiration des plantes","Fabrication de matière organique à partir de lumière","Absorption d'eau par les racines","Chute des feuilles"],ans:1,exp:"Transformation de CO₂ + H₂O en glucose + O₂ grâce à la lumière (chlorophylle). 6CO₂+6H₂O → C₆H₁₂O₆+6O₂."},
    {q:"Les mitochondries sont responsables de...",opts:["La photosynthèse","La digestion","La production d'ATP (énergie)","La duplication de l'ADN"],ans:2,exp:"Mitochondries = 'centrales énergétiques' de la cellule. Elles produisent l'ATP par respiration cellulaire."},
    {q:"Que signifie ADN ?",opts:["Acide Désoxyribonucléique","Acide DiNucléique","Adénosine Di-Nitrate","Alcool Désodorisant Naturel"],ans:0,exp:"Acide Désoxyribonucléique. Double hélice découverte par Watson & Crick en 1953. Porte l'information génétique."},
    {q:"Un écosystème, c'est...",opts:["Un ensemble d'espèces","Un milieu et les êtres vivants qui l'habitent","Une forêt uniquement","Une population animale"],ans:1,exp:"Biotope (milieu physique) + biocénose (êtres vivants) = écosystème. Ex : mangrove du Wouri, forêt du Dja."},
    {q:"La méiose produit...",opts:["Des cellules identiques","Des gamètes (cellules sexuelles)","Des globules rouges","Des neurones"],ans:1,exp:"Méiose : division réductionnelle produisant 4 gamètes haploïdes (n=23) à partir d'une cellule diploïde (2n=46)."},
    {q:"L'homéostasie, c'est...",opts:["La reproduction","Le maintien de l'équilibre interne","La mort cellulaire","La croissance"],ans:1,exp:"Homéostasie = capacité d'un organisme à maintenir ses constantes internes (température, pH, glycémie...)."},
    {q:"Que sont les enzymes ?",opts:["Des hormones","Des protéines catalyseurs","Des vitamines","Des sucres"],ans:1,exp:"Protéines qui accélèrent les réactions chimiques sans être consommées. Ex : amylase (digestion amidon)."},
    {q:"Les neurones communiquent par...",opts:["Les synapses","Les muscles","Les os","Le sang"],ans:0,exp:"Synapses : zones de contact entre neurones où sont libérés les neurotransmetteurs (dopamine, sérotonine...)."},
   ]},
  {id:'j_lois_physique',titre:'Lois de Physique-Chimie',emoji:'⚡',matiere:'Physique-Chimie',niveau:'2nde-Tle',type:'qcm',acces:1,gratuit:true,
    questions:[
      {q:'Quelle est la loi d\'Ohm ?',opts:['U = R × I','U = I / R','I = U × R','R = U × I²'],ans:0,exp:'La loi d\'Ohm : U = R × I, où U est la tension (V), R la résistance (Ω) et I l\'intensité (A).'},
      {q:'Quelle est la 2ème loi de Newton ?',opts:['F = m × a','F = m / a','a = F / m²','F = m + a'],ans:0,exp:'La 2ème loi de Newton : F = m × a. La force (N) = masse (kg) × accélération (m/s²).'},
      {q:'Formule de la vitesse',opts:['v = d / t','v = d × t','v = t / d','v = d + t'],ans:0,exp:'Vitesse = distance / temps. En m/s ou km/h.'},
      {q:'Que dit la loi des nœuds ?',opts:['Les intensités qui arrivent à un nœud ont la même somme que celles qui en partent','La tension est la même dans toutes les branches','L\'intensité diminue après chaque dipôle','La somme des tensions d\'une maille est nulle'],ans:0,exp:'Loi des nœuds : la somme des intensités entrantes égale celle des intensités sortantes (conservation de la charge).'},
      {q:'Poussée d\'Archimède sur un corps immergé',opts:['F = ρ(fluide) × V(immergé) × g','F = m × g','F = ρ(corps) × V × g','F = P / S'],ans:0,exp:'La poussée d\'Archimède égale le poids du fluide déplacé : F = ρ(fluide) × V(immergé) × g, en newtons.'},
      {q:'La réaction acido-basique met en jeu',opts:['Un transfert de proton H⁺','Un transfert d\'électron','Une fusion nucléaire','Un changement d\'état'],ans:0,exp:'La réaction acido-basique est un transfert de proton (H⁺) d\'un acide vers une base.'},
      {q:'Formule de la chaleur reçue (calorimétrie)',opts:['Q = m × c × ΔT','Q = m / c × ΔT','Q = m × c / ΔT','Q = c × ΔT²'],ans:0,exp:'Q = m × c × ΔT. m : masse (kg), c : capacité thermique massique, ΔT : variation de température.'},
      {q:'Qu\'est-ce que la période T d\'un phénomène périodique ?',opts:['La durée d\'un cycle','La fréquence en Hz','L\'amplitude','La longueur d\'onde'],ans:0,exp:'La période T est la durée d\'un cycle complet, exprimée en secondes.'}
    ]},
  {id:'j_regions_cmr',titre:'Régions du Cameroun',emoji:'🗺️',matiere:'Géographie',niveau:'3ème-Tle',type:'qcm',acces:1,gratuit:true,
    questions:[
      {q:'Combien de régions compte le Cameroun ?',opts:['10','8','12','9'],ans:0,exp:'Le Cameroun est divisé en 10 régions depuis la réforme administrative.'},
      {q:'Quelle est la capitale de la région du Centre ?',opts:['Yaoundé','Bertoua','Bafoussam','Ngaoundéré'],ans:0,exp:'Yaoundé est la capitale politique du Cameroun et le chef-lieu de la région du Centre.'},
      {q:'Quelle région est traversée par le fleuve Sanaga ?',opts:['Centre et Littoral','Nord et Extrême-Nord','Est et Sud','Adamaoua et Nord-Ouest'],ans:0,exp:'Le Sanaga, plus long fleuve du Cameroun, traverse les régions du Centre et du Littoral.'},
      {q:'La région du Littoral a pour chef-lieu',opts:['Douala','Kribi','Edéa','Nkongsamba'],ans:0,exp:'Douala, capitale économique du Cameroun, est le chef-lieu de la région du Littoral.'},
      {q:'Quelle région partage une frontière avec le Nigeria au nord-ouest ?',opts:['Nord-Ouest','Adamaoua','Nord','Centre'],ans:0,exp:'La région du Nord-Ouest est frontalière avec le Nigeria.'},
      {q:'La région de l\'Est a pour chef-lieu',opts:['Bertoua','Abong-Mbang','Batouri','Yokadouma'],ans:0,exp:'Bertoua est le chef-lieu de la région de l\'Est.'},
      {q:'Le mont Cameroun se trouve dans quelle région ?',opts:['Sud-Ouest','Littoral','Nord-Ouest','Centre'],ans:0,exp:'Le mont Cameroun (4 095 m), plus haut sommet d\'Afrique centrale, est situé dans la région du Sud-Ouest.'},
      {q:'Quelle région est la plus grande du Cameroun ?',opts:['Est','Nord','Adamaoua','Centre'],ans:0,exp:'La région de l\'Est est la plus grande région du Cameroun avec environ 109 000 km².'}
    ]},
  {id:'j_maths_fonctions',titre:'Fonctions & Dérivées — Maths Tle',emoji:'📐',matiere:'Mathématiques',niveau:'Tle',type:'qcm',acces:1,gratuit:true,
    questions:[
      {q:'La dérivée de f(x) = x² est',opts:['f\'(x) = 2x','f\'(x) = x','f\'(x) = 2','f\'(x) = x²'],ans:0,exp:'Règle de dérivation : si f(x) = xⁿ alors f\'(x) = n·xⁿ⁻¹. Donc (x²)\' = 2x.'},
      {q:'La dérivée de f(x) = sin(x) est',opts:['f\'(x) = cos(x)','f\'(x) = -cos(x)','f\'(x) = -sin(x)','f\'(x) = tan(x)'],ans:0,exp:'(sin x)\' = cos x. Règle fondamentale à mémoriser.'},
      {q:'La dérivée de f(x) = eˣ est',opts:['f\'(x) = eˣ','f\'(x) = x·eˣ','f\'(x) = e','f\'(x) = eˣ⁻¹'],ans:0,exp:'La fonction exponentielle est sa propre dérivée : (eˣ)\' = eˣ.'},
      {q:'La dérivée de f(x) = ln(x) est',opts:['f\'(x) = 1/x','f\'(x) = 1/x²','f\'(x) = ln(x)/x','f\'(x) = x·ln(x)'],ans:0,exp:'(ln x)\' = 1/x pour x > 0.'},
      {q:'Si f\'(x) > 0 sur un intervalle, f est',opts:['Croissante','Décroissante','Constante','Nulle'],ans:0,exp:'Si la dérivée est positive, la fonction est croissante sur cet intervalle.'},
      {q:'∫x dx = ?',opts:['x²/2 + C','x² + C','2x + C','x/2 + C'],ans:0,exp:'Primitive de x : ∫x dx = x²/2 + C, où C est la constante d\'intégration.'},
      {q:'La dérivée de f(x) = cos(x) est',opts:['f\'(x) = -sin(x)','f\'(x) = sin(x)','f\'(x) = -cos(x)','f\'(x) = tan(x)'],ans:0,exp:'(cos x)\' = -sin x. Attention au signe !'},
      {q:'Le nombre dérivé f\'(a) représente',opts:['La pente de la tangente en a','La valeur de f en a','L\'ordonnée à l\'origine','La limite de f en +∞'],ans:0,exp:'f\'(a) est la pente (coefficient directeur) de la tangente à la courbe de f au point d\'abscisse a.'}
    ]},
  {id:'j_svt_genetique',titre:'Génétique & Hérédité — SVT',emoji:'🧬',matiere:'SVT',niveau:'1ère-Tle',type:'qcm',acces:1,gratuit:true,
    questions:[
      {q:'Quel scientifique est le fondateur de la génétique ?',opts:['Gregor Mendel','Charles Darwin','Louis Pasteur','Robert Koch'],ans:0,exp:'Gregor Mendel (1822-1884), moine botaniste autrichien, a établi les lois de l\'hérédité après ses expériences sur les petits pois.'},
      {q:'Combien de chromosomes contient une cellule somatique humaine ?',opts:['46','23','48','44'],ans:0,exp:'Les cellules somatiques humaines contiennent 46 chromosomes (23 paires), dont 22 paires d\'autosomes et 1 paire de chromosomes sexuels.'},
      {q:'Un individu de génotype Aa est dit',opts:['Hétérozygote','Homozygote dominant','Homozygote récessif','Haploïde'],ans:0,exp:'Un individu avec deux allèles différents (Aa) est hétérozygote. AA est homozygote dominant, aa est homozygote récessif.'},
      {q:'La méiose produit des cellules',opts:['Haploïdes (n chromosomes)','Diploïdes (2n chromosomes)','Triploïdes','Sans chromosomes'],ans:0,exp:'La méiose est une division qui réduit de moitié le nombre de chromosomes pour produire des gamètes haploïdes (n).'},
      {q:'L\'ADN est composé de',opts:['Nucléotides','Acides aminés','Glucides','Lipides'],ans:0,exp:'L\'ADN est un polynucléotide formé de nucléotides, chacun composé d\'un sucre (désoxyribose), d\'un groupement phosphate et d\'une base azotée (A, T, G, C).'},
      {q:'Les chromosomes sexuels chez la femme sont',opts:['XX','XY','YY','X seulement'],ans:0,exp:'La femme possède deux chromosomes X (XX) ; l\'homme possède un X et un Y (XY).'},
      {q:'L\'ARN messager est synthétisé lors de',opts:['La transcription','La traduction','La réplication','La mitose'],ans:0,exp:'La transcription est la synthèse d\'ARNm à partir de l\'ADN, dans le noyau cellulaire.'},
      {q:'Une mutation est',opts:['Une modification permanente de l\'ADN','Une division cellulaire','Une protéine défectueuse','Un type de mitose'],ans:0,exp:'Une mutation est une modification permanente de la séquence d\'ADN qui peut être héréditaire si elle touche les cellules germinales.'}
    ]},
  /* 31/12/2026 : 35 jeux jx_ reliés aux leçons de la progression MINESEC 2026-2027 (tools/apprendre_carte.cjs). */
  {"id":"jx_6e_fractions_marche","titre":"Fractions et proportionnalité au marché","emoji":"","matiere":"Mathématiques","niveau":"6eme","desc":"Fractions, pourcentages, échelles et quatrième proportionnelle avec les prix du marché","gratuit":true,"type":"qcm","questions":[{"q":"Au marché Mokolo, Awa achète les 3/4 d'un régime de plantain de 24 doigts. Combien de doigts a-t-elle ?","opts":["16","18","20","21"],"ans":1,"exp":"3/4 de 24 = (24 ÷ 4) × 3 = 6 × 3 = 18."},{"q":"Quelle fraction est égale à 6/8 ?","opts":["3/4","2/3","4/6","8/6"],"ans":0,"exp":"On divise le numérateur et le dénominateur par 2 : 6/8 = 3/4."},{"q":"Une vendeuse écoule 2/5 de ses avocats le matin et 1/5 l'après-midi. Quelle fraction a-t-elle vendue ?","opts":["3/10","2/25","3/5","1/5"],"ans":2,"exp":"Même dénominateur : on additionne les numérateurs, 2/5 + 1/5 = 3/5."},{"q":"Quel est l'inverse de 7/3 ?","opts":["-7/3","3/7","1/3","7/3"],"ans":1,"exp":"L'inverse de a/b est b/a, car 7/3 × 3/7 = 1."},{"q":"Quelle est l'écriture fractionnaire simplifiée de 0,25 ?","opts":["25/10","2/5","1/25","1/4"],"ans":3,"exp":"0,25 = 25/100 ; en divisant par 25, on obtient 1/4."},{"q":"Quelle comparaison est juste ?","opts":["3/5 < 4/7","3/5 = 4/7","3/5 > 4/7","On ne peut pas comparer"],"ans":2,"exp":"Au même dénominateur 35 : 3/5 = 21/35 et 4/7 = 20/35, donc 3/5 > 4/7."},{"q":"3 kg de tomates coûtent 1 500 FCFA. Combien coûtent 5 kg au même prix ?","opts":["2 000 FCFA","2 500 FCFA","3 000 FCFA","2 250 FCFA"],"ans":1,"exp":"1 kg coûte 1 500 ÷ 3 = 500 FCFA, donc 5 kg coûtent 5 × 500 = 2 500 FCFA."},{"q":"Au marché du Mfoundi, un pagne de 8 000 FCFA est soldé à 25 %. Quel est le montant de la réduction ?","opts":["2 000 FCFA","200 FCFA","6 000 FCFA","2 500 FCFA"],"ans":0,"exp":"25 % de 8 000 = 8 000 × 25 ÷ 100 = 2 000 FCFA. Le pagne coûte alors 6 000 FCFA."},{"q":"Sur une carte à l'échelle 1/1 000 000, deux villes sont à 3 cm. Quelle est la distance réelle ?","opts":["3 km","300 km","0,3 km","30 km"],"ans":3,"exp":"3 cm × 1 000 000 = 3 000 000 cm = 30 000 m = 30 km."},{"q":"Un moto-taxi roule à vitesse constante et parcourt 12 km en 20 min. Quelle distance parcourt-il en 30 min ?","opts":["15 km","18 km","24 km","22 km"],"ans":1,"exp":"En 10 min il fait 6 km ; en 30 min, 3 × 6 = 18 km."},{"q":"Quelle est la forme irréductible de 18/24 ?","opts":["9/12","6/8","3/4","2/3"],"ans":2,"exp":"On divise par 6 : 18 ÷ 6 = 3 et 24 ÷ 6 = 4. 9/12 et 6/8 sont égales mais encore simplifiables."},{"q":"Dans une marmite de ndolé, Ali mange 1/8 et Bih 3/8. Quelle part reste-t-il ?","opts":["3/8","4/16","5/8","1/2"],"ans":3,"exp":"Ils ont mangé 4/8 ; il reste 8/8 - 4/8 = 4/8 = 1/2."},{"q":"2 litres d'huile de palme coûtent 2 400 FCFA. Quel est le coefficient de proportionnalité (prix d'un litre) ?","opts":["1 200 FCFA","2 400 FCFA","600 FCFA","4 800 FCFA"],"ans":0,"exp":"On divise le prix par la quantité : 2 400 ÷ 2 = 1 200 FCFA par litre."}]},
  {"id":"jx_5e_pgcd_tontine","titre":"PGCD, PPCM et tontines","emoji":"","matiere":"Mathématiques","niveau":"5eme","desc":"Division euclidienne, nombres premiers, PGCD et PPCM dans des situations de tous les jours. Écris les nombres sans espace.","gratuit":true,"type":"trous","questions":[{"q":"PGCD(24 ; 36) = ___","ans":"12","exp":"Cherche le plus grand nombre qui divise à la fois 24 = 2 × 2 × 2 × 3 et 36 = 2 × 2 × 3 × 3."},{"q":"Une association compte 18 femmes et 24 hommes. Pour former le plus grand nombre de groupes identiques (même nombre de femmes et d'hommes dans chacun), on fait ___ groupes.","ans":"6","exp":"Le nombre de groupes doit diviser 18 et 24 : on cherche leur plus grand diviseur commun."},{"q":"PPCM(6 ; 8) = ___","ans":"24","exp":"Écris les multiples de 8 et arrête-toi au premier qui est aussi multiple de 6."},{"q":"Un moto-taxi passe devant le lycée toutes les 12 min, un autre toutes les 18 min. Partis ensemble à 7 h, ils repassent ensemble au bout de ___ minutes.","ans":"36","exp":"Il faut un multiple commun de 12 et de 18, le plus petit possible."},{"q":"Dans la division euclidienne de 100 par 7, le reste est ___.","ans":"2","exp":"On écrit 100 = 7 × q + r avec r plus petit que 7 ; ici q = 14."},{"q":"Le quotient de la division euclidienne de 150 par 12 est ___.","ans":"12","exp":"Cherche le plus grand multiple de 12 inférieur ou égal à 150 ; le reste doit être plus petit que 12."},{"q":"Le plus petit nombre premier est ___.","ans":"2","exp":"Un nombre premier a exactement deux diviseurs : 1 et lui-même. 1 n'en a qu'un seul."},{"q":"La décomposition de 60 en facteurs premiers est 2 × 2 × 3 × ___.","ans":"5","exp":"60 = 4 × 15, et 15 = 3 × 5."},{"q":"91 n'est pas premier, car 91 = 7 × ___.","ans":"13","exp":"Essaie de diviser 91 par 7."},{"q":"Un planteur doit charger 84 sacs de cacao et 60 sacs de café dans des camions identiques, chacun avec le même nombre de sacs de cacao et de café. Il peut remplir au plus ___ camions.","ans":"12","exp":"Le nombre de camions divise 84 et 60 : 84 = 12 × 7 et 60 = 12 × 5."},{"q":"Le nombre 12 a ___ diviseurs.","ans":"6","exp":"Liste-les par paires : 1 × 12, 2 × 6, 3 × 4."},{"q":"PGCD(15 ; 28) = ___ : on dit que 15 et 28 sont premiers entre eux.","ans":"1","exp":"15 = 3 × 5 et 28 = 2 × 2 × 7 n'ont aucun facteur premier commun."},{"q":"PPCM(4 ; 10) = ___","ans":"20","exp":"Multiples de 10 : 10, 20, 30… lequel est aussi multiple de 4 ?"}]},
  {"id":"jx_3e_stats_classes","titre":"Statistiques : séries regroupées en classes","emoji":"","matiere":"Mathématiques","niveau":"3eme","desc":"Classe modale, centres, fréquences et moyenne à partir des sacs de cacao d'une coopérative","gratuit":true,"type":"vf","questions":[{"q":"Dans une série regroupée en classes, la classe modale est la classe qui a le plus grand effectif.","opts":["Vrai","Faux"],"ans":0,"exp":"C'est sa définition : la classe la plus fréquente."},{"q":"Le centre de la classe [64 ; 68[ est 66.","opts":["Vrai","Faux"],"ans":0,"exp":"Centre = (64 + 68) ÷ 2 = 66."},{"q":"L'amplitude de la classe [60 ; 64[ est 64.","opts":["Vrai","Faux"],"ans":1,"exp":"L'amplitude est la différence des bornes : 64 - 60 = 4."},{"q":"Une coopérative pèse 50 sacs de cacao ; 15 sont dans la classe [64 ; 68[. La fréquence de cette classe est 30 %.","opts":["Vrai","Faux"],"ans":0,"exp":"15 ÷ 50 = 0,30, soit 30 %."},{"q":"Pour calculer la moyenne d'une série regroupée en classes, on multiplie chaque effectif par la borne inférieure de sa classe.","opts":["Vrai","Faux"],"ans":1,"exp":"On utilise le centre de chaque classe, pas sa borne inférieure."},{"q":"Effectifs 8, 15, 20 et 7 pour les classes [60 ; 64[, [64 ; 68[, [68 ; 72[ et [72 ; 76[ : la classe modale est [68 ; 72[.","opts":["Vrai","Faux"],"ans":0,"exp":"L'effectif 20 est le plus grand."},{"q":"Avec ces effectifs 8, 15, 20 et 7, l'effectif total est 48.","opts":["Vrai","Faux"],"ans":1,"exp":"8 + 15 + 20 + 7 = 50."},{"q":"Centres 62, 66, 70, 74 et effectifs 8, 15, 20, 7 : la moyenne est d'environ 68,1 kg.","opts":["Vrai","Faux"],"ans":0,"exp":"(8 × 62 + 15 × 66 + 20 × 70 + 7 × 74) ÷ 50 = 3 404 ÷ 50 = 68,08 kg."},{"q":"Un histogramme représente une série regroupée en classes de même amplitude par des rectangles accolés.","opts":["Vrai","Faux"],"ans":0,"exp":"La hauteur de chaque rectangle est proportionnelle à l'effectif de la classe."},{"q":"La somme des fréquences d'une série statistique est égale à l'effectif total.","opts":["Vrai","Faux"],"ans":1,"exp":"La somme des fréquences vaut 1, c'est-à-dire 100 %. C'est la somme des effectifs qui donne l'effectif total."},{"q":"Dans un diagramme circulaire, une classe de fréquence 25 % est représentée par un angle de 25°.","opts":["Vrai","Faux"],"ans":1,"exp":"L'angle vaut 25 % de 360°, soit 90°."},{"q":"Avec les effectifs 8, 15, 20 et 7, l'effectif cumulé croissant de la classe [68 ; 72[ est 43.","opts":["Vrai","Faux"],"ans":0,"exp":"8 + 15 + 20 = 43 sacs pèsent moins de 72 kg."},{"q":"Si on ajoute 2 kg à chaque sac, la moyenne des masses ne change pas.","opts":["Vrai","Faux"],"ans":1,"exp":"Chaque valeur augmente de 2 kg, donc la moyenne augmente aussi de 2 kg."},{"q":"La classe modale est toujours la classe placée au milieu du tableau.","opts":["Vrai","Faux"],"ans":1,"exp":"Elle dépend des effectifs, pas de la place de la classe dans le tableau."}]},
  {"id":"jx_1re_suites_epargne","titre":"Suites arithmétiques et géométriques : épargne et croissance","emoji":"","matiere":"Mathématiques","niveau":"1ere C-D","desc":"Raisons, termes généraux et sommes de suites avec l'épargne, les tontines et la population. Écris les nombres sans espace.","gratuit":true,"type":"trous","questions":[{"q":"Un élève de Bafoussam épargne 2000 FCFA la première semaine, puis 500 FCFA de plus chaque semaine. Ses épargnes forment une suite arithmétique de raison ___.","ans":"500","exp":"La raison est ce qu'on ajoute d'un terme au suivant."},{"q":"La suite (u) est arithmétique, de premier terme u(0) = 3 et de raison 4. Alors u(10) = ___.","ans":"43","exp":"u(n) = u(0) + n × r, ici 3 + 10 × 4."},{"q":"1 + 2 + 3 + … + 100 = ___","ans":"5050","exp":"Somme de termes consécutifs = nombre de termes × (premier + dernier) ÷ 2 = 100 × 101 ÷ 2."},{"q":"La suite (v) est géométrique, de premier terme v(0) = 5 et de raison 3. Alors v(3) = ___.","ans":"135","exp":"v(n) = v(0) × q puissance n, ici 5 × 3 × 3 × 3."},{"q":"Une ville de 200000 habitants gagne 3 % d'habitants par an. Les populations successives forment une suite géométrique de raison ___.","ans":"1,03","exp":"Augmenter de 3 %, c'est multiplier par 1 + 3/100."},{"q":"Si u(n+1) - u(n) = -2 pour tout n, la suite (u) est arithmétique et ___ (croissante ou décroissante).","ans":"décroissante","exp":"Une raison négative fait baisser chaque terme par rapport au précédent."},{"q":"Une suite géométrique a pour premier terme u(0) = 1 et pour raison 0,5. Alors u(4) = ___.","ans":"0,0625","exp":"u(4) = 0,5 × 0,5 × 0,5 × 0,5, soit 1/16."},{"q":"Reprends l'épargne de l'élève de Bafoussam (2000 FCFA, puis 500 FCFA de plus chaque semaine). La 10e semaine, il épargne ___ FCFA.","ans":"6500","exp":"Du 1er au 10e terme, on ajoute 9 fois la raison : 2000 + 9 × 500."},{"q":"Sur ces 10 semaines, il a épargné en tout ___ FCFA.","ans":"42500","exp":"S = nombre de termes × (premier + dernier) ÷ 2 = 10 × (2000 + 6500) ÷ 2."},{"q":"Trois nombres a, b et c sont des termes consécutifs d'une suite arithmétique si et seulement si 2b = a + ___.","ans":"c","exp":"Le terme du milieu est la moyenne des deux autres."},{"q":"Pour une suite géométrique de raison q, v(n) = v(0) × q puissance ___.","ans":"n","exp":"On multiplie n fois par q pour passer de v(0) à v(n)."},{"q":"Une suite arithmétique vérifie u(0) = 7 et u(5) = 22. Sa raison est ___.","ans":"3","exp":"u(5) - u(0) = 5 × r, donc r = (22 - 7) ÷ 5."},{"q":"Le prix d'un sac de ciment augmente de 10 % par an pendant 2 ans. Il est multiplié en tout par ___.","ans":"1,21","exp":"Deux hausses successives de 10 % : 1,1 × 1,1. Ce n'est pas 1,20."}]},
  {"id":"jx_6e_homophones_conjugaison","titre":"Homophones et conjugaison au quotidien","emoji":"","matiere":"Français","niveau":"6eme","desc":"Choisis le bon homophone (est/et, son/sont, on/ont, ce/se, peu/peut) puis conjugue le verbe demandé","gratuit":true,"type":"trous","questions":[{"q":"Le conducteur de moto-taxi ___ prudent : il porte un casque. (et / est)","ans":"est","exp":"Remplace par « était » : si la phrase garde son sens, c'est le verbe être."},{"q":"Ndolé ___ plantain mûr : voilà le repas du dimanche. (et / est)","ans":"et","exp":"Remplace par « et puis » : c'est le mot qui relie deux noms."},{"q":"Mes cousins ___ venus de Garoua pour la fête. (son / sont)","ans":"sont","exp":"Remplace par « étaient » : c'est le verbe être."},{"q":"Amina range ___ cahier sous la table. (son / sont)","ans":"son","exp":"Remplace par « mon » : c'est un déterminant possessif devant un nom."},{"q":"Les élèves ___ chanté l'hymne national ce matin. (on / ont)","ans":"ont","exp":"Remplace par « avaient » : c'est le verbe avoir."},{"q":"Le samedi, ___ va au champ de cacao avec grand-père. (on / ont)","ans":"on","exp":"Remplace par « il » : c'est un pronom sujet."},{"q":"Il ___ lave avant d'aller à l'école. (ce / se)","ans":"se","exp":"Devant un verbe pronominal (se laver), on écrit le pronom réfléchi."},{"q":"___ marché est très animé le samedi. (ce / se)","ans":"ce","exp":"Devant un nom, on écrit le déterminant démonstratif."},{"q":"Il ___ venir demain s'il ne pleut pas. (peu / peut)","ans":"peut","exp":"Remplace par « pouvait » : c'est le verbe pouvoir."},{"q":"Demain, nous ___ (aller) à Buea, au pied du mont Cameroun. (futur simple)","ans":"irons","exp":"Au futur simple, le verbe aller change de radical : ir-."},{"q":"Chaque matin, tu ___ (finir) tes exercices avant de partir. (présent)","ans":"finis","exp":"Verbe du 2e groupe au présent, comme réussir : je réussis, tu réussis, il réussit."},{"q":"Hier, maman a ___ (vendre) tous ses avocats. (passé composé)","ans":"vendu","exp":"Le participe passé des verbes comme vendre se termine par -u."},{"q":"Quand le car arrivera, nous ___ fini de manger. (futur antérieur, auxiliaire avoir)","ans":"aurons","exp":"Futur antérieur = auxiliaire au futur simple + participe passé."},{"q":"Vous ___ (faire) trop de bruit dans la cour. (présent)","ans":"faites","exp":"Faire est irrégulier au présent : nous faisons, vous ..., ils font."}]},
  {"id":"jx_3e_valeurs_present","titre":"Valeurs du présent et emploi des modes","emoji":"","matiere":"Français","niveau":"3eme","desc":"Présent de vérité générale, d'habitude, de narration, futur proche, subjonctif : vrai ou faux ?","gratuit":true,"type":"vf","questions":[{"q":"« La Terre tourne autour du Soleil. » Ce présent est un présent de vérité générale.","opts":["Vrai","Faux"],"ans":0,"exp":"Le fait est vrai à toutes les époques."},{"q":"« Je pars au marché Sandaga dans cinq minutes. » Ce présent exprime un passé récent.","opts":["Vrai","Faux"],"ans":1,"exp":"Il exprime un futur proche, marqué par « dans cinq minutes »."},{"q":"« Chaque samedi, ma tante cotise à la tontine. » C'est un présent d'habitude.","opts":["Vrai","Faux"],"ans":0,"exp":"« Chaque samedi » indique une action qui se répète."},{"q":"« En 1884, les Allemands signent un traité avec des chefs douala. » C'est un présent de narration, ou présent historique.","opts":["Vrai","Faux"],"ans":0,"exp":"Il raconte un fait passé comme s'il se déroulait sous nos yeux."},{"q":"« Qui va lentement va sûrement. » Ce proverbe est au présent d'énonciation.","opts":["Vrai","Faux"],"ans":1,"exp":"Un proverbe est au présent de vérité générale : il vaut en tout temps."},{"q":"« Je viens de terminer mon devoir. » La tournure « venir de » + infinitif marque un passé récent.","opts":["Vrai","Faux"],"ans":0,"exp":"L'action est achevée depuis très peu de temps."},{"q":"« Il faut que tu viennes. » Le verbe « viennes » est au présent de l'indicatif.","opts":["Vrai","Faux"],"ans":1,"exp":"Après « il faut que », on emploie le subjonctif présent."},{"q":"« Regarde : le moto-taxi traverse le carrefour. » C'est un présent d'énonciation.","opts":["Vrai","Faux"],"ans":0,"exp":"L'action se déroule au moment même où l'on parle."},{"q":"Dans un récit, l'imparfait raconte les actions de premier plan et le passé simple décrit le décor.","opts":["Vrai","Faux"],"ans":1,"exp":"C'est l'inverse : l'imparfait décrit le décor, le passé simple fait avancer l'action."},{"q":"Après « bien que », on emploie l'indicatif.","opts":["Vrai","Faux"],"ans":1,"exp":"« Bien que » est suivi du subjonctif : bien qu'il pleuve."},{"q":"« Si tu travailles, tu réussiras. » Le présent après « si » exprime ici une condition.","opts":["Vrai","Faux"],"ans":0,"exp":"La subordonnée au présent pose la condition, la principale est au futur."},{"q":"« Je souhaite qu'il pleuve sur nos champs. » « pleuve » est au présent de l'indicatif.","opts":["Vrai","Faux"],"ans":1,"exp":"Après un verbe de souhait suivi de « que », on emploie le subjonctif."},{"q":"Le présent de vérité générale change selon le moment où l'on parle.","opts":["Vrai","Faux"],"ans":1,"exp":"Il exprime une vérité valable à toutes les époques."},{"q":"« Il vit à Bertoua depuis cinq ans. » Ce présent exprime une action commencée dans le passé qui dure encore.","opts":["Vrai","Faux"],"ans":0,"exp":"« Depuis » marque une durée qui se prolonge jusqu'au moment présent."}]},
  {"id":"jx_1reA_relations_lexicales","titre":"Le sens des mots : jeu du pendu","emoji":"","matiere":"Français","niveau":"1ere A","desc":"Hyperonymes, synonymes, paronymes, connotation, polysémie, dérivation : retrouve le terme","gratuit":true,"type":"pendu","questions":[{"mot":"HYPERONYME","ind":"Mot dont le sens englobe d'autres mots : « fruit » pour mangue, safou et avocat."},{"mot":"HYPONYME","ind":"Mot au sens plus précis, inclus dans un autre : « ndolé » par rapport à « plat »."},{"mot":"SYNONYME","ind":"Mot de sens voisin : « bâtir » pour « construire »."},{"mot":"ANTONYME","ind":"Mot de sens contraire : « nord » face à « sud »."},{"mot":"PARONYME","ind":"Mot presque homonyme qu'on confond souvent : « éruption » et « irruption »."},{"mot":"HOMONYME","ind":"Mot de même prononciation mais de sens différent : « mer », « mère », « maire »."},{"mot":"DENOTATION","ind":"Sens premier et objectif d'un mot, celui du dictionnaire."},{"mot":"CONNOTATION","ind":"Sens second, affectif ou culturel, qui s'ajoute au sens premier."},{"mot":"POLYSEMIE","ind":"Propriété d'un mot qui a plusieurs sens : « opération » en mathématiques et à l'hôpital."},{"mot":"DERIVATION","ind":"Formation d'un mot par ajout d'un préfixe ou d'un suffixe : « bilinguisme » à partir de « bilingue »."},{"mot":"COMPOSITION","ind":"Formation d'un mot en assemblant deux mots : « porte-monnaie »."},{"mot":"NEOLOGISME","ind":"Mot nouveau, ou sens nouveau donné à un mot existant."}]},
  {"id":"jx_tleA_actes_langage","titre":"Actes de langage et variétés du français","emoji":"","matiere":"Français","niveau":"Tle A","desc":"Énoncés constatifs et performatifs, actes locutoire, illocutoire et perlocutoire, variations du français","gratuit":true,"type":"vf","questions":[{"q":"Pour J. L. Austin, un énoncé performatif accomplit l'action qu'il exprime : « Je déclare la séance ouverte. »","opts":["Vrai","Faux"],"ans":0,"exp":"Dire, dans ce cas, c'est faire : la séance est ouverte par la parole même."},{"q":"« Il pleut sur Limbé. » est un énoncé performatif.","opts":["Vrai","Faux"],"ans":1,"exp":"C'est un énoncé constatif : il décrit un fait et peut être vrai ou faux."},{"q":"Un énoncé constatif peut être jugé vrai ou faux.","opts":["Vrai","Faux"],"ans":0,"exp":"Il décrit un état du monde que l'on peut vérifier."},{"q":"L'acte illocutoire est l'effet produit sur le destinataire : le convaincre, l'effrayer.","opts":["Vrai","Faux"],"ans":1,"exp":"Cet effet est l'acte perlocutoire. L'illocutoire est ce que l'on fait en parlant : promettre, ordonner."},{"q":"L'acte locutoire est le fait même de produire un énoncé, avec des sons, des mots et une syntaxe.","opts":["Vrai","Faux"],"ans":0,"exp":"C'est le premier niveau de l'acte de langage."},{"q":"« Je te promets de venir à la réunion de la tontine. » réalise un acte illocutoire de promesse.","opts":["Vrai","Faux"],"ans":0,"exp":"En prononçant la phrase, le locuteur s'engage."},{"q":"« Peux-tu fermer la fenêtre ? » ne peut jamais être une demande.","opts":["Vrai","Faux"],"ans":1,"exp":"C'est souvent une demande indirecte, polie, et non une question sur une capacité."},{"q":"L'acte perlocutoire est ce que l'on fait en parlant : ordonner, promettre, baptiser.","opts":["Vrai","Faux"],"ans":1,"exp":"Ordonner, promettre ou baptiser sont des actes illocutoires."},{"q":"« Je vous déclare mari et femme », prononcé par l'officier d'état civil, est un énoncé performatif.","opts":["Vrai","Faux"],"ans":0,"exp":"Prononcée par la personne habilitée, la formule accomplit le mariage."},{"q":"Le français parlé au Cameroun a des particularités de vocabulaire : on parle d'une variété régionale, ou diatopique, du français.","opts":["Vrai","Faux"],"ans":0,"exp":"La variation diatopique dépend du lieu."},{"q":"La variation diastratique du français dépend de la région où l'on vit.","opts":["Vrai","Faux"],"ans":1,"exp":"La variation selon la région est diatopique ; la diastratique dépend du groupe social."},{"q":"La variation diaphasique correspond au changement de registre selon la situation de communication.","opts":["Vrai","Faux"],"ans":0,"exp":"On ne parle pas de la même façon à un ami et à un jury."},{"q":"Dans « Il a juré de dire la vérité », le verbe « jurer » a une valeur performative.","opts":["Vrai","Faux"],"ans":1,"exp":"Ici l'acte est rapporté, à la 3e personne et au passé : l'énoncé est constatif."},{"q":"Un énoncé performatif s'emploie de préférence au passé simple.","opts":["Vrai","Faux"],"ans":1,"exp":"Il est en général à la 1re personne du présent de l'indicatif : je promets, je jure."}]},
  {"id":"jx_6e_market_money_en","titre":"At the market: money and shopping","emoji":"","matiere":"Anglais","niveau":"6eme","desc":"Prices, coins and notes, countable and uncountable nouns, demonstratives at the market","gratuit":true,"type":"qcm","questions":[{"q":"At Mokolo market, Ewane wants to know the price of a pineapple. He asks: '___ is this pineapple?'","opts":["How much","How many","What time","Where"],"ans":0,"exp":"We use 'How much' to ask for a price."},{"q":"'Rice' is ___ noun.","opts":["a countable","an uncountable","a plural","a proper"],"ans":1,"exp":"Rice is uncountable: we say 'some rice', not 'two rices'."},{"q":"Choose the correct sentence.","opts":["I want two breads.","I want two loaves of bread.","I want two bread.","I want a breads."],"ans":1,"exp":"Bread is uncountable: we count it with 'a loaf of', 'two loaves of'."},{"q":"'___ mangoes here are ripe, but those over there are green.'","opts":["This","That","These","Those"],"ans":2,"exp":"'These' is plural and near; 'those' is plural and far."},{"q":"In Cameroon, we pay with the CFA franc. A 100 franc piece is a ___.","opts":["note","coin","cheque","card"],"ans":1,"exp":"A coin is money made of metal; a note is made of paper."},{"q":"How ___ eggs do you need for the cake?","opts":["many","much","any","lot"],"ans":0,"exp":"'How many' goes with countable nouns such as eggs."},{"q":"The seller says: 'It costs one thousand five hundred francs.' In figures, that is ___.","opts":["1,050 F","150 F","1,500 F","15,000 F"],"ans":2,"exp":"One thousand (1,000) + five hundred (500) = 1,500."},{"q":"The seller asks a customer: 'Can I ___ you?'","opts":["help","helps","helping","helped"],"ans":0,"exp":"After the modal 'can', we use the base form of the verb."},{"q":"The customer says: 'It's too expensive! Can you reduce the price?' The customer is ___.","opts":["borrowing","saving","lending","bargaining"],"ans":3,"exp":"To bargain is to discuss in order to get a lower price."},{"q":"'I would like ___ water, please.'","opts":["a","an","some","many"],"ans":2,"exp":"'Some' is used with uncountable nouns like water."},{"q":"Which word is the opposite of 'cheap'?","opts":["small","fresh","heavy","expensive"],"ans":3,"exp":"Cheap means low price; expensive means high price."},{"q":"Bih points to a pen far away and says: 'That ___ my pen.'","opts":["are","am","is","be"],"ans":2,"exp":"'That' is singular, so the verb is 'is'."},{"q":"The person who buys things at the market is the ___.","opts":["seller","customer","driver","farmer"],"ans":1,"exp":"The customer buys; the seller sells."}]},
  {"id":"jx_5e_jobs_present_continuous","titre":"Jobs and the present continuous","emoji":"","matiere":"Anglais","niveau":"5eme","desc":"Name the jobs and put the verbs in the present continuous","gratuit":true,"type":"trous","questions":[{"q":"Look! The farmer ___ (harvest) cocoa pods right now.","ans":"is harvesting","exp":"Present continuous: am / is / are + verb-ing, for an action happening now."},{"q":"A person who teaches pupils at school is a ___.","ans":"teacher","exp":"The job comes from the verb 'to teach'."},{"q":"My mother and I ___ (cook) ndole in the kitchen now.","ans":"are cooking","exp":"'My mother and I' = we, so the auxiliary is 'are'."},{"q":"A person who catches fish in the sea at Limbe is a ___.","ans":"fisherman","exp":"He goes out in a canoe or a boat with nets."},{"q":"I ___ (not / work) today because it is Sunday.","ans":"am not working","exp":"Negative form: am / is / are + not + verb-ing."},{"q":"___ you listening to the radio? Yes, I am.","ans":"Are","exp":"In questions, the auxiliary comes before the subject."},{"q":"A person who repairs cars in a garage is a ___.","ans":"mechanic","exp":"He works with engines and tools."},{"q":"The tailor ___ (sew) a kaba for the wedding.","ans":"is sewing","exp":"'The tailor' = he or she, so the auxiliary is 'is'."},{"q":"A person who bakes bread is a ___.","ans":"baker","exp":"The job comes from the verb 'to bake'."},{"q":"The pupils ___ (write) their English test at the moment.","ans":"are writing","exp":"With 'write', drop the final e before adding -ing."},{"q":"Spelling: run gives ___ in the present continuous.","ans":"running","exp":"Short verb ending consonant-vowel-consonant: double the last letter."},{"q":"A person who grows cassava and maize is a ___.","ans":"farmer","exp":"He or she works on a farm."},{"q":"What ___ the nurse doing? She is giving an injection.","ans":"is","exp":"'The nurse' is singular: what is she doing?"},{"q":"A person who defends people in a court is a ___.","ans":"lawyer","exp":"This person studied law."}]},
  {"id":"jx_3e_comparatives_restaurant","titre":"Comparatives at the restaurant","emoji":"","matiere":"Anglais","niveau":"3eme","desc":"Comparatives and superlatives, restaurant words and best buys","gratuit":true,"type":"qcm","questions":[{"q":"Mount Cameroon is ___ than Mount Manengouba.","opts":["high","higher","highest","more high"],"ans":1,"exp":"Short adjective: add -er. Mount Cameroon is the highest peak in Cameroon."},{"q":"The Sanaga is ___ river in Cameroon.","opts":["the longer","longest","the longest","more long"],"ans":2,"exp":"Superlative of a short adjective: the + adjective + -est."},{"q":"This restaurant is ___ than the one near the station.","opts":["gooder","better","more good","best"],"ans":1,"exp":"'Good' is irregular: good, better, the best."},{"q":"At this restaurant, eru is ___ expensive than rice.","opts":["more","most","much","many"],"ans":0,"exp":"Long adjective: more + adjective + than."},{"q":"The waiter asks: 'Are you ready to ___?'","opts":["borrow","order","rent","pay back"],"ans":1,"exp":"To order is to ask for the food you want."},{"q":"Douala is as busy ___ Yaounde.","opts":["than","as","like","so"],"ans":1,"exp":"Comparison of equality: as + adjective + as."},{"q":"This is the ___ meal I have ever eaten!","opts":["baddest","worse","worst","most bad"],"ans":2,"exp":"'Bad' is irregular: bad, worse, the worst."},{"q":"At the end of the meal, the customer asks for the ___.","opts":["menu","recipe","starter","bill"],"ans":3,"exp":"The bill shows how much you must pay."},{"q":"Bus A takes 2 hours from Yaounde to Douala; bus B takes 3 hours. Bus A is ___ than bus B.","opts":["faster","fast","fastest","more fast"],"ans":0,"exp":"Short adjective: fast, faster, the fastest."},{"q":"This shop offers the ___ prices in the market: it is the best buy.","opts":["lower","lowest","low","most low"],"ans":1,"exp":"Superlative: the lowest."},{"q":"Of the three sisters, Ngum is the ___.","opts":["taller","more tall","most tallest","tallest"],"ans":3,"exp":"With three or more people, we use the superlative."},{"q":"The list of dishes in a restaurant is called the ___.","opts":["bill","tip","menu","order"],"ans":2,"exp":"You read the menu before you order."},{"q":"Rice costs 600 francs a kilo and maize costs 400 francs. Maize is ___ than rice.","opts":["cheaper","more cheap","cheapest","expensiver"],"ans":0,"exp":"Short adjective: cheap, cheaper, the cheapest."}]},
  {"id":"jx_tle_conditionals_environment","titre":"Conditionals and the environment","emoji":"","matiere":"Anglais","niveau":"Tle A-C-D","desc":"Zero, first, second and third conditionals with environment vocabulary. Write full forms, not contractions.","gratuit":true,"type":"trous","questions":[{"q":"If people keep cutting down trees, the forest ___ (disappear).","ans":"will disappear","exp":"First conditional: If + present simple, will + base verb."},{"q":"If I were the mayor of Douala, I ___ (build) more drains.","ans":"would build","exp":"Second conditional: If + past simple, would + base verb."},{"q":"If they had planted trees, the soil ___ (not / be) washed away. (full form)","ans":"would not have been","exp":"Third conditional: If + past perfect, would have + past participle."},{"q":"If it ___ (rain) heavily tomorrow, the road to the farm will be flooded.","ans":"rains","exp":"In the if-clause of a first conditional, use the present simple."},{"q":"If we ___ (sort) our waste, recycling would be easier.","ans":"sorted","exp":"Second conditional: the if-clause takes the past simple."},{"q":"Unless we reduce plastic waste, our rivers ___ (be) polluted.","ans":"will be","exp":"'Unless' means 'if not'; the main clause takes will."},{"q":"If the Nyos gas disaster ___ (be) predicted, many lives would have been saved.","ans":"had been","exp":"Third conditional: If + past perfect (had + past participle)."},{"q":"The gas released when we burn wood or fuel, which traps heat in the atmosphere, is carbon ___.","ans":"dioxide","exp":"Its formula is CO2."},{"q":"Cutting down forests on a large scale is called ___.","ans":"deforestation","exp":"The prefix de- means removal."},{"q":"If you heat water to 100 °C at sea level, it ___ (boil).","ans":"boils","exp":"Zero conditional: a general truth, If + present, present."},{"q":"If she ___ (study) harder last year, she would have passed her exam.","ans":"had studied","exp":"Third conditional: an unreal situation in the past."},{"q":"Turning waste into new products is called ___.","ans":"recycling","exp":"Plastic bottles can be turned into new objects."},{"q":"If the town council ___ (collect) rubbish every day, the streets would be cleaner.","ans":"collected","exp":"Second conditional: If + past simple, would + base verb."}]},
  {"id":"jx_4e_pct_circuits","titre":"Circuits électriques : courant, tension, loi d'Ohm","emoji":"","matiere":"PCT","niveau":"4eme","desc":"Ampèremètre, voltmètre, lois des intensités et des tensions, loi d'Ohm. Écris les nombres sans espace.","gratuit":true,"type":"trous","questions":[{"q":"L'appareil qui mesure l'intensité du courant électrique s'appelle un ___.","ans":"ampèremètre","exp":"Il se branche en série dans le circuit."},{"q":"L'unité de la tension électrique est le ___.","ans":"volt","exp":"Son symbole est V. Elle porte le nom du savant italien Volta."},{"q":"L'unité de l'intensité du courant électrique est l'___.","ans":"ampère","exp":"Son symbole est A."},{"q":"Dans un circuit en série, l'intensité du courant est la ___ en tout point.","ans":"même","exp":"Loi d'unicité de l'intensité dans un circuit série."},{"q":"Loi d'Ohm : U = R × I. Un résistor de 100 Ω traversé par un courant de 0,2 A a une tension de ___ V à ses bornes.","ans":"20","exp":"U = 100 × 0,2."},{"q":"Un résistor de 220 Ω est soumis à une tension de 11 V. Il est traversé par un courant de ___ A.","ans":"0,05","exp":"I = U ÷ R = 11 ÷ 220."},{"q":"Dans un circuit en dérivation, l'intensité du courant principal est égale à la ___ des intensités des branches.","ans":"somme","exp":"Loi des nœuds : ce qui arrive à un nœud en repart."},{"q":"Par convention, le courant sort du générateur par la borne ___. (positive ou négative)","ans":"positive","exp":"Sens conventionnel : de la borne + vers la borne - à l'extérieur du générateur."},{"q":"Le barrage de Nachtigal, sur la Sanaga, produit de l'électricité grâce à l'énergie de l'___.","ans":"eau","exp":"Une centrale hydroélectrique transforme l'énergie d'un fleuve qui descend en rotation de turbines reliées à des alternateurs."},{"q":"Dans une maison, les prises et les lampes sont montées en ___ pour fonctionner indépendamment. (série ou dérivation)","ans":"dérivation","exp":"Si une lampe grille, les autres restent allumées."},{"q":"Une lampe prévue pour 6 V, branchée sur une pile de 4,5 V, brille ___ que la normale. (plus ou moins)","ans":"moins","exp":"Elle reçoit une tension plus faible que sa tension nominale."},{"q":"Le symbole Ω est celui de l'unité de résistance électrique, l'___.","ans":"ohm","exp":"Elle porte le nom d'un physicien allemand du XIXe siècle, auteur de la loi U = R × I."},{"q":"Deux lampes en série ont 2,5 V et 3,5 V à leurs bornes. La tension aux bornes du générateur est ___ V.","ans":"6","exp":"En série, les tensions s'additionnent : 2,5 + 3,5."},{"q":"1 A = ___ mA","ans":"1000","exp":"Le préfixe milli signifie un millième."}]},
  {"id":"jx_3e_pct_mole_ph","titre":"Atomes, mole et pH","emoji":"","matiere":"PCT","niveau":"3eme","desc":"Atome, ions, masse molaire, concentration et pH des solutions de la maison et des champs","gratuit":true,"type":"qcm","questions":[{"q":"À 25 °C, le pH d'une solution neutre vaut :","opts":["0","7","14","1"],"ans":1,"exp":"En dessous de 7 la solution est acide, au-dessus elle est basique."},{"q":"Une solution de pH = 3 est :","opts":["basique","neutre","acide","salée"],"ans":2,"exp":"Un pH inférieur à 7 indique une solution acide."},{"q":"Quel produit de la maison est basique ?","opts":["le vinaigre","le jus de citron","l'eau savonneuse","le jus de pamplemousse"],"ans":2,"exp":"L'eau savonneuse a un pH supérieur à 7 ; les trois autres sont acides."},{"q":"Masse molaire de l'eau H2O (H = 1 g/mol ; O = 16 g/mol) :","opts":["17 g/mol","18 g/mol","16 g/mol","34 g/mol"],"ans":1,"exp":"M = 2 × 1 + 16 = 18 g/mol."},{"q":"Combien de moles y a-t-il dans 36 g d'eau ?","opts":["1 mol","0,5 mol","18 mol","2 mol"],"ans":3,"exp":"n = m ÷ M = 36 ÷ 18 = 2 mol."},{"q":"Un atome est électriquement neutre parce qu'il possède autant de :","opts":["protons que de neutrons","protons que d'électrons","neutrons que d'électrons","nucléons que d'électrons"],"ans":1,"exp":"Chaque proton (+) est compensé par un électron (-)."},{"q":"L'ion Na+ provient d'un atome de sodium qui a :","opts":["gagné un électron","perdu un proton","perdu un électron","gagné un proton"],"ans":2,"exp":"En perdant un électron, l'atome garde ses protons et devient positif."},{"q":"On dissout 0,2 mol de sel dans 0,5 L d'eau. La concentration molaire vaut :","opts":["0,4 mol/L","0,1 mol/L","2,5 mol/L","1 mol/L"],"ans":0,"exp":"C = n ÷ V = 0,2 ÷ 0,5 = 0,4 mol/L."},{"q":"Le papier pH ou le pH-mètre sert à :","opts":["mesurer une masse","mesurer l'acidité d'une solution","mesurer une température","mesurer un volume"],"ans":1,"exp":"Le pH indique si une solution est acide, neutre ou basique."},{"q":"Quand on dilue une solution acide avec de l'eau, son pH :","opts":["diminue","reste égal","devient 0","augmente en se rapprochant de 7"],"ans":3,"exp":"La solution devient moins acide : son pH monte vers 7 sans le dépasser."},{"q":"Le symbole de l'unité de quantité de matière (la mole) est :","opts":["M","g","mol","L"],"ans":2,"exp":"M désigne la masse molaire, en g/mol."},{"q":"Un agriculteur de l'Ouest veut corriger un sol trop acide. Il ajoute :","opts":["de la chaux","du vinaigre","du jus de citron","de l'acide chlorhydrique"],"ans":0,"exp":"La chaux est basique : elle fait remonter le pH du sol."},{"q":"La formule de l'ion chlorure est :","opts":["Cl+","Cl-","Cl2","Cl2-"],"ans":1,"exp":"L'atome de chlore gagne un électron et devient l'ion chlorure."}]},
  {"id":"jx_2ndeC_lumiere","titre":"La lumière : propagation, réflexion, réfraction","emoji":"","matiere":"Physique","niveau":"2nde C","desc":"Sources, propagation rectiligne, réflexion, réfraction, réflexion totale : vrai ou faux ?","gratuit":true,"type":"vf","questions":[{"q":"Dans un milieu homogène et transparent, la lumière se propage en ligne droite.","opts":["Vrai","Faux"],"ans":0,"exp":"C'est le principe de la propagation rectiligne de la lumière."},{"q":"La vitesse de la lumière dans le vide vaut environ 300 000 km/h.","opts":["Vrai","Faux"],"ans":1,"exp":"Elle vaut environ 300 000 km par seconde, soit 3 × 10 puissance 8 m/s."},{"q":"La Lune est une source primaire de lumière.","opts":["Vrai","Faux"],"ans":1,"exp":"La Lune diffuse la lumière qu'elle reçoit du Soleil : c'est une source secondaire."},{"q":"Pour la réflexion, l'angle de réflexion est égal à l'angle d'incidence.","opts":["Vrai","Faux"],"ans":0,"exp":"C'est la deuxième loi de Descartes pour la réflexion."},{"q":"Quand la lumière passe de l'air dans l'eau, le rayon se rapproche de la normale.","opts":["Vrai","Faux"],"ans":0,"exp":"L'eau est plus réfringente que l'air."},{"q":"La réflexion totale peut se produire quand la lumière passe de l'air dans le verre.","opts":["Vrai","Faux"],"ans":1,"exp":"Elle ne se produit que si la lumière passe d'un milieu plus réfringent à un milieu moins réfringent."},{"q":"Pour la réfraction : n1 × sin i1 = n2 × sin i2.","opts":["Vrai","Faux"],"ans":0,"exp":"C'est la loi de Snell-Descartes."},{"q":"L'indice de réfraction d'un milieu transparent est inférieur à 1.","opts":["Vrai","Faux"],"ans":1,"exp":"Il est supérieur ou égal à 1 : 1 pour le vide, environ 1,33 pour l'eau."},{"q":"Un pêcheur de Limbé voit un poisson moins profond qu'il ne l'est réellement, à cause de la réfraction.","opts":["Vrai","Faux"],"ans":0,"exp":"Les rayons sont déviés en sortant de l'eau, ce qui relève l'image."},{"q":"La fibre optique guide la lumière par des réflexions totales successives.","opts":["Vrai","Faux"],"ans":0,"exp":"La lumière reste piégée dans le cœur de la fibre."},{"q":"Une ombre se forme parce que la lumière contourne facilement les obstacles opaques.","opts":["Vrai","Faux"],"ans":1,"exp":"L'ombre existe justement parce que la lumière se propage en ligne droite."},{"q":"La diffraction est plus marquée quand l'ouverture est très grande devant la longueur d'onde.","opts":["Vrai","Faux"],"ans":1,"exp":"Elle est marquée quand l'ouverture est petite, comparable à la longueur d'onde."},{"q":"Dans une chambre noire, l'image d'un objet est renversée.","opts":["Vrai","Faux"],"ans":0,"exp":"Les rayons se croisent au niveau du trou."},{"q":"Un miroir plan donne d'un objet une image plus grande que l'objet.","opts":["Vrai","Faux"],"ans":1,"exp":"L'image donnée par un miroir plan a la même taille que l'objet."}]},
  {"id":"jx_1re_energie_travail","titre":"Travail, puissance et énergie","emoji":"","matiere":"Physique","niveau":"1ere C-D","desc":"Travail d'une force, puissance, énergies cinétique, potentielle et mécanique (g = 10 N/kg). Écris les nombres sans espace.","gratuit":true,"type":"trous","questions":[{"q":"Au port de Douala, un docker soulève à vitesse constante un sac de 50 kg de 1,2 m (g = 10 N/kg). Le travail de sa force vaut ___ J.","ans":"600","exp":"À vitesse constante, sa force compense le poids : W = m × g × h."},{"q":"Une force de 200 N pousse une brouette sur 15 m, dans le sens du déplacement. Son travail vaut ___ J.","ans":"3000","exp":"W = F × d quand la force et le déplacement ont même direction et même sens."},{"q":"Ce travail de 3000 J est fourni en 60 s. La puissance moyenne vaut ___ W.","ans":"50","exp":"P = W ÷ t."},{"q":"Une moto et son conducteur (150 kg) roulent à 10 m/s. Leur énergie cinétique vaut ___ J.","ans":"7500","exp":"Ec = ½ × m × v² = 0,5 × 150 × 10 × 10."},{"q":"L'unité internationale de puissance est le ___.","ans":"watt","exp":"1 W = 1 J/s."},{"q":"Une force perpendiculaire au déplacement effectue un travail ___.","ans":"nul","exp":"W = F × d × cos 90° et cos 90° = 0."},{"q":"Une mangue de 0,3 kg tombe d'une branche située à 5 m (g = 10 N/kg). Son énergie potentielle de pesanteur diminue de ___ J.","ans":"15","exp":"Variation = m × g × h = 0,3 × 10 × 5."},{"q":"En l'absence de frottements, l'énergie mécanique d'un système se ___.","ans":"conserve","exp":"L'énergie potentielle se transforme en énergie cinétique et inversement."},{"q":"Sans frottement de l'air, cette mangue tombée de 5 m arrive au sol à ___ m/s.","ans":"10","exp":"v = racine carrée de (2 × g × h) = racine carrée de 100."},{"q":"Si la vitesse d'un véhicule double, son énergie cinétique est multipliée par ___.","ans":"4","exp":"Ec dépend du carré de la vitesse."},{"q":"Théorème de l'énergie cinétique : la variation de l'énergie cinétique est égale à la somme des ___ des forces extérieures.","ans":"travaux","exp":"On fait le bilan des forces, puis on calcule le travail de chacune."},{"q":"1000 kg d'eau descendent de 50 m dans la conduite d'un barrage (g = 10 N/kg). L'énergie potentielle perdue vaut ___ kJ.","ans":"500","exp":"E = m × g × h = 500 000 J, à convertir en kilojoules."},{"q":"1 kWh = ___ kJ","ans":"3600","exp":"1 kWh = 1000 W × 3600 s = 3 600 000 J."},{"q":"Un moteur de 2 kW fonctionne pendant 30 s. Il fournit ___ kJ.","ans":"60","exp":"E = P × t = 2000 × 30 = 60 000 J."}]},
  {"id":"jx_tle_radioactivite","titre":"Noyaux et radioactivité","emoji":"","matiere":"Physique","niveau":"Tle C-D","desc":"Composition des noyaux, désintégrations, décroissance radioactive, fission, fusion et radioprotection","gratuit":true,"type":"qcm","questions":[{"q":"Le noyau d'uranium 238 (Z = 92) contient :","opts":["92 neutrons et 146 protons","92 protons et 146 neutrons","238 protons","92 protons et 238 neutrons"],"ans":1,"exp":"Z = 92 protons ; N = A - Z = 238 - 92 = 146 neutrons."},{"q":"Deux isotopes d'un même élément ont :","opts":["le même nombre de neutrons","le même nombre de masse","le même nombre de protons et des nombres de neutrons différents","des numéros atomiques différents"],"ans":2,"exp":"Même élément = même Z ; seul le nombre de neutrons change."},{"q":"Lors d'une désintégration alpha, le noyau père émet :","opts":["un électron","un noyau d'hélium 4","un photon seulement","un neutron"],"ans":1,"exp":"La particule alpha est un noyau d'hélium : A diminue de 4 et Z de 2."},{"q":"Lors d'une désintégration bêta moins, le numéro atomique Z :","opts":["augmente de 1","diminue de 1","reste le même","diminue de 2"],"ans":0,"exp":"Un neutron se transforme en proton en émettant un électron."},{"q":"Une source a une demi-vie de 8 jours. Au bout de 24 jours, il reste :","opts":["la moitié des noyaux","le quart des noyaux","le huitième des noyaux","le tiers des noyaux"],"ans":2,"exp":"24 jours = 3 demi-vies : 1/2 × 1/2 × 1/2 = 1/8."},{"q":"La loi de décroissance radioactive s'écrit :","opts":["N(t) = N0 × e^(-λt)","N(t) = N0 × e^(λt)","N(t) = N0 - λt","N(t) = λ × N0 × t"],"ans":0,"exp":"Le nombre de noyaux diminue de façon exponentielle."},{"q":"La demi-vie t½ et la constante radioactive λ sont liées par :","opts":["t½ = λ × ln 2","t½ = ln 2 / λ","t½ = 1 / λ","t½ = 2λ"],"ans":1,"exp":"On résout N0/2 = N0 × e^(-λt½)."},{"q":"L'activité d'une source radioactive s'exprime en :","opts":["joules","grays","watts","becquerels"],"ans":3,"exp":"1 Bq = une désintégration par seconde."},{"q":"La fission nucléaire est :","opts":["la réunion de deux noyaux légers","la cassure d'un noyau lourd en deux noyaux plus légers","l'émission d'un électron","la capture d'un proton"],"ans":1,"exp":"Elle est provoquée par un neutron et libère de l'énergie."},{"q":"La fusion nucléaire se produit naturellement :","opts":["au cœur du Soleil","dans les centrales nucléaires actuelles","dans les barrages hydroélectriques","dans les piles électriques"],"ans":0,"exp":"Des noyaux d'hydrogène y fusionnent pour former de l'hélium."},{"q":"La relation d'Einstein entre masse et énergie s'écrit :","opts":["E = mgh","E = ½mv²","E = mc²","E = hν²"],"ans":2,"exp":"c est la vitesse de la lumière dans le vide."},{"q":"En archéologie, le carbone 14 sert à :","opts":["mesurer la température","dater des restes d'êtres vivants","produire de l'électricité","soigner le paludisme"],"ans":1,"exp":"Sa demi-vie est d'environ 5 700 ans."},{"q":"Pour se protéger des rayonnements, on joue sur la distance, la durée d'exposition et :","opts":["la chaleur","l'humidité","la vitesse","un écran"],"ans":3,"exp":"Plomb, béton ou eau arrêtent une grande partie des rayonnements."}]},
  {"id":"jx_6e_sciences_aliments","titre":"Aliments, nutrition et transformation","emoji":"","matiere":"Sciences","niveau":"6eme","desc":"Catégories d'aliments, maladies par carence et par excès, transformation des produits agricoles","gratuit":true,"type":"vf","questions":[{"q":"Le ndolé préparé avec des arachides et du poisson apporte des protéines qui servent à construire le corps.","opts":["Vrai","Faux"],"ans":0,"exp":"Arachides et poisson sont des aliments de construction."},{"q":"Le manioc, le plantain et le riz sont surtout des aliments énergétiques, riches en glucides.","opts":["Vrai","Faux"],"ans":0,"exp":"Ils fournissent l'énergie dont le corps a besoin."},{"q":"La mangue et la papaye apportent surtout des lipides.","opts":["Vrai","Faux"],"ans":1,"exp":"Ces fruits apportent surtout des vitamines, des sels minéraux et des sucres."},{"q":"Le kwashiorkor est une maladie due à un manque de protéines chez le jeune enfant.","opts":["Vrai","Faux"],"ans":0,"exp":"C'est une maladie par carence."},{"q":"Le goitre est dû à un excès d'iode.","opts":["Vrai","Faux"],"ans":1,"exp":"Il est dû à un manque d'iode ; c'est pourquoi on vend du sel iodé."},{"q":"L'obésité est une maladie par carence.","opts":["Vrai","Faux"],"ans":1,"exp":"C'est une maladie par excès d'aliments, surtout gras et sucrés."},{"q":"Une ration équilibrée contient des aliments de construction, d'énergie et de protection.","opts":["Vrai","Faux"],"ans":0,"exp":"Il faut les trois groupes à chaque repas, ou au moins chaque jour."},{"q":"L'huile de palme est un aliment riche en lipides.","opts":["Vrai","Faux"],"ans":0,"exp":"Les huiles et graisses sont des aliments énergétiques."},{"q":"Le scorbut est dû à un excès de vitamine C.","opts":["Vrai","Faux"],"ans":1,"exp":"Il est dû à un manque de vitamine C, présente dans les fruits frais."},{"q":"Pour extraire l'huile de palme, on cuit les fruits du palmier, puis on les pile ou on les presse.","opts":["Vrai","Faux"],"ans":0,"exp":"La chaleur et la pression font sortir l'huile de la pulpe."},{"q":"Consommer souvent beaucoup de sucre et de friture peut favoriser le diabète et l'obésité.","opts":["Vrai","Faux"],"ans":0,"exp":"Ce sont des maladies liées aux excès alimentaires."},{"q":"Le safou et l'avocat sont des fruits qui ne contiennent aucune matière grasse.","opts":["Vrai","Faux"],"ans":1,"exp":"Ce sont au contraire des fruits riches en matières grasses."},{"q":"Transformé en bâtons de manioc ou en gari, le manioc se conserve plus longtemps que frais.","opts":["Vrai","Faux"],"ans":0,"exp":"La transformation permet de conserver et de vendre plus loin."},{"q":"L'anémie peut être causée par un excès de fer.","opts":["Vrai","Faux"],"ans":1,"exp":"Elle est souvent liée à un manque de fer."}]},
  {"id":"jx_5e_sciences_etats","titre":"États de la matière et mélanges : pendu","emoji":"","matiere":"Sciences","niveau":"5eme","desc":"Changements d'état, masse volumique et techniques de séparation des mélanges","gratuit":true,"type":"pendu","questions":[{"mot":"FUSION","ind":"Passage de l'état solide à l'état liquide : le beurre de karité qui fond au soleil."},{"mot":"SOLIDIFICATION","ind":"Passage de l'état liquide à l'état solide : l'eau qui devient glace au congélateur."},{"mot":"VAPORISATION","ind":"Passage de l'état liquide à l'état gazeux."},{"mot":"CONDENSATION","ind":"Passage de l'état gazeux à l'état liquide : la buée sur une bouteille fraîche."},{"mot":"EBULLITION","ind":"Vaporisation rapide, avec de grosses bulles, de l'eau qui bout dans la marmite."},{"mot":"EVAPORATION","ind":"Vaporisation lente, à la surface du liquide : le linge qui sèche au soleil."},{"mot":"DECANTATION","ind":"On laisse reposer l'eau boueuse d'un puits pour que la terre tombe au fond."},{"mot":"FILTRATION","ind":"On fait passer un mélange à travers un tissu ou un papier pour retenir les particules solides."},{"mot":"DISTILLATION","ind":"Technique qui sépare les liquides d'un mélange par vaporisation puis condensation."},{"mot":"HOMOGENE","ind":"Se dit d'un mélange dont on ne distingue pas les constituants à l'œil nu : l'eau sucrée."},{"mot":"HETEROGENE","ind":"Se dit d'un mélange dont on voit les constituants : l'eau et le sable."},{"mot":"DENSITE","ind":"Rapport, sans unité, entre la masse volumique d'un corps et celle de l'eau."}]},
  {"id":"jx_4e_svt_volcans","titre":"Volcans du Cameroun","emoji":"","matiere":"SVT","niveau":"4eme","desc":"Éruptions, dynamismes, roches volcaniques et risques, du mont Cameroun au lac Nyos","gratuit":true,"type":"qcm","questions":[{"q":"Le mont Cameroun, volcan encore actif, se trouve dans la région :","opts":["du Littoral","du Sud-Ouest","de l'Ouest","du Centre"],"ans":1,"exp":"Il domine Buea et Limbé ; c'est le plus haut sommet du pays."},{"q":"La roche fondue et très chaude qui monte des profondeurs s'appelle :","opts":["le granite","le calcaire","le magma","l'argile"],"ans":2,"exp":"Le magma se forme en profondeur et s'accumule dans une chambre magmatique."},{"q":"Quand le magma arrive en surface et s'écoule, on l'appelle :","opts":["la lave","la cendre","le basalte","un sédiment"],"ans":0,"exp":"La lave est le magma qui a perdu une partie de ses gaz en surface."},{"q":"Un volcan effusif émet surtout :","opts":["des nuées ardentes","uniquement des gaz","de la boue froide","des coulées de lave fluide"],"ans":3,"exp":"Sa lave est fluide : les gaz s'échappent sans grandes explosions."},{"q":"Un volcan explosif est caractérisé par :","opts":["une lave très fluide","une lave visqueuse et des explosions","l'absence de gaz","de longues coulées lentes"],"ans":1,"exp":"La lave visqueuse retient les gaz, qui finissent par exploser."},{"q":"La roche noire formée par le refroidissement rapide d'une lave fluide est :","opts":["le grès","le marbre","le basalte","le calcaire"],"ans":2,"exp":"Le basalte est très répandu sur la ligne volcanique du Cameroun."},{"q":"Le conduit par lequel le magma monte jusqu'au cratère s'appelle :","opts":["la chambre magmatique","la cheminée","le cône","la faille"],"ans":1,"exp":"La cheminée relie la chambre magmatique au cratère."},{"q":"En 1986, le lac Nyos a libéré brutalement un nuage de :","opts":["dioxyde de carbone","dioxygène","vapeur d'eau pure","diazote"],"ans":0,"exp":"Ce gaz plus lourd que l'air a envahi les vallées et asphyxié hommes et bêtes."},{"q":"Le lac Nyos se situe dans la région :","opts":["de l'Est","de l'Adamaoua","du Sud","du Nord-Ouest"],"ans":3,"exp":"C'est un lac de cratère de la ligne volcanique du Cameroun."},{"q":"Les sols volcaniques, autour du mont Cameroun ou dans l'Ouest, sont réputés :","opts":["toujours stériles","très fertiles","salés","sableux et pauvres"],"ans":1,"exp":"Les roches volcaniques altérées libèrent des éléments minéraux utiles aux plantes."},{"q":"Pour prévenir le risque volcanique, il faut surtout :","opts":["surveiller le volcan et préparer l'évacuation","construire au bord du cratère","boucher le cratère","ignorer les signes"],"ans":0,"exp":"La surveillance permet d'alerter les populations à temps."},{"q":"Un signe fréquent qui annonce une éruption est :","opts":["la baisse du niveau de la mer","un arc-en-ciel","la multiplication de petits séismes","la chute des feuilles"],"ans":2,"exp":"La montée du magma fait vibrer et gonfler le sol."},{"q":"Le mont Cameroun est entré en éruption récemment, notamment en :","opts":["1850 seulement","1960","1984","1999 et 2000"],"ans":3,"exp":"Ces éruptions ont produit des coulées de lave sur ses flancs."}]},
  {"id":"jx_tle_message_nerveux","titre":"Le message nerveux","emoji":"","matiere":"SVT","niveau":"Tle C-D","desc":"Potentiel de repos, potentiel d'action, conduction et transmission synaptique","gratuit":true,"type":"trous","questions":[{"q":"Au repos, la face interne de la membrane d'un neurone est chargée ___ par rapport à la face externe.","ans":"négativement","exp":"On mesure une différence de potentiel négative entre l'intérieur et l'extérieur."},{"q":"Le potentiel de repos d'un neurone est voisin de moins ___ mV.","ans":"70","exp":"Il se mesure avec un oscilloscope et deux électrodes, l'une dans la fibre et l'autre à sa surface."},{"q":"Les ions ___ (K+) sont plus concentrés à l'intérieur de la cellule qu'à l'extérieur.","ans":"potassium","exp":"Les ions sodium (Na+), eux, sont plus concentrés à l'extérieur."},{"q":"La phase de dépolarisation du potentiel d'action est due à une entrée massive d'ions ___.","ans":"sodium","exp":"Des canaux voltage-dépendants s'ouvrent brusquement pour l'ion Na+."},{"q":"Une stimulation d'intensité inférieure au ___ ne déclenche pas de potentiel d'action.","ans":"seuil","exp":"En dessous de cette valeur, la réponse reste locale."},{"q":"Le potentiel d'action d'une fibre obéit à la loi du « tout ou ___ ».","ans":"rien","exp":"Au-dessus du seuil, son amplitude ne dépend plus de l'intensité de la stimulation."},{"q":"Le long d'une fibre myélinisée, la conduction est dite ___ : elle saute de nœud de Ranvier en nœud de Ranvier.","ans":"saltatoire","exp":"C'est ce qui la rend beaucoup plus rapide."},{"q":"Juste après un potentiel d'action, la fibre est un moment inexcitable : c'est la période ___.","ans":"réfractaire","exp":"Elle empêche le message de repartir en arrière."},{"q":"L'espace étroit entre l'élément présynaptique et l'élément postsynaptique s'appelle la fente ___.","ans":"synaptique","exp":"Le neurotransmetteur y diffuse."},{"q":"Le neurotransmetteur libéré à la jonction neuromusculaire est l'___.","ans":"acétylcholine","exp":"Elle se fixe sur des récepteurs de la membrane de la fibre musculaire."},{"q":"Plus la stimulation est intense, plus la ___ des potentiels d'action augmente : c'est le codage du message nerveux.","ans":"fréquence","exp":"L'amplitude, elle, ne change pas."},{"q":"La vitesse de conduction est plus grande dans les fibres myélinisées et de gros ___.","ans":"diamètre","exp":"Une fibre épaisse oppose moins de résistance au courant local."},{"q":"Une synapse dont le neurotransmetteur provoque une hyperpolarisation du neurone postsynaptique est dite ___.","ans":"inhibitrice","exp":"Elle éloigne le neurone de son seuil d'excitation."},{"q":"La gaine qui entoure certains axones et accélère la conduction est la gaine de ___.","ans":"myéline","exp":"Elle est interrompue au niveau des nœuds de Ranvier."}]},
  {"id":"jx_5e_empires_pendu","titre":"Peuples et empires anciens : pendu","emoji":"","matiere":"Histoire","niveau":"5eme","desc":"Pygmées, Sao, migrations et grands empires africains : retrouve le mot","gratuit":true,"type":"pendu","questions":[{"mot":"SAO","ind":"Peuple ancien du bassin du lac Tchad, connu pour ses objets en terre cuite et en bronze."},{"mot":"PYGMEES","ind":"Peuples de la forêt considérés comme les premiers habitants du Cameroun."},{"mot":"BAKA","ind":"Peuple de la forêt de l'Est du Cameroun, de tradition de chasse et de cueillette."},{"mot":"MIGRATIONS","ind":"Déplacements de peuples, bantous ou soudanais, qui ont façonné le peuplement du Cameroun."},{"mot":"TCHAD","ind":"Lac autour duquel se sont développés le Kanem et la civilisation sao."},{"mot":"BORNOU","ind":"Région à l'ouest du lac Tchad où le Kanem s'est déplacé : on parle du Kanem-___."},{"mot":"GHANA","ind":"Le plus ancien des grands empires du Soudan occidental, surnommé le pays de l'or."},{"mot":"SOUNDIATA","ind":"Fondateur de l'empire du Mali, vainqueur de la bataille de Kirina."},{"mot":"MOUSSA","ind":"Souverain du Mali (Kankou ___) dont le pèlerinage à La Mecque en 1324 est resté célèbre."},{"mot":"TOMBOUCTOU","ind":"Ville de l'empire du Mali, célèbre pour ses mosquées et ses manuscrits."},{"mot":"ZIMBABWE","ind":"Royaume d'Afrique australe connu pour ses grandes enceintes de pierre."},{"mot":"CONGO","ind":"Royaume d'Afrique centrale dont la capitale était Mbanza Kongo."}]},
  {"id":"jx_3e_cameroun_dates","titre":"Le Cameroun de 1884 à 1972","emoji":"","matiere":"Histoire","niveau":"3eme","desc":"Protectorat allemand, mandat, tutelle, nationalisme, indépendance et réunification : complète les dates et les noms","gratuit":true,"type":"trous","questions":[{"q":"Le traité germano-douala, qui fait du Cameroun un protectorat allemand, est signé le 12 juillet ___.","ans":"1884","exp":"C'est l'année où s'ouvre, en novembre, la conférence de Berlin."},{"q":"Après la Première Guerre mondiale, le Cameroun est placé sous mandat de la Société des ___ (SDN).","ans":"Nations","exp":"Cette organisation est l'ancêtre de l'ONU."},{"q":"Partagé dès 1919, le Cameroun est officiellement confié en mandat à la France et au Royaume-Uni en ___.","ans":"1922","exp":"C'est la première date du chapitre « Le Cameroun sous mandat »."},{"q":"Le parti nationaliste UPC est fondé le 10 avril ___.","ans":"1948","exp":"Trois ans après la fin de la Deuxième Guerre mondiale."},{"q":"Ruben Um Nyobe, secrétaire général de l'UPC, est tué le 13 septembre ___.","ans":"1958","exp":"Deux ans avant l'indépendance."},{"q":"Le Cameroun sous tutelle française devient indépendant le 1er janvier ___.","ans":"1960","exp":"La même année que de nombreux pays d'Afrique."},{"q":"Lors du plébiscite du 11 février 1961, le Southern Cameroons choisit de rejoindre la République du ___.","ans":"Cameroun","exp":"C'est la partie anglophone du Sud qui fait ce choix."},{"q":"Lors du même plébiscite, le Northern Cameroons choisit de rejoindre le ___.","ans":"Nigeria","exp":"Le pays voisin à l'ouest, alors sous administration britannique lui aussi."},{"q":"La conférence constitutionnelle qui prépare la réunification se tient en juillet 1961 à ___.","ans":"Foumban","exp":"Ville de la région de l'Ouest, siège du royaume bamoun."},{"q":"La République fédérale du Cameroun naît le 1er octobre ___.","ans":"1961","exp":"C'est l'année du plébiscite."},{"q":"Le référendum du 20 mai ___ remplace l'État fédéral par un État unitaire.","ans":"1972","exp":"Onze ans après la réunification."},{"q":"Rudolf Duala Manga ___, chef douala opposé à l'expropriation de son peuple, est pendu par les Allemands en 1914.","ans":"Bell","exp":"Il appartient à une grande famille de chefs douala."},{"q":"Le premier président du Cameroun indépendant est Ahmadou ___.","ans":"Ahidjo","exp":"Il gouverne de 1960 à 1982."},{"q":"Pendant la Première Guerre mondiale, les troupes alliées chassent les Allemands du Cameroun en ___.","ans":"1916","exp":"La dernière place allemande, Mora, capitule en février de cette année."}]},
  {"id":"jx_1reA_kamerun","titre":"Le Cameroun sous administration étrangère","emoji":"","matiere":"Histoire","niveau":"1ere A","desc":"Du Kamerun allemand au partage franco-britannique : vrai ou faux ?","gratuit":true,"type":"vf","questions":[{"q":"Le nom « Cameroun » vient du portugais « Rio dos Camarões », la rivière des crevettes.","opts":["Vrai","Faux"],"ans":0,"exp":"Les navigateurs portugais ont ainsi nommé l'estuaire du Wouri."},{"q":"Les Portugais arrivent sur la côte camerounaise au XIXe siècle.","opts":["Vrai","Faux"],"ans":1,"exp":"Ils y arrivent au XVe siècle, vers 1472."},{"q":"En 1884, Gustav Nachtigal signe au nom de l'Allemagne des traités avec des chefs douala.","opts":["Vrai","Faux"],"ans":0,"exp":"Ces traités font du Cameroun un protectorat allemand."},{"q":"Le Kamerun allemand avait exactement les mêmes frontières que le Cameroun actuel.","opts":["Vrai","Faux"],"ans":1,"exp":"Ses frontières ont changé, notamment avec l'accord franco-allemand de 1911."},{"q":"Par l'accord franco-allemand de 1911, l'Allemagne agrandit le Kamerun en échange de la reconnaissance du protectorat français sur le Maroc.","opts":["Vrai","Faux"],"ans":0,"exp":"Les territoires ajoutés forment le Neukamerun."},{"q":"La conférence de Berlin (1884-1885) fixe des règles pour le partage de l'Afrique entre puissances européennes.","opts":["Vrai","Faux"],"ans":0,"exp":"Elle impose notamment l'occupation effective des territoires revendiqués."},{"q":"Après la défaite allemande de 1916, le Cameroun est partagé entre la France et le Royaume-Uni.","opts":["Vrai","Faux"],"ans":0,"exp":"Le partage provisoire de 1916 est confirmé en 1919."},{"q":"La partie confiée au Royaume-Uni représentait la plus grande part du territoire.","opts":["Vrai","Faux"],"ans":1,"exp":"Elle n'en représentait qu'environ un cinquième ; la France reçut le reste."},{"q":"Le Cameroun britannique était administré comme une partie du Nigeria voisin.","opts":["Vrai","Faux"],"ans":0,"exp":"Il n'avait pas d'administration propre, à la différence du Cameroun français."},{"q":"Sous administration française, le régime de l'indigénat permettait de punir les indigènes sans jugement.","opts":["Vrai","Faux"],"ans":0,"exp":"Il donnait aux administrateurs des pouvoirs de sanction directe."},{"q":"Le travail forcé n'a jamais existé au Cameroun sous administration étrangère.","opts":["Vrai","Faux"],"ans":1,"exp":"Routes, voies ferrées et plantations ont été construites en partie par le travail forcé."},{"q":"Rudolf Duala Manga Bell fut exécuté par les Français en 1914.","opts":["Vrai","Faux"],"ans":1,"exp":"Il fut pendu par les Allemands en août 1914."},{"q":"Les Camerounais n'ont opposé aucune résistance à la pénétration allemande.","opts":["Vrai","Faux"],"ans":1,"exp":"Plusieurs peuples ont résisté, souvent les armes à la main."},{"q":"Martin-Paul Samba fut exécuté par les Allemands en 1914.","opts":["Vrai","Faux"],"ans":0,"exp":"Ancien officier de l'armée allemande, il fut fusillé à Ebolowa."}]},
  {"id":"jx_tleA_cameroun_independant","titre":"Du nationalisme au Cameroun d'aujourd'hui","emoji":"","matiere":"Histoire","niveau":"Tle A","desc":"Tutelle de l'ONU, nationalisme, Cameroun de 1960 à nos jours : dates, partis, institutions","gratuit":true,"type":"qcm","questions":[{"q":"Le Cameroun est placé sous la tutelle de l'ONU par les accords approuvés le :","opts":["1er janvier 1960","13 décembre 1946","20 mai 1972","4 août 1914"],"ans":1,"exp":"La tutelle remplace le mandat de la SDN après la Deuxième Guerre mondiale."},{"q":"Le parti créé en 1948 qui réclame l'indépendance et la réunification est :","opts":["l'UPC","l'UC","le RDPC","le SDF"],"ans":0,"exp":"L'Union des populations du Cameroun, de Ruben Um Nyobe."},{"q":"Les deux revendications principales de l'UPC étaient :","opts":["le fédéralisme et la monarchie","le rattachement à la France","l'indépendance et la réunification","la création de la CEMAC"],"ans":2,"exp":"Elle voulait l'indépendance et l'union des deux Cameroun."},{"q":"Le passage de l'État fédéral à l'État unitaire est décidé par le référendum du :","opts":["1er octobre 1961","20 mai 1972","6 novembre 1982","18 janvier 1996"],"ans":1,"exp":"Le 20 mai est depuis la fête nationale."},{"q":"Paul Biya devient président de la République le :","opts":["20 mai 1972","1er janvier 1960","11 octobre 1992","6 novembre 1982"],"ans":3,"exp":"Il succède à Ahmadou Ahidjo, qui a démissionné."},{"q":"Le parti unique créé en 1966 par Ahmadou Ahidjo est :","opts":["l'UPC","l'UNC","le RDPC","le KNDP"],"ans":1,"exp":"L'Union nationale camerounaise regroupe alors les partis existants."},{"q":"Le RDPC remplace l'UNC en :","opts":["1966","1990","1985","1996"],"ans":2,"exp":"Au congrès de Bamenda."},{"q":"Le multipartisme est rétabli au Cameroun par les lois de :","opts":["décembre 1990","mai 1972","janvier 1960","octobre 1961"],"ans":0,"exp":"Les lois dites de libertés de décembre 1990."},{"q":"La Constitution qui crée notamment le Sénat et les régions date du :","opts":["20 mai 1972","1er septembre 1961","4 mars 1960","18 janvier 1996"],"ans":3,"exp":"Le Sénat n'est installé qu'en 2013, les conseils régionaux en 2020."},{"q":"L'organisme chargé d'organiser les élections au Cameroun, créé en 2006, est :","opts":["le MINAT seul","ELECAM","la CEMAC","la Cour suprême"],"ans":1,"exp":"Elections Cameroon a pris le relais de l'administration."},{"q":"La Cour internationale de justice reconnaît la souveraineté du Cameroun sur la péninsule de Bakassi en :","opts":["1994","2008","2002","1961"],"ans":2,"exp":"L'arrêt date d'octobre 2002 ; le transfert définitif a lieu en 2008."},{"q":"Surnommé « Mpodol », il fut le secrétaire général de l'UPC :","opts":["Ahmadou Ahidjo","John Ngu Foncha","André-Marie Mbida","Ruben Um Nyobe"],"ans":3,"exp":"C'est le surnom que lui donnaient ses partisans."},{"q":"Le premier Camerounais nommé Premier ministre, en 1957, sous le statut d'autonomie, fut :","opts":["André-Marie Mbida","Paul Biya","Ruben Um Nyobe","Ernest Ouandié"],"ans":0,"exp":"Ahmadou Ahidjo lui succède en 1958."}]},
  {"id":"jx_4e_geo_cemac","titre":"La CEMAC : potentialités et échanges","emoji":"","matiere":"Géographie","niveau":"4eme","desc":"Pays membres, monnaie, institutions, ports et projets intégrateurs de la CEMAC : vrai ou faux ?","gratuit":true,"type":"vf","questions":[{"q":"La CEMAC regroupe six États : Cameroun, Gabon, Congo, Tchad, Centrafrique et Guinée équatoriale.","opts":["Vrai","Faux"],"ans":0,"exp":"Communauté économique et monétaire de l'Afrique centrale."},{"q":"Le Nigeria est membre de la CEMAC.","opts":["Vrai","Faux"],"ans":1,"exp":"Le Nigeria appartient à la CEDEAO, en Afrique de l'Ouest."},{"q":"La monnaie commune des pays de la CEMAC est le franc CFA émis par la BEAC.","opts":["Vrai","Faux"],"ans":0,"exp":"La Banque des États de l'Afrique centrale émet le franc CFA d'Afrique centrale."},{"q":"Le siège de la BEAC se trouve à Yaoundé.","opts":["Vrai","Faux"],"ans":0,"exp":"La banque centrale de la sous-région a son siège dans la capitale camerounaise."},{"q":"Le siège de la Commission de la CEMAC se trouve à Douala.","opts":["Vrai","Faux"],"ans":1,"exp":"Il se trouve à Bangui, en Centrafrique."},{"q":"Le port de Douala sert de porte d'entrée maritime au Tchad et à la Centrafrique, pays sans littoral.","opts":["Vrai","Faux"],"ans":0,"exp":"Les marchandises remontent ensuite par la route et le chemin de fer."},{"q":"Le port en eau profonde de Kribi est situé dans la région du Littoral.","opts":["Vrai","Faux"],"ans":1,"exp":"Kribi se trouve dans la région du Sud."},{"q":"La Guinée équatoriale est un pays enclavé, sans accès à la mer.","opts":["Vrai","Faux"],"ans":1,"exp":"Elle a une façade maritime et une partie insulaire, l'île de Bioko."},{"q":"Le passeport CEMAC doit faciliter la libre circulation des personnes dans la sous-région.","opts":["Vrai","Faux"],"ans":0,"exp":"La libre circulation fait partie des projets intégrateurs."},{"q":"Une partie du pétrole du Tchad est exportée par un oléoduc qui aboutit au large de Kribi.","opts":["Vrai","Faux"],"ans":0,"exp":"L'oléoduc Tchad-Cameroun traverse le Cameroun du nord au sud."},{"q":"Le franc CFA de la CEMAC et celui de l'UEMOA sont émis par la même banque centrale.","opts":["Vrai","Faux"],"ans":1,"exp":"Celui de l'UEMOA, en Afrique de l'Ouest, est émis par la BCEAO."},{"q":"Le marché frontalier de Kyé-Ossi, près des frontières du Gabon et de la Guinée équatoriale, anime les échanges de la sous-région.","opts":["Vrai","Faux"],"ans":0,"exp":"Les produits vivriers camerounais y sont vendus aux pays voisins."},{"q":"Le Gabon et le Congo n'ont aucune frontière commune avec le Cameroun.","opts":["Vrai","Faux"],"ans":1,"exp":"Les deux pays sont frontaliers du Cameroun au sud."}]},
  {"id":"jx_2ndeA_volcans_reliefs","titre":"Structure de la Terre et reliefs volcaniques","emoji":"","matiere":"Géographie","niveau":"2nde A","desc":"Structure interne du globe, tectonique, séismes et reliefs volcaniques du Cameroun","gratuit":true,"type":"qcm","questions":[{"q":"La ligne volcanique du Cameroun s'étend :","opts":["d'est en ouest le long de la frontière centrafricaine","du golfe de Guinée vers le lac Tchad, du sud-ouest au nord-est","uniquement dans la région du Sud","du lac Tchad à l'océan Indien"],"ans":1,"exp":"Elle part des îles du golfe de Guinée et traverse le pays en diagonale."},{"q":"Le point culminant du Cameroun est :","opts":["le mont Manengouba","le mont Cameroun","le mont Oku","les monts Mandara"],"ans":1,"exp":"Il dépasse 4 000 m d'altitude."},{"q":"L'enveloppe externe et rigide de la Terre, découpée en plaques, s'appelle :","opts":["le noyau","le manteau inférieur","la lithosphère","l'asthénosphère"],"ans":2,"exp":"Elle comprend la croûte et la partie supérieure du manteau."},{"q":"Le centre de la Terre est occupé par :","opts":["la croûte","l'asthénosphère","la lithosphère","le noyau"],"ans":3,"exp":"Il est formé surtout de fer et de nickel."},{"q":"Le point, en profondeur, où naît un séisme s'appelle :","opts":["l'épicentre","le foyer, ou hypocentre","le cratère","la faille"],"ans":1,"exp":"L'épicentre est le point de la surface situé à la verticale du foyer."},{"q":"L'échelle qui exprime la magnitude, c'est-à-dire l'énergie libérée par un séisme, est l'échelle de :","opts":["Celsius","Beaufort","Richter","Mercalli"],"ans":2,"exp":"L'échelle de Mercalli mesure l'intensité des dégâts, pas la magnitude."},{"q":"Les lacs Oku, Nyos et Barombi Mbo ont en commun d'être :","opts":["des lacs de cratère d'origine volcanique","des lacs de barrage artificiel","des lagunes côtières","des lacs salés du désert"],"ans":0,"exp":"Ils occupent d'anciens cratères de la ligne volcanique."},{"q":"Les monts Bamboutos, dans l'Ouest, sont un relief d'origine :","opts":["sédimentaire marine","volcanique","glaciaire","corallienne"],"ans":1,"exp":"Ils font partie de la ligne volcanique du Cameroun."},{"q":"Le mont Oku, deuxième sommet du pays, se trouve dans la région :","opts":["du Sud-Ouest","de l'Est","du Nord-Ouest","du Centre"],"ans":2,"exp":"Il domine les hautes terres de l'Ouest, à plus de 3 000 m."},{"q":"Le mouvement de deux plaques qui s'écartent l'une de l'autre est :","opts":["une convergence","une subduction","une collision","une divergence"],"ans":3,"exp":"Au niveau des dorsales, du magma remonte entre les plaques."},{"q":"La plongée d'une plaque océanique sous une autre plaque s'appelle :","opts":["la subduction","l'érosion","la sédimentation","la divergence"],"ans":0,"exp":"Elle provoque séismes et volcans explosifs."},{"q":"Le haut plateau qui sépare le Nord et le Sud du Cameroun, surnommé le château d'eau du pays, est :","opts":["la plaine côtière","l'Adamaoua","la cuvette de la Bénoué","le plateau sud-camerounais"],"ans":1,"exp":"De nombreux cours d'eau y prennent leur source."},{"q":"La roche issue du refroidissement de la lave, très répandue dans l'Ouest du Cameroun, est :","opts":["le calcaire","le grès","le basalte","la craie"],"ans":2,"exp":"Elle donne en s'altérant des sols fertiles."}]},
  {"id":"jx_6e_ecm_route","titre":"Sécurité routière : vrai ou faux ?","emoji":"","matiere":"ECM","niveau":"6eme","desc":"Code de la route, piétons, moto-taxis et comportements responsables","gratuit":true,"type":"vf","questions":[{"q":"Au feu rouge, tous les véhicules, motos comprises, doivent s'arrêter.","opts":["Vrai","Faux"],"ans":0,"exp":"Le feu rouge s'impose à tous les usagers."},{"q":"Le piéton doit traverser sur le passage pour piétons quand il y en a un.","opts":["Vrai","Faux"],"ans":0,"exp":"Les bandes blanches signalent aux conducteurs que des piétons peuvent traverser."},{"q":"Le conducteur de moto-taxi et son passager doivent porter un casque.","opts":["Vrai","Faux"],"ans":0,"exp":"Le casque protège la tête en cas de chute."},{"q":"Une moto-taxi peut transporter quatre passagers sans danger.","opts":["Vrai","Faux"],"ans":1,"exp":"La surcharge rend la moto instable et augmente les risques d'accident."},{"q":"Téléphoner en conduisant augmente le risque d'accident.","opts":["Vrai","Faux"],"ans":0,"exp":"Le conducteur quitte la route des yeux et réagit plus tard."},{"q":"Jouer au ballon au bord de la route est sans danger si l'on fait attention.","opts":["Vrai","Faux"],"ans":1,"exp":"Un ballon qui roule sur la chaussée peut entraîner un enfant sous une voiture."},{"q":"Un panneau triangulaire à bord rouge annonce un danger.","opts":["Vrai","Faux"],"ans":0,"exp":"Les panneaux de danger ont une forme triangulaire."},{"q":"Le panneau rond à fond rouge barré d'un trait blanc signifie « stationnement autorisé ».","opts":["Vrai","Faux"],"ans":1,"exp":"Il signifie « sens interdit »."},{"q":"Boire de l'alcool avant de conduire n'a aucun effet sur les réflexes.","opts":["Vrai","Faux"],"ans":1,"exp":"L'alcool ralentit les réflexes et trouble la vue."},{"q":"Sans trottoir, le piéton marche sur le bord gauche de la route, face aux véhicules.","opts":["Vrai","Faux"],"ans":0,"exp":"Il voit ainsi arriver les véhicules qui roulent de son côté."},{"q":"Le feu orange fixe signifie qu'il faut accélérer pour passer.","opts":["Vrai","Faux"],"ans":1,"exp":"Il annonce le rouge : il faut s'arrêter si on peut le faire sans danger."},{"q":"Avant de traverser, on regarde à gauche, puis à droite, puis encore à gauche.","opts":["Vrai","Faux"],"ans":0,"exp":"Au Cameroun, on roule à droite : les véhicules les plus proches arrivent d'abord par la gauche."},{"q":"La ceinture de sécurité n'est utile que sur les longs voyages.","opts":["Vrai","Faux"],"ans":1,"exp":"Elle protège à chaque trajet, même court."},{"q":"Un élève de 12 ans peut conduire la moto de son père sur la route principale.","opts":["Vrai","Faux"],"ans":1,"exp":"Il faut avoir l'âge requis et un permis de conduire."}]},
  {"id":"jx_5e_ecm_regions","titre":"Régions, communes et unités administratives","emoji":"","matiere":"ECM","niveau":"5eme","desc":"Chefs-lieux des dix régions, département, arrondissement, commune et décentralisation","gratuit":true,"type":"qcm","questions":[{"q":"Le chef-lieu de la région de l'Adamaoua est :","opts":["Garoua","Ngaoundéré","Maroua","Bertoua"],"ans":1,"exp":"Garoua est le chef-lieu du Nord, Maroua de l'Extrême-Nord, Bertoua de l'Est."},{"q":"Bamenda est le chef-lieu de la région :","opts":["de l'Ouest","du Sud-Ouest","du Nord-Ouest","du Littoral"],"ans":2,"exp":"La région de l'Ouest a pour chef-lieu Bafoussam."},{"q":"Ebolowa est le chef-lieu de la région :","opts":["du Sud","du Centre","de l'Est","du Sud-Ouest"],"ans":0,"exp":"Le Centre a pour chef-lieu Yaoundé."},{"q":"Le chef-lieu de la région du Sud-Ouest est :","opts":["Limbé","Kumba","Mamfe","Buea"],"ans":3,"exp":"Buea se trouve au pied du mont Cameroun."},{"q":"Maroua est le chef-lieu de la région :","opts":["du Nord","de l'Extrême-Nord","de l'Adamaoua","de l'Est"],"ans":1,"exp":"C'est la région la plus au nord du pays."},{"q":"Bafoussam est le chef-lieu de la région :","opts":["de l'Ouest","du Nord-Ouest","du Centre","du Littoral"],"ans":0,"exp":"Douala est le chef-lieu du Littoral."},{"q":"Le département est dirigé, au nom de l'État, par :","opts":["le gouverneur","le préfet","le sous-préfet","le maire"],"ans":1,"exp":"Le gouverneur dirige la région, le sous-préfet l'arrondissement."},{"q":"L'arrondissement est placé sous l'autorité :","opts":["du gouverneur","du préfet","du sous-préfet","du chef de village"],"ans":2,"exp":"C'est la plus petite unité administrative dirigée par un représentant de l'État."},{"q":"Le maire est élu par :","opts":["le préfet","le conseil municipal","le gouverneur","les chefs traditionnels seuls"],"ans":1,"exp":"Les habitants élisent les conseillers municipaux, qui élisent le maire."},{"q":"La région, collectivité territoriale décentralisée, est administrée par :","opts":["un conseil régional et son président","le seul gouverneur","le maire de la plus grande ville","le chef supérieur"],"ans":0,"exp":"Les premiers conseillers régionaux ont été élus en 2020."},{"q":"Le Cameroun compte :","opts":["8 régions","10 régions","12 régions","58 régions"],"ans":1,"exp":"Adamaoua, Centre, Est, Extrême-Nord, Littoral, Nord, Nord-Ouest, Ouest, Sud et Sud-Ouest."},{"q":"Le Cameroun est découpé en 58 :","opts":["régions","communes","villages","départements"],"ans":3,"exp":"Chaque région compte plusieurs départements."},{"q":"Les deux régions dotées d'un statut spécial depuis 2019 sont :","opts":["le Nord et l'Extrême-Nord","le Centre et le Sud","le Nord-Ouest et le Sud-Ouest","l'Est et l'Adamaoua"],"ans":2,"exp":"Ce statut tient compte de leur héritage anglophone."},{"q":"Les actes de naissance et de mariage sont établis au niveau :","opts":["de la commune","de la région","de la CEMAC","du ministère des Sports"],"ans":0,"exp":"Le centre d'état civil dépend de la commune."}]},
  {"id":"jx_3e_ecm_elections_tontines","titre":"Élections, tontines et coopératives","emoji":"","matiere":"ECM","niveau":"3eme","desc":"Processus électoral camerounais, tontines et coopératives : complète. Écris les nombres sans espace.","gratuit":true,"type":"trous","questions":[{"q":"L'organisme chargé d'organiser les élections au Cameroun s'appelle ___.","ans":"ELECAM","exp":"Son sigle rappelle à la fois les élections et le Cameroun ; il a été créé en 2006."},{"q":"Au Cameroun, on peut être électeur à partir de ___ ans.","ans":"20","exp":"C'est l'âge fixé par le Code électoral, différent de la majorité civile."},{"q":"Le président de la République est élu au suffrage universel direct pour un mandat de ___ ans.","ans":"7","exp":"Un septennat."},{"q":"L'Assemblée nationale compte ___ députés.","ans":"180","exp":"Ils sont élus pour cinq ans."},{"q":"Les sénateurs sont au nombre de ___ : 70 élus et 30 nommés.","ans":"100","exp":"Dix sénateurs par région."},{"q":"Les conseillers municipaux sont élus pour ___ ans.","ans":"5","exp":"Comme les députés."},{"q":"Le document qui prouve qu'un citoyen est inscrit sur la liste électorale est la carte d'___.","ans":"électeur","exp":"On la présente le jour du vote avec sa carte d'identité."},{"q":"Le vote est ___ : personne ne doit savoir pour qui tu as voté.","ans":"secret","exp":"C'est pourquoi on passe seul dans l'isoloir."},{"q":"Le jour du scrutin, l'électeur glisse son enveloppe dans l'___.","ans":"urne","exp":"C'est une boîte transparente et scellée."},{"q":"Après la fermeture du bureau de vote, le comptage public des bulletins s'appelle le ___.","ans":"dépouillement","exp":"Les représentants des candidats peuvent y assister."},{"q":"Dans une tontine, chaque membre verse à chaque séance une somme appelée ___.","ans":"cotisation","exp":"C'est l'argent mis en commun."},{"q":"Une tontine de 12 membres cotise 10000 FCFA chacun par mois. Le bénéficiaire du mois reçoit ___ FCFA.","ans":"120000","exp":"On multiplie la cotisation par le nombre de membres."},{"q":"Dans une coopérative, chaque membre a ___ voix, quel que soit son apport. (écris le nombre en lettres)","ans":"une","exp":"C'est le principe démocratique des coopératives."},{"q":"L'UCCAO est une union de coopératives de l'Ouest connue pour la commercialisation du ___.","ans":"café","exp":"Elle regroupe des planteurs des hautes terres de l'Ouest."}]},
  {"id":"jx_2nde_ecm_monnaie","titre":"Monnaie, banques et budget","emoji":"","matiere":"ECM","niveau":"2nde A-C","desc":"Le franc CFA, les formes et fonctions de la monnaie, le crédit, l'inflation et le budget de l'État","gratuit":true,"type":"qcm","questions":[{"q":"La parité fixe du franc CFA est : 1 euro =","opts":["100 FCFA","500 FCFA","655,957 FCFA","1 000 FCFA"],"ans":2,"exp":"Cette parité est fixe depuis le passage à l'euro, en 1999."},{"q":"La banque centrale qui émet le franc CFA utilisé au Cameroun est :","opts":["la BCEAO","la BEAC","la BAD","la Banque mondiale"],"ans":1,"exp":"La Banque des États de l'Afrique centrale a son siège à Yaoundé."},{"q":"La hausse générale et durable des prix s'appelle :","opts":["l'inflation","la déflation","l'épargne","la dévaluation"],"ans":0,"exp":"Avec l'inflation, une même somme d'argent achète moins de biens."},{"q":"En janvier 1994, le franc CFA a été :","opts":["réévalué de 50 %","supprimé","remplacé par l'euro","dévalué de 50 %"],"ans":3,"exp":"Il fallut alors 100 FCFA au lieu de 50 pour un franc français."},{"q":"Les trois fonctions de la monnaie sont : intermédiaire des échanges, unité de compte et :","opts":["moyen de production","réserve de valeur","impôt","marchandise"],"ans":1,"exp":"On peut garder la monnaie pour dépenser plus tard."},{"q":"Le troc, c'est :","opts":["échanger un bien contre un autre bien, sans monnaie","obtenir un prêt bancaire","payer un impôt","cotiser à une tontine"],"ans":0,"exp":"Il suppose que chacun ait exactement ce que l'autre veut."},{"q":"Awa emprunte 100 000 FCFA à 10 % d'intérêt simple pour un an. Elle rembourse :","opts":["100 000 FCFA","90 000 FCFA","110 000 FCFA","120 000 FCFA"],"ans":2,"exp":"Intérêt = 100 000 × 10 ÷ 100 = 10 000 FCFA, ajouté au capital."},{"q":"Le budget de l'État comprend :","opts":["seulement des dépenses","seulement des impôts","les salaires des entreprises privées","des recettes et des dépenses"],"ans":3,"exp":"Il prévoit ce que l'État va percevoir et dépenser dans l'année."},{"q":"Au Cameroun, la loi de finances est votée par :","opts":["la BEAC","le Parlement","ELECAM","les communes"],"ans":1,"exp":"Le Parlement réunit l'Assemblée nationale et le Sénat."},{"q":"Les billets et les pièces constituent la monnaie :","opts":["fiduciaire","scripturale","électronique","marchandise"],"ans":0,"exp":"Fiduciaire vient du latin fides, la confiance."},{"q":"Payer par chèque ou par virement, c'est utiliser la monnaie :","opts":["fiduciaire","métallique","scripturale","marchandise"],"ans":2,"exp":"Elle existe sous forme d'écritures dans les comptes bancaires."},{"q":"Le transfert d'argent par téléphone portable est une forme de monnaie :","opts":["métallique","marchandise","fiduciaire","électronique"],"ans":3,"exp":"L'argent circule sous forme de données numériques."},{"q":"La somme que l'emprunteur paie en plus du capital emprunté s'appelle :","opts":["l'intérêt","la cotisation","le salaire","la taxe"],"ans":0,"exp":"C'est le prix du crédit."},{"q":"Les pays de la CEMAC utilisent :","opts":["le naira","le cedi","le franc CFA d'Afrique centrale","le franc suisse"],"ans":2,"exp":"Le naira est la monnaie du Nigeria, le cedi celle du Ghana."}]},
  {"id":"jx_philo_logique","titre":"Logique : concept, jugement, raisonnement","emoji":"","matiere":"Philosophie","niveau":"2nde A, 1ere","desc":"Principes logiques de la pensée, syllogisme, induction et déduction","gratuit":true,"type":"qcm","questions":[{"q":"« Tous les hommes sont mortels ; Socrate est un homme ; donc Socrate est mortel. » Ce raisonnement est :","opts":["une induction","un syllogisme","une analogie","un sophisme"],"ans":1,"exp":"Deux prémisses et une conclusion qui en découle nécessairement."},{"q":"Une chose ne peut pas, en même temps et sous le même rapport, être et ne pas être. C'est le principe :","opts":["d'identité","de non-contradiction","du tiers exclu","de causalité"],"ans":1,"exp":"On ne peut affirmer à la fois une proposition et son contraire."},{"q":"« A est A » exprime le principe :","opts":["d'identité","du tiers exclu","de non-contradiction","de raison suffisante"],"ans":0,"exp":"Une chose est ce qu'elle est."},{"q":"Le principe du tiers exclu affirme que :","opts":["tout a une cause","A est A","une proposition est soit vraie, soit fausse, sans troisième possibilité","deux contraires peuvent être vrais ensemble"],"ans":2,"exp":"Entre le vrai et le faux, il n'y a pas de milieu."},{"q":"Passer de plusieurs cas particuliers à une loi générale, c'est :","opts":["la déduction","le syllogisme","la définition","l'induction"],"ans":3,"exp":"La déduction va au contraire du général au particulier."},{"q":"Un planteur de la Lékié constate pendant plusieurs années que ses cacaoyers plantés à l'ombre produisent mieux, et il en tire une règle générale. Il raisonne par :","opts":["induction","déduction","syllogisme","l'absurde"],"ans":0,"exp":"Il généralise à partir d'observations répétées ; sa conclusion reste probable."},{"q":"Dans un syllogisme, le terme présent dans les deux prémisses mais absent de la conclusion est :","opts":["le grand terme","le moyen terme","le petit terme","le prédicat"],"ans":1,"exp":"Il fait le lien entre les deux autres termes."},{"q":"L'opération de l'esprit qui affirme ou nie un rapport entre deux concepts s'appelle :","opts":["le concept","l'intuition","le jugement","la perception"],"ans":2,"exp":"Exemple : « Le cacao est une culture de rente »."},{"q":"La compréhension d'un concept désigne :","opts":["l'ensemble de ses caractères","l'ensemble des êtres auxquels il s'applique","son origine historique","son nombre de lettres"],"ans":0,"exp":"Plus la compréhension est riche, plus l'extension est réduite."},{"q":"L'extension d'un concept désigne :","opts":["l'ensemble de ses caractères","sa définition","son contraire","l'ensemble des êtres auxquels il s'applique"],"ans":3,"exp":"L'extension de « fleuve camerounais » comprend la Sanaga, le Wouri, le Nyong…"},{"q":"Un raisonnement qui a l'apparence de la vérité mais qui est faux, et qui sert à tromper, s'appelle :","opts":["un axiome","un sophisme","un théorème","un postulat"],"ans":1,"exp":"Le paralogisme, lui, est une erreur de bonne foi."},{"q":"Le philosophe grec considéré comme le fondateur de la logique formelle est :","opts":["Héraclite","Épicure","Aristote","Diogène"],"ans":2,"exp":"Il a étudié les formes du syllogisme dans l'Organon."},{"q":"« Tous les élèves de ce lycée de Garoua sont bilingues ; Moussa est élève de ce lycée ; donc Moussa est bilingue. » La conclusion est :","opts":["nécessaire si les prémisses sont vraies","seulement probable","toujours fausse","sans rapport avec les prémisses"],"ans":0,"exp":"C'est une déduction valide : vraies prémisses, conclusion vraie."},{"q":"Raisonner par l'absurde consiste à :","opts":["refuser tout raisonnement","partir de l'expérience seule","supposer le contraire de ce qu'on veut prouver et aboutir à une contradiction","comparer deux situations semblables"],"ans":2,"exp":"La contradiction obtenue prouve que la supposition de départ était fausse."}]},
  {"id":"jx_tle_philo_notions","titre":"Notions et auteurs de philosophie","emoji":"","matiere":"Philosophie","niveau":"Tle A-C-D","desc":"Conscience, inconscient, liberté, morale, État et philosophie africaine : complète avec le bon mot ou le bon auteur","gratuit":true,"type":"trous","questions":[{"q":"« Je pense, donc je suis » est la formule de René ___.","ans":"Descartes","exp":"Philosophe français du XVIIe siècle, auteur du Discours de la méthode (1637)."},{"q":"Le fondateur de la psychanalyse, qui a étudié l'inconscient, est Sigmund ___.","ans":"Freud","exp":"Médecin viennois, auteur de L'Interprétation des rêves."},{"q":"Pour Jean-Paul Sartre, « l'existence précède l'___ ».","ans":"essence","exp":"L'homme n'a pas de nature fixée d'avance : il se définit par ses actes."},{"q":"Pour Sartre, l'homme est « condamné à être ___ ».","ans":"libre","exp":"Il ne peut échapper à ses choix, ni à la responsabilité qui les accompagne."},{"q":"Pour Kant, la morale repose sur l'impératif ___, qui commande sans condition.","ans":"catégorique","exp":"Il s'oppose à l'impératif hypothétique : « si tu veux…, fais… »."},{"q":"L'auteur de Du contrat social (1762) est Jean-Jacques ___.","ans":"Rousseau","exp":"Philosophe genevois du siècle des Lumières."},{"q":"Thomas Hobbes compare l'État à un monstre biblique dans son livre intitulé le ___ (1651).","ans":"Léviathan","exp":"C'est le nom d'un monstre marin de la Bible."},{"q":"En 1945, le missionnaire belge Placide Tempels publie La Philosophie ___.","ans":"bantoue","exp":"Le titre désigne un grand ensemble de peuples d'Afrique centrale et australe."},{"q":"Le Béninois Paulin Hountondji critique l'___, c'est-à-dire la philosophie collective et implicite prêtée à un peuple.","ans":"ethnophilosophie","exp":"Le mot associe « ethnie » et « philosophie »."},{"q":"Le philosophe camerounais Marcien ___ est l'auteur de l'Essai sur la problématique philosophique dans l'Afrique actuelle (1971).","ans":"Towa","exp":"Il enseigna à l'université de Yaoundé."},{"q":"Le philosophe camerounais Fabien Eboussi Boulaga a publié La Crise du ___ en 1977.","ans":"Muntu","exp":"Le mot signifie « l'homme » dans de nombreuses langues bantoues."},{"q":"Le consciencisme est une philosophie proposée par le Ghanéen Kwame ___.","ans":"Nkrumah","exp":"Premier président du Ghana indépendant et grand panafricaniste."},{"q":"Pour Épicure, le bonheur est l'absence de troubles de l'âme, que l'on appelle l'___.","ans":"ataraxie","exp":"Le mot grec signifie « absence de trouble »."},{"q":"La faculté de se déterminer soi-même, sans contrainte extérieure, s'appelle la ___.","ans":"liberté","exp":"Elle fonde la responsabilité morale."}]},
  {"id":"jx_6e_info_pendu","titre":"L'ordinateur et ses logiciels : pendu","emoji":"","matiere":"Informatique","niveau":"6eme","desc":"Composants, périphériques, supports de stockage et logiciels : retrouve le mot","gratuit":true,"type":"pendu","questions":[{"mot":"CLAVIER","ind":"Périphérique d'entrée qui sert à saisir du texte."},{"mot":"SOURIS","ind":"Périphérique d'entrée que l'on déplace pour pointer et cliquer."},{"mot":"ECRAN","ind":"Périphérique de sortie qui affiche les images et le texte."},{"mot":"IMPRIMANTE","ind":"Périphérique de sortie qui reproduit un document sur papier."},{"mot":"PROCESSEUR","ind":"Composant de l'unité centrale qui exécute les calculs et les instructions."},{"mot":"LOGICIEL","ind":"Programme, ou ensemble de programmes, qui permet de réaliser une tâche sur l'ordinateur."},{"mot":"MEMOIRE","ind":"Composant qui garde les données : la vive s'efface quand on éteint, la morte non."},{"mot":"STOCKAGE","ind":"Rôle de la clé USB, du disque dur et de la carte mémoire."},{"mot":"MICROPHONE","ind":"Périphérique d'entrée qui capte le son, utile pour enregistrer un exposé."},{"mot":"SCANNER","ind":"Périphérique d'entrée qui numérise un document papier."},{"mot":"ANTIVIRUS","ind":"Logiciel qui protège l'ordinateur contre les programmes malveillants."},{"mot":"TEXTEUR","ind":"Logiciel qui sert à saisir et à mettre en forme un texte."},{"mot":"EXPLOITATION","ind":"Système d'___ : logiciel de base qui gère l'ordinateur et ses périphériques."}]},
  {"id":"jx_info_algorithmes","titre":"Algorithmes et structures de contrôle","emoji":"","matiere":"Informatique","niveau":"4eme, 2nde","desc":"Variables, affectation, structures alternatives et répétitives, organigrammes : exécute les algorithmes","gratuit":true,"type":"qcm","questions":[{"q":"Un algorithme est :","opts":["un composant de l'ordinateur","une suite finie et ordonnée d'instructions qui résout un problème","un logiciel antivirus","un langage parlé"],"ans":1,"exp":"On peut l'écrire en langage naturel, en pseudo-code ou en organigramme avant de le programmer."},{"q":"x ← 5 ; x ← x + 3 ; Afficher x. Qu'affiche l'algorithme ?","opts":["5","3","8","x + 3"],"ans":2,"exp":"L'affectation remplace l'ancienne valeur : x vaut 5 + 3 = 8."},{"q":"Si moyenne ≥ 10 alors Afficher « Admis » sinon Afficher « Échec ». Pour moyenne = 9,5, on affiche :","opts":["Admis","Échec","rien","9,5"],"ans":1,"exp":"9,5 ≥ 10 est faux : on exécute la branche Sinon."},{"q":"La structure « Si … Alors … Sinon … FinSi » est une structure :","opts":["alternative, ou conditionnelle","répétitive","séquentielle seulement","de stockage"],"ans":0,"exp":"Elle choisit entre deux traitements selon une condition."},{"q":"La structure « Pour i de 1 à 10 faire … FinPour » est une structure :","opts":["alternative","de déclaration","d'affichage","répétitive, ou boucle"],"ans":3,"exp":"Elle répète un traitement un nombre de fois connu à l'avance."},{"q":"Tontine : S ← 0 ; Pour i de 1 à 4 faire S ← S + 5000 FinPour ; Afficher S. Le résultat est :","opts":["5000","15000","20000","25000"],"ans":2,"exp":"La boucle ajoute 5000 quatre fois : 4 × 5000 = 20000."},{"q":"Combien de fois la boucle « Pour i de 3 à 7 » s'exécute-t-elle ?","opts":["4","5","7","3"],"ans":1,"exp":"i prend les valeurs 3, 4, 5, 6 et 7 : 7 - 3 + 1 = 5."},{"q":"Dans un organigramme, le losange représente :","opts":["le début ou la fin","une entrée ou une sortie","un test, ou condition","un calcul"],"ans":2,"exp":"Deux flèches en sortent : oui et non."},{"q":"a ← 4 ; b ← 7 ; c ← a ; a ← b ; b ← c. À la fin :","opts":["a = 4 et b = 7","a = 7 et b = 4","a = 7 et b = 7","a = 4 et b = 4"],"ans":1,"exp":"La variable c sert à échanger les valeurs de a et de b."},{"q":"Course de moto-taxi : Si distance ≤ 3 alors prix ← 200 sinon prix ← 200 + 100 × (distance - 3). Pour distance = 5, prix vaut :","opts":["400","300","500","200"],"ans":0,"exp":"5 > 3 : prix = 200 + 100 × 2 = 400."},{"q":"La boucle « Tant que » répète des instructions :","opts":["exactement 10 fois","une seule fois","jamais","tant qu'une condition reste vraie"],"ans":3,"exp":"Le nombre de tours n'est pas forcément connu à l'avance."},{"q":"i ← 1 ; Tant que i < 20 faire i ← i × 2 FinTantque ; Afficher i. On affiche :","opts":["16","20","32","64"],"ans":2,"exp":"i prend les valeurs 1, 2, 4, 8, 16, puis 32 ; 32 < 20 est faux, la boucle s'arrête."},{"q":"Une variable sert à :","opts":["imprimer un document","stocker une valeur qui peut changer pendant l'exécution","allumer l'ordinateur","protéger contre les virus"],"ans":1,"exp":"Elle a un nom, un type et une valeur."},{"q":"L'instruction « Lire(note) » permet :","opts":["de saisir une valeur au clavier","d'afficher la note","d'effacer la note","de comparer deux notes"],"ans":0,"exp":"Afficher(note) sert, lui, à montrer la valeur à l'écran."}]}
]);
window._VRT_JEUX_OK = true;

/* ════════════════════════════════════════════════════════════════════════
   JEUX DE RÉFLEXION, DE STRATÉGIE ET D'ÉVEIL (12/11/2026) — tous gratuits.
   « Varie les petits jeux captivants gratuits pour tous les niveaux
   (intelligence, stratégie, réflexion, éveil, stimulation) pour rendre plus
   captivant et pousser à l'abonnement » (Jacques).

   Vingt jeux (neuf au départ, onze ajoutés depuis), chacun en trois niveaux (Facile 6ᵉ-5ᵉ, Moyen 4ᵉ-2nde,
   Difficile 1ʳᵉ-Tˡᵉ), générés à chaque partie : on ne les épuise pas.
   Record par jeu et par niveau (localStorage, facultatif). En fin de partie,
   un visiteur non abonné voit une invitation discrète vers les formules.
   Ajouté à la fin de chunks/jeux.js (même chargement à la demande).
   ════════════════════════════════════════════════════════════════════════ */
(function (W) {
  "use strict";
  var NIV = [["facile", "Facile", "6ᵉ – 5ᵉ"], ["moyen", "Moyen", "4ᵉ – 2nde"], ["difficile", "Difficile", "1ʳᵉ – Tˡᵉ"]];
  function esc(s) { return (typeof _esc === "function") ? _esc(s) : String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function alea(n) { return Math.floor(Math.random() * n); }
  function melange(t) { t = t.slice(); for (var i = t.length - 1; i > 0; i--) { var j = alea(i + 1), x = t[i]; t[i] = t[j]; t[j] = x; } return t; }
  function lire(k) { try { return JSON.parse(localStorage.getItem("vrt_jr_" + k) || "null"); } catch (e) { return null; } }
  function ecrire(k, v) { try { localStorage.setItem("vrt_jr_" + k, JSON.stringify(v)); } catch (e) { } }
  /* Record : `mieux` dit si une valeur plus grande (score) ou plus petite (coups, secondes) est meilleure. */
  function record(cle, val, mieux) {
    var r = lire(cle), neuf = r === null || (mieux === "haut" ? val > r : val < r);
    if (neuf) ecrire(cle, val);
    return { neuf: neuf, ancien: r };
  }
  function abonne() {
    try { var t = typeof _aiTier === "function" ? _aiTier() : "anon"; return t !== "anon" && t !== "free"; } catch (e) { return false; }
  }
  function invitation() {
    if (abonne()) return "";
    return "<div style='margin-top:18px;padding:14px 16px;border-radius:14px;background:#FFF6DC;border:1px solid #F3DFA6;text-align:left;font-size:14px;color:#4D3B00'>"
      + "<b>Tu aimes réfléchir ?</b> Avec une formule VÉRITAS, tu as aussi les leçons complètes de ta classe, le tuteur IA, les labos et les examens blancs notés — dès 1 200 F par mois."
      + "<div style='margin-top:10px'><button class='btn bi' onclick=\"(typeof vShowSec==='function')&&vShowSec('elearning',null)\">Voir les formules</button></div></div>";
  }
  /* L'écran commun : titre, consigne, choix du niveau, zone de jeu. */
  function ecran(id, titre, ico, consigne, niv, corps) {
    W._jrPartie = (W._jrPartie || 0) + 1;   // toute nouvelle partie invalide les chronomètres de la précédente
    _vc("<div class='vsec'>"
      + "<button class='back-btn' onclick='showJeuxEdu()'>← Jeux</button>"
      + "<div class='vsec-title'><span class='vsec-ico' aria-hidden='true' style='font-size:20px'>" + ico + "</span>" + esc(titre) + "</div>"
      + "<div class='vcard' style='max-width:620px;margin:0 auto;text-align:center'>"
      + "<div style='font-size:14px;color:#4D5163;margin-bottom:12px'>" + consigne + "</div>"
      + "<div style='display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-bottom:14px'>"
      + NIV.map(function (n) {
          return "<button type='button' class='tab" + (n[0] === niv ? " on" : "") + "' onclick=\"" + id + "('" + n[0] + "')\" title='" + n[2] + "'>" + n[1] + "</button>";
        }).join("")
      + "</div><div id='jrZone' data-pas-onglets>" + corps + "</div></div></div>");
    /* Les feuilles du site imposent aux <button> 44 px de large minimum : un
       plateau de 7 à 10 cases débordait l'écran du téléphone. */
    if (!document.getElementById("jrStyle")) {
      var st = document.createElement("style"); st.id = "jrStyle";
      st.textContent = "#jrZone button:not(.btn){min-width:0!important;min-height:0!important}";
      document.head.appendChild(st);
    }
  }
  function zone(h) { var z = document.getElementById("jrZone"); if (z) z.innerHTML = h; }
  function fin(titre, detail, rec, rejouer) {
    return "<div style='padding:10px 0'><div style='font:800 22px Montserrat,sans-serif;color:#142554'>" + titre + "</div>"
      + "<div style='color:#4D5163;margin-top:6px'>" + detail + "</div>"
      + (rec ? "<div style='margin-top:6px;font-weight:700;color:" + (rec.neuf ? "#047857'>Nouveau record !" : "#5B6170'>Record : " + rec.ancien) + "</div>" : "")
      + "<div style='margin-top:14px'><button class='btn bi' onclick=\"" + rejouer + "\">Rejouer</button></div>"
      + invitation() + "</div>";
  }
  var CASE = "display:inline-flex;align-items:center;justify-content:center;border-radius:10px;font-weight:800;cursor:pointer;user-select:none;";

  /* ── 1. SUITES LOGIQUES (intelligence) ─────────────────────────────────── */
  function suite(niv) {
    var a = 1 + alea(9), r = 2 + alea(4), t = [], k, choix = niv === "facile" ? alea(2) : niv === "moyen" ? alea(4) : alea(6), regle;
    if (choix === 0) { regle = "on ajoute " + r; for (k = 0; k < 6; k++) t.push(a + k * r); }
    else if (choix === 1) { regle = "on retire " + r; a += 40; for (k = 0; k < 6; k++) t.push(a - k * r); }
    else if (choix === 2) { regle = "on multiplie par " + (r > 3 ? 2 : r); var m = r > 3 ? 2 : r; for (k = 0; k < 6; k++) t.push(a * Math.pow(m, k)); }
    else if (choix === 3) { regle = "les carrés"; var d = 1 + alea(4); for (k = 0; k < 6; k++) t.push((d + k) * (d + k)); }
    else if (choix === 4) { regle = "chaque terme est la somme des deux précédents"; t = [a, a + r]; for (k = 2; k < 6; k++) t.push(t[k - 1] + t[k - 2]); }
    else { regle = "on ajoute 1, puis 2, puis 3…"; t = [a]; for (k = 1; k < 6; k++) t.push(t[k - 1] + k); }
    return { montre: t.slice(0, 5), rep: t[5], regle: regle };
  }
  W.lancerJrSuites = function (niv) {
    niv = niv || "facile";
    var n = 0, bons = 0, q = suite(niv), t0 = Date.now();
    function pose() {
      zone("<div style='font-size:13px;color:#8B93A6'>Question " + (n + 1) + " sur 8 · " + bons + " juste" + (bons > 1 ? "s" : "") + "</div>"
        + "<div style='font:800 28px Georgia,serif;color:#142554;margin:18px 0;letter-spacing:1px'>" + q.montre.join(" ; ") + " ; <span style='color:#C24E00'>?</span></div>"
        + "<input id='jrRep' type='number' inputmode='numeric' class='fi' style='max-width:180px;margin:0 auto 12px;text-align:center;font-size:20px'>"
        + "<div><button class='btn bi' id='jrOk'>Valider</button></div><div id='jrFb' style='min-height:22px;margin-top:10px'></div>");
      var i = document.getElementById("jrRep"); if (i) { i.focus(); i.onkeydown = function (e) { if (e.key === "Enter") valider(); }; }
      document.getElementById("jrOk").onclick = valider;
    }
    function valider() {
      var v = parseInt((document.getElementById("jrRep") || {}).value, 10), fb = document.getElementById("jrFb");
      if (isNaN(v)) return;
      var ok = v === q.rep; if (ok) bons++;
      fb.innerHTML = ok ? "<b style='color:#047857'>Juste !</b> " + esc(q.regle) : "<b style='color:#B42318'>C'était " + q.rep + "</b> : " + esc(q.regle);
      document.getElementById("jrOk").disabled = true;
      setTimeout(function () {
        n++;
        if (n >= 8) { var s = Math.round((Date.now() - t0) / 1000); zone(fin(bons + " / 8", "en " + s + " secondes", record("suites_" + niv, bons, "haut"), "lancerJrSuites('" + niv + "')")); return; }
        q = suite(niv); pose();
      }, 1400);
    }
    ecran("lancerJrSuites", "Suites logiques", "🧠", "Trouve le nombre suivant. Chaque suite cache une règle.", niv, "");
    pose();
  };

  /* ── 2. MÉMOIRE DES PAIRES (éveil, mémoire) ────────────────────────────── */
  var SYMB = ["📐", "🧪", "🌍", "📚", "🔭", "🧬", "⚡", "🎨", "🎵", "🧮", "🌱", "🦁", "🚀", "⚽", "🥭", "🌋", "🐘", "✏️"];
  W.lancerJrMemoire = function (niv) {
    niv = niv || "facile";
    var paires = niv === "facile" ? 6 : niv === "moyen" ? 8 : 12, cols = niv === "difficile" ? 6 : 4;
    var cartes = melange(melange(SYMB).slice(0, paires).reduce(function (t, s) { return t.concat([s, s]); }, []));
    var vues = [], trouvees = {}, coups = 0, bloque = false;
    function dessine() {
      zone("<div style='font-size:13px;color:#8B93A6;margin-bottom:10px'>" + coups + " coup" + (coups > 1 ? "s" : "") + " · " + Object.keys(trouvees).length / 2 + " / " + paires + " paires</div>"
        + "<div style='display:grid;grid-template-columns:repeat(" + cols + ",1fr);gap:8px;max-width:" + (cols * 78) + "px;margin:0 auto'>"
        + cartes.map(function (s, i) {
            var ouverte = trouvees[i] || vues.indexOf(i) >= 0;
            return "<button type='button' data-i='" + i + "' aria-label='Carte " + (i + 1) + "' style='" + CASE + "height:66px;font-size:28px;border:0;background:" + (trouvees[i] ? "#DCFCE7" : ouverte ? "#fff" : "#1E499B") + ";box-shadow:0 1px 3px rgba(0,17,54,.15)'>" + (ouverte ? s : "") + "</button>";
          }).join("") + "</div>");
      [].forEach.call(document.querySelectorAll("#jrZone [data-i]"), function (b) { b.onclick = function () { tourne(+b.getAttribute("data-i")); }; });
    }
    function tourne(i) {
      if (bloque || trouvees[i] || vues.indexOf(i) >= 0) return;
      vues.push(i); dessine();
      if (vues.length < 2) return;
      coups++;
      if (cartes[vues[0]] === cartes[vues[1]]) { trouvees[vues[0]] = trouvees[vues[1]] = 1; vues = []; dessine(); }
      else { bloque = true; setTimeout(function () { vues = []; bloque = false; dessine(); }, 800); }
      if (Object.keys(trouvees).length === cartes.length)
        setTimeout(function () { zone(fin("Bravo !", paires + " paires en " + coups + " coups", record("memoire_" + niv, coups, "bas"), "lancerJrMemoire('" + niv + "')")); }, 400);
    }
    ecran("lancerJrMemoire", "Mémoire des paires", "🃏", "Retourne deux cartes à la fois et retrouve toutes les paires, en un minimum de coups.", niv, "");
    dessine();
  };

  /* ── 3. TAQUIN (réflexion) ─────────────────────────────────────────────── */
  W.lancerJrTaquin = function (niv) {
    niv = niv || "facile";
    var n = niv === "difficile" ? 4 : 3, t = [], k, coups = 0, vide;
    for (k = 1; k < n * n; k++) t.push(k); t.push(0);
    function voisins(p) { var v = [], r = Math.floor(p / n), c = p % n; if (r > 0) v.push(p - n); if (r < n - 1) v.push(p + n); if (c > 0) v.push(p - 1); if (c < n - 1) v.push(p + 1); return v; }
    // Mélange par coups légaux : la grille est toujours soluble.
    vide = t.indexOf(0);
    for (k = 0; k < (niv === "facile" ? 40 : 160); k++) { var v = voisins(vide), p = v[alea(v.length)]; t[vide] = t[p]; t[p] = 0; vide = p; }
    function gagne() { for (var i = 0; i < n * n - 1; i++) if (t[i] !== i + 1) return false; return true; }
    function dessine() {
      zone("<div style='font-size:13px;color:#8B93A6;margin-bottom:10px'>" + coups + " coup" + (coups > 1 ? "s" : "") + "</div>"
        + "<div style='display:grid;grid-template-columns:repeat(" + n + ",1fr);gap:6px;max-width:" + (n * 76) + "px;margin:0 auto'>"
        + t.map(function (x, i) {
            return x === 0 ? "<span style='height:68px'></span>"
              : "<button type='button' data-i='" + i + "' style='" + CASE + "height:68px;font-size:24px;border:0;background:#1E499B;color:#fff'>" + x + "</button>";
          }).join("") + "</div>");
      [].forEach.call(document.querySelectorAll("#jrZone [data-i]"), function (b) { b.onclick = function () { bouge(+b.getAttribute("data-i")); }; });
    }
    function bouge(p) {
      vide = t.indexOf(0);
      if (voisins(vide).indexOf(p) < 0) return;
      t[vide] = t[p]; t[p] = 0; coups++; dessine();
      if (gagne()) zone(fin("Grille remise en ordre !", "en " + coups + " coups", record("taquin_" + niv, coups, "bas"), "lancerJrTaquin('" + niv + "')"));
    }
    ecran("lancerJrTaquin", "Taquin", "🧩", "Fais glisser les cases vers la case vide pour les remettre dans l'ordre, de 1 à " + (n * n - 1) + ".", niv, "");
    dessine();
  };

  /* ── 4. TOURS DE HANOÏ (stratégie) ─────────────────────────────────────── */
  W.lancerJrHanoi = function (niv) {
    niv = niv || "facile";
    var d = niv === "facile" ? 3 : niv === "moyen" ? 4 : 5, tours = [[], [], []], k, sel = -1, coups = 0, min = Math.pow(2, d) - 1;
    for (k = d; k >= 1; k--) tours[0].push(k);
    var COUL = ["#C24E00", "#1E499B", "#047857", "#7C3AED", "#B42318"];
    function dessine() {
      zone("<div style='font-size:13px;color:#8B93A6;margin-bottom:10px'>" + coups + " coup" + (coups > 1 ? "s" : "") + " · minimum possible : " + min + "</div>"
        + "<div style='display:flex;gap:8px;justify-content:center;align-items:flex-end'>"
        + tours.map(function (t, i) {
            return "<button type='button' data-t='" + i + "' aria-label='Tour " + (i + 1) + "' style='flex:1;max-width:180px;height:" + (d * 26 + 40) + "px;border:2px solid " + (sel === i ? "#C24E00" : "#E4E9F2") + ";border-radius:12px;background:#F8FAFD;display:flex;flex-direction:column-reverse;align-items:center;padding:8px 4px;gap:4px;cursor:pointer'>"
              + t.map(function (x) { return "<span style='display:block;height:20px;border-radius:6px;width:" + (20 + x * 16) + "%;background:" + COUL[x - 1] + "'></span>"; }).join("") + "</button>";
          }).join("") + "</div><div id='jrFb' style='min-height:22px;margin-top:10px;color:#B42318'></div>");
      [].forEach.call(document.querySelectorAll("#jrZone [data-t]"), function (b) { b.onclick = function () { clic(+b.getAttribute("data-t")); }; });
    }
    function clic(i) {
      if (sel < 0) { if (tours[i].length) { sel = i; dessine(); } return; }
      if (i === sel) { sel = -1; dessine(); return; }
      var x = tours[sel][tours[sel].length - 1], dessus = tours[i][tours[i].length - 1];
      if (dessus && dessus < x) { sel = -1; dessine(); document.getElementById("jrFb").textContent = "Un disque ne se pose jamais sur un plus petit."; return; }
      tours[i].push(tours[sel].pop()); sel = -1; coups++; dessine();
      if (tours[2].length === d) zone(fin(coups === min ? "Parfait !" : "Réussi !", coups + " coups (le minimum est " + min + ")", record("hanoi_" + niv, coups, "bas"), "lancerJrHanoi('" + niv + "')"));
    }
    ecran("lancerJrHanoi", "Tours de Hanoï", "🗼", "Déplace toute la pile sur la tour de droite. Un disque à la fois, jamais sur un plus petit. Touche une tour pour prendre, une autre pour poser.", niv, "");
    dessine();
  };

  /* ── 5. CODE SECRET (logique déductive) ────────────────────────────────── */
  W.lancerJrCode = function (niv) {
    niv = niv || "facile";
    var lg = niv === "facile" ? 3 : niv === "moyen" ? 4 : 5, essaisMax = 10, chiffres = melange([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
    var secret = chiffres.slice(0, lg), essais = [];
    function note(g) {
      var bien = 0, mal = 0;
      g.forEach(function (c, i) { if (c === secret[i]) bien++; else if (secret.indexOf(c) >= 0) mal++; });
      return [bien, mal];
    }
    function dessine(msg) {
      zone("<div style='font-size:13px;color:#8B93A6;margin-bottom:8px'>Code de " + lg + " chiffres tous différents · essai " + (essais.length + 1) + " sur " + essaisMax + "</div>"
        + "<input id='jrRep' inputmode='numeric' maxlength='" + lg + "' class='fi' style='max-width:200px;margin:0 auto 10px;text-align:center;font-size:22px;letter-spacing:6px'>"
        + "<div><button class='btn bi' id='jrOk'>Essayer</button></div><div style='min-height:20px;margin-top:8px;color:#B42318'>" + (msg || "") + "</div>"
        + "<table style='margin:10px auto;border-collapse:collapse;font-size:15px'>" + essais.slice().reverse().map(function (e) {
            return "<tr><td style='padding:4px 12px;font:700 18px monospace;letter-spacing:4px'>" + e.g.join("") + "</td><td style='padding:4px 8px;color:#047857'>● " + e.n[0] + " bien placé" + (e.n[0] > 1 ? "s" : "") + "</td><td style='padding:4px 8px;color:#C24E00'>○ " + e.n[1] + " mal placé" + (e.n[1] > 1 ? "s" : "") + "</td></tr>";
          }).join("") + "</table>");
      var i = document.getElementById("jrRep"); if (i) { i.focus(); i.onkeydown = function (e) { if (e.key === "Enter") essai(); }; }
      document.getElementById("jrOk").onclick = essai;
    }
    function essai() {
      var v = String((document.getElementById("jrRep") || {}).value || "").replace(/\D/g, "");
      var g = v.split("").map(Number);
      if (g.length !== lg) { dessine("Entre exactement " + lg + " chiffres."); return; }
      if (g.some(function (c, i) { return g.indexOf(c) !== i; })) { dessine("Les chiffres du code sont tous différents."); return; }
      var r = note(g); essais.push({ g: g, n: r });
      if (r[0] === lg) { zone(fin("Code trouvé : " + secret.join(""), "en " + essais.length + " essai" + (essais.length > 1 ? "s" : ""), record("code_" + niv, essais.length, "bas"), "lancerJrCode('" + niv + "')")); return; }
      if (essais.length >= essaisMax) { zone(fin("Perdu !", "Le code était " + secret.join(""), null, "lancerJrCode('" + niv + "')")); return; }
      dessine();
    }
    ecran("lancerJrCode", "Code secret", "🔐", "Devine le code. Après chaque essai : ● chiffres bien placés, ○ chiffres présents mais mal placés.", niv, "");
    dessine();
  };

  /* ── 6. ALLUMETTES (stratégie contre l'ordinateur) ─────────────────────── */
  W.lancerJrAllumettes = function (niv) {
    niv = niv || "facile";
    var reste = niv === "facile" ? 15 : niv === "moyen" ? 21 : 25, maxPrise = niv === "difficile" ? 4 : 3, tour = "toi", journal = [];
    // Celui qui prend la DERNIÈRE allumette perd. Stratégie gagnante : laisser (maxPrise+1)·k + 1.
    function coupOrdi() {
      var cible = (reste - 1) % (maxPrise + 1);
      var parfait = niv === "difficile" || (niv === "moyen" && Math.random() < 0.6);
      var p = (parfait && cible > 0) ? cible : 1 + alea(Math.min(maxPrise, reste));
      return Math.min(p, reste);
    }
    function dessine() {
      zone("<div style='font-size:15px;margin-bottom:10px'><b>" + reste + "</b> allumette" + (reste > 1 ? "s" : "") + " · tu peux en prendre de 1 à " + maxPrise + "</div>"
        + "<div style='font-size:28px;letter-spacing:2px;line-height:1.6;max-width:420px;margin:0 auto 12px;word-break:break-all'>" + new Array(reste + 1).join("🧨") + "</div>"
        + "<div style='display:flex;gap:8px;justify-content:center'>" + [1, 2, 3, 4].slice(0, maxPrise).map(function (k) {
            return "<button class='btn bi' data-k='" + k + "'" + (k > reste ? " disabled" : "") + ">Prendre " + k + "</button>";
          }).join("") + "</div>"
        + "<div style='margin-top:12px;color:#4D5163;font-size:14px'>" + journal.slice(-3).join("<br>") + "</div>");
      [].forEach.call(document.querySelectorAll("#jrZone [data-k]"), function (b) { b.onclick = function () { prendre(+b.getAttribute("data-k")); }; });
    }
    function prendre(k) {
      if (tour !== "toi" || k > reste) return;
      reste -= k; journal.push("Tu prends " + k + ".");
      if (reste === 0) { zone(fin("Perdu…", "Tu as pris la dernière allumette. Astuce : laisse toujours un multiple de " + (maxPrise + 1) + ", plus un.", null, "lancerJrAllumettes('" + niv + "')")); return; }
      tour = "ordi"; dessine();
      setTimeout(function () {
        var p = coupOrdi(); reste -= p; journal.push("L'ordinateur prend " + p + ".");
        if (reste === 0) {
          var v = (lire("allum_" + niv) || 0) + 1; ecrire("allum_" + niv, v);
          zone(fin("Gagné !", "L'ordinateur a dû prendre la dernière allumette.", { neuf: false, ancien: v + " victoire" + (v > 1 ? "s" : "") }, "lancerJrAllumettes('" + niv + "')")); return;
        }
        tour = "toi"; dessine();
      }, 700);
    }
    ecran("lancerJrAllumettes", "Allumettes", "🧨", "Chacun son tour, on prend de 1 à " + maxPrise + " allumettes. Celui qui prend la dernière a perdu. Tu commences.", niv, "");
    dessine();
  };

  /* ── 7. RÉFLEXE COULEURS (stimulation, attention) ──────────────────────── */
  var COUL = [["ROUGE", "#DC2626"], ["BLEU", "#2563EB"], ["VERT", "#16A34A"], ["JAUNE", "#CA8A04"], ["VIOLET", "#7C3AED"], ["ORANGE", "#EA580C"]];
  W.lancerJrCouleurs = function (niv) {
    niv = niv || "facile";
    var nb = niv === "facile" ? 3 : niv === "moyen" ? 4 : 6, duree = 30, pts = 0, erreurs = 0, fini = false, debut = Date.now(), q, chrono;
    var jeu = COUL.slice(0, nb);
    function nouvelle() { var m = alea(nb), c = alea(nb); if (niv !== "facile" && m === c) c = (c + 1) % nb; q = { mot: jeu[m][0], encre: c }; }
    function dessine() {
      var r = Math.max(0, duree - Math.floor((Date.now() - debut) / 1000));
      zone("<div style='font-size:13px;color:#8B93A6'>" + r + " s · " + pts + " point" + (pts > 1 ? "s" : "") + " · " + erreurs + " erreur" + (erreurs > 1 ? "s" : "") + "</div>"
        + "<div style='font:900 44px Montserrat,sans-serif;margin:22px 0;color:" + jeu[q.encre][1] + "'>" + q.mot + "</div>"
        + "<div style='font-size:13px;color:#4D5163;margin-bottom:10px'>Touche la couleur de l'ENCRE, pas le mot.</div>"
        + "<div style='display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:360px;margin:0 auto'>" + jeu.map(function (c, i) {
            return "<button type='button' data-c='" + i + "' aria-label='" + c[0] + "' style='" + CASE + "height:52px;border:0;background:" + c[1] + "'></button>";
          }).join("") + "</div>");
      [].forEach.call(document.querySelectorAll("#jrZone [data-c]"), function (b) { b.onclick = function () { repond(+b.getAttribute("data-c")); }; });
    }
    function repond(c) { if (fini) return; if (c === q.encre) pts++; else erreurs++; nouvelle(); dessine(); }
    function arret() {
      fini = true; clearInterval(chrono);
      var s = Math.max(0, pts - erreurs);
      zone(fin(s + " points", pts + " bonnes réponses, " + erreurs + " erreur" + (erreurs > 1 ? "s" : "") + " en " + duree + " secondes", record("couleurs_" + niv, s, "haut"), "lancerJrCouleurs('" + niv + "')"));
    }
    ecran("lancerJrCouleurs", "Réflexe couleurs", "🎨", "30 secondes : touche la couleur dans laquelle le mot est ÉCRIT. Le cerveau veut lire le mot : résiste !", niv, "");
    nouvelle(); dessine();
    if (W._jrChrono) clearInterval(W._jrChrono);
    var partie = W._jrPartie;
    chrono = W._jrChrono = setInterval(function () {
      // L'élève a quitté le jeu, ou en a lancé un autre : ce chronomètre s'arrête.
      if (!document.getElementById("jrZone") || W._jrPartie !== partie) { clearInterval(chrono); return; }
      if (Date.now() - debut >= duree * 1000) arret(); else if (!fini) { var e = document.querySelector("#jrZone div"); if (e) e.textContent = Math.max(0, duree - Math.floor((Date.now() - debut) / 1000)) + " s · " + pts + " point" + (pts > 1 ? "s" : "") + " · " + erreurs + " erreur" + (erreurs > 1 ? "s" : ""); }
    }, 250);
  };

  /* ── 8. GRILLE LOGIQUE (carré latin à régions : 4×4, 6×6, 9×9) ─────────── */
  function grilleSolution(n) {
    var br = n === 4 ? 2 : n === 6 ? 2 : 3, bc = n / br, g = [], r, c;
    for (r = 0; r < n; r++) { g.push([]); for (c = 0; c < n; c++) g[r].push(((r % br) * bc + Math.floor(r / br) + c) % n + 1); }
    // Mélanges qui gardent la grille valide : symboles, lignes dans une bande, bandes, colonnes dans une pile.
    var perm = melange(Array.apply(null, Array(n)).map(function (_, i) { return i + 1; }));
    g = g.map(function (l) { return l.map(function (x) { return perm[x - 1]; }); });
    var lignes = [], bandes = melange(Array.apply(null, Array(n / br)).map(function (_, i) { return i; }));
    bandes.forEach(function (b) { melange(Array.apply(null, Array(br)).map(function (_, i) { return i; })).forEach(function (i) { lignes.push(g[b * br + i]); }); });
    g = lignes;
    var cols = []; melange(Array.apply(null, Array(n / bc)).map(function (_, i) { return i; })).forEach(function (p) {
      melange(Array.apply(null, Array(bc)).map(function (_, i) { return i; })).forEach(function (i) { cols.push(p * bc + i); });
    });
    return { g: g.map(function (l) { return cols.map(function (c) { return l[c]; }); }), br: br, bc: bc };
  }
  W.lancerJrGrille = function (niv) {
    niv = niv || "facile";
    var n = niv === "facile" ? 4 : niv === "moyen" ? 6 : 9, S = grilleSolution(n), vides = Math.round(n * n * (niv === "facile" ? 0.45 : niv === "moyen" ? 0.5 : 0.55));
    var fixe = S.g.map(function (l) { return l.map(function () { return true; }); }), joue = S.g.map(function (l) { return l.slice(); }), t0 = Date.now();
    melange(Array.apply(null, Array(n * n)).map(function (_, i) { return i; })).slice(0, vides).forEach(function (p) { fixe[Math.floor(p / n)][p % n] = false; joue[Math.floor(p / n)][p % n] = 0; });
    function valide() {
      var r, c, k, vu;
      for (r = 0; r < n; r++) { vu = {}; for (c = 0; c < n; c++) { k = joue[r][c]; if (!k || vu[k]) return false; vu[k] = 1; } }
      for (c = 0; c < n; c++) { vu = {}; for (r = 0; r < n; r++) { k = joue[r][c]; if (vu[k]) return false; vu[k] = 1; } }
      for (var b = 0; b < n; b++) { vu = {}; var r0 = Math.floor(b / (n / S.bc)) * S.br, c0 = (b % (n / S.bc)) * S.bc;
        for (r = r0; r < r0 + S.br; r++) for (c = c0; c < c0 + S.bc; c++) { k = joue[r][c]; if (vu[k]) return false; vu[k] = 1; } }
      return true;
    }
    function dessine(msg) {
      var taille = n === 9 ? 34 : 46;
      zone("<div style='font-size:13px;color:#8B93A6;margin-bottom:8px'>Chiffres de 1 à " + n + " · zones de " + S.br + "×" + S.bc + "</div>"
        + "<div style='display:inline-grid;grid-template-columns:repeat(" + n + "," + taille + "px);border:2px solid #142554;border-radius:6px;overflow:hidden'>"
        + joue.map(function (l, r) { return l.map(function (x, c) {
            var bord = "border-right:" + ((c + 1) % S.bc === 0 && c < n - 1 ? "2px solid #142554" : "1px solid #CBD5E1") + ";border-bottom:" + ((r + 1) % S.br === 0 && r < n - 1 ? "2px solid #142554" : "1px solid #CBD5E1") + ";";
            return fixe[r][c] ? "<span style='" + bord + "height:" + taille + "px;display:flex;align-items:center;justify-content:center;font-weight:800;background:#EEF2FA;color:#142554'>" + x + "</span>"
              : "<input data-r='" + r + "' data-c='" + c + "' inputmode='numeric' maxlength='1' value='" + (x || "") + "' style='" + bord + "width:" + taille + "px;height:" + taille + "px;box-sizing:border-box;border-top:0;border-left:0;text-align:center;font-size:18px;color:#C24E00;font-weight:700;outline:none'>";
          }).join(""); }).join("") + "</div>"
        + "<div style='margin-top:12px'><button class='btn bi' id='jrOk'>Vérifier</button></div><div style='min-height:20px;margin-top:8px;color:#B42318'>" + (msg || "") + "</div>");
      [].forEach.call(document.querySelectorAll("#jrZone input[data-r]"), function (i) {
        i.oninput = function () { var v = parseInt(i.value, 10); if (!(v >= 1 && v <= n)) { i.value = ""; v = 0; } joue[+i.getAttribute("data-r")][+i.getAttribute("data-c")] = v; };
      });
      document.getElementById("jrOk").onclick = function () {
        if (valide()) { var s = Math.round((Date.now() - t0) / 1000); zone(fin("Grille résolue !", "en " + Math.floor(s / 60) + " min " + (s % 60) + " s", record("grille_" + niv, s, "bas"), "lancerJrGrille('" + niv + "')")); }
        else dessine("Pas encore : chaque ligne, chaque colonne et chaque zone doit contenir 1 à " + n + " une seule fois.");
      };
    }
    ecran("lancerJrGrille", "Grille logique", "🔢", "Complète la grille : chaque chiffre une seule fois par ligne, par colonne et par zone encadrée.", niv, "");
    dessine();
  };

  /* ── 9. ANAGRAMMES (vocabulaire, programme) ────────────────────────────── */
  var MOTS = {
    facile: ["CARTE", "LIVRE", "CALCUL", "FLEUVE", "PLANTE", "NOMBRE", "PHRASE", "VERBE", "SAVANE", "ECOLE", "CAHIER", "REGLE", "ANGLE", "SOLEIL"],
    moyen: ["TRIANGLE", "FRACTION", "VOLCAN", "CELLULE", "ENERGIE", "RECIT", "ADJECTIF", "PROVINCE", "EQUATION", "MOLECULE", "COLONIE", "CLIMAT"],
    difficile: ["DERIVEE", "PROBABILITE", "PHOTOSYNTHESE", "DISSERTATION", "METAPHORE", "ELECTRON", "LOGARITHME", "INDEPENDANCE", "CHROMOSOME", "ARGUMENT"]
  };
  W.lancerJrAnagrammes = function (niv) {
    niv = niv || "facile";
    var liste = melange(MOTS[niv]).slice(0, 8), n = 0, bons = 0, mot, brouille;
    function prepare() { mot = liste[n]; do { brouille = melange(mot.split("")).join(""); } while (brouille === mot && mot.length > 1); }
    function pose() {
      zone("<div style='font-size:13px;color:#8B93A6'>Mot " + (n + 1) + " sur 8 · " + bons + " trouvé" + (bons > 1 ? "s" : "") + "</div>"
        + "<div style='font:800 30px monospace;letter-spacing:8px;color:#142554;margin:18px 0'>" + brouille + "</div>"
        + "<div style='font-size:13px;color:#4D5163;margin-bottom:8px'>" + mot.length + " lettres · commence par « " + mot[0] + " »</div>"
        + "<input id='jrRep' class='fi' autocomplete='off' style='max-width:260px;margin:0 auto 10px;text-align:center;font-size:20px;text-transform:uppercase'>"
        + "<div><button class='btn bi' id='jrOk'>Valider</button> <button class='btn bo' id='jrPasse'>Passer</button></div><div id='jrFb' style='min-height:22px;margin-top:10px'></div>");
      var i = document.getElementById("jrRep"); if (i) { i.focus(); i.onkeydown = function (e) { if (e.key === "Enter") valider(false); }; }
      document.getElementById("jrOk").onclick = function () { valider(false); };
      document.getElementById("jrPasse").onclick = function () { valider(true); };
    }
    function valider(passe) {
      var v = String((document.getElementById("jrRep") || {}).value || "").toUpperCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Z]/g, "");
      if (!passe && !v) return;
      var ok = !passe && v === mot; if (ok) bons++;
      document.getElementById("jrFb").innerHTML = ok ? "<b style='color:#047857'>Bravo !</b>" : "<b style='color:#B42318'>C'était " + mot + "</b>";
      document.getElementById("jrOk").disabled = document.getElementById("jrPasse").disabled = true;
      setTimeout(function () {
        n++;
        if (n >= liste.length) { zone(fin(bons + " / " + liste.length, "mots retrouvés", record("anagr_" + niv, bons, "haut"), "lancerJrAnagrammes('" + niv + "')")); return; }
        prepare(); pose();
      }, 1200);
    }
    ecran("lancerJrAnagrammes", "Anagrammes du programme", "🔤", "Remets les lettres dans l'ordre pour retrouver un mot de tes cours.", niv, "");
    prepare(); pose();
  };

  /* ════════ DEUXIÈME SÉRIE (12/11/2026) : « corrige, enrichis, diversifie » ════════ */

  /* ── 10. MOTS CROISÉS (vocabulaire des cours) ──────────────────────────
     Grille construite à chaque partie : les mots se croisent sur une lettre
     commune, sans jamais se toucher autrement. */
  var CROISES = {
    facile: [["FLEUVE", "Grand cours d'eau qui se jette dans la mer"], ["SAVANE", "Prairie des régions chaudes, avec des arbres épars"], ["VERBE", "Mot qui exprime une action ou un état"],
      ["ANGLE", "Figure formée par deux demi-droites de même origine"], ["SOLEIL", "Étoile au centre de notre système"], ["NOMBRE", "Il s'écrit avec des chiffres"],
      ["CARTE", "Représentation d'un territoire"], ["PLANTE", "Être vivant qui fabrique sa nourriture grâce à la lumière"], ["PHRASE", "Elle commence par une majuscule et finit par un point"],
      ["REGLE", "Instrument pour tracer des traits droits"], ["LUNE", "Satellite naturel de la Terre"], ["CERCLE", "Ensemble des points à égale distance d'un centre"],
      ["ADDITION", "Opération dont le résultat est une somme"], ["YAOUNDE", "Capitale politique du Cameroun"], ["PLUIE", "Eau qui tombe des nuages"]],
    moyen: [["CELLULE", "Unité de base du vivant"], ["VOLCAN", "Le mont Cameroun en est un"], ["FRACTION", "Elle s'écrit avec un numérateur et un dénominateur"],
      ["ENERGIE", "Elle se mesure en joules"], ["ADJECTIF", "Mot qui qualifie un nom"], ["EQUATION", "Égalité qui contient une inconnue"],
      ["ATOME", "Plus petite partie d'un élément chimique"], ["CLIMAT", "Ensemble des conditions météorologiques d'une région"], ["RECIT", "Texte qui raconte une histoire"],
      ["TRIANGLE", "Polygone à trois côtés"], ["DOUALA", "Capitale économique du Cameroun"], ["SYNONYME", "Mot de même sens qu'un autre"],
      ["MOLECULE", "Assemblage d'atomes"], ["COLONIE", "Territoire dominé par une puissance étrangère"], ["VECTEUR", "Il a une direction, un sens et une norme"]],
    difficile: [["DERIVEE", "Elle donne le coefficient directeur de la tangente"], ["METAPHORE", "Comparaison sans outil de comparaison"], ["CHROMOSOME", "Il porte les gènes"],
      ["LOGARITHME", "Fonction réciproque de l'exponentielle"], ["ELECTRON", "Particule de charge négative"], ["DISSERTATION", "Exercice d'argumentation du BAC"],
      ["PHOTOSYNTHESE", "Fabrication de matière organique grâce à la lumière"], ["SUITE", "Elle peut être arithmétique ou géométrique"], ["IRONIE", "Dire le contraire de ce qu'on pense pour se moquer"],
      ["MITOSE", "Division cellulaire qui donne deux cellules identiques"], ["INTEGRALE", "Elle mesure une aire sous une courbe"], ["ENZYME", "Protéine qui accélère une réaction"],
      ["REUNIFICATION", "Événement camerounais de 1961"], ["PROBABILITE", "Nombre compris entre 0 et 1"], ["OXYDATION", "Perte d'électrons"]]
  };
  function croisesConstruire(liste, lim) {
    var G = {}, places = [], B = { r0: 0, r1: 0, c0: 0, c1: 0 };
    lim = lim || 13;
    function tient(m, r, c, h) {   // la grille reste dans lim × lim
      var r1 = r + (h ? 0 : m.length - 1), c1 = c + (h ? m.length - 1 : 0);
      return Math.max(B.r1, r1) - Math.min(B.r0, r) < lim && Math.max(B.c1, c1) - Math.min(B.c0, c) < lim;
    }
    function lettre(r, c) { return G[r + "," + c]; }
    function peut(m, r, c, h) {
      var dr = h ? 0 : 1, dc = h ? 1 : 0, croise = 0;
      if (lettre(r - dr, c - dc) || lettre(r + dr * m.length, c + dc * m.length)) return -1;
      for (var i = 0; i < m.length; i++) {
        var rr = r + dr * i, cc = c + dc * i, x = lettre(rr, cc);
        if (x) { if (x !== m[i]) return -1; croise++; }
        else if (lettre(rr + dc, cc + dr) || lettre(rr - dc, cc - dr)) return -1;   // pas de voisin parallèle
      }
      return croise;
    }
    function pose(m, r, c, h, def) {
      for (var i = 0; i < m.length; i++) G[(r + (h ? 0 : i)) + "," + (c + (h ? i : 0))] = m[i];
      B.r0 = Math.min(B.r0, r); B.c0 = Math.min(B.c0, c); B.r1 = Math.max(B.r1, r + (h ? 0 : m.length - 1)); B.c1 = Math.max(B.c1, c + (h ? m.length - 1 : 0));
      places.push({ m: m, r: r, c: c, h: h, def: def });
    }
    var mots = melange(liste).filter(function (x) { return x[0].length <= lim; });
    var depart = mots.splice(alea(Math.min(4, mots.length)), 1)[0];   // pas toujours le plus long : des grilles variées
    mots.sort(function (a, b) { return b[0].length - a[0].length; });
    mots.unshift(depart);
    pose(mots[0][0], 0, 0, true, mots[0][1]);
    for (var k = 1; k < mots.length && places.length < 7; k++) {
      var m = mots[k][0], best = null;
      places.forEach(function (p) {
        for (var i = 0; i < p.m.length; i++) for (var j = 0; j < m.length; j++) {
          if (p.m[i] !== m[j]) continue;
          var h = !p.h, r = p.h ? p.r - j : p.r + i, c = p.h ? p.c + i : p.c - j, s = peut(m, r, c, h);
          if (s > 0 && tient(m, r, c, h) && (!best || s > best.s)) best = { r: r, c: c, h: h, s: s };
        }
      });
      if (best) pose(m, best.r, best.c, best.h, mots[k][1]);
    }
    var rs = [], cs = [];
    Object.keys(G).forEach(function (k2) { var p = k2.split(","); rs.push(+p[0]); cs.push(+p[1]); });
    var r0 = Math.min.apply(null, rs), c0 = Math.min.apply(null, cs);
    var H = Math.max.apply(null, rs) - r0 + 1, L = Math.max.apply(null, cs) - c0 + 1;
    places.forEach(function (p) { p.r -= r0; p.c -= c0; });
    places.sort(function (a, b) { return a.r - b.r || a.c - b.c; });
    var num = {}, n = 0;
    places.forEach(function (p) { var k3 = p.r + "," + p.c; if (!num[k3]) num[k3] = ++n; p.n = num[k3]; });
    var sol = {}; Object.keys(G).forEach(function (k4) { var p = k4.split(","); sol[(+p[0] - r0) + "," + (+p[1] - c0)] = G[k4]; });
    return { places: places, sol: sol, H: H, L: L, num: num };
  }
  W.lancerJrCroises = function (niv) {
    niv = niv || "facile";
    var X, essai = 0;
    var lim = niv === "difficile" ? 14 : 12;
    do { X = croisesConstruire(CROISES[niv], lim); essai++; } while (X.places.length < 5 && essai < 30);
    var t0 = Date.now();
    function dessine(msg) {
      // Taille des cases d'après la largeur réellement disponible (téléphone compris).
      var dispo = ((document.getElementById("jrZone") || {}).clientWidth || 320) - 4;
      var taille = Math.max(20, Math.min(36, Math.floor(dispo / X.L))), h = "";
      for (var r = 0; r < X.H; r++) for (var c = 0; c < X.L; c++) {
        var k = r + "," + c;
        h += X.sol[k]
          ? "<span class='jrc-case' style='position:relative;width:" + taille + "px;height:" + taille + "px'>"
            + (X.num[k] ? "<b style='position:absolute;top:1px;left:2px;font-size:9px;color:#5B6170'>" + X.num[k] + "</b>" : "")
            + "<input data-k='" + k + "' maxlength='1' autocomplete='off' style='font-size:" + Math.round(taille * 0.5) + "px'></span>"
          : "<span style='width:" + taille + "px;height:" + taille + "px'></span>";
      }
      // Des lignes simples, pas une liste : le thème du site coche chaque <li>, comme si le mot était trouvé.
      var defs = function (hz) { return X.places.filter(function (p) { return p.h === hz; }).map(function (p) { return "<div style='margin:3px 0'><b>" + p.n + ".</b> " + esc(p.def) + " <span style='color:#8B93A6'>(" + p.m.length + ")</span></div>"; }).join(""); };
      /* Règles locales prioritaires : le thème du site retire bordures et fonds des champs. */
      // Quatre identifiants : il faut passer devant les règles du thème (« #VISITOR#VISITOR#VISITOR … !important »).
      var P = "#jrZone#jrZone#jrZone#jrZone ";
      zone("<style>" + P + ".jrc-case{background:#fff!important;box-shadow:inset 0 0 0 1px #64748B!important;box-sizing:border-box}"
        + P + ".jrc-case input{width:100%!important;height:100%!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;padding:0!important;margin:0!important;"
        + "text-align:center!important;text-transform:uppercase;font-family:Poppins,sans-serif!important;font-weight:700!important;color:#142554;outline:none}"
        + P + ".jrc-case input:focus{background:#FFF6DC!important}</style>"
        + "<div style='overflow-x:auto'><div style='display:inline-grid;grid-template-columns:repeat(" + X.L + "," + taille + "px)'>" + h + "</div></div>"
        + "<div style='text-align:left;font-size:14px;line-height:1.55;margin-top:12px'><b>Horizontalement</b><div style='margin:4px 0 10px 4px'>" + defs(true) + "</div>"
        + "<b>Verticalement</b><div style='margin:4px 0 0 4px'>" + defs(false) + "</div></div>"
        + "<div style='margin-top:10px'><button class='btn bi' id='jrOk'>Vérifier</button> <button class='btn bo' id='jrIndice'>Une lettre</button></div><div id='jrFb' style='min-height:20px;margin-top:8px;color:#B42318'>" + (msg || "") + "</div>");
      var champs = [].slice.call(document.querySelectorAll("#jrZone input[data-k]"));
      champs.forEach(function (i, n) { i.oninput = function () { i.value = i.value.toUpperCase().replace(/[^A-Z]/g, ""); i.style.color = "#142554"; if (i.value && champs[n + 1]) champs[n + 1].focus(); }; });
      document.getElementById("jrOk").onclick = function () {
        var faux = 0, vides = 0;
        champs.forEach(function (i) { var v = i.value; if (!v) vides++; else if (v !== X.sol[i.getAttribute("data-k")]) { faux++; i.style.color = "#B42318"; } else i.style.color = "#047857"; });
        if (!faux && !vides) { var s = Math.round((Date.now() - t0) / 1000); zone(fin("Grille complète !", X.places.length + " mots en " + Math.floor(s / 60) + " min " + (s % 60) + " s", record("croises_" + niv, s, "bas"), "lancerJrCroises('" + niv + "')")); return; }
        document.getElementById("jrFb").textContent = (faux ? faux + " lettre" + (faux > 1 ? "s" : "") + " fausse" + (faux > 1 ? "s" : "") + " (en rouge)" : "") + (faux && vides ? " · " : "") + (vides ? vides + " case" + (vides > 1 ? "s" : "") + " vide" + (vides > 1 ? "s" : "") : "");
      };
      document.getElementById("jrIndice").onclick = function () {
        var libre = champs.filter(function (i) { return i.value !== X.sol[i.getAttribute("data-k")]; });
        if (!libre.length) return;
        var i = libre[alea(libre.length)]; i.value = X.sol[i.getAttribute("data-k")]; i.style.color = "#C24E00"; t0 -= 20000;   // une lettre donnée coûte 20 s
      };
    }
    ecran("lancerJrCroises", "Mots croisés", "✏️", "Remplis la grille avec les mots des définitions. « Une lettre » t'en donne une (+20 s).", niv, "");
    dessine();
  };

  /* ── 11. MORPION (stratégie contre l'ordinateur) ───────────────────────── */
  var LIGNES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  function gagnant(t) { for (var i = 0; i < 8; i++) { var l = LIGNES[i]; if (t[l[0]] && t[l[0]] === t[l[1]] && t[l[1]] === t[l[2]]) return t[l[0]]; } return t.indexOf("") < 0 ? "nul" : ""; }
  function minimax(t, joueur) {
    var g = gagnant(t);
    if (g === "O") return { s: 1 }; if (g === "X") return { s: -1 }; if (g === "nul") return { s: 0 };
    var best = { s: joueur === "O" ? -2 : 2 };
    for (var i = 0; i < 9; i++) if (!t[i]) {
      t[i] = joueur; var r = minimax(t, joueur === "O" ? "X" : "O").s; t[i] = "";
      if ((joueur === "O" && r > best.s) || (joueur === "X" && r < best.s)) best = { s: r, i: i };
    }
    return best;
  }
  W.lancerJrMorpion = function (niv) {
    niv = niv || "facile";
    var t = ["", "", "", "", "", "", "", "", ""], fini = false;
    function coupOrdi() {
      var libres = []; t.forEach(function (x, i) { if (!x) libres.push(i); });
      if (niv === "difficile" || (niv === "moyen" && Math.random() < 0.7)) {
        if (niv === "moyen") {   // gagner, sinon bloquer, sinon le centre
          for (var j = 0; j < 2; j++) { var qui = j ? "X" : "O"; for (var k = 0; k < libres.length; k++) { t[libres[k]] = qui; var g = gagnant(t) === qui; t[libres[k]] = ""; if (g) return libres[k]; } }
          if (!t[4]) return 4;
        } else return minimax(t, "O").i;
      }
      return libres[alea(libres.length)];
    }
    function dessine(msg) {
      zone("<div style='display:grid;grid-template-columns:repeat(3,84px);gap:6px;justify-content:center'>" + t.map(function (x, i) {
          return "<button type='button' data-i='" + i + "' style='" + CASE + "height:84px;border:2px solid #E4E9F2;background:#fff;font-size:40px;color:" + (x === "X" ? "#1E499B" : "#C24E00") + "'>" + (x === "X" ? "✕" : x === "O" ? "◯" : "") + "</button>";
        }).join("") + "</div><div style='min-height:22px;margin-top:10px;color:#4D5163'>" + (msg || "Tu joues ✕, tu commences.") + "</div>");
      [].forEach.call(document.querySelectorAll("#jrZone [data-i]"), function (b) { b.onclick = function () { joue(+b.getAttribute("data-i")); }; });
    }
    function termine() {
      var g = gagnant(t); if (!g) return false; fini = true;
      var v = lire("morpion_" + niv) || { v: 0, n: 0, d: 0 };
      if (g === "X") v.v++; else if (g === "nul") v.n++; else v.d++;
      ecrire("morpion_" + niv, v);
      setTimeout(function () {
        zone(fin(g === "X" ? "Gagné !" : g === "nul" ? "Match nul" : "L'ordinateur gagne",
          (niv === "difficile" && g === "nul" ? "Au niveau difficile, l'ordinateur ne perd jamais : un nul est une belle partie. " : "") + "Bilan : " + v.v + " victoire(s), " + v.n + " nul(s), " + v.d + " défaite(s)", null, "lancerJrMorpion('" + niv + "')"));
      }, 700);
      return true;
    }
    function joue(i) {
      if (fini || t[i]) return;
      t[i] = "X"; dessine("L'ordinateur réfléchit…");
      if (termine()) return;
      setTimeout(function () { t[coupOrdi()] = "O"; dessine(); termine(); }, 450);
    }
    ecran("lancerJrMorpion", "Morpion", "⭕", "Aligne trois ✕ avant l'ordinateur, en ligne, en colonne ou en diagonale.", niv, "");
    dessine();
  };

  /* ── 12. TERRAIN MINÉ (logique) ────────────────────────────────────────── */
  W.lancerJrMines = function (niv) {
    niv = niv || "facile";
    var n = niv === "facile" ? 6 : niv === "moyen" ? 8 : 10, nbM = niv === "facile" ? 5 : niv === "moyen" ? 10 : 18;
    var mine = [], vu = [], drapeau = [], pose = false, fini = false, modeDrapeau = false, t0 = 0;
    for (var i = 0; i < n * n; i++) { mine.push(false); vu.push(false); drapeau.push(false); }
    function voisins(p) { var v = [], r = Math.floor(p / n), c = p % n; for (var dr = -1; dr <= 1; dr++) for (var dc = -1; dc <= 1; dc++) { var rr = r + dr, cc = c + dc; if ((dr || dc) && rr >= 0 && rr < n && cc >= 0 && cc < n) v.push(rr * n + cc); } return v; }
    function compte(p) { return voisins(p).filter(function (q) { return mine[q]; }).length; }
    function placer(sauf) {   // le premier coup n'est jamais une mine, ni ses voisins
      var interdit = voisins(sauf).concat([sauf]), libres = [];
      for (var k = 0; k < n * n; k++) if (interdit.indexOf(k) < 0) libres.push(k);
      melange(libres).slice(0, nbM).forEach(function (k) { mine[k] = true; });
      pose = true; t0 = Date.now();
    }
    function ouvrir(p) {
      if (vu[p] || drapeau[p]) return; vu[p] = true;
      if (!mine[p] && compte(p) === 0) voisins(p).forEach(ouvrir);
    }
    var COUL = ["", "#1E499B", "#047857", "#B42318", "#5B21B6", "#92400E", "#0E7C86", "#111", "#666"];
    function dessine() {
      var taille = Math.min(40, Math.floor(Math.min(320, (window.innerWidth || 360) - 90) / n)), drap = drapeau.filter(Boolean).length;
      zone("<div style='font-size:13px;color:#8B93A6;margin-bottom:8px'>" + nbM + " mines · " + drap + " drapeau" + (drap > 1 ? "x" : "") + "</div>"
        + "<div style='display:inline-grid;grid-template-columns:repeat(" + n + "," + taille + "px);gap:2px'>" + mine.map(function (m, p) {
            var bg = vu[p] ? (m ? "#FCA5A5" : "#F1F5F9") : "#1E499B", ct = "";
            if (vu[p]) ct = m ? "💣" : (compte(p) || "");
            else if (drapeau[p]) ct = "🚩";
            return "<button type='button' data-p='" + p + "' style='" + CASE + "width:" + taille + "px;height:" + taille + "px;border:0;border-radius:6px;background:" + bg + ";font-size:" + Math.round(taille * 0.5) + "px;color:" + (COUL[compte(p)] || "#111") + "'>" + ct + "</button>";
          }).join("") + "</div>"
        + "<div style='margin-top:12px'><button class='btn " + (modeDrapeau ? "bi" : "bo") + "' id='jrMode'>" + (modeDrapeau ? "🚩 Mode drapeau (actif)" : "🚩 Poser un drapeau") + "</button></div>");
      [].forEach.call(document.querySelectorAll("#jrZone [data-p]"), function (b) { b.onclick = function () { clic(+b.getAttribute("data-p")); }; });
      document.getElementById("jrMode").onclick = function () { modeDrapeau = !modeDrapeau; dessine(); };
    }
    function clic(p) {
      if (fini || vu[p]) return;
      if (modeDrapeau) { drapeau[p] = !drapeau[p]; dessine(); return; }
      if (drapeau[p]) return;
      if (!pose) placer(p);
      if (mine[p]) { fini = true; mine.forEach(function (m, q) { if (m) vu[q] = true; }); dessine(); setTimeout(function () { zone(fin("Boum !", "Une mine a sauté. Les chiffres disent combien de mines touchent chaque case : sers-t'en pour déduire.", null, "lancerJrMines('" + niv + "')")); }, 1200); return; }
      ouvrir(p); dessine();
      var restant = vu.filter(function (v, q) { return !v && !mine[q]; }).length;
      if (!restant) { fini = true; var s = Math.round((Date.now() - t0) / 1000); zone(fin("Terrain déminé !", "en " + s + " secondes", record("mines_" + niv, s, "bas"), "lancerJrMines('" + niv + "')")); }
    }
    ecran("lancerJrMines", "Terrain miné", "🚩", "Ouvre toutes les cases sans mine. Chaque chiffre indique combien de mines touchent la case. Le premier coup est toujours sûr.", niv, "");
    dessine();
  };

  /* ── 13. SÉQUENCE DE COULEURS (mémoire, attention) ─────────────────────── */
  W.lancerJrSequence = function (niv) {
    niv = niv || "facile";
    var nb = niv === "difficile" ? 6 : 4, vitesse = niv === "facile" ? 750 : niv === "moyen" ? 550 : 420;
    var PADS = [["#DC2626", "#FCA5A5"], ["#2563EB", "#93C5FD"], ["#16A34A", "#86EFAC"], ["#CA8A04", "#FDE68A"], ["#7C3AED", "#C4B5FD"], ["#EA580C", "#FDBA74"]].slice(0, nb);
    var seq = [], pos = 0, ecoute = false, partie;
    function dessine(msg) {
      zone("<div style='font-size:14px;color:#4D5163;margin-bottom:10px'>" + (msg || "") + "</div>"
        + "<div style='display:grid;grid-template-columns:repeat(" + (nb === 6 ? 3 : 2) + ",96px);gap:10px;justify-content:center'>" + PADS.map(function (c, i) {
            return "<button type='button' data-c='" + i + "' aria-label='Couleur " + (i + 1) + "' style='height:96px;border:0;border-radius:18px;background:" + c[0] + ";cursor:pointer;transition:background .1s'></button>";
          }).join("") + "</div><div style='margin-top:10px;font-weight:700;color:#142554'>Longueur : " + seq.length + "</div>");
      [].forEach.call(document.querySelectorAll("#jrZone [data-c]"), function (b) { b.onclick = function () { touche(+b.getAttribute("data-c")); }; });
    }
    function allume(i, d) {
      var b = document.querySelector("#jrZone [data-c='" + i + "']"); if (!b) return;
      b.style.background = PADS[i][1]; setTimeout(function () { b.style.background = PADS[i][0]; }, d);
    }
    function rejoue() {
      ecoute = false; seq.push(alea(nb)); dessine("Regarde bien…");
      var k = 0, maPartie = W._jrPartie;
      (function suivant() {
        if (W._jrPartie !== maPartie) return;   // l'élève est parti
        if (k >= seq.length) { ecoute = true; pos = 0; var m = document.querySelector("#jrZone div"); if (m) m.textContent = "À toi : reproduis la séquence."; return; }
        allume(seq[k++], vitesse * 0.7); setTimeout(suivant, vitesse);
      })();
    }
    function touche(i) {
      if (!ecoute) return;
      allume(i, 180);
      if (i !== seq[pos]) {
        ecoute = false; var lg = seq.length - 1;
        setTimeout(function () {
          zone(lg > 0 ? fin("Séquence de " + lg + " couleur" + (lg > 1 ? "s" : ""), "retenue sans erreur", record("sequence_" + niv, lg, "haut"), "lancerJrSequence('" + niv + "')")
                      : fin("Raté dès la première", "Regarde bien la couleur qui s'allume, puis touche la même.", null, "lancerJrSequence('" + niv + "')"));
        }, 400);
        return;
      }
      if (++pos === seq.length) { ecoute = false; setTimeout(rejoue, 650); }
    }
    ecran("lancerJrSequence", "Séquence de couleurs", "🔴", "Les couleurs s'allument dans un ordre : reproduis-le. À chaque tour, la séquence s'allonge d'une couleur.", niv, "");
    partie = W._jrPartie; setTimeout(function () { if (W._jrPartie === partie) rejoue(); }, 600);
    dessine("Prépare-toi…");
  };

  /* ── 14. CIBLE NUMÉRIQUE (calcul, stratégie) ───────────────────────────── */
  W.lancerJrCible = function (niv) {
    niv = niv || "facile";
    var nbN = niv === "facile" ? 4 : niv === "moyen" ? 5 : 6, tirage = [], cible, k;
    // On fabrique la cible À PARTIR des nombres : elle est toujours atteignable.
    do {
      tirage = []; for (k = 0; k < nbN; k++) tirage.push(niv === "difficile" && k === 0 ? [25, 50, 75, 100][alea(4)] : 1 + alea(niv === "facile" ? 9 : 12));
      var pile = melange(tirage).slice(0, niv === "facile" ? 3 : 4), v = pile[0];
      for (k = 1; k < pile.length; k++) { var o = alea(niv === "facile" ? 2 : 3); v = o === 0 ? v + pile[k] : o === 1 ? (v > pile[k] ? v - pile[k] : v + pile[k]) : v * pile[k]; }
      cible = v;
    } while (cible < 10 || cible > (niv === "facile" ? 60 : niv === "moyen" ? 300 : 999) || tirage.indexOf(cible) >= 0);
    var nombres = tirage.map(function (x, i) { return { v: x, id: i }; }), sel = null, op = null, etapes = [], t0 = Date.now(), prochain = nbN;
    function dessine(msg) {
      zone("<div style='font-size:13px;color:#8B93A6'>Atteins la cible</div><div style='font:900 44px Montserrat,sans-serif;color:#C24E00;margin:4px 0 14px'>" + cible + "</div>"
        + "<div style='display:flex;gap:8px;justify-content:center;flex-wrap:wrap'>" + nombres.map(function (x) {
            return "<button type='button' data-n='" + x.id + "' style='" + CASE + "min-width:58px;height:52px;border:2px solid " + (sel === x.id ? "#C24E00" : "#E4E9F2") + ";background:#fff;font-size:20px;color:#142554'>" + x.v + "</button>";
          }).join("") + "</div>"
        + "<div style='display:flex;gap:8px;justify-content:center;margin:12px 0'>" + ["+", "−", "×", "÷"].map(function (o) {
            return "<button type='button' data-o='" + o + "' style='" + CASE + "width:52px;height:46px;border:0;background:" + (op === o ? "#C24E00" : "#1E499B") + ";color:#fff;font-size:22px'>" + o + "</button>";
          }).join("") + "</div>"
        + "<div style='font-size:14px;color:#4D5163;min-height:20px'>" + (msg || (sel === null ? "Choisis un nombre." : op === null ? "Choisis une opération." : "Choisis le second nombre.")) + "</div>"
        + "<div style='font-size:13px;color:#5B6170;margin-top:6px'>" + etapes.join("<br>") + "</div>"
        + "<div style='margin-top:10px'><button class='btn bo' id='jrRaz'>Recommencer le calcul</button></div>");
      [].forEach.call(document.querySelectorAll("#jrZone [data-n]"), function (b) { b.onclick = function () { choisitN(+b.getAttribute("data-n")); }; });
      [].forEach.call(document.querySelectorAll("#jrZone [data-o]"), function (b) { b.onclick = function () { if (sel !== null) { op = b.getAttribute("data-o"); dessine(); } }; });
      document.getElementById("jrRaz").onclick = function () { nombres = tirage.map(function (x, i) { return { v: x, id: i }; }); sel = op = null; etapes = []; dessine(); };
    }
    function choisitN(id) {
      if (sel === null || op === null) { sel = id; op = null; dessine(); return; }
      if (id === sel) return;
      var a = nombres.filter(function (x) { return x.id === sel; })[0].v, b = nombres.filter(function (x) { return x.id === id; })[0].v, r;
      if (op === "+") r = a + b; else if (op === "×") r = a * b;
      else if (op === "−") { if (a - b <= 0) { dessine("Le résultat doit rester positif."); return; } r = a - b; }
      else { if (a % b) { dessine("La division doit tomber juste."); return; } r = a / b; }
      nombres = nombres.filter(function (x) { return x.id !== sel && x.id !== id; }); nombres.push({ v: r, id: prochain++ });
      etapes.push(a + " " + op + " " + b + " = " + r); sel = op = null;
      if (r === cible) { var s = Math.round((Date.now() - t0) / 1000); zone(fin("Cible atteinte : " + cible, etapes.join(" · ") + " — en " + s + " s", record("cible_" + niv, s, "bas"), "lancerJrCible('" + niv + "')")); return; }
      dessine();
    }
    ecran("lancerJrCible", "Cible numérique", "🎯", "Combine les nombres avec + − × ÷ pour obtenir exactement la cible. Chaque nombre sert une seule fois.", niv, "");
    dessine();
  };

  /* ── 15. BATAILLE NAVALE (stratégie, repérage dans un quadrillage) ─────── */
  W.lancerJrNavale = function (niv) {
    niv = niv || "facile";
    var n = niv === "facile" ? 6 : 8, flotte = niv === "facile" ? [3, 2, 2] : niv === "moyen" ? [4, 3, 2, 2] : [5, 4, 3, 3, 2];
    var tirsMax = niv === "facile" ? 22 : niv === "moyen" ? 38 : 42, navire = [], tir = [], tirs = 0, k;
    for (k = 0; k < n * n; k++) { navire.push(-1); tir.push(false); }
    flotte.forEach(function (lg, id) {
      for (var e = 0; e < 500; e++) {
        var h = Math.random() < 0.5, r = alea(h ? n : n - lg + 1), c = alea(h ? n - lg + 1 : n), ok = true, cases = [];
        for (var i = 0; i < lg; i++) { var p = (r + (h ? 0 : i)) * n + c + (h ? i : 0); if (navire[p] >= 0) ok = false; cases.push(p); }
        if (ok) { cases.forEach(function (p) { navire[p] = id; }); return; }
      }
    });
    var LET = "ABCDEFGH";
    function coule(id) { for (var p = 0; p < n * n; p++) if (navire[p] === id && !tir[p]) return false; return true; }
    function dessine(msg) {
      var taille = Math.min(40, Math.floor(Math.min(300, (window.innerWidth || 360) - 90) / n)), restants = flotte.filter(function (_, id) { return !coule(id); }).length;
      var h = "<span></span>"; for (var c = 0; c < n; c++) h += "<span style='font-size:11px;color:#8B93A6;text-align:center'>" + (c + 1) + "</span>";
      for (var r = 0; r < n; r++) {
        h += "<span style='font-size:11px;color:#8B93A6;display:flex;align-items:center'>" + LET[r] + "</span>";
        for (c = 0; c < n; c++) {
          var p = r * n + c, bg = !tir[p] ? "#DBEAFE" : navire[p] < 0 ? "#F1F5F9" : coule(navire[p]) ? "#1F2937" : "#DC2626";
          h += "<button type='button' data-p='" + p + "' aria-label='" + LET[r] + (c + 1) + "' style='" + CASE + "width:" + taille + "px;height:" + taille + "px;border:0;border-radius:5px;background:" + bg + ";font-size:" + Math.round(taille * 0.45) + "px;color:#fff'>" + (tir[p] ? (navire[p] < 0 ? "<span style='color:#94A3B8'>•</span>" : "✕") : "") + "</button>";
        }
      }
      zone("<div style='font-size:13px;color:#8B93A6;margin-bottom:8px'>" + (tirsMax - tirs) + " tirs restants · " + restants + " navire" + (restants > 1 ? "s" : "") + " à couler (" + flotte.join(", ") + " cases)</div>"
        + "<div style='display:inline-grid;grid-template-columns:16px repeat(" + n + "," + taille + "px);gap:2px'>" + h + "</div>"
        + "<div style='min-height:22px;margin-top:10px;font-weight:700;color:#142554'>" + (msg || "") + "</div>");
      [].forEach.call(document.querySelectorAll("#jrZone [data-p]"), function (b) { b.onclick = function () { feu(+b.getAttribute("data-p")); }; });
    }
    function feu(p) {
      if (tir[p]) return;
      tir[p] = true; tirs++;
      var msg = navire[p] < 0 ? "À l'eau." : coule(navire[p]) ? "Touché, coulé !" : "Touché !";
      if (flotte.every(function (_, id) { return coule(id); })) { zone(fin("Flotte coulée !", "en " + tirs + " tirs", record("navale_" + niv, tirs, "bas"), "lancerJrNavale('" + niv + "')")); return; }
      if (tirs >= tirsMax) { tir = tir.map(function (_, q) { return true; }); dessine("Plus de munitions : voici la flotte."); setTimeout(function () { zone(fin("Munitions épuisées", "Astuce : après un « touché », vise les cases voisines dans la même direction.", null, "lancerJrNavale('" + niv + "')")); }, 1600); return; }
      dessine(msg);
    }
    ecran("lancerJrNavale", "Bataille navale", "🚢", "Une flotte est cachée dans la grille. Repère-la et coule tous les navires avant d'épuiser tes tirs.", niv, "");
    dessine();
  };

  /* ── 16. DEVINE LE NOMBRE (éveil : chercher par moitiés) ───────────────── */
  W.lancerJrDevine = function (niv) {
    niv = niv || "facile";
    var max = niv === "facile" ? 100 : niv === "moyen" ? 1000 : 10000, secret = 1 + alea(max), essais = [], ideal = Math.ceil(Math.log(max) / Math.LN2);
    function dessine(msg) {
      zone("<div style='font-size:14px;color:#4D5163'>Un nombre entre 1 et " + max.toLocaleString("fr-FR") + " est caché. Tu as " + (ideal + 2) + " essais.</div>"
        + "<input id='jrRep' type='number' inputmode='numeric' class='fi' style='max-width:200px;margin:14px auto 10px;text-align:center;font-size:22px'>"
        + "<div><button class='btn bi' id='jrOk'>Proposer</button></div><div style='min-height:24px;margin-top:10px;font-weight:700;color:#142554'>" + (msg || "") + "</div>"
        + "<div style='font-size:13px;color:#5B6170'>" + essais.map(function (e) { return e.v + (e.v < secret ? " ↑" : " ↓"); }).join(" · ") + "</div>");
      var i = document.getElementById("jrRep"); if (i) { i.focus(); i.onkeydown = function (e) { if (e.key === "Enter") propose(); }; }
      document.getElementById("jrOk").onclick = propose;
    }
    function propose() {
      var v = parseInt((document.getElementById("jrRep") || {}).value, 10);
      if (!(v >= 1 && v <= max)) { dessine("Entre un nombre de 1 à " + max.toLocaleString("fr-FR") + "."); return; }
      if (v === secret) { var n = essais.length + 1; zone(fin("Trouvé : " + secret, "en " + n + " essai" + (n > 1 ? "s" : "") + " (la méthode des moitiés en garantit " + ideal + " au plus)", record("devine_" + niv, n, "bas"), "lancerJrDevine('" + niv + "')")); return; }
      essais.push({ v: v });
      if (essais.length >= ideal + 2) { zone(fin("C'était " + secret, "Astuce : propose toujours le milieu de l'intervalle qui reste ; tu élimines la moitié des nombres à chaque essai.", null, "lancerJrDevine('" + niv + "')")); return; }
      dessine(v < secret ? "C'est plus grand ↑" : "C'est plus petit ↓");
    }
    ecran("lancerJrDevine", "Devine le nombre", "🔍", "Trouve le nombre caché. Après chaque essai, on te dit s'il est plus grand ou plus petit.", niv, "");
    dessine();
  };

  /* ── 17. VRAI OU FAUX ÉCLAIR (calcul rapide, 45 s) ─────────────────────── */
  function affirmation(niv) {
    var a, b, juste, txt, vrai = Math.random() < 0.5, ecart = (1 + alea(3)) * (Math.random() < 0.5 ? -1 : 1), t = alea(niv === "facile" ? 3 : niv === "moyen" ? 5 : 7);
    if (t === 0) { a = 2 + alea(30); b = 2 + alea(30); juste = a + b; txt = a + " + " + b; }
    else if (t === 1) { a = 2 + alea(10); b = 2 + alea(10); juste = a * b; txt = a + " × " + b; }
    else if (t === 2) { a = 10 + alea(60); b = 1 + alea(a - 1); juste = a - b; txt = a + " − " + b; }
    else if (t === 3) { a = 2 + alea(15); juste = a * a; txt = a + "²"; }
    else if (t === 4) { a = 2 + alea(9); b = 2 + alea(9); juste = a; txt = (a * b) + " ÷ " + b; }
    else if (t === 5) { a = 2 + alea(4); b = 2 + alea(4); juste = Math.pow(a, b); txt = a + "<sup>" + b + "</sup>"; }
    else { a = (1 + alea(9)) * 10; b = [10, 20, 25, 50][alea(4)]; juste = a * b / 100; txt = b + " % de " + a; }
    var montre = vrai ? juste : juste + ecart;
    if (montre === juste) vrai = true;
    return { txt: txt + " = " + montre, vrai: vrai };
  }
  W.lancerJrVraiFaux = function (niv) {
    niv = niv || "facile";
    var duree = 45, pts = 0, err = 0, q = affirmation(niv), debut = Date.now(), fini = false, partie = W._jrPartie;
    function dessine() {
      zone("<div id='jrInfo' style='font-size:13px;color:#8B93A6'>" + duree + " s · " + pts + " point" + (pts > 1 ? "s" : "") + "</div>"
        + "<div style='font:800 34px Georgia,serif;color:#142554;margin:22px 0'>" + q.txt + "</div>"
        + "<div style='display:flex;gap:12px;justify-content:center'><button class='btn' id='jrV' style='background:#047857;color:#fff;min-width:110px;font-size:18px'>Vrai</button><button class='btn' id='jrF' style='background:#B42318;color:#fff;min-width:110px;font-size:18px'>Faux</button></div>");
      document.getElementById("jrV").onclick = function () { rep(true); };
      document.getElementById("jrF").onclick = function () { rep(false); };
    }
    function rep(v) { if (fini) return; if (v === q.vrai) pts++; else { err++; pts = Math.max(0, pts - 1); } q = affirmation(niv); dessine(); }
    ecran("lancerJrVraiFaux", "Vrai ou faux éclair", "⚡", "45 secondes : l'égalité est-elle juste ? Une erreur retire un point.", niv, "");
    partie = W._jrPartie; dessine();
    var ch = setInterval(function () {
      if (!document.getElementById("jrZone") || W._jrPartie !== partie) { clearInterval(ch); return; }
      var r = duree - Math.floor((Date.now() - debut) / 1000);
      if (r <= 0) { clearInterval(ch); fini = true; zone(fin(pts + " points", "en " + duree + " secondes, " + err + " erreur" + (err > 1 ? "s" : ""), record("vraifaux_" + niv, pts, "haut"), "lancerJrVraiFaux('" + niv + "')")); return; }
      var e = document.getElementById("jrInfo"); if (e) e.textContent = r + " s · " + pts + " point" + (pts > 1 ? "s" : "");
    }, 250);
  };


  /* ══ 13/11/2026 — TROIS JEUX DE PLUS (« fais-en d'autres aussi captivants », Jacques) ══
     Frise chronologique, Associations express, Puissance 4. Mêmes règles que les
     autres : trois niveaux, générés à chaque partie, record par niveau, aucune
     donnée dans un attribut onclick (indices data-* + gestionnaires posés en JS). */

  /* ── 18. FRISE CHRONOLOGIQUE (histoire, sciences, littérature) ─────────── */
  var FRISE = [
    [1472, "Des navigateurs portugais nomment l'estuaire du Wouri « Rio dos Camarões »"],
    [1492, "Christophe Colomb atteint l'Amérique"],
    [1543, "Copernic publie sa théorie : la Terre tourne autour du Soleil"],
    [1637, "Corneille fait jouer « Le Cid »"],
    [1664, "Molière fait jouer « Tartuffe » pour la première fois"],
    [1687, "Newton publie la loi de la gravitation universelle"],
    [1759, "Voltaire publie « Candide »"],
    [1789, "Début de la Révolution française"],
    [1848, "La France abolit définitivement l'esclavage"],
    [1859, "Darwin publie « L'Origine des espèces »"],
    [1862, "Victor Hugo publie « Les Misérables »"],
    [1884, "Traité germano-douala : le Cameroun devient protectorat allemand"],
    [1885, "Fin de la conférence de Berlin sur le partage de l'Afrique"],
    [1905, "Einstein publie la relativité restreinte"],
    [1914, "Début de la Première Guerre mondiale"],
    [1916, "Les troupes allemandes sont chassées du Cameroun"],
    [1919, "Le Cameroun est partagé entre la France et le Royaume-Uni"],
    [1928, "Fleming découvre la pénicilline"],
    [1939, "Début de la Seconde Guerre mondiale"],
    [1942, "Camus publie « L'Étranger »"],
    [1944, "Conférence de Brazzaville"],
    [1945, "Création de l'Organisation des Nations unies"],
    [1948, "Création de l'UPC (Union des populations du Cameroun)"],
    [1953, "Watson et Crick décrivent la double hélice de l'ADN"],
    [1954, "Eza Boto (Mongo Beti) publie « Ville cruelle »"],
    [1956, "Ferdinand Oyono publie « Une vie de boy »"],
    [1957, "Le Ghana devient indépendant"],
    [1958, "Chinua Achebe publie « Things Fall Apart »"],
    [1960, "Le Cameroun sous administration française devient indépendant"],
    [1961, "Réunification du Cameroun (1er octobre)"],
    [1963, "Création de l'Organisation de l'unité africaine (OUA)"],
    [1969, "Premiers pas de l'homme sur la Lune"],
    [1972, "Naissance de l'État unitaire au Cameroun (20 mai)"],
    [1979, "Mariama Bâ publie « Une si longue lettre »"],
    [1982, "Paul Biya devient président de la République"],
    [1989, "Chute du mur de Berlin"],
    [1994, "Nelson Mandela devient président de l'Afrique du Sud"],
    [2002, "Création de l'Union africaine"]
  ];
  W.lancerJrFrise = function (niv) {
    niv = niv || "facile";
    var nb = niv === "facile" ? 3 : niv === "moyen" ? 4 : 5, ecartMin = niv === "facile" ? 40 : niv === "moyen" ? 8 : 1;
    var manche = 0, MANCHES = 5, pts = 0, erreurs = 0, tirage, attendu, clics;
    function tire() {
      var t, essai = 0;
      do {
        t = melange(FRISE).slice(0, nb).sort(function (a, b) { return a[0] - b[0]; });
        var ok = true; for (var i = 1; i < t.length; i++) if (t[i][0] - t[i - 1][0] < ecartMin) ok = false;
        essai++;
      } while (!ok && essai < 200);
      attendu = t; tirage = melange(t); clics = [];
    }
    function dessine(msg) {
      var fini = clics.length === attendu.length;
      zone("<div style='font-size:13px;color:#8B93A6'>Manche " + (manche + 1) + " sur " + MANCHES + " · " + pts + " point" + (pts > 1 ? "s" : "") + "</div>"
        + "<div style='font-size:14px;color:#4D5163;margin:8px 0 14px'>Touche les événements <b>du plus ancien au plus récent</b>.</div>"
        + "<div style='display:grid;gap:8px;text-align:left'>" + tirage.map(function (e, i) {
            var rang = clics.indexOf(i);
            return "<button type='button' data-e='" + i + "' style='display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:12px;font-size:15px;line-height:1.35;text-align:left;cursor:" + (rang >= 0 ? "default" : "pointer") + ";border:1.5px solid " + (rang >= 0 ? "#86C79A" : "#C9CFDB") + "!important;background:" + (rang >= 0 ? "#EAF7EE" : "#F7F8FB") + "!important;color:#142554!important'>"
              + "<span style='flex:0 0 30px;height:30px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-weight:800;background:" + (rang >= 0 ? "#047857;color:#fff" : "#EEF1F6;color:#8B93A6") + "'>" + (rang >= 0 ? rang + 1 : "?") + "</span>"
              + "<span style='flex:1'>" + esc(e[1]) + (fini || rang >= 0 ? " <b style='color:#C24E00;white-space:nowrap'>· " + e[0] + "</b>" : "") + "</span></button>";
          }).join("") + "</div>"
        + "<div id='jrFb' style='min-height:24px;margin-top:12px;font-weight:700'>" + (msg || "") + "</div>"
        + (fini ? "<button class='btn bi' id='jrOk'>" + (manche + 1 < MANCHES ? "Manche suivante →" : "Résultat") + "</button>" : ""));
      [].forEach.call(document.querySelectorAll("#jrZone [data-e]"), function (b) { b.onclick = function () { clic(+b.getAttribute("data-e")); }; });
      var ok = document.getElementById("jrOk"); if (ok) ok.onclick = suite;
    }
    function clic(i) {
      if (clics.indexOf(i) >= 0 || clics.length === attendu.length) return;
      if (tirage[i] === attendu[clics.length]) {
        clics.push(i); pts += 2;
        dessine(clics.length === attendu.length ? "<span style='color:#047857'>Frise complète !</span>" : "");
      } else {
        erreurs++; pts = Math.max(0, pts - 1);
        dessine("<span style='color:#B42318'>Pas encore : un autre événement est plus ancien.</span>");
      }
    }
    function suite() {
      manche++;
      if (manche >= MANCHES) { zone(fin(pts + " points", MANCHES + " frises remises en ordre, " + erreurs + " erreur" + (erreurs > 1 ? "s" : ""), record("frise_" + niv, pts, "haut"), "lancerJrFrise('" + niv + "')")); return; }
      tire(); dessine();
    }
    ecran("lancerJrFrise", "Frise chronologique", "🕰️", "Histoire du Cameroun et du monde, sciences, littérature : remets les événements dans l'ordre. +2 par bon choix, −1 par erreur.", niv, "");
    tire(); dessine();
  };

  /* ── 19. ASSOCIATIONS EXPRESS (relier deux colonnes, contre la montre) ──── */
  var ASSOC = [
    ["Régions du Cameroun et chefs-lieux", [["Centre", "Yaoundé"], ["Littoral", "Douala"], ["Ouest", "Bafoussam"], ["Nord-Ouest", "Bamenda"], ["Sud-Ouest", "Buea"], ["Sud", "Ebolowa"], ["Est", "Bertoua"], ["Adamaoua", "Ngaoundéré"], ["Nord", "Garoua"], ["Extrême-Nord", "Maroua"]]],
    ["Pays d'Afrique et capitales", [["Gabon", "Libreville"], ["Tchad", "N'Djamena"], ["Nigeria", "Abuja"], ["Sénégal", "Dakar"], ["Côte d'Ivoire", "Yamoussoukro"], ["Mali", "Bamako"], ["Congo", "Brazzaville"], ["RD Congo", "Kinshasa"], ["Guinée équatoriale", "Malabo"], ["Centrafrique", "Bangui"], ["Ghana", "Accra"], ["Kenya", "Nairobi"], ["Égypte", "Le Caire"], ["Maroc", "Rabat"], ["Burkina Faso", "Ouagadougou"], ["Niger", "Niamey"], ["Togo", "Lomé"], ["Éthiopie", "Addis-Abeba"]]],
    ["Verbes anglais et prétérit", [["go", "went"], ["see", "saw"], ["take", "took"], ["buy", "bought"], ["think", "thought"], ["bring", "brought"], ["teach", "taught"], ["catch", "caught"], ["write", "wrote"], ["drink", "drank"], ["begin", "began"], ["swim", "swam"], ["eat", "ate"], ["give", "gave"], ["fly", "flew"], ["know", "knew"], ["speak", "spoke"], ["choose", "chose"]]],
    ["Œuvres et auteurs", [["Une vie de boy", "Ferdinand Oyono"], ["Ville cruelle", "Eza Boto"], ["L'Enfant noir", "Camara Laye"], ["Les Bouts de bois de Dieu", "Sembène Ousmane"], ["L'Aventure ambiguë", "Cheikh Hamidou Kane"], ["Une si longue lettre", "Mariama Bâ"], ["Les Soleils des indépendances", "Ahmadou Kourouma"], ["Cahier d'un retour au pays natal", "Aimé Césaire"], ["Trois prétendants… un mari", "Guillaume Oyônô Mbia"], ["Le Pauvre Christ de Bomba", "Mongo Beti"], ["Antigone (1944)", "Jean Anouilh"], ["Huis clos", "Jean-Paul Sartre"], ["Tartuffe", "Molière"], ["Candide", "Voltaire"], ["L'Étranger", "Albert Camus"], ["Le Lion et la Perle", "Wole Soyinka"]]],
    ["Éléments chimiques et symboles", [["Sodium", "Na"], ["Potassium", "K"], ["Fer", "Fe"], ["Cuivre", "Cu"], ["Argent", "Ag"], ["Or", "Au"], ["Plomb", "Pb"], ["Mercure", "Hg"], ["Étain", "Sn"], ["Calcium", "Ca"], ["Chlore", "Cl"], ["Azote", "N"], ["Soufre", "S"], ["Phosphore", "P"], ["Magnésium", "Mg"], ["Zinc", "Zn"], ["Hélium", "He"], ["Carbone", "C"]]],
    ["Grandeurs physiques et unités", [["Force", "newton (N)"], ["Énergie", "joule (J)"], ["Puissance", "watt (W)"], ["Tension électrique", "volt (V)"], ["Intensité du courant", "ampère (A)"], ["Résistance", "ohm (Ω)"], ["Fréquence", "hertz (Hz)"], ["Pression", "pascal (Pa)"], ["Charge électrique", "coulomb (C)"], ["Quantité de matière", "mole (mol)"], ["Température absolue", "kelvin (K)"]]]
  ];
  W.lancerJrAssoc = function (niv) {
    niv = niv || "facile";
    var nb = niv === "facile" ? 4 : niv === "moyen" ? 5 : 6, MANCHES = 4, manche = 0, pts = 0, erreurs = 0, t0 = Date.now();
    var themes = melange(ASSOC), gauche, droite, choixG = -1, faits, theme;
    function prepare() {
      theme = themes[manche % themes.length];
      var paires = melange(theme[1]).slice(0, nb);
      gauche = paires.map(function (p, i) { return { t: p[0], k: i }; });
      droite = melange(paires.map(function (p, i) { return { t: p[1], k: i }; }));
      choixG = -1; faits = [];
    }
    function bouton(attr, i, txt, etat) {
      // [fond, bordure, texte] — en !important : le site met toute bordure à 0 et blanchit les fonds
      var c = etat === "fait" ? ["#EAF7EE", "#86C79A", "#047857"] : etat === "choisi" ? ["#142554", "#142554", "#fff"] : etat === "faux" ? ["#FEE2E2", "#F3A6A6", "#B42318"] : ["#F7F8FB", "#C9CFDB", "#142554"];
      return "<button type='button' " + attr + "='" + i + "' style='display:block;width:100%;padding:11px 10px;border-radius:10px;border:1.5px solid " + c[1] + "!important;background:" + c[0] + "!important;color:" + c[2] + "!important;font-size:14px;font-weight:600;line-height:1.3;margin-bottom:8px;cursor:" + (etat === "fait" ? "default;opacity:.75" : "pointer") + "'>" + esc(txt) + "</button>";
    }
    function dessine(faux) {
      var s = Math.floor((Date.now() - t0) / 1000);
      zone("<div style='font-size:13px;color:#8B93A6'>Manche " + (manche + 1) + " sur " + MANCHES + " · " + pts + " pts · " + s + " s</div>"
        + "<div style='font:700 16px Montserrat,sans-serif;color:#142554;margin:8px 0 14px'>" + esc(theme[0]) + "</div>"
        + "<div style='display:grid;grid-template-columns:1fr 1fr;gap:10px'>"
        + "<div>" + gauche.map(function (g, i) { return bouton("data-g", i, g.t, faits.indexOf(g.k) >= 0 ? "fait" : i === choixG ? "choisi" : ""); }).join("") + "</div>"
        + "<div>" + droite.map(function (d, i) { return bouton("data-d", i, d.t, faits.indexOf(d.k) >= 0 ? "fait" : i === faux ? "faux" : ""); }).join("") + "</div></div>"
        + "<div style='font-size:13px;color:#5B6170;margin-top:6px'>Touche un élément à gauche, puis son partenaire à droite.</div>");
      [].forEach.call(document.querySelectorAll("#jrZone [data-g]"), function (b) { b.onclick = function () { var i = +b.getAttribute("data-g"); if (faits.indexOf(gauche[i].k) < 0) { choixG = i; dessine(); } }; });
      [].forEach.call(document.querySelectorAll("#jrZone [data-d]"), function (b) { b.onclick = function () { relie(+b.getAttribute("data-d")); }; });
    }
    function relie(i) {
      var d = droite[i];
      if (faits.indexOf(d.k) >= 0) return;
      if (choixG < 0) { dessine(); return; }
      if (gauche[choixG].k === d.k) {
        faits.push(d.k); pts += 10; choixG = -1;
        if (faits.length === nb) {
          manche++;
          if (manche >= MANCHES) {
            var s = Math.floor((Date.now() - t0) / 1000), bonus = Math.max(0, 120 - s - erreurs * 10);
            pts += bonus;
            zone(fin(pts + " points", MANCHES + " thèmes en " + s + " s, " + erreurs + " erreur" + (erreurs > 1 ? "s" : "") + " (bonus de rapidité : " + bonus + ")", record("assoc_" + niv, pts, "haut"), "lancerJrAssoc('" + niv + "')"));
            return;
          }
          prepare();
        }
        dessine();
      } else { erreurs++; pts = Math.max(0, pts - 3); dessine(i); }
    }
    ecran("lancerJrAssoc", "Associations express", "🔗", "Relie chaque élément à son partenaire : régions, capitales, verbes anglais, œuvres, symboles chimiques, unités. +10 par paire, −3 par erreur, bonus de rapidité.", niv, "");
    prepare(); dessine();
  };

  /* ── 20. PUISSANCE 4 (stratégie contre l'ordinateur) ───────────────────── */
  W.lancerJrPuissance4 = function (niv) {
    niv = niv || "facile";
    var C = 7, L = 6, g = [], fini = false, tour = 1, partie = W._jrPartie;
    for (var r0 = 0; r0 < L; r0++) { g.push([]); for (var c0 = 0; c0 < C; c0++) g[r0].push(0); }
    function ligneLibre(gr, c) { for (var r = L - 1; r >= 0; r--) if (!gr[r][c]) return r; return -1; }
    function gagnant(gr) {
      var d = [[0, 1], [1, 0], [1, 1], [1, -1]];
      for (var r = 0; r < L; r++) for (var c = 0; c < C; c++) { var v = gr[r][c]; if (!v) continue;
        for (var k = 0; k < 4; k++) { var n = 1; while (n < 4) { var rr = r + d[k][0] * n, cc = c + d[k][1] * n; if (rr < 0 || rr >= L || cc < 0 || cc >= C || gr[rr][cc] !== v) break; n++; } if (n === 4) return v; } }
      return 0;
    }
    function coups(gr) { var t = []; [3, 2, 4, 1, 5, 0, 6].forEach(function (c) { if (ligneLibre(gr, c) >= 0) t.push(c); }); return t; }
    function evalue(gr) {   // + favorable à l'ordinateur (2)
      var s = 0, d = [[0, 1], [1, 0], [1, 1], [1, -1]];
      for (var r = 0; r < L; r++) for (var c = 0; c < C; c++) for (var k = 0; k < 4; k++) {
        var a = 0, b = 0, ok = true;
        for (var n = 0; n < 4; n++) { var rr = r + d[k][0] * n, cc = c + d[k][1] * n; if (rr < 0 || rr >= L || cc < 0 || cc >= C) { ok = false; break; } if (gr[rr][cc] === 2) a++; else if (gr[rr][cc] === 1) b++; }
        if (!ok || (a && b)) continue;
        s += a === 3 ? 5 : a === 2 ? 2 : 0; s -= b === 3 ? 6 : b === 2 ? 2 : 0;
      }
      for (var r2 = 0; r2 < L; r2++) { if (gr[r2][3] === 2) s += 3; else if (gr[r2][3] === 1) s -= 3; }
      return s;
    }
    function minimax(gr, prof, al, be, maxi) {
      var w = gagnant(gr); if (w === 2) return 1000 + prof; if (w === 1) return -1000 - prof;
      var cs = coups(gr); if (!cs.length) return 0; if (!prof) return evalue(gr);
      var best = maxi ? -1e9 : 1e9;
      for (var i = 0; i < cs.length; i++) {
        var r = ligneLibre(gr, cs[i]); gr[r][cs[i]] = maxi ? 2 : 1;
        var v = minimax(gr, prof - 1, al, be, !maxi); gr[r][cs[i]] = 0;
        if (maxi) { if (v > best) best = v; if (best > al) al = best; } else { if (v < best) best = v; if (best < be) be = best; }
        if (al >= be) break;
      }
      return best;
    }
    function immediat(joueur) { var cs = coups(g); for (var i = 0; i < cs.length; i++) { var r = ligneLibre(g, cs[i]); g[r][cs[i]] = joueur; var w = gagnant(g) === joueur; g[r][cs[i]] = 0; if (w) return cs[i]; } return -1; }
    function choixOrdi() {
      var cs = coups(g);
      if (niv === "facile") { var gagne = immediat(2); if (gagne >= 0 && Math.random() < 0.6) return gagne; return cs[alea(cs.length)]; }
      if (niv === "moyen") { var a = immediat(2); if (a >= 0) return a; var b = immediat(1); if (b >= 0) return b;
        var surs = cs.filter(function (c) { var r = ligneLibre(g, c); g[r][c] = 2; var p = immediat(1); g[r][c] = 0; return p < 0; });
        var t = surs.length ? surs : cs; return Math.random() < 0.5 ? t[0] : t[alea(t.length)]; }
      var meilleur = cs[0], mv = -1e9;
      cs.forEach(function (c) { var r = ligneLibre(g, c); g[r][c] = 2; var v = minimax(g, 4, -1e9, 1e9, false); g[r][c] = 0; if (v > mv) { mv = v; meilleur = c; } });
      return meilleur;
    }
    function dessine(msg) {
      var h = "<div style='font-size:14px;font-weight:700;color:#142554;min-height:22px;margin-bottom:10px'>" + (msg || (tour === 1 ? "À toi : choisis une colonne" : "L'ordinateur réfléchit…")) + "</div>"
        + "<div style='display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;padding:8px;border-radius:14px;background:#142554!important;width:100%;max-width:360px;margin:0 auto;box-sizing:border-box'>";
      for (var r = 0; r < L; r++) for (var c = 0; c < C; c++) {
        var v = g[r][c];
        h += "<button type='button' data-c='" + c + "' aria-label='Colonne " + (c + 1) + "' style='width:100%;height:auto;aspect-ratio:1;border-radius:50%!important;border:0;padding:0;cursor:" + (fini || tour !== 1 ? "default" : "pointer") + ";background:" + (v === 1 ? "#E53935" : v === 2 ? "#FFC93C" : "#fff") + "!important'></button>";
      }
      h += "</div>";
      if (fini) h += "<div style='margin-top:14px'><button class='btn bi' id='jrOk'>Rejouer</button></div>";
      zone(h);
      [].forEach.call(document.querySelectorAll("#jrZone [data-c]"), function (b) { b.onclick = function () { joue(+b.getAttribute("data-c")); }; });
      var ok = document.getElementById("jrOk"); if (ok) ok.onclick = function () { W.lancerJrPuissance4(niv); };
    }
    function termine(texte, rec) { fini = true; zone(fin(texte, "Puissance 4 · niveau " + niv, rec, "lancerJrPuissance4('" + niv + "')")); }
    function joue(c) {
      if (fini || tour !== 1) return;
      var r = ligneLibre(g, c); if (r < 0) return;
      g[r][c] = 1;
      if (gagnant(g) === 1) { var vic = (lire("p4_" + niv) || 0) + 1; ecrire("p4_" + niv, vic); fini = true; zone(fin("Tu as gagné !", "Puissance 4 · " + vic + " victoire" + (vic > 1 ? "s" : "") + " à ce niveau", null, "lancerJrPuissance4('" + niv + "')")); return; }
      if (!coups(g).length) { termine("Match nul", null); return; }
      tour = 2; dessine();
      setTimeout(function () {
        if (!document.getElementById("jrZone") || W._jrPartie !== partie) return;
        var co = choixOrdi(), ro = ligneLibre(g, co); g[ro][co] = 2;
        if (gagnant(g) === 2) { dessine(); setTimeout(function () { if (W._jrPartie === partie) termine("L'ordinateur a gagné", null); }, 900); return; }
        if (!coups(g).length) { termine("Match nul", null); return; }
        tour = 1; dessine();
      }, 350);
    }
    ecran("lancerJrPuissance4", "Puissance 4", "🔴", "Aligne quatre jetons rouges (ligne, colonne ou diagonale) avant l'ordinateur. Touche une colonne pour y lâcher ton jeton.", niv, "");
    partie = W._jrPartie; dessine();
  };

  /* Au catalogue : gratuits, tous niveaux, rangés sous « Réflexion ». */
  // [id, titre, emoji, description, lanceur, icône du site, genre affiché sur la carte]
  var JR = [
    ["jr_suites", "Suites logiques", "🧠", "Intelligence : trouve la règle cachée et le nombre suivant", "lancerJrSuites", "brain", "Intelligence"],
    ["jr_memoire", "Mémoire des paires", "🃏", "Éveil et mémoire : retrouve toutes les paires en un minimum de coups", "lancerJrMemoire", "eye", "Mémoire"],
    ["jr_taquin", "Taquin", "🧩", "Réflexion : fais glisser les cases pour les remettre dans l'ordre", "lancerJrTaquin", "target", "Réflexion"],
    ["jr_hanoi", "Tours de Hanoï", "🗼", "Stratégie : déplace la pile en un minimum de coups", "lancerJrHanoi", "award", "Stratégie"],
    ["jr_code", "Code secret", "🔐", "Logique : déduis le code grâce aux indices", "lancerJrCode", "lock", "Logique"],
    ["jr_allumettes", "Allumettes", "🧨", "Stratégie : bats l'ordinateur en anticipant ses coups", "lancerJrAllumettes", "flame", "Stratégie"],
    ["jr_couleurs", "Réflexe couleurs", "🎨", "Stimulation : 30 secondes d'attention et de rapidité", "lancerJrCouleurs", "zap", "Réflexes"],
    ["jr_grille", "Grille logique", "🔢", "Réflexion : complète la grille de 4×4 à 9×9", "lancerJrGrille", "pencil", "Réflexion"],
    ["jr_anagrammes", "Anagrammes du programme", "🔤", "Vocabulaire : retrouve les mots de tes cours", "lancerJrAnagrammes", "book", "Vocabulaire"],
    ["jr_croises", "Mots croisés", "✏️", "Vocabulaire : une grille nouvelle à chaque partie, avec les mots de tes cours", "lancerJrCroises", "pencil", "Vocabulaire"],
    ["jr_morpion", "Morpion", "⭕", "Stratégie : aligne trois signes avant l'ordinateur", "lancerJrMorpion", "target", "Stratégie"],
    ["jr_mines", "Terrain miné", "🚩", "Logique : déduis où se cachent les mines grâce aux chiffres", "lancerJrMines", "flame", "Logique"],
    ["jr_sequence", "Séquence de couleurs", "🔴", "Mémoire : reproduis une séquence qui s'allonge à chaque tour", "lancerJrSequence", "eye", "Mémoire"],
    ["jr_cible", "Cible numérique", "🎯", "Calcul : combine les nombres pour atteindre la cible", "lancerJrCible", "target", "Calcul"],
    ["jr_navale", "Bataille navale", "🚢", "Stratégie : repère et coule la flotte cachée dans la grille", "lancerJrNavale", "compass", "Stratégie"],
    ["jr_devine", "Devine le nombre", "🔍", "Éveil : trouve le nombre caché en cherchant par moitiés", "lancerJrDevine", "brain", "Éveil"],
    ["jr_vraifaux", "Vrai ou faux éclair", "⚡", "Rapidité : 45 secondes pour juger un maximum d'égalités", "lancerJrVraiFaux", "zap", "Réflexes"],
    ["jr_frise", "Frise chronologique", "🕰️", "Histoire et culture : remets les grands événements dans l'ordre", "lancerJrFrise", "compass", "Histoire"],
    ["jr_assoc", "Associations express", "🔗", "Mémoire : relie régions, capitales, verbes, œuvres et symboles contre la montre", "lancerJrAssoc", "brain", "Mémoire"],
    ["jr_puissance4", "Puissance 4", "🔴", "Stratégie : aligne quatre jetons avant l'ordinateur", "lancerJrPuissance4", "target", "Stratégie"]
  ];
  if (W.JEUX_CATALOGUE) JR.forEach(function (x) {
    if (W.JEUX_CATALOGUE.some(function (j) { return j.id === x[0]; })) return;
    W.JEUX_CATALOGUE.push({ id: x[0], titre: x[1], emoji: x[2], matiere: "Réflexion", niveau: "Tous niveaux (6eme-Tle)", tousNiveaux: true,
      desc: x[3], gratuit: true, action: x[4], type: "reflexion", ico: x[5], genre: x[6] });
  });
})(window);
