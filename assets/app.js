/* LASO — L3-LAS textbook + drills. Plain JS, no build step. */
{
const $ = s => document.querySelector(s);
const app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {
  get(k, d){ try{ const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
};

/* ---------- UI strings ---------- */
const UI = {
fr:{tag:"Tes cours de L3-LAS en manuel illustré + drills : QCM, vrai/faux, cartes, ordres, calculs, associations, schémas à légender.",items:"questions",docs:"documents",done:"répondues",acc:"réussite",chapters:"chapitres",
 sheet:"Grille de réponses",sheetHint:"1 rond = 1 document · rempli selon ta maîtrise",mastery:"maîtrise",
 mixed:"Révision mixte",mixedD:"20 questions au hasard dans toutes les matières",errors:"Mes erreurs",errorsD:"Refaire ce que tu as raté",
 exam:"Examen blanc",examD:"QCM chronométrés, notés sur 20",new:"Jamais vues",newD:"20 questions que tu n'as jamais faites",
 errata:"Errata des supports",errataD:"Toutes les erreurs repérées dans tes polys et corrigés",
 search:"Chercher une notion (ex. : glycolyse, Kant, épithélium)…",subjects:"Matières",myProg:"Mon programme",allSubj:"Toutes les matières",scopeD:"Questions tirées de :",progSel:"Mon programme",allSel:"Tout",myProgD:"Les matières de ton année, dans l'ordre du programme.",otherSubj:"Autres matières",library:"Bibliothèque complète",
 plainIntro:"En clair, pour commencer",manual:"Manuel",drill:"Drill",essentials:"L'essentiel",contents:"Sommaire",summary:"À retenir",readTime:"min de lecture",
 noLesson:"Le chapitre de manuel de ce document arrive bientôt. En attendant : l'essentiel et le drill.",
 prev:"Chapitre précédent",nextc:"Chapitre suivant",drillDoc:"S'entraîner sur ce document",
 chapter:"Chapitre",all:"Tous",types:"Types",level:"Niveau",source:"Origine",
 poly:"Poly / annales",gen:"Cours",shuffle:"Mélanger",start:"Commencer",check:"Vérifier",next:"Suivant",finish:"Terminer",reveal:"Retourner la carte",
 knew:"Je savais",again:"À revoir",correct:"Juste !",wrong:"Pas tout à fait.",simple:"En clair",sol:"Correction",
 tfT:"Vrai",tfF:"Faux",orderPool:"Touche les étapes dans l'ordre",orderSeq:"Ta séquence",orderEmpty:"Touche une étape…",
 matchPick:"— choisir —",calcPh:"Ta réponse",selectHint:"Une ou plusieurs réponses justes.",score:"Score",redo:"Refaire les erreurs",back:"Retour",
 home:"Accueil",noErr:"Aucune erreur enregistrée. Bravo — ou commence un drill !",noRes:"Aucun résultat.",results:"résultats",drillThese:"S'entraîner sur ces résultats",
 examSet:"Matières de l'examen",examN:"Nombre de QCM",examGo:"Lancer l'examen",perQ:"barème : 1 pt sans faute, 0,7 avec 1 discordance, 0,1 avec 2",
 reset:"Effacer ma progression",resetQ:"Effacer toute ta progression ?",yes:"Oui, effacer",no:"Annuler",
 discord:"discordance(s)",sources:"Document source",loading:"Chargement…",
 types_:{qcm:"QCM",tf:"Vrai/Faux",card:"Carte",order:"Ordre",calc:"Calcul",match:"Association",label:"Schéma",mol:"Molécule",spot:"Repérage"},molHide:"Masquer les noms",molShow:"Afficher les noms",molHint:"Noms masqués : touche une molécule pour vérifier.",molPick:"Choisis le bon nom.",molRing:"forme cyclique",molPickq:"Choisis la bonne charge.",mapTag:"Carte métabolique",stTag:"Étapes illustrées",m3Tag:"Modèle 3D",picOrder:"Remets les images dans l’ordre.",picWhich:"Quelle étape est représentée ?",molPickf:"Choisis la bonne famille.",molOpen:"forme ouverte",labelHint:"Touche une case numérotée, puis le bon terme. Touche une case remplie pour la changer.",spotHint:"Touche sur le schéma le point qui correspond au nom surligné. Touche un autre nom pour le placer d’abord.",spotGot:"tu as touché :",routeGo:"Suivre le trajet",lv:["","Base","Compréhension","Concours"],
 graphTag:"Interactif",fbFig:"Le schéma du manuel",fbFigGo:"Voir dans le chapitre",molCredit:"Formules dessinées avec SmilesDrawer (licence MIT) ; structures vérifiées avec RDKit.",plCredit:"Illustration",plMod:"numéros et légendes ajoutés par LASO",stepGo:"Pas à pas",step:"Étape",stepPrev:"Précédente",stepAll:"Tout afficher",stepAgain:"Recommencer",stepLoop:"Nouveau tour",stepLoopHint:"C’est un cycle : la dernière étape ramène à la première.",stepGuess:"Devine l’étape suivante avant de toucher « Suivant ».",fr2:"FR dessous",offline:"Hors ligne",ready:"Disponible hors ligne ✓",install:"Installer",update:"Nouvelle version — recharger",
 co:{key:"À retenir",trap:"Piège",tip:"Astuce",mnemonic:"Moyen mnémotechnique",exam:"Au concours",erratum:"⚠ Erratum — le support se trompe"},
 ek:{error:"Erreur factuelle",key:"Corrigé faux",imprecise:"Imprécis",inconsistency:"Incohérence"},
 says:"Le support dit",actually:"En réalité",errN:"erreurs repérées",errNone:"Aucune erreur repérée dans ce document.",where:"Où",
 ofSubj:"documents",markRead:"Lu",
 courses:"Mes cours",books:"Livres de référence",booksD:"Chapitres originaux rédigés à partir des manuels, avec leurs propres questions",orig:"Lire l'original",
 origIntro:"Le texte du livre n'est pas inclus dans LASO. Ouvre ici ton propre fichier .md de ce livre : il reste sur ton appareil (et reste disponible hors ligne).",
 origPick:"Choisir le fichier du livre",origWrong:"Ce fichier ne correspond pas exactement à l'édition attendue : les chapitres peuvent être décalés.",origForget:"Oublier ce fichier",
 origLoaded:"Fichier chargé",collection:"Contenu",chaptersOf:"chapitres"},
en:{tag:"Your L3-LAS courses as an illustrated textbook + drills: MCQs, true/false, flashcards, ordering, calculations, matching, diagrams to label.",items:"questions",docs:"documents",done:"answered",acc:"accuracy",chapters:"chapters",
 sheet:"Answer sheet",sheetHint:"1 bubble = 1 document · filled by your mastery",mastery:"mastery",
 mixed:"Mixed review",mixedD:"20 random questions across all subjects",errors:"My mistakes",errorsD:"Redo what you got wrong",
 exam:"Mock exam",examD:"Timed MCQs, marked out of 20",new:"Never seen",newD:"20 questions you haven't done yet",
 errata:"Course errata",errataD:"Every error found in your course files and answer keys",
 search:"Search a concept (e.g. glycolysis, Kant, epithelium)…",subjects:"Subjects",myProg:"My programme",allSubj:"All subjects",scopeD:"Questions drawn from:",progSel:"My programme",allSel:"All",myProgD:"The subjects of your year, in programme order.",otherSubj:"Other subjects",library:"Full library",
 plainIntro:"In plain words, to start",manual:"Textbook",drill:"Drill",essentials:"Key points",contents:"Contents",summary:"Remember",readTime:"min read",
 noLesson:"The textbook chapter for this document is coming soon. Meanwhile: key points and drill.",
 prev:"Previous chapter",nextc:"Next chapter",drillDoc:"Practise this document",
 chapter:"Chapter",all:"All",types:"Types",level:"Level",source:"Origin",
 poly:"Past papers / polys",gen:"Course",shuffle:"Shuffle",start:"Start",check:"Check",next:"Next",finish:"Finish",reveal:"Flip card",
 knew:"I knew it",again:"Review again",correct:"Correct!",wrong:"Not quite.",simple:"In plain words",sol:"Worked solution",
 tfT:"True",tfF:"False",orderPool:"Tap the steps in order",orderSeq:"Your sequence",orderEmpty:"Tap a step…",
 matchPick:"— choose —",calcPh:"Your answer",selectHint:"One or more correct answers.",score:"Score",redo:"Redo mistakes",back:"Back",
 home:"Home",noErr:"No mistakes recorded. Well done — or start a drill!",noRes:"No results.",results:"results",drillThese:"Practise these results",
 examSet:"Exam subjects",examN:"Number of MCQs",examGo:"Start exam",perQ:"marking: 1 pt if perfect, 0.7 with 1 mismatch, 0.1 with 2",
 reset:"Reset my progress",resetQ:"Erase all your progress?",yes:"Yes, erase",no:"Cancel",
 discord:"mismatch(es)",sources:"Source document",loading:"Loading…",
 types_:{qcm:"MCQ",tf:"True/False",card:"Card",order:"Order",calc:"Calculation",match:"Matching",label:"Diagram",mol:"Molecule",spot:"Find it"},molHide:"Hide names",molShow:"Show names",molHint:"Names hidden: tap a molecule to check.",molPick:"Pick the right name.",molRing:"ring form",molPickq:"Pick the right charge.",mapTag:"Metabolic map",stTag:"Stages in pictures",m3Tag:"3D model",picOrder:"Put the pictures in order.",picWhich:"Which stage is shown?",molPickf:"Pick the right family.",molOpen:"open chain",labelHint:"Tap a numbered box, then the right term. Tap a filled box to change it.",spotHint:"Tap the dot on the diagram that matches the highlighted name. Tap another name to place it first.",spotGot:"you tapped:",routeGo:"Follow the path",lv:["","Basic","Understanding","Exam-hard"],
 graphTag:"Interactive",fbFig:"From the textbook",fbFigGo:"See it in the chapter",molCredit:"Formulas drawn with SmilesDrawer (MIT licence); structures checked with RDKit.",plCredit:"Illustration",plMod:"numbers and labels added by LASO",stepGo:"Step by step",step:"Step",stepPrev:"Previous",stepAll:"Show all",stepAgain:"Start again",stepLoop:"Next round",stepLoopHint:"It’s a cycle: the last step leads back to the first.",stepGuess:"Guess the next step before you tap “Next”.",fr2:"FR below",offline:"Offline",ready:"Available offline ✓",install:"Install",update:"New version — reload",
 co:{key:"Key point",trap:"Trap",tip:"Tip",mnemonic:"Mnemonic",exam:"In the exam",erratum:"⚠ Erratum — the course is wrong here"},
 ek:{error:"Factual error",key:"Wrong answer key",imprecise:"Imprecise",inconsistency:"Inconsistency"},
 says:"The course says",actually:"Actually",errN:"errors found",errNone:"No errors found in this document.",where:"Where",
 ofSubj:"documents",markRead:"Read",
 courses:"My courses",books:"Reference books",booksD:"Original chapters written from the textbooks, with their own questions",orig:"Read the original",
 origIntro:"The book's text is not included in LASO. Open your own .md file of this book here: it stays on your device (and stays available offline).",
 origPick:"Choose the book file",origWrong:"This file does not exactly match the expected edition: chapters may be shifted.",origForget:"Forget this file",
 origLoaded:"File loaded",collection:"Content",chaptersOf:"chapters"},
de:{tag:"Deine L3-LAS-Kurse als illustriertes Lehrbuch + Drills: MC-Fragen, Richtig/Falsch, Karteikarten, Reihenfolgen, Rechnungen, Zuordnungen, Schemata zum Beschriften.",items:"Fragen",docs:"Dokumente",done:"beantwortet",acc:"richtig",chapters:"Kapitel",
 sheet:"Antwortbogen",sheetHint:"1 Kreis = 1 Dokument · gefüllt nach deinem Können",mastery:"Beherrschung",
 mixed:"Gemischte Wiederholung",mixedD:"20 zufällige Fragen aus allen Fächern",errors:"Meine Fehler",errorsD:"Falsch Beantwortetes wiederholen",
 exam:"Probeklausur",examD:"MC-Fragen auf Zeit, Note von 20",new:"Noch nie gesehen",newD:"20 Fragen, die du noch nicht gemacht hast",
 errata:"Errata der Unterlagen",errataD:"Alle Fehler in deinen Skripten und Lösungen",
 search:"Begriff suchen (z. B. Glykolyse, Kant, Epithel)…",subjects:"Fächer",myProg:"Mein Studienprogramm",allSubj:"Alle Fächer",scopeD:"Fragen aus:",progSel:"Mein Programm",allSel:"Alle",myProgD:"Die Fächer deines Jahrgangs, in der Reihenfolge des Programms.",otherSubj:"Weitere Fächer",library:"Gesamte Bibliothek",
 plainIntro:"Einfach erklärt, zum Einstieg",manual:"Lehrbuch",drill:"Drill",essentials:"Das Wichtigste",contents:"Inhalt",summary:"Merke",readTime:"Min. Lesezeit",
 noLesson:"Das Lehrbuchkapitel zu diesem Dokument folgt bald. Bis dahin: das Wichtigste und der Drill.",
 prev:"Vorheriges Kapitel",nextc:"Nächstes Kapitel",drillDoc:"Dieses Dokument üben",
 chapter:"Kapitel",all:"Alle",types:"Typen",level:"Niveau",source:"Herkunft",
 poly:"Altklausuren / Polys",gen:"Kurs",shuffle:"Mischen",start:"Starten",check:"Prüfen",next:"Weiter",finish:"Beenden",reveal:"Karte umdrehen",
 knew:"Wusste ich",again:"Nochmal",correct:"Richtig!",wrong:"Nicht ganz.",simple:"Einfach erklärt",sol:"Lösungsweg",
 tfT:"Richtig",tfF:"Falsch",orderPool:"Tippe die Schritte der Reihe nach an",orderSeq:"Deine Reihenfolge",orderEmpty:"Tippe einen Schritt an…",
 matchPick:"— wählen —",calcPh:"Deine Antwort",selectHint:"Eine oder mehrere richtige Antworten.",score:"Ergebnis",redo:"Fehler wiederholen",back:"Zurück",
 home:"Start",noErr:"Keine Fehler gespeichert. Super — oder starte einen Drill!",noRes:"Keine Treffer.",results:"Treffer",drillThese:"Diese Treffer üben",
 examSet:"Fächer der Klausur",examN:"Anzahl MC-Fragen",examGo:"Klausur starten",perQ:"Wertung: 1 Pkt fehlerfrei, 0,7 bei 1 Abweichung, 0,1 bei 2",
 reset:"Fortschritt löschen",resetQ:"Gesamten Fortschritt löschen?",yes:"Ja, löschen",no:"Abbrechen",
 discord:"Abweichung(en)",sources:"Quelldokument",loading:"Wird geladen…",
 types_:{qcm:"MC-Frage",tf:"Richtig/Falsch",card:"Karte",order:"Reihenfolge",calc:"Rechnung",match:"Zuordnung",label:"Schema",mol:"Molekül",spot:"Finden"},molHide:"Namen ausblenden",molShow:"Namen zeigen",molHint:"Namen verborgen: Tippe ein Molekül an, um nachzusehen.",molPick:"Wähle den richtigen Namen.",molRing:"Ringform",molPickq:"Wähle die richtige Ladung.",mapTag:"Stoffwechselkarte",stTag:"Stadien in Bildern",m3Tag:"3D-Modell",picOrder:"Bring die Bilder in die richtige Reihenfolge.",picWhich:"Welches Stadium ist dargestellt?",molPickf:"Wähle die richtige Gruppe.",molOpen:"offene Kette",labelHint:"Tippe ein nummeriertes Feld an, dann den passenden Begriff. Tippe ein ausgefülltes Feld an, um es zu ändern.",spotHint:"Tippe im Schema auf den Punkt, der zum markierten Namen passt. Tippe einen anderen Namen an, um ihn zuerst zu platzieren.",spotGot:"du hast getippt:",routeGo:"Dem Weg folgen",lv:["","Basis","Verständnis","Prüfung"],
 graphTag:"Interaktiv",fbFig:"Aus dem Lehrbuch",fbFigGo:"Im Kapitel ansehen",molCredit:"Formeln mit SmilesDrawer gezeichnet (MIT-Lizenz); Strukturen mit RDKit geprüft.",plCredit:"Abbildung",plMod:"Nummern und Beschriftungen von LASO ergänzt",stepGo:"Schritt für Schritt",step:"Schritt",stepPrev:"Zurück",stepAll:"Alles zeigen",stepAgain:"Neu starten",stepLoop:"Nächste Runde",stepLoopHint:"Das ist ein Zyklus: Der letzte Schritt führt zum ersten zurück.",stepGuess:"Errate den nächsten Schritt, bevor du auf „Weiter“ tippst.",fr2:"FR darunter",offline:"Offline",ready:"Offline verfügbar ✓",install:"Installieren",update:"Neue Version — neu laden",
 co:{key:"Merke",trap:"Falle",tip:"Tipp",mnemonic:"Eselsbrücke",exam:"In der Prüfung",erratum:"⚠ Erratum — die Unterlage irrt hier"},
 ek:{error:"Sachfehler",key:"Falsche Lösung",imprecise:"Ungenau",inconsistency:"Widerspruch"},
 says:"Die Unterlage sagt",actually:"Richtig ist",errN:"Fehler gefunden",errNone:"In diesem Dokument wurden keine Fehler gefunden.",where:"Wo",
 ofSubj:"Dokumente",markRead:"Gelesen",
 courses:"Meine Kurse",books:"Referenzbücher",booksD:"Eigene Kapitel auf Grundlage der Lehrbücher, mit eigenen Fragen",orig:"Original lesen",
 origIntro:"Der Buchtext ist nicht in LASO enthalten. Öffne hier deine eigene .md-Datei dieses Buchs: Sie bleibt auf deinem Gerät (auch offline verfügbar).",
 origPick:"Buchdatei auswählen",origWrong:"Diese Datei entspricht nicht genau der erwarteten Ausgabe: Kapitel können verschoben sein.",origForget:"Datei vergessen",
 origLoaded:"Datei geladen",collection:"Inhalt",chaptersOf:"Kapitel"}
};
const SUBJ = [
  ['chimie',{fr:"Chimie",en:"Chemistry",de:"Chemie"}],
  ['physique',{fr:"Biophysique",en:"Biophysics",de:"Biophysik"}],
  ['biostat',{fr:"Biostatistiques",en:"Biostatistics",de:"Biostatistik"}],
  ['biochimie',{fr:"Biochimie",en:"Biochemistry",de:"Biochemie"}],
  ['biocell',{fr:"Biologie cellulaire",en:"Cell biology",de:"Zellbiologie"}],
  ['genetique',{fr:"Génétique",en:"Genetics",de:"Genetik"}],
  ['microbio',{fr:"Microbiologie",en:"Microbiology",de:"Mikrobiologie"}],
  ['histologie',{fr:"Histologie",en:"Histology",de:"Histologie"}],
  ['embryologie',{fr:"Embryologie",en:"Embryology",de:"Embryologie"}],
  ['anatomie',{fr:"Anatomie",en:"Anatomy",de:"Anatomie"}],
  ['physiologie',{fr:"Physiologie",en:"Physiology",de:"Physiologie"}],
  ['pharma',{fr:"Pharmacologie & initiation au médicament",en:"Pharmacology & introduction to medicines",de:"Pharmakologie & Einführung ins Arzneimittel"}],
  ['shs',{fr:"Éthique, SHS & santé publique",en:"Ethics, humanities & public health",de:"Ethik, Humanwiss. & Public Health"}],
  ['methodo',{fr:"Méthodologie",en:"Study methods",de:"Lernmethodik"}]
];
const SUBN = Object.fromEntries(SUBJ);
/* the subjects of the student's own year, shown first on the home page, in this order */
const PROG = ['chimie','physique','biochimie','biocell','histologie','embryologie','anatomie','physiologie','pharma'];
/* practice scope: 'prog' (default) keeps mixed practice, new questions and exams to PROG; 'all' uses every subject */
const progOnly = () => store.get('l3.scope', 'prog') !== 'all';
const inScope = s => !progOnly() || PROG.includes(s);

/* ---------- state ---------- */
const S = {
  lang: store.get('l3.lang','fr'), fr2: store.get('l3.fr2', false),
  cat: null, items: {}, byId: new Map(), lessons: {}, errata: null,
  prog: store.get('l3.prog.v1', {}), read: store.get('l3.read.v1', {}),
  view: null
};
const u = k => (UI[S.lang]||UI.fr)[k] ?? UI.fr[k];
const T = o => o == null ? '' : (typeof o === 'string' ? o : (o[S.lang] || o.fr || o.en || ''));
const H = o => { const m = esc(T(o)); return (S.fr2 && S.lang !== 'fr' && o && o.fr && o.fr !== o[S.lang]) ? m + `<span class="gl" lang="fr">${esc(o.fr)}</span>` : m; };
const saveProg = () => store.set('l3.prog.v1', S.prog);
// spaced repetition: box 0–6; right answers push the next review further out, a wrong one resets it
const SR_DAYS = [0, 1, 3, 7, 14, 30, 60], DAY = 864e5;
const record = (id, ok) => { const p = S.prog[id] || {n:0, ok:0}; p.n++; if (ok) p.ok++; p.last = ok ? 1 : 0; p.t = Date.now();
  p.b = ok ? Math.min(6, (p.b ?? (p.n > 1 ? 1 : 0)) + 1) : 0; p.d = p.t + (p.b ? SR_DAYS[p.b] * DAY : 10 * 6e4);
  S.prog[id] = p; saveProg(); };
const dueAt = p => p.d ?? (p.t || 0) + (p.last === 1 ? DAY : 0);
let ALLIDS = null;
const dueIds = () => { ALLIDS ||= new Set(S.cat.docs.flatMap(d => d.ids || [])); const now = Date.now();
  return Object.keys(S.prog).filter(id => ALLIDS.has(id) && dueAt(S.prog[id]) <= now).sort((a, b) => dueAt(S.prog[a]) - dueAt(S.prog[b])); };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pct = x => Math.round(x * 100) + '%';
const docMastery = d => { if (!d.n) return 0; let k = 0; for (const id of (S.cat.docItems[d.i] || [])) if (S.prog[id]?.last === 1) k++; return k / d.n; };
const toast = (msg, ms = 2600) => { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.append(t); setTimeout(() => t.remove(), ms); };

/* ---------- data ---------- */
const getJSON = async p => { const r = await fetch(p); if (!r.ok) throw new Error(p + ' ' + r.status); return r.json(); };
async function loadCatalog(){
  S.cat = await getJSON('data/catalog.json'); S.cat.docItems = {};
  // mastery from progress needs the item→doc map; it is in catalog as id ranges per doc
  S.cat.bySlug = {};
  for (const d of S.cat.docs){ S.cat.docItems[d.i] = d.ids || []; S.cat.bySlug[d.id] = d; }
}
async function loadSubject(sub){
  if (S.items[sub]) return S.items[sub];
  const arr = await getJSON('data/items/' + sub + '.json');
  S.items[sub] = arr; for (const it of arr) S.byId.set(it.id, it);
  return arr;
}
async function loadAll(onp){ const subs = S.cat.subjects; let k = 0; for (const s of subs){ await loadSubject(s); k++; onp && onp(k / subs.length); } }
async function loadLesson(d){ if (!d.lesson) return null; if (!S.lessons[d.id]) S.lessons[d.id] = await getJSON('data/lessons/' + d.id + '.json'); return S.lessons[d.id]; }
async function loadErrata(){ if (!S.errata) S.errata = await getJSON('data/errata.json'); return S.errata; }

/* ---------- chrome ---------- */
function paintChrome(){
  document.documentElement.lang = S.lang;
  for (const b of document.querySelectorAll('#langseg button')) b.classList.toggle('on', b.dataset.l === S.lang);
  $('#fr2wrap').classList.toggle('hide', S.lang === 'fr');
  $('#fr2').checked = S.fr2; $('#fr2lbl').textContent = u('fr2');
  $('#net').textContent = u('offline'); $('#net').classList.toggle('hide', navigator.onLine);
  $('#inst').textContent = u('install');
  if (typeof applyTheme === 'function') applyTheme();
}
$('#langseg').addEventListener('click', e => { const l = e.target.dataset?.l; if (!l) return; S.lang = l; store.set('l3.lang', l); paintChrome(); rerender(); });
$('#fr2').addEventListener('change', e => { S.fr2 = e.target.checked; store.set('l3.fr2', S.fr2); rerender(); });
$('#home-btn').addEventListener('click', () => go('home'));

/* ---------- interface theme (auto / light / warm / dark) ---------- */
const THEMES = ['auto','light','warm','dark'];
const THEME_ICON = {auto:'◐', light:'☀', warm:'☕', dark:'☾'};
const THEME_NAME = {
  fr:{auto:'Thème : automatique',light:'Thème : clair',warm:'Thème : clair chaud',dark:'Thème : sombre'},
  en:{auto:'Theme: automatic',light:'Theme: light',warm:'Theme: warm light',dark:'Theme: dark'},
  de:{auto:'Design: automatisch',light:'Design: hell',warm:'Design: warm hell',dark:'Design: dunkel'}};
let theme = store.get('l3.theme', 'auto'); if (!THEMES.includes(theme)) theme = 'auto';
function applyTheme(){
  const root = document.documentElement;
  if (theme === 'auto') delete root.dataset.theme; else root.dataset.theme = theme;
  const metas = document.querySelectorAll('meta[name=theme-color]');
  const fixed = {light:'#1f4fd8', warm:'#f4ead8', dark:'#0d1220'}[theme];
  metas.forEach((m, i) => { if (!m.dataset.orig) m.dataset.orig = m.content; m.content = fixed || m.dataset.orig; });
  const b = $('#themebtn'); if (!b) return;
  const name = (THEME_NAME[S.lang] || THEME_NAME.fr)[theme];
  b.textContent = THEME_ICON[theme]; b.title = name; b.setAttribute('aria-label', name);
}
$('#themebtn').addEventListener('click', () => { theme = THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length]; store.set('l3.theme', theme); applyTheme(); });
applyTheme();
addEventListener('online', paintChrome); addEventListener('offline', paintChrome);
let deferredInstall = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; $('#inst').classList.remove('hide'); });
$('#inst').addEventListener('click', async () => { if (!deferredInstall) return; deferredInstall.prompt(); await deferredInstall.userChoice.catch(() => {}); deferredInstall = null; $('#inst').classList.add('hide'); });
function rerender(){ if (S.view) S.view(); }
function go(h){ if (location.hash.slice(1) === h) route(); else location.hash = h; }
addEventListener('hashchange', route);
function route(){
  const h = location.hash.slice(1);
  if (D.active && h === 'drill') return;
  D.active = false; clearInterval(D.tick);
  let m;
  if ((m = h.match(/^s-([a-z]+)$/)) && SUBN[m[1]]) return showSubject(m[1]);
  if ((m = h.match(/^d-(.+?)(?:-(read|drill|kp|err|orig)(?:-(\d+))?)?$/)) && S.cat.bySlug[m[1]]) return showDoc(S.cat.bySlug[m[1]].i, m[2] || 'read', m[3] != null ? +m[3] : null);
  if (h === 'errors') return showErrors();
  if (h === 'exam') return showExamSetup();
  if (h === 'errata') return showErrata();
  showHome();
}

/* ---------- home ---------- */
function totals(){ let done = 0, ok = 0; for (const id in S.prog){ done++; if (S.prog[id].last === 1) ok++; } return {n: S.cat.nItems, done, ok}; }
const isBook = d => d.collection === 'livres';
const docsOf = s => S.cat.docs.filter(d => d.subject === s && !isBook(d));
const bookDocsOf = s => S.cat.docs.filter(d => d.subject === s && isBook(d));
const docsOfBook = id => S.cat.docs.filter(d => isBook(d) && d.book.id === id);
function showHome(){
  S.view = showHome; scrollTo(0, 0);
  const t = totals();
  const inProg = s => PROG.includes(s);
  const progSubj = PROG.filter(s => S.cat.subjects.includes(s)), otherSubj = S.cat.subjects.filter(s => !inProg(s));
  const subjCard = s => {
    const ds = S.cat.docs.filter(d => d.subject === s), n = ds.reduce((a, d) => a + d.n, 0), m = ds.reduce((a, d) => a + docMastery(d) * d.n, 0) / (n || 1);
    const ch = ds.filter(d => d.lesson).length;
    return `<button class="fileln" data-sub="${s}"><span class="t">${esc(T(SUBN[s]))}</span><span class="pct">${pct(m)}</span><span class="s">${ds.length} ${u('docs')} · ${ch} ${u('chapters')} · ${n} ${u('items')}</span><span class="meter"><i style="width:${pct(m)}"></i></span></button>`;
  };
  const progCards = progSubj.map(subjCard).join(''), otherCards = otherSubj.map(subjCard).join('');
  const lib = [...progSubj, ...otherSubj].filter(s => docsOf(s).length).map(s => `<div class="libgroup"><h3>${esc(T(SUBN[s]))}</h3><div class="listcol">${docsOf(s).map(docLine).join('')}</div></div>`).join('');
  const bookLib = (S.cat.books || []).map(b => { const ds = docsOfBook(b.id); if (!ds.length) return '';
    const n = ds.reduce((a, d) => a + d.n, 0), m = ds.reduce((a, d) => a + docMastery(d) * d.n, 0) / (n || 1);
    return `<details class="bookbox"><summary><span class="t">${esc(b.title)}</span><span class="pct">${ds.length} ${u('chaptersOf')} · ${n} ${u('items')} · ${pct(m)}</span></summary><div class="listcol">${ds.map(docLine).join('')}</div></details>`; }).join('');
  const nCh = S.cat.docs.filter(d => d.lesson).length, nDue = dueIds().length;
  app.innerHTML = `
  <section class="band hero hero2">
    <div class="hero-t"><h1>LASO</h1><p>${esc(u('tag'))}</p></div>
    <div class="stats">
      <div class="stat"><b>${S.cat.docs.length}</b><span>${u('docs')}</span></div>
      <div class="stat"><b>${nCh}</b><span>${u('chapters')}</span></div>
      <div class="stat"><b>${t.n.toLocaleString()}</b><span>${u('items')}</span></div>
      <div class="stat"><b>${t.done ? pct(t.ok / t.done) : '–'}</b><span>${u('acc')}</span></div>
    </div>
  </section>
  <section class="sec prog"><h2>${u('myProg')}</h2><p class="muted" style="margin:-6px 0 12px">${esc(u('myProgD'))}</p><div class="subj">${progCards}</div></section>
  ${mapHTML()}
  <div class="field scope"><span>${esc(u('scopeD'))}</span><div class="seg">${[['prog', u('myProg')], ['all', u('allSubj')]].map(([k, l]) => `<button data-scope="${k}" class="${(k === 'prog') === progOnly() ? 'on' : ''}">${esc(l)}</button>`).join('')}</div></div>
  <div class="modes">
    <button class="mode main" data-mode="mixed"><strong>${u('mixed')}</strong><span>${u('mixedD')}</span></button>
    <button class="mode due" data-mode="due"><strong>${esc(xu('due'))} · ${nDue}</strong><span>${esc(nDue ? xu('dueD') : xu('dueNone'))}</span></button>
    <button class="mode" data-mode="new"><strong>${u('new')}</strong><span>${u('newD')}</span></button>
    <button class="mode" data-mode="errors"><strong>${u('errors')}</strong><span>${u('errorsD')}</span></button>
    <button class="mode" data-mode="exam"><strong>${u('exam')}</strong><span>${u('examD')}</span></button>
    <button class="mode" data-mode="errata"><strong>${u('errata')} · ${S.cat.nErrata}</strong><span>${u('errataD')}</span></button>
  </div>
  <form class="searchbox" id="sf"><input type="search" id="q" placeholder="${esc(u('search'))}" aria-label="${esc(u('search'))}"><button class="btn p" aria-label="search">⌕</button></form>
  <div id="sres"></div>
  ${otherCards ? `<section class="sec"><h2>${u('otherSubj')}</h2><div class="subj">${otherCards}</div></section>` : ''}
  ${bookLib ? `<section class="sec"><h2>${u('books')}</h2><p class="muted" style="margin:-6px 0 12px">${esc(u('booksD'))}</p>${bookLib}</section>` : ''}
  <section class="sec"><h2>${u('library')} · ${u('courses')}</h2>${lib}</section>
  <section class="sec packs" id="packs"></section>
  <section class="sec backup"><h2>${esc(xu('backup'))}</h2><p class="muted" style="margin:-4px 0 12px">${esc(xu('backupD'))}</p>
    <div class="row"><button class="btn p" id="bsave" title="${esc(xu('saveD'))}">⤓ ${esc(xu('save'))}</button>
    <label class="btn" style="cursor:pointer">⤒ ${esc(xu('load'))}<input type="file" id="bload" accept=".json,application/json" hidden></label></div>
    <p class="small" style="margin-top:18px"><button class="btn" id="reset">${u('reset')}</button></p></section>`;
  $('#bload').onchange = e => { const f = e.target.files[0]; if (f) importProgress(f); };
  window.LPacks?.panel($('#packs'), S.lang);
  app.onclick = homeClick;
  mountMap();
  $('#sf').onsubmit = e => { e.preventDefault(); doSearch($('#q').value); };
}
function docLine(d){
  const m = docMastery(d);
  return `<button class="fileln" data-d="${d.id}"><span class="t">${esc(T(d.title))}</span><span class="pct">${d.n} · ${pct(m)}</span><span class="s">${d.lesson ? '📖 ' : ''}${esc(isBook(d) ? (S.cat.books.find(b => b.id === d.book.id)?.title || d.file) : d.file)}${d.nErr ? ` · ⚠ ${d.nErr}` : ''}</span><span class="meter"><i style="width:${pct(m)}"></i></span></button>`;
}
async function homeClick(e){
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.sub) return go('s-' + b.dataset.sub);
  if (b.dataset.d) return go('d-' + b.dataset.d);
  if (b.id === 'reset') return (b.parentElement.innerHTML = `${esc(u('resetQ'))} <button class="btn" data-yes="1">${u('yes')}</button> <button class="btn" data-no="1">${u('no')}</button>`);
  if (b.dataset.yes){ S.prog = {}; S.read = {}; saveProg(); store.set('l3.read.v1', {}); return showHome(); }
  if (b.dataset.no) return showHome();
  if (b.id === 'bsave') return exportProgress();
  if (b.dataset.scope){ store.set('l3.scope', b.dataset.scope); return showHome(); }
  const m = b.dataset.mode; if (!m) return;
  if (m === 'due'){ const ids = dueIds(); if (!ids.length) return toast(xu('dueNone')); await withLoading(loadAll);
    return startDrill(ids.map(id => S.byId.get(id)).filter(Boolean).slice(0, 30), {title: xu('due'), back: 'home'}); }
  if (m === 'errors' || m === 'exam' || m === 'errata') return go(m);
  await withLoading(loadAll);
  let pool = [...S.byId.values()].filter(it => !it.dup && inScope(S.cat.docs[it.fi].subject));
  if (m === 'new') pool = pool.filter(it => !S.prog[it.id]);
  startDrill(shuffle(pool).slice(0, 20), {title: u(m), back: 'home'});
}
async function withLoading(fn){
  const need = S.cat.subjects.some(s => !S.items[s]); if (!need) return fn();
  const box = document.createElement('div'); box.className = 'loading'; box.innerHTML = `${esc(u('loading'))}<div class="bar"><i style="width:0"></i></div>`;
  app.prepend(box); scrollTo(0, 0);
  await fn(p => box.querySelector('i').style.width = pct(p)); box.remove();
}
const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
function itemText(it){
  const parts = [it.stem, it.statement, it.front, it.back, it.prompt, it.explain, it.chapter, ...(it.options||[]), ...(Array.isArray(it.steps) ? it.steps : []), ...((it.pairs||[]).flatMap(p => [p.left, p.right]))];
  return parts.map(o => o ? (o.fr + ' ' + (o.en||'') + ' ' + (o.de||'')) : '').join(' ');
}
async function doSearch(q){
  q = norm(q.trim()); if (q.length < 2) return;
  await withLoading(loadAll);
  const words = q.split(/\s+/);
  const hits = [...S.byId.values()].filter(it => { const t = it._t ||= norm(itemText(it)); return words.every(w => t.includes(w)); });
  const docHits = S.cat.docs.filter(d => { const t = d._t ||= norm([d.file, ...LS(d.title), ...(d.sections||[]).flatMap(LS), ...(d.keypoints||[]).flatMap(LS)].join(' ')); return words.every(w => t.includes(w)); });
  const box = $('#sres'); if (!box) return;
  box.innerHTML = `<div class="sec" style="margin-top:16px">
    ${docHits.length ? `<h3 style="margin-bottom:8px">📖 ${docHits.length} ${u('docs')}</h3><div class="listcol">${docHits.slice(0, 12).map(docLine).join('')}</div>` : ''}
    <div class="row" style="justify-content:space-between;margin-top:16px"><h3>${hits.length} ${u('items')}</h3>${hits.length ? `<button class="btn p" id="sgo">${u('drillThese')}</button>` : ''}</div>
    <div class="reslist">${hits.slice(0, 40).map(it => `<div class="resit"><span class="tag">${u('types_')[it.type]}</span><span>${esc(qText(it))}<span class="gl">${esc(T(S.cat.docs[it.fi].title))}</span></span></div>`).join('') || (docHits.length ? '' : `<p class="muted">${u('noRes')}</p>`)}</div></div>`;
  const g = $('#sgo'); if (g) g.onclick = () => startDrill(hits.slice(0, 60), {title: q, back: 'home'});
}
const LS = o => o ? [o.fr, o.en, o.de] : [];

/* ---------- subject ---------- */
function showSubject(s){
  S.view = () => showSubject(s); scrollTo(0, 0);
  const ds = docsOf(s), bs = bookDocsOf(s), all = [...ds, ...bs];
  app.innerHTML = `<div class="crumb"><button data-h="home">${u('home')}</button> / <span>${esc(T(SUBN[s]))}</span></div>
    <h1>${esc(T(SUBN[s]))}</h1><p class="muted">${all.length} ${u('docs')} · ${all.filter(d => d.lesson).length} ${u('chapters')} · ${all.reduce((a, d) => a + d.n, 0)} ${u('items')}</p>
    <div class="row" style="margin:14px 0 18px"><button class="btn p" id="sall">${u('drill')} · 20</button></div>
    ${ds.length ? `<h2 style="margin:8px 0 10px">${u('courses')}</h2><div class="listcol">${ds.map(docLine).join('')}</div>` : ''}
    ${bs.length ? `<h2 style="margin:24px 0 10px">${u('books')}</h2><div class="listcol">${bs.map(docLine).join('')}</div>` : ''}`;
  app.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.h) go(b.dataset.h); if (b.dataset.d) go('d-' + b.dataset.d); };
  $('#sall').onclick = async () => { await loadSubject(s); startDrill(shuffle(S.items[s].filter(it => !it.dup)).slice(0, 20), {title: T(SUBN[s]), back: 's-' + s}); };
}

/* ---------- document (tabs) ---------- */
const F = {chap: '', types: new Set(), lv: 0, src: '', shuf: true};
async function showDoc(i, tab, sec){
  const d = S.cat.docs[i]; if (!d) return showHome();
  S.view = () => showDoc(i, tab, null);
  const tabs = [['read', u('manual')], ['drill', `${u('drill')} · ${d.n}`], ['kp', u('essentials')], ['err', `${u('errata')}${d.nErr ? ' · ' + d.nErr : ''}`]];
  if (isBook(d) && !(S.cat.books.find(b => b.id === d.book.id) || {}).noSource) tabs.push(['orig', u('orig')]);
  const head = `<div class="crumb"><button data-h="home">${u('home')}</button> / <button data-h="s-${d.subject}">${esc(T(SUBN[d.subject]))}</button></div>
    <h1>${H(d.title)}</h1><p class="src">${esc(u('sources'))} : ${esc(d.file)} · ${d.n} ${u('items')} · ${u('mastery')} ${pct(docMastery(d))}</p>
    <nav class="tabs" role="tablist">${tabs.map(([k, l]) => `<button role="tab" data-tab="${k}" class="${k === tab ? 'on' : ''}" aria-selected="${k === tab}">${esc(l)}</button>`).join('')}</nav><div id="tabc"></div>`;
  app.innerHTML = head;
  app.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.h) go(b.dataset.h); if (b.dataset.tab) go(`d-${d.id}-${b.dataset.tab}`); };
  const box = $('#tabc');
  if (tab === 'read') await renderReader(d, box, sec);
  else if (tab === 'drill') await renderDrillSetup(d, box);
  else if (tab === 'kp') box.innerHTML = `<section class="band"><h2 style="margin-bottom:12px">${u('essentials')}</h2><ul class="kp">${d.keypoints.map(k => `<li>${H(k)}</li>`).join('')}</ul></section>`;
  else if (tab === 'err') await renderDocErrata(d, box);
  else if (tab === 'orig') await renderOriginal(d, box);
  if (sec == null && tab !== 'read') scrollTo(0, 0);
}
async function renderDrillSetup(d, box){
  await loadSubject(d.subject);
  const items = (S.cat.docItems[d.i] || []).map(id => S.byId.get(id)).filter(Boolean);
  const chaps = [], seen = new Set();
  for (const it of items){ const k = it.chapter.fr; if (!seen.has(k)){ seen.add(k); chaps.push(it.chapter); } }
  const tys = [...new Set(items.map(it => it.type))], hasPoly = items.some(it => it.source === 'poly');
  F.chap = ''; F.types = new Set(); F.lv = 0; F.src = '';
  const sel = () => items.filter(it => (!F.chap || it.chapter.fr === F.chap) && (!F.types.size || F.types.has(it.type)) && (!F.lv || it.level === F.lv) && (!F.src || it.source === F.src));
  const paint = () => {
    const n = sel().length;
    box.innerHTML = `<div class="controls">
      <label class="field"><span>${u('chapter')}</span><select id="fch"><option value="">${u('all')} (${chaps.length})</option>${chaps.map(c => `<option value="${esc(c.fr)}" ${F.chap === c.fr ? 'selected' : ''}>${esc(T(c))}</option>`).join('')}</select></label>
      <label class="field"><span>${u('level')}</span><select id="flv"><option value="0">${u('all')}</option>${[1,2,3].map(l => `<option value="${l}" ${F.lv === l ? 'selected' : ''}>${u('lv')[l]}</option>`).join('')}</select></label>
      ${hasPoly ? `<label class="field"><span>${u('source')}</span><select id="fsrc"><option value="">${u('all')}</option><option value="poly" ${F.src==='poly'?'selected':''}>${u('poly')}</option><option value="gen" ${F.src==='gen'?'selected':''}>${u('gen')}</option></select></label>` : ''}
    </div>
    <div class="field"><span>${u('types')}</span><div class="chips">${tys.map(t => `<button class="chip ${F.types.has(t) ? 'on' : ''}" data-ty="${t}">${u('types_')[t]} · ${items.filter(it => it.type === t).length}</button>`).join('')}</div></div>
    <div class="row" style="margin:16px 0 26px"><button class="btn p" id="fgo" ${n ? '' : 'disabled'}>${u('start')} · ${n}</button>
      <label class="tog"><input type="checkbox" id="fsh" ${F.shuf ? 'checked' : ''}>${u('shuffle')}</label></div>`;
    $('#fch').onchange = e => { F.chap = e.target.value; paint(); };
    $('#flv').onchange = e => { F.lv = +e.target.value; paint(); };
    if ($('#fsrc')) $('#fsrc').onchange = e => { F.src = e.target.value; paint(); };
    $('#fsh').onchange = e => { F.shuf = e.target.checked; };
    $('#fgo').onclick = () => { const l = sel(); startDrill(F.shuf ? shuffle(l) : l, {title: T(d.title), back: `d-${d.id}-drill`}); };
    for (const c of box.querySelectorAll('[data-ty]')) c.onclick = () => { F.types.has(c.dataset.ty) ? F.types.delete(c.dataset.ty) : F.types.add(c.dataset.ty); paint(); };
  };
  paint();
}
async function renderDocErrata(d, box){
  const all = await loadErrata(); const list = all.filter(e => e.fi === d.i);
  box.innerHTML = list.length ? `<p class="muted">${list.length} ${u('errN')}</p>${list.map(errRow).join('')}` : `<p class="muted">${u('errNone')}</p>`;
}
const errRow = e => `<div class="erow"><div class="w">${esc(u('ek')[e.kind] || e.kind)} · ${esc(u('where'))} : ${esc(e.where)}</div><div class="c">${esc(u('says'))} : ${H(e.claim)}</div><div class="x">${esc(u('actually'))} : ${H(e.fix)}</div></div>`;
async function showErrata(){
  S.view = showErrata; scrollTo(0, 0);
  const all = await loadErrata();
  app.innerHTML = `<div class="crumb"><button data-h="home">${u('home')}</button></div><h1>${u('errata')}</h1><p class="muted">${all.length} ${u('errN')} · ${esc(u('errataD'))}</p>
    ${S.cat.subjects.map(s => { const ds = S.cat.docs.filter(d => d.subject === s).filter(d => all.some(e => e.fi === d.i)); if (!ds.length) return '';
      return `<section class="sec"><h2>${esc(T(SUBN[s]))}</h2>${ds.map(d => `<h3 style="margin:18px 0 8px"><a href="#d-${d.id}-err">${esc(T(d.title))}</a></h3>${all.filter(e => e.fi === d.i).map(errRow).join('')}`).join('')}</section>`; }).join('')}`;
  app.onclick = e => { const b = e.target.closest('button'); if (b?.dataset.h) go(b.dataset.h); };
}

/* ---------- textbook reader ---------- */
async function renderReader(d, box, sec){
  const L = await loadLesson(d).catch(() => null);
  if (!L){ box.innerHTML = `<p class="muted">${u('noLesson')}</p><section class="band" style="margin-top:16px"><h2 style="margin-bottom:12px">${u('essentials')}</h2><ul class="kp">${d.keypoints.map(k => `<li>${H(k)}</li>`).join('')}</ul></section>`; return; }
  const words = JSON.stringify(L).length / 3 / 6.5; // rough: 3 languages, ~6.5 chars per word
  const rd = S.read[d.id] || {};
  const lessonDocs = S.cat.docs.filter(x => x.lesson);
  const k = lessonDocs.indexOf(d), prev = lessonDocs[k - 1], next = lessonDocs[k + 1];
  box.innerHTML = `<div class="reader">
    <nav class="toc" aria-label="${esc(u('contents'))}"><div class="small muted" style="margin:0 0 6px 10px">${u('contents')} · ${Math.max(1, Math.round(words / 200))} ${u('readTime')}</div>
      <ol>${L.sections.map((s, j) => `<li><a href="#d-${d.id}-read-${j}" data-sec="${j}" class="${rd[j] ? 'read' : ''}">${j + 1}. ${esc(T(s.title))}</a></li>`).join('')}<li><a href="#d-${d.id}-read-${L.sections.length}" data-sec="${L.sections.length}">★ ${u('summary')}</a></li></ol></nav>
    <article class="chap">
      ${(L.simple||[]).length ? `<aside class="simple"><h2>💡 ${u('plainIntro')}</h2>${L.simple.map(x => `<p>${H(x)}</p>`).join('')}</aside>` : ''}
      <p class="intro">${H(L.intro)}</p>
      ${L.sections.map((s, j) => `<section id="sec-${j}" data-j="${j}"><h2>${j + 1}. ${H(s.title)}</h2>${s.blocks.map(block).join('')}</section>`).join('')}
      <section id="sec-${L.sections.length}" class="sumbox"><h2>★ ${u('summary')}</h2><ul class="kp">${L.summary.map(x => `<li>${H(x)}</li>`).join('')}</ul></section>
      ${(L.errata||[]).length ? `<section class="errbox"><h2 style="margin-bottom:10px">⚠ ${u('errata')} · ${L.errata.length}</h2>${L.errata.map(errRow).join('')}</section>` : ''}
      <div class="chapnav">${prev ? `<a class="btn" href="#d-${prev.id}-read">← ${esc(T(prev.title))}</a>` : '<span></span>'}<a class="btn p" href="#d-${d.id}-drill">${u('drillDoc')} →</a>${next ? `<a class="btn" href="#d-${next.id}-read">${esc(T(next.title))} →</a>` : ''}</div>
    </article></div>`;
  for (const w of box.querySelectorAll('.svgw[data-b]')) fillSvg(w);
  for (const w of box.querySelectorAll('.gw[data-b]')) LGraph.mount(w, BLK[+w.dataset.b], S.lang);
  for (const w of box.querySelectorAll('.mmw[data-b]')){ const b = BLK[+w.dataset.b]; LMap.mount(w, b, S.lang, {href: p => b.links?.[p] || null}); }
  for (const w of box.querySelectorAll('.stw[data-b]')) window.LStages?.mount(w, BLK[+w.dataset.b], S.lang);
  for (const w of box.querySelectorAll('.m3w[data-b]')) window.LMol3D?.mount(w, BLK[+w.dataset.b], S.lang);
  for (const c of box.querySelectorAll('.cyc[data-n]')) drawCycleRing(c);
  bindSteps(box);
  bindPlates(box);
  for (const f of box.querySelectorAll('figure.molb')){ const b = BLK[+f.dataset.b]; for (const c of f.querySelectorAll('.molc')) LMol.draw(c.querySelector('.molsvg'), b.groups[+c.dataset.g].mols[+c.dataset.m]); }
  box.addEventListener('click', e => { const f = e.target.closest('figure.molb'); if (!f) return;
    if (e.target.closest('[data-molhide]')){ const on = f.classList.toggle('hidenames'); f.querySelectorAll('.molc.rev').forEach(c => c.classList.remove('rev')); e.target.closest('[data-molhide]').textContent = u(on ? 'molShow' : 'molHide'); return; }
    const sw = e.target.closest('.molsw');
    if (sw){ const c = sw.closest('.molc'), b = BLK[+f.dataset.b], [g2, m2] = c.dataset.alt.split(':').map(Number);
      c.dataset.alt = `${c.dataset.g}:${c.dataset.m}`; c.dataset.g = g2; c.dataset.m = m2;   // swap the open chain and the ring form
      const m = b.groups[g2].mols[m2]; c.querySelector('.moln').innerHTML = H(m.name); LMol.draw(c.querySelector('.molsvg'), m);
      sw.textContent = m.haworth ? `⇄ ${u('molOpen')}` : `⇄ ${u('molRing')}`; return; }
    const c = e.target.closest('.molc'); if (c && f.classList.contains('hidenames')) c.classList.toggle('rev'); });
  // section links use plain scroll (keep hash route on the document)
  box.querySelector('.toc').onclick = e => { const a = e.target.closest('a[data-sec]'); if (!a) return; e.preventDefault(); const el = $('#sec-' + a.dataset.sec); el && el.scrollIntoView({behavior: 'smooth', block: 'start'}); history.replaceState(null, '', '#d-' + d.id + '-read-' + a.dataset.sec); };
  // mark sections read when scrolled past; highlight current
  const links = [...box.querySelectorAll('.toc a[data-sec]')];
  if (S.io) S.io.disconnect();
  S.io = new IntersectionObserver(ents => { for (const en of ents){ if (!en.isIntersecting) continue; const j = +en.target.dataset.j; links.forEach(a => a.classList.toggle('on', +a.dataset.sec === j)); if (!isNaN(j) && !rd[j]){ rd[j] = 1; S.read[d.id] = rd; store.set('l3.read.v1', S.read); links[j]?.classList.add('read'); } } }, {rootMargin: '-20% 0px -70% 0px'});
  for (const s of box.querySelectorAll('section[data-j]')) S.io.observe(s);
  if (sec != null){ const el = $('#sec-' + sec); el && setTimeout(() => el.scrollIntoView({block: 'start'}), 30); } else scrollTo(0, 0);
}
let BLK = [];  // svg blocks pending label fill
function block(b){
  switch (b.t){
    case 'h': return `<h3>${H(b.text)}</h3>`;
    case 'p': return `<p>${H(b.text)}</p>`;
    case 'list': return b.ordered ? `<ol class="l">${b.items.map(x => `<li>${H(x)}</li>`).join('')}</ol>` : `<ul>${b.items.map(x => `<li>${H(x)}</li>`).join('')}</ul>`;
    case 'table': return `<div class="tw"><table>${b.head?.length ? `<thead><tr>${b.head.map(h => `<th>${H(h)}</th>`).join('')}</tr></thead>` : ''}<tbody>${b.rows.map(r => `<tr>${r.map(c => `<td>${H(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    case 'callout': return `<div class="co ${esc(b.kind)}"><b class="k">${esc(u('co')[b.kind] || '')}</b>${H(b.text)}</div>`;
    case 'formula': return `<div class="fm"><div class="e">${esc(b.expr)}</div>${(b.where||[]).length ? `<dl>${b.where.map(w => `<dt>${esc(w.sym)}</dt><dd>${H(w.text)}</dd>`).join('')}</dl>` : ''}${b.note ? `<p class="small muted" style="margin:8px 0 0">${H(b.note)}</p>` : ''}</div>`;
    case 'flow': return figStep(b.title, `<div class="flow">${b.steps.map((s, k) => `${k ? '<span class="ar" aria-hidden="true">→</span>' : ''}<div class="st"><b>${k + 1}</b>${H(s)}</div>`).join('')}</div>`);
    case 'cycle': { const n = b.steps.length; return figStep(b.title, `<div class="cyc" data-n="${n}">${b.steps.map((s, k) => { const a = -Math.PI / 2 + k * 2 * Math.PI / n, x = 50 + 37 * Math.cos(a), y = 50 + 37 * Math.sin(a); return `<div class="nd" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%"><b>${k + 1}</b>${H(s)}</div>`; }).join('')}</div>`); }
    case 'tree': { const walk = ch => ch?.length ? `<ul>${ch.map(c => `<li><span class="lb">${H(c.label)}</span>${walk(c.children)}</li>`).join('')}</ul>` : ''; return fig(b.title, `<div class="tree"><ul><li><span class="lb">${H(b.root)}</span>${walk(b.children)}</li></ul></div>`); }
    case 'timeline': return figStep(b.title, `<ol class="tl">${b.events.map(e => `<li><span class="d">${esc(e.date)}</span><span class="dot"></span><span>${H(e.text)}</span></li>`).join('')}</ol>`);
    case 'scale': {
      const vals = b.items.map(x => b.log ? Math.log10(x.value) : x.value), mn = b.log ? Math.min(...vals) - .3 : 0, mx = Math.max(...vals);
      return fig(b.title, `<div class="sc">${b.items.map((x, k) => `<div class="r"><span>${H(x.label)}</span><span class="b"><i style="width:${Math.max(1, ((vals[k] - mn) / ((mx - mn) || 1)) * 100).toFixed(1)}%"></i></span><span class="v">${esc(fmtNum(x.value))} ${esc(x.unit || '')}</span></div>`).join('')}</div>${b.log ? '<p class="cap">log</p>' : ''}`);
    }
    case 'svg': { BLK.push(b); return fig(b.title, `<div class="svgw" data-b="${BLK.length - 1}"></div>${b.caption ? `<p class="cap">${H(b.caption)}</p>` : ''}`); }
    case 'mol': { BLK.push(b); const bi = BLK.length - 1;
      return `<figure class="vz molb" data-b="${bi}"><figcaption>${H(b.title)}<button type="button" class="stepgo" data-molhide>${esc(u('molHide'))}</button></figcaption><p class="small muted molhint">${esc(u('molHint'))}</p>
        ${b.groups.map((g, gi) => `${g.label ? `<h4 class="molg">${H(g.label)}</h4>` : ''}<div class="molgrid">${g.mols.map((m, mi) => { const alt = ringPartner(b, m);
          return `<div class="molc" data-g="${gi}" data-m="${mi}"${alt ? ` data-alt="${alt}"` : ''} tabindex="0"><div class="molsvg"></div><div class="moln">${H(m.name)}</div>${alt ? `<button type="button" class="molsw">⇄ ${esc(u('molRing'))}</button>` : ''}</div>`; }).join('')}</div>`).join('')}
        <p class="cap">${esc(u('molCredit'))}</p></figure>`; }
    case 'plate': { BLK.push(b);
      return `<figure class="vz plate${b.route ? ' rte' : ''}"><figcaption>${H(b.title)}${b.route ? `<button type="button" class="stepgo" data-step="go">▶ ${esc(u('routeGo'))}</button>` : ''}</figcaption><div class="svgw plw" data-b="${BLK.length - 1}"></div>
        <ol class="plleg">${b.pins.map(([k], i) => `<li data-i="${i}" tabindex="0" role="button" aria-pressed="false"><b>${i + 1}</b><span>${H(b.labels[k])}</span></li>`).join('')}</ol>${plateCredit(b)}</figure>`; }
    case 'mol3d': { if (!window.LMol3D || !b.data) return ''; BLK.push(b);
      return `<figure class="vz m3f"><figcaption><span class="gtag">◈ ${esc(u('m3Tag'))}</span>${H(b.data.t)}</figcaption><p class="cap">${H(b.data.cap)}</p><div class="m3w" data-b="${BLK.length - 1}"></div><p class="small muted">${H(b.credit)}</p></figure>`; }
    case 'stages': { if (!window.LStages || !b.data) return ''; BLK.push(b);
      return `<figure class="vz stf"><figcaption><span class="gtag">🎞 ${esc(u('stTag'))}</span>${H(b.data.title)}</figcaption><div class="stw" data-b="${BLK.length - 1}"></div></figure>`; }
    case 'map': { if (!window.LMap || !b.data) return ''; BLK.push(b);
      return `<figure class="vz mapf"><figcaption><span class="gtag">🗺 ${esc(u('mapTag'))}</span>${H(b.data.title)}</figcaption><div class="mmw" data-b="${BLK.length - 1}"></div></figure>`; }
    case 'graph': { if (!window.LGraph?.models[b.model]) return ''; BLK.push(b);
      return `<figure class="vz gr"><figcaption><span class="gtag">📈 ${esc(u('graphTag'))}</span>${b.title ? H(b.title) : esc(LGraph.title(b.model, S.lang))}</figcaption><div class="gw" data-model="${esc(b.model)}" data-b="${BLK.length - 1}"></div></figure>`; }
    default: return '';
  }
}
// a sugar drawn in Fischer projection can switch to its β ring form (Haworth) when the same block has it:
// "D-glucose" ↔ "β-D-glucopyranose", "D-fructose" ↔ "β-D-fructofuranose"… Returns "group:index" or null.
function ringPartner(b, m){
  if (!m.fischer) return null;
  const base = (m.name.fr || '').replace(/^D-/, '').replace(/ose$/, '');
  if (base.length < 3) return null;
  for (const [gi, g] of b.groups.entries()) for (const [mi, x] of g.mols.entries())
    if (x.haworth && new RegExp(`^β-D-${base}o(pyran|furan)ose$`).test(x.name.fr || '')) return `${gi}:${mi}`;
  return null;
}
const fig = (title, inner) => `<figure class="vz">${title ? `<figcaption>${H(title)}</figcaption>` : ''}${inner}</figure>`;
// sequences (flow, cycle, timeline) can be replayed one step at a time
const figStep = (title, inner) => `<figure class="vz stp"><figcaption>${title ? H(title) : ''}<button type="button" class="stepgo" data-step="go">▶ ${esc(u('stepGo'))}</button></figcaption>${inner}</figure>`;
/* ---------- step-by-step replay of flows, cycles and timelines ---------- */
const stepItems = f => [...f.querySelectorAll('.flow > .st, .cyc > .nd, .tl > li')];
function stepPaint(f){
  const k = +f.dataset.k, items = stepItems(f), n = items.length, cyc = !!f.querySelector('.cyc');
  items.forEach((el, i) => { el.classList.toggle('sdone', i < k); el.classList.toggle('scur', i === k); el.classList.toggle('sfut', i > k); el.setAttribute('aria-hidden', i > k ? 'true' : 'false'); });
  f.querySelectorAll('.flow > .ar').forEach((el, j) => el.classList.toggle('sfut', j >= k));
  f.querySelectorAll('.cyc path.arc').forEach(el => { const j = +el.dataset.i; el.classList.toggle('sfut', j >= k); el.classList.toggle('scur', j === k - 1); });
  const bar = f.querySelector('.stepbar'), last = k >= n - 1;
  bar.querySelector('.sct').textContent = `${u('step')} ${k + 1} / ${n}`;
  bar.querySelector('[data-step="prev"]').disabled = k === 0;
  const nx = bar.querySelector('[data-step="next"]');
  nx.textContent = last ? (cyc ? `↻ ${u('stepLoop')}` : `↺ ${u('stepAgain')}`) : `${u('next')} →`;
  bar.querySelector('.shint').textContent = last ? (cyc ? u('stepLoopHint') : '') : u('stepGuess');
  const cur = items[k]; if (cur && f.dataset.scroll) cur.scrollIntoView({block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
}
function stepAction(f, act){
  const n = stepItems(f).length; if (!n) return;
  if (act === 'go'){
    f.classList.add('stepping'); f.dataset.k = 0; delete f.dataset.scroll;
    if (!f.querySelector('.stepbar')) f.insertAdjacentHTML('beforeend', `<div class="stepbar" role="group" aria-label="${esc(u('stepGo'))}"><button type="button" class="btn" data-step="prev">← ${esc(u('stepPrev'))}</button><span class="sct" aria-live="polite"></span><button type="button" class="btn p" data-step="next"></button><button type="button" class="btn sx" data-step="stop" aria-label="${esc(u('stepAll'))}">${esc(u('stepAll'))}</button><p class="shint small muted"></p></div>`);
    f.querySelector('.stepgo').hidden = true; f.setAttribute('tabindex', '-1');
  } else if (act === 'stop'){
    f.classList.remove('stepping'); delete f.dataset.k; f.querySelector('.stepbar')?.remove(); f.querySelector('.stepgo').hidden = false;
    stepItems(f).forEach(el => { el.classList.remove('sdone', 'scur', 'sfut'); el.removeAttribute('aria-hidden'); });
    f.querySelectorAll('.sfut, .scur').forEach(el => el.classList.remove('sfut', 'scur'));
    return;
  } else {
    let k = +f.dataset.k; f.dataset.scroll = 1;
    if (act === 'prev') k = Math.max(0, k - 1);
    else k = k >= n - 1 ? 0 : k + 1;
    f.dataset.k = k;
  }
  stepPaint(f);
}
/* ---------- routes on anatomy plates: blood, food, air, sound, light… one pin at a time ---------- */
// b.route = {title, steps: [{k: pin key, t: text}]} (attached at build time from content/plate_routes.json)
function routePaint(f){
  const w = f.querySelector('.plw'), b = BLK[+w.dataset.b], svg = w.querySelector('svg'), R = b.route, k = +f.dataset.k, n = R.steps.length;
  if (!svg) return;
  const NS = 'http://www.w3.org/2000/svg', pin = Object.fromEntries(b.pins.map(([key, x, y], i) => [key, {x, y, i}]));
  const r = b.r || Math.max(b.vb[2], b.vb[3]) * 0.024;
  svg.querySelector('g.route')?.remove();
  const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'route');
  const pts = R.steps.slice(0, k + 1).map(st => pin[st.k]).filter(Boolean);
  for (let j = 1; j < pts.length; j++){
    const a = pts[j - 1], c = pts[j], dx = c.x - a.x, dy = c.y - a.y, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
    const ln = document.createElementNS(NS, 'line');
    ln.setAttribute('x1', a.x + ux * r * 1.1); ln.setAttribute('y1', a.y + uy * r * 1.1); ln.setAttribute('x2', c.x - ux * r * 1.6); ln.setAttribute('y2', c.y - uy * r * 1.6);
    ln.setAttribute('stroke-width', r * 0.32); ln.setAttribute('class', j === pts.length - 1 ? 'rl cur' : 'rl');
    const hx = c.x - ux * r * 1.15, hy = c.y - uy * r * 1.15, s = r * 0.75, hd = document.createElementNS(NS, 'path');
    hd.setAttribute('d', `M${hx},${hy} L${hx - ux * s - uy * s * 0.6},${hy - uy * s + ux * s * 0.6} L${hx - ux * s + uy * s * 0.6},${hy - uy * s - ux * s * 0.6} Z`);
    hd.setAttribute('class', j === pts.length - 1 ? 'rh cur' : 'rh');
    g.append(ln, hd);
  }
  const cur = pin[R.steps[k].k];
  if (cur){ const c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', cur.x); c.setAttribute('cy', cur.y); c.setAttribute('r', r * 1.55); c.setAttribute('stroke-width', r * 0.3); c.setAttribute('class', 'rc'); g.append(c); }
  svg.append(g);
  const seen = new Set(R.steps.slice(0, k + 1).map(st => pin[st.k]?.i));
  f.querySelectorAll('.pin').forEach(p => { p.classList.toggle('hl', cur && +p.dataset.i === cur.i); p.classList.toggle('rfut', !seen.has(+p.dataset.i)); });
  f.querySelectorAll('.plleg li').forEach(li => li.classList.toggle('hl', cur && +li.dataset.i === cur.i));
  const bar = f.querySelector('.stepbar'), last = k >= n - 1;
  bar.querySelector('.sct').textContent = `${u('step')} ${k + 1} / ${n}`;
  bar.querySelector('[data-step="prev"]').disabled = k === 0;
  bar.querySelector('[data-step="next"]').textContent = last ? `↺ ${u('stepAgain')}` : `${u('next')} →`;
  bar.querySelector('.shint').innerHTML = H(R.steps[k].t);
}
function routeAction(f, act){
  const w = f.querySelector('.plw'), b = BLK[+w?.dataset.b]; if (!b?.route?.steps.length) return;
  const n = b.route.steps.length;
  if (act === 'go'){
    f.classList.add('stepping'); f.dataset.k = 0;
    if (!f.querySelector('.stepbar')) f.querySelector('.plw').insertAdjacentHTML('afterend', `<div class="stepbar rbar" role="group" aria-label="${esc(T(b.route.title))}"><strong class="rtt">${H(b.route.title)}</strong><button type="button" class="btn" data-step="prev">← ${esc(u('stepPrev'))}</button><span class="sct" aria-live="polite"></span><button type="button" class="btn p" data-step="next"></button><button type="button" class="btn sx" data-step="stop">${esc(u('stepAll'))}</button><p class="shint rtx" aria-live="polite"></p></div>`);
    f.querySelector('.stepgo').hidden = true; f.setAttribute('tabindex', '-1');
  } else if (act === 'stop'){
    f.classList.remove('stepping'); delete f.dataset.k; f.querySelector('.stepbar')?.remove(); f.querySelector('.stepgo').hidden = false;
    f.querySelector('svg g.route')?.remove(); f.querySelectorAll('.pin').forEach(p => p.classList.remove('hl', 'rfut')); f.querySelectorAll('.plleg li').forEach(li => li.classList.remove('hl'));
    return;
  } else {
    let k = +f.dataset.k; k = act === 'prev' ? Math.max(0, k - 1) : (k >= n - 1 ? 0 : k + 1); f.dataset.k = k;
  }
  routePaint(f);
}
function bindSteps(box){
  const act = (f, a) => f.classList.contains('rte') ? routeAction(f, a) : stepAction(f, a);
  box.addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (!b) return; const f = b.closest('figure.stp, figure.rte'); if (f) act(f, b.dataset.step); });
  box.addEventListener('keydown', e => { const f = e.target.closest?.('figure.stepping'); if (!f) return;
    if (e.key === 'ArrowRight'){ e.preventDefault(); act(f, 'next'); } else if (e.key === 'ArrowLeft'){ e.preventDefault(); act(f, 'prev'); } else if (e.key === 'Escape') act(f, 'stop'); });
}
function fillSvg(w, b = BLK[+w.dataset.b], ask = null){
  if (!b) return null;
  const isPlate = b.t === 'plate', plateSrc = isPlate && /^assets\/plates\/[a-z0-9-]+\.svg$/.test(b.src) ? b.src : null;
  const doc = new DOMParser().parseFromString(isPlate ? plateSvg(b, ask) : b.svg, 'image/svg+xml');
  const svg = doc.documentElement; if (!svg || svg.nodeName.toLowerCase() !== 'svg') return null;
  for (const el of [...svg.querySelectorAll('*')]){
    const n = el.nodeName.toLowerCase();
    const ownImg = n === 'image' && plateSrc && el.getAttribute('href') === plateSrc;
    if (!ownImg && ['script','foreignobject','image','iframe','a','use','style'].includes(n)){ el.remove(); continue; }
    for (const at of [...el.attributes]){ if (/^on/i.test(at.name) || (!ownImg && /href/i.test(at.name)) || /url\(/i.test(at.value)) el.removeAttribute(at.name); }
    const k = el.getAttribute('data-k'); if (k && b.labels?.[k]) el.textContent = T(b.labels[k]);
  }
  svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', T(b.title));
  const live = document.importNode(svg, true);
  w.replaceChildren(live);
  if (!isPlate) fitSvg(live);   // a plate keeps its crop
  return live;
}
/* ---------- anatomy plates: an openly licensed drawing + numbered pins (+ legend) ---------- */
// reading mode: numbered markers; drill mode (ask = keys to blank): small text holders the drill turns into boxes
function plateSvg(b, ask){
  const [x0, y0, w, h] = b.vb, r = b.r || Math.max(w, h) * 0.024, fs = r * 1.15;
  let g = `<rect class="plbg" x="${x0}" y="${y0}" width="${w}" height="${h}"/><image href="${esc(b.src)}" x="0" y="0" width="${b.size[0]}" height="${b.size[1]}"/>`;
  b.pins.forEach(([k, x, y], i) => {
    if (ask){
      if (ask.has(k)) g += `<text class="plk" data-pk="${esc(k)}" x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="${fs}">00</text>`;
      else g += `<circle class="pld" cx="${x}" cy="${y}" r="${r * 0.45}" stroke-width="${r * 0.18}"/>`;
    } else g += `<g class="pin" data-i="${i}"><circle class="plm" cx="${x}" cy="${y}" r="${r}" stroke-width="${r * 0.2}"/><text class="pln" x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="${fs}">${i + 1}</text></g>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y0} ${w} ${h}">${g}</svg>`;
}
const plateCredit = b => { const c = b.credit || {}; return `<p class="cap plcr">${esc(u('plCredit'))} : ${esc(c.author || '')}, ${c.license_url ? `<a href="${esc(c.license_url)}" target="_blank" rel="noopener">${esc(c.license || '')}</a>` : esc(c.license || '')} — ${esc(u('plMod'))}</p>`; };
function bindPlates(box){
  const hl = (f, i) => { const on = f.dataset.hl === String(i) ? null : String(i);
    if (on == null) delete f.dataset.hl; else f.dataset.hl = on;
    f.classList.toggle('hlon', on != null);
    f.querySelectorAll('.pin').forEach(p => p.classList.toggle('hl', p.dataset.i === on));
    f.querySelectorAll('.plleg li').forEach(li => { const m = li.dataset.i === on; li.classList.toggle('hl', m); li.setAttribute('aria-pressed', m); }); };
  box.addEventListener('click', e => { const f = e.target.closest('figure.plate'); if (!f) return;
    const t = e.target.closest('.plleg li, .pin'); if (t) hl(f, t.dataset.i); });
  box.addEventListener('keydown', e => { const li = e.target.closest?.('.plleg li'); if (li && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); hl(li.closest('figure.plate'), li.dataset.i); } });
}
// Grow the viewBox so long (translated) labels are never clipped at the drawing's edge.
function fitSvg(svg){
  try {
    const vb = svg.viewBox.baseVal; if (!vb || !vb.width) return;
    const b = svg.getBBox(); if (!b.width) return;
    const pad = 6, x1 = Math.min(vb.x, b.x - pad), y1 = Math.min(vb.y, b.y - pad),
          x2 = Math.max(vb.x + vb.width, b.x + b.width + pad), y2 = Math.max(vb.y + vb.height, b.y + b.height + pad);
    if (x1 < vb.x || y1 < vb.y || x2 > vb.x + vb.width || y2 > vb.y + vb.height){
      svg.setAttribute('viewBox', `${x1} ${y1} ${x2 - x1} ${y2 - y1}`);
      const wa = svg.getAttribute('width'), ha = svg.getAttribute('height');
      if (wa && !/%/.test(wa)) svg.removeAttribute('width');
      if (ha && !/%/.test(ha)) svg.removeAttribute('height');
    }
  } catch (e) {}
}
function drawCycleRing(c){
  const n = +c.dataset.n;
  const arcs = Array.from({length: n}, (_, k) => { const a1 = -Math.PI / 2 + (k + .28) * 2 * Math.PI / n, a2 = -Math.PI / 2 + (k + .72) * 2 * Math.PI / n, r = 37;
    return `<path class="arc" data-i="${k}" d="M ${50 + r * Math.cos(a1)} ${50 + r * Math.sin(a1)} A ${r} ${r} 0 0 1 ${50 + r * Math.cos(a2)} ${50 + r * Math.sin(a2)}" fill="none" stroke="var(--pen)" stroke-width=".8" marker-end="url(#ah)"/>`; }).join('');
  c.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="var(--pen)"/></marker></defs><circle cx="50" cy="50" r="37" fill="none" stroke="var(--pen-bg)" stroke-width="5"/>${arcs}</svg>`);
}

/* ---------- original book text (user's own file, kept on the device) ---------- */
const IDB = {
  db: null,
  open(){ if (this.db) return Promise.resolve(this.db); return new Promise((res, rej) => { try { const r = indexedDB.open('laso-books', 1); r.onupgradeneeded = () => r.result.createObjectStore('files'); r.onsuccess = () => res(this.db = r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } }); },
  async get(k){ const db = await this.open(); return new Promise((res, rej) => { const q = db.transaction('files').objectStore('files').get(k); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); },
  async set(k, v){ const db = await this.open(); return new Promise((res, rej) => { const t = db.transaction('files', 'readwrite'); t.objectStore('files').put(v, k); t.oncomplete = () => res(); t.onerror = () => rej(t.error); }); },
  async del(k){ const db = await this.open(); return new Promise(res => { const t = db.transaction('files', 'readwrite'); t.objectStore('files').delete(k); t.oncomplete = () => res(); }); }
};
const BOOKTEXT = {};
const ACC = [['´e','é'],['´E','É'],['`a','à'],['`e','è'],['`u','ù'],['`A','À'],['`E','È'],['ˆa','â'],['ˆe','ê'],['ˆı','î'],['ˆi','î'],['ˆo','ô'],['ˆu','û'],['ˆE','Ê'],['¨ı','ï'],['¨i','ï'],['¨e','ë'],['¨u','ü'],['c¸','ç'],['C¸','Ç'],['´','']];
function mdLine(l){
  // escape first, then allow a few harmless tags back
  let h = esc(l).replace(/&lt;(\/?)(sup|sub|br)&gt;/g, '<$1$2>').replace(/&lt;br\/&gt;/g, '<br>');
  h = h.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[\s(])_(\S.*?\S|\S)_(?=[\s).,;:]|$)/g, '$1<i>$2</i>');
  return h;
}
function mdRender(lines, fix){
  const out = []; let inPic = false, tbl = null, list = null;
  const flushT = () => { if (tbl){ out.push(`<div class="tw"><table><tbody>${tbl.map(r => `<tr>${r.map(c => `<td>${mdLine(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`); tbl = null; } };
  const flushL = () => { if (list){ out.push(`<ul>${list.map(x => `<li>${mdLine(x)}</li>`).join('')}</ul>`); list = null; } };
  for (let l of lines){
    if (fix) for (const [a, b] of ACC) l = l.split(a).join(b);
    l = l.replace(/þ/g, ' ').replace(/<\/?mark>/g, '').replace(/\b(fi|fl) (?=[a-zàâçéèêëîïôûùüÿœ])/g, '$1');
    if (/Start of picture text/.test(l)){ inPic = !/End of picture text/.test(l); continue; }
    if (inPic){ if (/End of picture text/.test(l)) inPic = false; continue; }
    if (/sba-medecine|FM\.book|z-?library|1lib/i.test(l)) continue;
    if (/^\s*\|.*\|\s*$/.test(l)){ flushL(); if (/^\s*\|[\s:|-]+\|\s*$/.test(l)) continue; (tbl ||= []).push(l.trim().slice(1, -1).split('|')); continue; }
    flushT();
    const m = l.match(/^\s*[-*•❑]\s+(.*)/); if (m){ (list ||= []).push(m[1]); continue; }
    flushL();
    const hh = l.match(/^(#{1,6})\s+(.*)/);
    if (hh){ const lv = Math.min(4, Math.max(3, hh[1].length - 2)); out.push(`<h${lv}>${mdLine(hh[2])}</h${lv}>`); continue; }
    if (l.trim()) out.push(`<p>${mdLine(l)}</p>`);
  }
  flushT(); flushL(); return out.join('');
}
async function renderOriginal(d, box){
  const b = (S.cat.books || []).find(x => x.id === d.book.id); if (!b){ box.innerHTML = ''; return; }
  const unit = b.units.find(x => x.n === d.book.n);
  let text = BOOKTEXT[b.id];
  if (!text){ try { text = BOOKTEXT[b.id] = await IDB.get(b.id); } catch (e) {} }
  const picker = `<p class="muted">${esc(u('origIntro'))}</p><p class="small muted">${esc(b.title)} · <code>${esc(b.fileHint)}…</code></p>
    <label class="btn p" style="cursor:pointer">${esc(u('origPick'))}<input type="file" accept=".md,.txt,text/markdown,text/plain" id="bookfile" hidden></label>`;
  if (!text){
    box.innerHTML = picker;
    $('#bookfile').onchange = async e => { const f = e.target.files[0]; if (!f) return; const t = await f.text(); BOOKTEXT[b.id] = t; try { await IDB.set(b.id, t); } catch (er) {} renderOriginal(d, box); };
    return;
  }
  const lines = text.split('\n');
  const mismatch = Math.abs(lines.length - b.lines) > 2;
  const parts = (unit?.raw || []).map(([a, z]) => lines.slice(a, z));
  box.innerHTML = `<div class="row" style="justify-content:space-between;margin-bottom:8px"><span class="small muted">✓ ${esc(u('origLoaded'))} · ${esc(b.title)} · ${esc(unit?.title || '')}</span><button class="btn" id="forget" style="min-height:38px">${esc(u('origForget'))}</button></div>
    ${mismatch ? `<div class="co erratum"><b class="k">⚠</b>${esc(u('origWrong'))}</div>` : ''}
    <article class="chap orig" lang="fr">${parts.map(p => mdRender(p, b.fixAccents)).join('<hr>')}</article>`;
  $('#forget').onclick = async () => { delete BOOKTEXT[b.id]; await IDB.del(b.id).catch(() => {}); renderOriginal(d, box); };
}

/* ---------- mistakes & exam ---------- */
async function showErrors(){
  S.view = showErrors; scrollTo(0, 0);
  app.innerHTML = `<div class="loading">${esc(u('loading'))}</div>`;
  await loadAll();
  const wrong = Object.keys(S.prog).filter(id => S.prog[id].last === 0 && S.byId.has(id)).map(id => S.byId.get(id));
  if (!wrong.length){ app.innerHTML = `<div class="crumb"><button data-h="home">${u('home')}</button></div><h1>${u('errors')}</h1><p class="muted" style="margin-top:12px">${u('noErr')}</p>`; app.onclick = e => { if (e.target.dataset.h) go('home'); }; return; }
  startDrill(shuffle(wrong), {title: u('errors'), back: 'home'});
}
function showExamSetup(){
  S.view = showExamSetup; scrollTo(0, 0);
  const examSubs = [...PROG.filter(s => S.cat.subjects.includes(s)), ...S.cat.subjects.filter(s => !PROG.includes(s))];
  const chosen = new Set(store.get('l3.examSubs2', S.cat.subjects.filter(inScope)).filter(s => S.cat.subjects.includes(s)));
  const cols = new Set(store.get('l3.examCols', ['cours', 'livres']));
  let n = store.get('l3.examN', 30), pace = store.get('l3.examPace', 'comfort'), withCalc = store.get('l3.examCalc', false);
  if (!(pace in EXAM_PACE)) pace = 'comfort';
  const histHtml = () => {
    const h = store.get('l3.exams.v1', []); if (!h.length) return `<p class="small muted">${eu('histNone')}</p>`;
    const marks = h.map(e => e.s20), best = Math.max(...marks), mean = Math.round(marks.reduce((a, b) => a + b, 0) / marks.length * 10) / 10;
    return `<p class="small"><b>${eu('best')}</b> ${fmtL(best, S.lang)} / 20 · <b>${eu('mean')}</b> ${fmtL(mean, S.lang)} / 20</p>
      <div class="reslist">${h.slice(-8).reverse().map(e => `<div class="resit"><span class="dot ${e.s20 >= 10 ? '' : 'no'}"></span><span>${esc(new Date(e.t).toLocaleDateString(S.lang))} · ${e.n} ${u('items')} · <b>${fmtL(e.s20, S.lang)} / 20</b>${e.avg ? ` · ${fmtL(Math.round(e.avg), S.lang)} s/q` : ''}<span class="gl">${Object.entries(e.subs || {}).map(([s, [p, k]]) => `${esc(T(SUBN[s]))} ${fmtL(twenty(p, k), S.lang)}`).join(' · ')}</span></span></div>`).join('')}</div>`;
  };
  const paint = () => {
    app.innerHTML = `<div class="crumb"><button data-h="home">${u('home')}</button></div><h1>${u('exam')}</h1><p class="muted">${eu('marking')}</p>
    <div class="row" style="margin-top:14px"><button class="btn p" id="efull" title="${esc(eu('fullD'))}">⏱ ${eu('full')}</button><span class="small muted">${eu('fullD')}</span></div>
    <div class="field" style="margin-top:16px"><span>${eu('official')}</span><div class="chips">${OFFICIAL.filter(o => o.parts.some(([ss]) => ss.some(x => S.cat.subjects.includes(x) && inScope(x)))).map(o => `<button class="chip" data-off="${o.k}">${esc(T(o.l))} · ${o.parts.reduce((a, [, k]) => a + k, 0)} · ${o.min} min</button>`).join('')}</div><span class="small muted">${eu('officialD')}</span></div>
    <div class="field" style="margin-top:16px"><span>${u('examSet')}</span><div class="chips"><button class="chip" data-sel="prog">✓ ${esc(u('progSel'))}</button><button class="chip" data-sel="all">✓ ${esc(u('allSel'))}</button></div><div class="chips" style="margin-top:8px">${examSubs.map(s => `<button class="chip ${chosen.has(s) ? 'on' : ''}" data-s="${s}" style="${PROG.includes(s) ? 'border-color:var(--pen)' : ''}">${esc(T(SUBN[s]))}</button>`).join('')}</div></div>
    ${(S.cat.books || []).length ? `<div class="field" style="margin-top:16px"><span>${u('collection')}</span><div class="chips">${[['cours', u('courses')], ['livres', u('books')]].map(([k, l]) => `<button class="chip ${cols.has(k) ? 'on' : ''}" data-c="${k}">${esc(l)}</button>`).join('')}</div></div>` : ''}
    <div class="field" style="margin-top:16px"><span>${u('examN')}</span><div class="seg">${[15, 30, 50, 80].map(k => `<button data-n="${k}" class="${n === k ? 'on' : ''}">${k}</button>`).join('')}</div></div>
    <div class="field" style="margin-top:16px"><span>${eu('pace')}</span><div class="seg">${[['real', eu('paceReal')], ['comfort', eu('paceComfort')], ['free', eu('paceFree')]].map(([k, l]) => `<button data-p="${k}" class="${pace === k ? 'on' : ''}">${esc(l)}</button>`).join('')}</div>
      <span class="small muted">${pace === 'free' ? '' : esc(eu(pace === 'real' ? 'paceRealD' : 'paceComfortD'))}${pace === 'free' ? '' : ' · ' + fmtDur(n * EXAM_PACE[pace])}</span></div>
    <div class="field" style="margin-top:12px"><div class="chips"><button class="chip ${withCalc ? 'on' : ''}" id="ecalc">🧮 ${eu('withCalc')}</button></div></div>
    <p class="small muted" style="margin-top:10px">${eu('spread')}</p>
    <div class="row" style="margin-top:16px"><button class="btn p" id="ego" ${chosen.size ? '' : 'disabled'}>${u('examGo')}</button></div>
    <section class="sec" style="margin-top:28px"><h2 style="margin-bottom:8px">${eu('hist')}</h2>${histHtml()}</section>`;
    $('#ego').onclick = () => launch();
    $('#efull').onclick = () => { n = 80; pace = 'real'; launch(); };
    $('#ecalc').onclick = () => { withCalc = !withCalc; paint(); };
  };
  const launch = async off => {
    if (!off && !chosen.size) return;
    store.set('l3.examSubs2', [...chosen]); store.set('l3.examN', n); store.set('l3.examCols', [...cols]); store.set('l3.examPace', pace); store.set('l3.examCalc', withCalc);
    await withLoading(loadAll);
    const pick = off ? examPick(off.parts, cols, withCalc, off.calc || .1) : examPick([[[...chosen], n]], cols, withCalc, .1);
    if (!pick.length) return toast(u('noRes'));
    startDrill(pick, {title: off ? `${u('exam')} · ${T(off.l)}` : u('exam'), back: 'exam', exam: true, secs: off ? off.min * 60 : Math.round(pick.length * EXAM_PACE[pace])});
  };
  paint();
  app.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.h) go('home'); if (b.dataset.s){ chosen.has(b.dataset.s) ? chosen.delete(b.dataset.s) : chosen.add(b.dataset.s); paint(); } if (b.dataset.sel){ chosen.clear(); (b.dataset.sel === 'prog' ? PROG : S.cat.subjects).filter(s => S.cat.subjects.includes(s)).forEach(s => chosen.add(s)); paint(); } if (b.dataset.n){ n = +b.dataset.n; paint(); } if (b.dataset.p){ pace = b.dataset.p; paint(); } if (b.dataset.off){ const o = OFFICIAL.find(x => x.k === b.dataset.off); if (o) launch(o); } if (b.dataset.c){ cols.has(b.dataset.c) ? cols.delete(b.dataset.c) : cols.add(b.dataset.c); paint(); } };
}
// Share the questions equally between the chosen subjects (round robin, so a small subject's leftover goes to the others).
// Within a subject, past-paper/poly questions come first. The paper is grouped by subject, like the real exam.
function examPick(parts, cols, withCalc, share){
  const draw = (pool, k) => {
    const by = {}; for (const it of pool) (by[S.cat.docs[it.fi].subject] ||= []).push(it);
    const q = Object.fromEntries(Object.entries(by).map(([s, a]) => [s, [...shuffle(a.filter(it => it.source === 'poly')), ...shuffle(a.filter(it => it.source !== 'poly'))]]));
    const out = [], subs = shuffle(Object.keys(q));
    while (out.length < k && subs.some(s => q[s].length)) for (const s of subs){ if (out.length >= k) break; if (q[s].length) out.push(q[s].shift()); }
    return out;
  };
  const pick = [];
  for (const [subs, n] of parts){   // each part: these subjects, this many questions (e.g. HEA = 18 histo/embryo + 18 anatomy)
    const set = new Set(subs);
    const all = [...S.byId.values()].filter(it => !it.dup && set.has(S.cat.docs[it.fi].subject) && cols.has(S.cat.docs[it.fi].collection || 'cours'));
    const calcs = draw(all.filter(it => it.type === 'calc'), withCalc ? Math.round(n * share) : 0);
    pick.push(...calcs, ...draw(all.filter(it => it.type === 'qcm'), n - calcs.length));
  }
  const rank = s => S.cat.subjects.indexOf(s);
  return shuffle(pick).sort((a, b) => rank(S.cat.docs[a.fi].subject) - rank(S.cat.docs[b.fi].subject));
}

/* ---------- calculations with fresh numbers ----------
   A calc item may carry gen = {vars: {name: {v, min, max, step, dp?}}, expr, if?}. Its prompt and steps use {name}
   for a value and {=expression} or {=expression|decimals} for a worked intermediate. Each time the question is shown,
   new values are drawn on the step grid and the answer is recomputed (tools/calcgen.py checks the same grammar). */
function calcEval(src, v){
  const s = String(src).replace(/\s+/g, ''); let i = 0;
  const FN = {ln: Math.log, log: Math.log10, exp: Math.exp, sqrt: Math.sqrt, abs: Math.abs};
  const fail = () => { throw new Error('expr: ' + src); };
  function prim(){
    if (s[i] === '('){ i++; const x = add(); if (s[i++] !== ')') fail(); return x; }
    const m = /^(\d+(?:\.\d+)?(?:e[+-]?\d+)?|[A-Za-z_]\w*)/.exec(s.slice(i)); if (!m) fail();
    i += m[0].length; const t = m[0];
    if (/^\d/.test(t)) return +t;
    if (s[i] === '(' && FN[t]){ i++; const x = add(); if (s[i++] !== ')') fail(); return FN[t](x); }
    if (t === 'pi') return Math.PI;
    if (!(t in v)) fail(); return v[t];
  }
  function pow(){ const b = prim(); if (s[i] === '^'){ i++; return b ** unary(); } return b; }
  function unary(){ if (s[i] === '-'){ i++; return -unary(); } if (s[i] === '+'){ i++; return unary(); } return pow(); }
  function mul(){ let x = unary(); while (s[i] === '*' || s[i] === '/'){ const o = s[i++], y = unary(); x = o === '*' ? x * y : x / y; } return x; }
  function add(){ let x = mul(); while (s[i] === '+' || s[i] === '-'){ const o = s[i++], y = mul(); x = o === '+' ? x + y : x - y; } return x; }
  const r = add(); if (i !== s.length) fail(); return r;
}
const decOf = x => { const t = String(x); return t.includes('e') ? 6 : (t.split('.')[1] || '').length; };
const SUP = {'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻'};
function fmtL(x, l, dp){
  if (!Number.isFinite(x)) return '?';
  let t;
  if (dp != null) t = x.toFixed(dp);
  else { const a = Math.abs(x);
    if (a !== 0 && (a >= 1e6 || a < 1e-3)){ const [m, e] = x.toExponential(2).split('e'); t = String(+m) + ' × 10' + String(+e).replace(/./g, c => SUP[c] || c); }
    else t = String(+x.toPrecision(4)); }
  t = t.replace(/^-/, '−');
  return l === 'en' ? t : t.replace('.', ',');
}
const baseVals = it => Object.fromEntries(Object.entries(it.gen.vars).map(([n, s]) => [n, s.v]));
function calcInst(it){
  const g = it.gen, names = Object.keys(g.vars);
  for (let k = 0; k < 80; k++){
    const vals = {};
    for (const n of names){ const s = g.vars[n], m = Math.round((s.max - s.min) / s.step); vals[n] = +(s.min + Math.floor(Math.random() * (m + 1)) * s.step).toFixed(Math.max(decOf(s.step), decOf(s.min))); }
    if (names.every(n => vals[n] === g.vars[n].v)) continue;
    try { const a = calcEval(g.expr, vals); if (Number.isFinite(a) && (!g.if || calcEval(g.if, vals) > 0)) return {vals, answer: a}; } catch (e) { break; }
  }
  return {vals: baseVals(it), answer: it.answer};
}
// fill the {name} / {=expr} placeholders of a {fr,en,de} string with the drawn values
function inst(o, it, vals){
  if (!o || !it.gen || !vals) return o;
  const out = {};
  for (const l of ['fr', 'en', 'de']){ if (typeof o[l] !== 'string') continue;
    out[l] = o[l].replace(/\{=([^}|]+)(?:\|(\d))?\}|\{([A-Za-z_]\w*)\}/g, (m, e, dp, n) => {
      if (n){ const s = it.gen.vars[n]; return s ? fmtL(vals[n], l, s.dp ?? Math.max(decOf(s.step), decOf(s.min))) : m; }
      try { return fmtL(calcEval(e, vals), l, dp == null ? null : +dp); } catch (er) { return m; } }); }
  return out;
}
// the question's text as shown in lists (calc templates with their original numbers)
const qText = (it, vals) => T(inst(it.stem || it.statement || it.front || it.prompt, it, vals || (it.gen ? baseVals(it) : null)));

/* ---------- exam: strings, history ---------- */
const EU = {
  fr:{pace:"Chrono",paceReal:"Rythme concours",paceRealD:"80 QCM en 50 min (≈ 37 s par question)",paceComfort:"Confort",paceComfortD:"1 min 30 par question",paceFree:"Sans chrono",
    full:"Concours blanc complet",fullD:"80 questions · 50 min · toutes les matières cochées, regroupées par UE",withCalc:"Ajouter des calculs (≈ 10 %)",
    marking:"Barème de la faculté (séance méthodo) : 1 pt sans faute, 0,7 avec 1 discordance, 0,1 avec 2, 0 au-delà. Calcul : 1 ou 0. Une question sans réponse vaut 0.",official:"Épreuves officielles de la mineure",officialD:"Nombre de QCM et durée de chaque épreuve, d’après la séance méthodo (nov. 2026)",
    spread:"Les questions sont réparties à parts égales entre les matières choisies, en priorité celles des polys et annales.",
    submit:"Valider",skip:"Passer",bySub:"Par matière",subj:"Matière",qs:"Questions",note:"Note /20",weak:"Chapitres à retravailler",lost:"pts perdus",
    time:"Temps",avg:"Moyenne par question",target:"objectif",unans:"sans réponse",hist:"Tes examens blancs",histNone:"Aucun examen blanc pour l'instant.",best:"Meilleure note",mean:"Moyenne",
    review:"Revoir la correction"},
  en:{pace:"Timer",paceReal:"Exam pace",paceRealD:"80 MCQs in 50 min (≈ 37 s per question)",paceComfort:"Comfortable",paceComfortD:"1 min 30 per question",paceFree:"No timer",
    full:"Full mock exam",fullD:"80 questions · 50 min · every ticked subject, grouped by UE",withCalc:"Add calculations (≈ 10 %)",
    marking:"Faculty marking (study-skills session): 1 pt if perfect, 0.7 with 1 mismatch, 0.1 with 2, 0 beyond. Calculation: 1 or 0. An unanswered question scores 0.",official:"Official minor papers",officialD:"Number of MCQs and duration of each paper, from the study-skills session (Nov 2026)",
    spread:"Questions are shared equally between the chosen subjects, past-paper and poly questions first.",
    submit:"Submit",skip:"Skip",bySub:"By subject",subj:"Subject",qs:"Questions",note:"Mark /20",weak:"Chapters to work on",lost:"pts lost",
    time:"Time",avg:"Average per question",target:"target",unans:"unanswered",hist:"Your mock exams",histNone:"No mock exam yet.",best:"Best mark",mean:"Average",
    review:"Review the answers"},
  de:{pace:"Zeit",paceReal:"Prüfungstempo",paceRealD:"80 MC-Fragen in 50 min (≈ 37 s pro Frage)",paceComfort:"Entspannt",paceComfortD:"1 min 30 pro Frage",paceFree:"Ohne Zeit",
    full:"Komplette Probeklausur",fullD:"80 Fragen · 50 min · alle gewählten Fächer, nach UE gruppiert",withCalc:"Rechenaufgaben hinzufügen (≈ 10 %)",
    marking:"Wertung der Fakultät (Methodiksitzung): 1 Pkt fehlerfrei, 0,7 bei 1 Abweichung, 0,1 bei 2, sonst 0. Rechnung: 1 oder 0. Unbeantwortet zählt 0.",official:"Offizielle Nebenfachprüfungen",officialD:"Anzahl der Fragen und Dauer jeder Prüfung laut Methodiksitzung (Nov. 2026)",
    spread:"Die Fragen werden gleichmäßig auf die gewählten Fächer verteilt, Altklausur- und Poly-Fragen zuerst.",
    submit:"Abgeben",skip:"Überspringen",bySub:"Nach Fach",subj:"Fach",qs:"Fragen",note:"Note /20",weak:"Kapitel zum Nacharbeiten",lost:"Pkt verloren",
    time:"Zeit",avg:"Schnitt pro Frage",target:"Ziel",unans:"unbeantwortet",hist:"Deine Probeklausuren",histNone:"Noch keine Probeklausur.",best:"Beste Note",mean:"Schnitt",
    review:"Lösungen ansehen"}
};
const eu = k => (EU[S.lang] || EU.fr)[k] ?? EU.fr[k];
const EXAM_PACE = {real: 50 * 60 / 80, comfort: 90, free: 0};
// the minor's papers as given in the study-skills session (nov. 2026): [subjects, number of QCM] per part, duration in minutes
const OFFICIAL = [
  {k: 'chimie', min: 60, parts: [[['chimie'], 12]], calc: .25, l: {fr: 'Chimie', en: 'Chemistry', de: 'Chemie'}},
  {k: 'biophys', min: 30, parts: [[['physique'], 12]], calc: .25, l: {fr: 'Biophysique', en: 'Biophysics', de: 'Biophysik'}},
  {k: 'biochimie', min: 45, parts: [[['biochimie'], 12]], l: {fr: 'Biochimie', en: 'Biochemistry', de: 'Biochemie'}},
  {k: 'biocell', min: 45, parts: [[['biocell'], 30]], l: {fr: 'Biologie cellulaire', en: 'Cell biology', de: 'Zellbiologie'}},
  {k: 'hea', min: 60, parts: [[['histologie', 'embryologie'], 18], [['anatomie'], 18]], l: {fr: 'HEA / anatomie (18 + 18)', en: 'HEA / anatomy (18 + 18)', de: 'HEA / Anatomie (18 + 18)'}},
  {k: 'icm', min: 30, parts: [[['pharma'], 20]], l: {fr: 'ICM (médicament)', en: 'ICM (drugs)', de: 'ICM (Arzneimittel)'}},
  {k: 'sp', min: 30, parts: [[['biostat', 'shs'], 20]], l: {fr: 'Santé publique', en: 'Public health', de: 'Public Health'}},
  {k: 'shs', min: 45, parts: [[['shs'], 30]], l: {fr: 'SHS (session 2)', en: 'SHS (session 2)', de: 'SHS (Session 2)'}}
];
// faculty marking (séance méthodo, nov. 2026): 0 mismatch = 1, 1 = 0.7, 2 = 0.1, 3+ = 0; calculation 1 or 0; blank = 0
const qPts = r => r ? (r.ok ? 1 : (r.type === 'qcm' && r.disc === 1) ? .7 : (r.type === 'qcm' && r.disc === 2) ? .1 : 0) : 0;
const fmtDur = s => Math.floor(s / 60) + ' min ' + String(Math.round(s % 60)).padStart(2, '0') + ' s';
const twenty = (p, n) => n ? Math.round(p / n * 200) / 10 : 0;

/* ---------- drill engine ---------- */
const D = {active: false};
function startDrill(list, opt){
  if (!list.length) return;
  Object.assign(D, {active: true, saved: false, list, pos: 0, res: [], opt, q: null, end: opt.secs ? Date.now() + opt.secs * 1000 : 0});
  clearInterval(D.tick); if (D.end) D.tick = setInterval(tickTimer, 1000);
  if (location.hash !== '#drill') history.pushState(null, '', '#drill');
  newQ(); showDrill(); scrollTo(0, 0);
}
function tickTimer(){
  const el = $('#timer'); const left = Math.max(0, Math.round((D.end - Date.now()) / 1000));
  if (el){ el.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'); el.classList.toggle('low', left < 60); }
  if (!left && D.active){ clearInterval(D.tick); showEnd(); }
}
function newQ(){
  const it = D.list[D.pos];
  const q = {it, checked: false, sel: new Set(), ans: null, seq: [], val: '', match: [], flipped: false};
  if (it.type === 'order') q.pool = shuffle(it.steps.map((s, i) => i));
  if (it.type === 'match'){ q.rights = shuffle(it.pairs.map((p, i) => i)); q.match = it.pairs.map(() => -1); }
  if (it.type === 'label'){ q.ks = null; q.lab = {}; q.act = null; }  // filled in once the drawing is loaded (labelPrep)
  if (it.type === 'spot'){ q.ks = null; q.tap = {}; q.cur = 0; }    // idem (spotPrep)
  if (it.type === 'mol'){ q.order = shuffle(it.options.map((o, i) => i)); q.pick = null; }
  // QCM options are shown in a new order each time, unless an option points at others ("aucune des propositions", "A et B")
  if (it.type === 'qcm') q.order = it.nos ? it.options.map((o, i) => i) : shuffle(it.options.map((o, i) => i));
  if (it.type === 'calc' && it.gen) Object.assign(q, calcInst(it));
  q.t0 = Date.now();
  D.q = q;
  if (it.see){ const d = S.cat.docs[it.fi]; if (!S.lessons[d.id]) loadLesson(d).catch(() => {}); }
}
/* ---------- the textbook figure shown with an answer (it.see = [section, block], picked at build time) ---------- */
function fbFigure(it, d){
  if (!it.see || D.opt.exam) return '';
  const L = S.lessons[d.id], b = L?.sections[it.see[0]]?.blocks[it.see[1]]; if (!b) return '';
  const html = block(b); if (!html) return '';
  return `<details class="fbfig"${store.get('l3.fbfig', true) ? ' open' : ''}><summary>📊 ${esc(u('fbFig'))} · ${H(L.sections[it.see[0]].title)}</summary>${html}
    <p class="small" style="margin:4px 0 0"><a href="#d-${d.id}-read-${it.see[0]}">${esc(u('fbFigGo'))} →</a></p></details>`;
}
// draw what block() left to be drawn after insertion (custom drawings, plates, cycle rings)
function mountFigs(box){
  for (const w of box.querySelectorAll('.svgw[data-b]')) fillSvg(w);
  for (const w of box.querySelectorAll('.mmw[data-b]')){ const b = BLK[+w.dataset.b]; window.LMap?.mount(w, b, S.lang, {href: p => b.links?.[p] || null}); }
  for (const w of box.querySelectorAll('.stw[data-b]')) window.LStages?.mount(w, BLK[+w.dataset.b], S.lang);
  for (const w of box.querySelectorAll('.m3w[data-b]')) window.LMol3D?.mount(w, BLK[+w.dataset.b], S.lang);
  for (const w of box.querySelectorAll('.gw[data-b]')) window.LGraph?.mount(w, BLK[+w.dataset.b], S.lang);
  for (const c of box.querySelectorAll('.cyc[data-n]')) drawCycleRing(c);
}
/* ---------- "label the diagram" questions ---------- */
// The item points at a drawing of its chapter: it.fig = [section, block], it.ask = label keys that may be blanked.
const LABEL_MAX = 6;
const figOf = it => S.lessons[S.cat.docs[it.fi].id]?.sections[it.fig[0]]?.blocks[it.fig[1]];
const labKey = o => (o?.fr || '').trim();
function labelPrep(q){
  const b = figOf(q.it); if (!b) return false;
  if (!q.ks){
    q.ks = shuffle(q.it.ask.filter(k => b.labels?.[k])).slice(0, LABEL_MAX);
    const seen = new Set(); q.chips = [];
    for (const k of shuffle(q.ks)){ const t = labKey(b.labels[k]); if (!seen.has(t)){ seen.add(t); q.chips.push(b.labels[k]); } }
    q.act = q.ks[0];
  }
  return q.ks.length > 0;
}
function mountLabel(){
  const q = D.q, it = q.it, b = figOf(it), w = $('#lsvg'); if (!b || !w) return;
  const svg = fillSvg(w, b, b.t === 'plate' ? new Set(q.ks) : null); if (!svg) return;
  const NS = 'http://www.w3.org/2000/svg', chipOf = t => q.chips.find(c => labKey(c) === t);
  // box sizes are in drawing units: scale them to the plate (custom drawings are ≈ 600 units wide)
  const K = b.t === 'plate' ? Math.max(b.vb[2], b.vb[3] * 0.8) / 440 : 1;
  if (!q.sorted){
    // number the boxes in reading order (top to bottom, then left to right)
    const pos = {};
    for (const k of q.ks){ const el = svg.querySelector(`text[data-k="${CSS.escape(k)}"], text[data-pk="${CSS.escape(k)}"]`); let bb = {x: 0, y: 0}; try { bb = el.getBBox(); } catch (e) {} pos[k] = bb; }
    q.ks.sort((a, c) => Math.abs(pos[a].y - pos[c].y) > 8 ? pos[a].y - pos[c].y : pos[a].x - pos[c].x);
    q.sorted = true; if (!Object.keys(q.lab).length) q.act = q.ks[0];
  }
  q.ks.forEach((k, n) => {
    for (const el of svg.querySelectorAll(`text[data-k="${CSS.escape(k)}"], text[data-pk="${CSS.escape(k)}"]`)){
      let bb; try { bb = el.getBBox(); } catch (e) { continue; }
      const fs = parseFloat(getComputedStyle(el).fontSize) || 14, cx = bb.x + bb.width / 2, cy = bb.y + bb.height / 2;
      const pick = q.lab[k], right = pick === labKey(b.labels[k]);
      const shown = q.checked ? T(b.labels[k]) : pick ? T(chipOf(pick)) : String(n + 1);
      const st = q.checked ? (right ? 'ok' : 'no') : pick ? 'fill' : 'num';
      el.style.visibility = 'hidden';
      const g = document.createElementNS(NS, 'g'); g.setAttribute('class', `mk ${st}${!q.checked && q.act === k ? ' act' : ''}`);
      g.setAttribute('role', 'button'); g.setAttribute('tabindex', q.checked ? '-1' : '0'); g.setAttribute('aria-label', `${n + 1}${pick ? ' : ' + shown : ''}`);
      const r = document.createElementNS(NS, 'rect'), t = document.createElementNS(NS, 'text');
      t.setAttribute('x', cx); t.setAttribute('y', cy); t.setAttribute('text-anchor', 'middle'); t.setAttribute('dominant-baseline', 'central');
      t.setAttribute('font-size', st === 'num' ? Math.max(fs, 16 * K) : fs); t.textContent = shown;
      g.append(r, t); el.after(g);
      let tw = bb.width; try { tw = Math.max(bb.width, t.getBBox().width); } catch (e) {}
      const rw = Math.max(tw + 14 * K, 34 * K), rh = Math.max(bb.height + 10 * K, fs + 12 * K, 26 * K);  // big enough to tap on a phone
      r.setAttribute('x', cx - rw / 2); r.setAttribute('y', cy - rh / 2); r.setAttribute('width', rw); r.setAttribute('height', rh); r.setAttribute('rx', 6 * K);
      if (!q.checked){
        const pickBox = () => { q.act = k; showDrill(); };
        g.addEventListener('click', pickBox);
        g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); pickBox(); } });
      }
    }
  });
  if (b.t !== 'plate') fitSvg(svg);
}
/* ---------- "find the structure" questions (it.type === 'spot') ----------
   Same drawing and keys as a label question. Every labelled place becomes a plain dot; the app names up to
   SPOT_MAX structures, one after the other, and you tap where each one is. Duplicate names count as the same place. */
const SPOT_MAX = 4;
const spotOk = (b, q, k) => q.tap[k] != null && labKey(b.labels[q.tap[k]]) === labKey(b.labels[k]);
function spotPrep(q){
  const b = figOf(q.it); if (!b) return false;
  if (!q.ks){
    q.all = q.it.ask.filter(k => b.labels?.[k]);
    const seen = new Set(); q.ks = [];
    for (const k of shuffle(q.all)){ const t = labKey(b.labels[k]); if (!seen.has(t)){ seen.add(t); q.ks.push(k); } }
    q.ks = q.ks.slice(0, SPOT_MAX); q.cur = 0;
  }
  return q.ks.length > 0;
}
function mountSpot(){
  const q = D.q, b = figOf(q.it), w = $('#lsvg'); if (!b || !w) return;
  const svg = fillSvg(w, b, b.t === 'plate' ? new Set(q.all) : null); if (!svg) return;
  const NS = 'http://www.w3.org/2000/svg', K = b.t === 'plate' ? Math.max(b.vb[2], b.vb[3] * 0.8) / 440 : 1;
  const num = k => q.ks.indexOf(k), tapper = k => q.ks.find(t => q.tap[t] === k);
  for (const k of q.all){
    for (const el of svg.querySelectorAll(`text[data-k="${CSS.escape(k)}"], text[data-pk="${CSS.escape(k)}"]`)){
      let bb; try { bb = el.getBBox(); } catch (e) { continue; }
      const R = 13 * K, cy = bb.y + bb.height / 2, cx = q.checked && b.t !== 'plate' ? bb.x - R * 1.15 : bb.x + bb.width / 2;  // once checked, the mark sits left of the revealed name
      // before checking, names stay hidden; afterwards the drawing's own labels come back (not on plates: the legend names them)
      if (!q.checked || b.t === 'plate') el.style.visibility = 'hidden';
      let st = 'sp', mark = '';
      if (!q.checked){ const t = tapper(k); if (t != null){ st += ' fill'; mark = String(num(t) + 1); } }
      else {
        const isT = num(k) >= 0, ok = isT && spotOk(b, q, k), wrongTap = q.ks.find(t => q.tap[t] === k && !spotOk(b, q, t));
        if (isT){ st += ok ? ' ok' : ' miss'; mark = String(num(k) + 1); }
        else if (wrongTap != null){ st += ' no'; mark = '✗'; }
        else st += ' dim';
        if (!isT && wrongTap == null && q.ks.some(t => q.tap[t] === k && spotOk(b, q, t))){ st = 'sp ok'; mark = String(num(q.ks.find(t => q.tap[t] === k)) + 1); }
      }
      const g = document.createElementNS(NS, 'g'); g.setAttribute('class', `mk ${st}`);
      const c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', cx); c.setAttribute('cy', cy); c.setAttribute('r', mark ? R : R * 0.62); c.setAttribute('stroke-width', 2.2 * K);
      g.append(c);
      if (mark){ const t = document.createElementNS(NS, 'text'); t.setAttribute('x', cx); t.setAttribute('y', cy); t.setAttribute('text-anchor', 'middle'); t.setAttribute('dominant-baseline', 'central'); t.setAttribute('font-size', 15 * K); t.textContent = mark; g.append(t); }
      if (!q.checked){
        g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); g.setAttribute('aria-label', T(b.labels[q.ks[q.cur]] || {}));
        const tap = () => { const cur = q.ks[q.cur]; if (cur == null) return;
          for (const t of q.ks) if (q.tap[t] === k && t !== cur) delete q.tap[t];   // a dot answers one name at a time
          q.tap[cur] = k;
          const i = q.cur, order = [...q.ks.slice(i + 1), ...q.ks.slice(0, i)].map(t => q.ks.indexOf(t));
          const nx = order.find(j => q.tap[q.ks[j]] == null); q.cur = nx != null ? nx : i;
          showDrill(); };
        g.addEventListener('click', tap);
        g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); tap(); } });
      }
      el.after(g);
    }
  }
  if (b.t !== 'plate') fitSvg(svg);
}
const fmtNum = x => { if (x === 0) return '0'; const a = Math.abs(x); return (a >= 1e5 || a < 1e-3) ? x.toExponential(3).replace(/\.?0+e/, 'e') : String(+x.toPrecision(6)); };
function parseNum(s){ s = String(s).trim().replace(/\s/g, '').replace(/,/g, '.').replace(/[×x·*]10\^?([−-]?\d+)/i, 'e$1').replace(/−/g, '-'); const v = Number(s); return Number.isFinite(v) ? v : NaN; }
function showDrill(){
  S.view = showDrill;
  const q = D.q, it = q.it, d = S.cat.docs[it.fi], L = 'ABCDEF', ex = D.opt.exam && (it.type === 'qcm' || it.type === 'calc');
  if ((it.type === 'label' || it.type === 'spot') && !S.lessons[d.id]){
    // the drawing lives in the chapter file: load it, then come back (skip the question if it can't be read)
    app.innerHTML = `<div class="drill"><div class="loading">${esc(u('loading'))}</div></div>`;
    loadLesson(d).then(() => { if (D.q === q) showDrill(); }).catch(() => { if (D.q === q) next(); });
    return;
  }
  if (it.type === 'label' && !labelPrep(q)) return next();
  if (it.type === 'spot' && !spotPrep(q)) return next();
  let body = '';
  if (it.type === 'mol'){
    body = `<p class="stem">${H(it.prompt)}</p><figure class="vz molq"><div class="molsvg" id="molsvg"></div></figure><p class="small muted" style="margin:-4px 0 10px">${u('molPick' + (it.pick || ''))}</p>
      <div class="opts">${q.order.map(i => { let cls = q.pick === i ? 'sel' : ''; if (q.checked) cls += i === it.answer ? ' ok' : (q.pick === i ? ' no' : '');
        return `<button class="opt ${cls}" data-mo="${i}" ${q.checked ? 'disabled' : ''}><span>${H(it.options[i])}</span></button>`; }).join('')}</div>`;
  } else if (it.type === 'spot'){
    const b = figOf(it), nm = k => T(b.labels[k]);
    const fixes = q.checked ? q.ks.map((k, n) => spotOk(b, q, k) ? '' : `<li><b>${n + 1}.</b> ${H(b.labels[k])} — ${esc(u('spotGot'))} <s>${esc(nm(q.tap[k]))}</s></li>`).filter(Boolean) : [];
    body = `<p class="stem">${H(it.prompt)}</p>${q.checked ? '' : `<p class="small muted" style="margin:-8px 0 12px">${u('spotHint')}</p>`}
      <div class="chips spchips">${q.ks.map((k, n) => { const st = q.checked ? (spotOk(b, q, k) ? ' ok' : ' no') : (q.tap[k] != null ? ' used' : '') + (!q.checked && q.cur === n ? ' on' : '');
        return `<button class="chip${st}" data-st="${n}" ${q.checked ? 'disabled' : ''}><b>${n + 1}</b> ${esc(nm(k))}</button>`; }).join('')}</div>
      <figure class="vz lbq spq${b.t === 'plate' ? ' plate' : ''}"><div class="svgw${b.t === 'plate' ? ' plw' : ''}" id="lsvg"></div>${b.t === 'plate' ? plateCredit(b) : ''}</figure>
      ${fixes.length ? `<div class="card-b"><strong>${u('sol')}</strong><ul style="margin:6px 0 0;padding-left:1.2em">${fixes.join('')}</ul></div>` : ''}`;
  } else if (it.type === 'label'){
    const used = new Set(Object.values(q.lab)), b = figOf(it);
    const fixes = q.checked ? q.ks.map((k, n) => q.lab[k] === labKey(b.labels[k]) ? '' : `<li><b>${n + 1}.</b> <s>${esc(T(q.chips.find(c => labKey(c) === q.lab[k])))}</s> → ${H(b.labels[k])}</li>`).filter(Boolean) : [];
    body = `<p class="stem">${H(it.prompt)}</p>${q.checked ? '' : `<p class="small muted" style="margin:-8px 0 12px">${u('labelHint')}</p>`}
      <figure class="vz lbq${b.t === 'plate' ? ' plate' : ''}"><div class="svgw${b.t === 'plate' ? ' plw' : ''}" id="lsvg"></div>${b.t === 'plate' ? plateCredit(b) : ''}</figure>
      ${q.checked ? '' : `<div class="chips lchips">${q.chips.map((c, i) => `<button class="chip${used.has(labKey(c)) ? ' used' : ''}" data-lc="${i}">${esc(T(c))}</button>`).join('')}</div>`}
      ${fixes.length ? `<div class="card-b"><strong>${u('sol')}</strong><ul style="margin:6px 0 0;padding-left:1.2em">${fixes.join('')}</ul></div>` : ''}`;
  } else if (it.type === 'qcm'){
    body = `<p class="stem">${H(it.stem)}</p>${it.pic && window.LStages ? `<div class="qpic">${LStages.pic(it.pic.set, it.pic.id, S.lang)}</div>` : ''}<p class="small muted" style="margin:-8px 0 12px">${u('selectHint')}</p><div class="opts">${q.order.map((i, k) => {
      const o = it.options[i];
      let cls = q.sel.has(i) ? 'sel' : ''; if (q.checked && !ex) cls += it.correct.includes(i) ? ' ok' : (q.sel.has(i) ? ' no' : '');
      const why = q.checked && !ex && it.why?.[i] ? `<span class="why">${H(it.why[i])}</span>` : '';
      return `<button class="opt ${cls}" data-o="${i}" ${q.checked ? 'disabled' : ''}><span class="L">${L[k]}</span><span>${H(o)}</span>${why}</button>`; }).join('')}</div>`;
  } else if (it.type === 'tf'){
    body = `<p class="stem">${H(it.statement)}</p><div class="tf">${[true, false].map(v => { let cls = q.ans === v ? 'sel' : ''; if (q.checked) cls += v === it.answer ? ' ok' : (q.ans === v ? ' no' : '');
      return `<button class="opt ${cls}" data-tf="${v}" ${q.checked ? 'disabled' : ''}>${u(v ? 'tfT' : 'tfF')}</button>`; }).join('')}</div>`;
  } else if (it.type === 'card'){
    body = `<div class="card-f">${H(it.front)}</div>${q.flipped ? `<div class="card-b">${H(it.back)}</div>` : ''}`;
  } else if (it.type === 'order'){
    // picture ordering: the drawings stand for the steps; names appear only after Check
    const stp = si => it.pics && window.LStages ? `<span><span class="opic">${LStages.pic(it.pics.set, it.pics.ids[si], S.lang)}</span>${q.checked ? H(it.steps[si]) : ''}</span>` : `<span>${H(it.steps[si])}</span>`;
    const seqHtml = q.seq.length ? q.seq.map((si, k) => `<button class="oit${q.checked ? (si === k ? ' ok' : ' no') : ''}" data-rm="${k}" ${q.checked ? 'disabled' : ''}><b>${k + 1}</b>${stp(si)}</button>`).join('') : `<div class="empty">${u('orderEmpty')}</div>`;
    const poolHtml = q.pool.filter(si => !q.seq.includes(si)).map(si => `<button class="oit" data-add="${si}" ${q.checked ? 'disabled' : ''}>${stp(si)}</button>`).join('');
    body = `<p class="stem">${H(it.prompt)}</p><div class="order"><div class="pool"><div class="colh">${u('orderPool')}</div>${poolHtml}</div><div><div class="colh">${u('orderSeq')}</div>${seqHtml}</div></div>
      ${q.checked && !q.ok ? `<div class="card-b"><strong>${u('sol')}</strong><ol style="margin:6px 0 0;padding-left:1.3em">${it.steps.map(s => `<li>${H(s)}</li>`).join('')}</ol></div>` : ''}`;
  } else if (it.type === 'calc'){
    body = `<p class="stem">${H(inst(it.prompt, it, q.vals))}</p><div class="calc"><input type="text" inputmode="decimal" id="cv" placeholder="${esc(u('calcPh'))}" value="${esc(q.val)}" ${q.checked ? 'disabled' : ''} autocomplete="off"><span class="u">${esc(it.unit)}</span></div>
      ${q.checked && !ex ? `<div class="card-b"><strong>${u('sol')} : ${esc(it.gen ? fmtL(q.answer, S.lang) : fmtNum(it.answer))} ${esc(it.unit)}</strong><div style="margin-top:6px">${H(inst(it.steps, it, q.vals))}</div>${it.sketch && it.gen && window.LSketch ? LSketch.draw(it.sketch, (e, x) => calcEval(e, Object.assign({}, q.vals, {ans: q.answer}, x || {})), S.lang) : ''}</div>` : ''}`;
  } else if (it.type === 'match'){
    body = `<p class="stem">${H(it.prompt)}</p>${it.pairs.map((p, i) => { const st = q.checked ? (mOk(it, q, i) ? 'ok' : 'no') : '';
      return `<div class="mrow ${st}"><div>${H(p.left)}</div><select data-m="${i}" ${q.checked ? 'disabled' : ''}><option value="-1">${u('matchPick')}</option>${q.rights.map(r => `<option value="${r}" ${q.match[i] === r ? 'selected' : ''}>${esc(T(it.pairs[r].right))}</option>`).join('')}</select>${q.checked && !mOk(it, q, i) ? `<span class="fix">→ ${H(p.right)}</span>` : ''}</div>`; }).join('')}`;
  }
  let fb = '';
  if (q.checked && !ex){
    const head = it.type === 'card' ? '' : `<strong>${q.ok ? u('correct') : u('wrong')}${it.type === 'qcm' && !q.ok ? ` · ${q.disc} ${u('discord')}` : ''}</strong>`;
    const sec = it.fig ? it.fig[0] : it.see ? it.see[0] : null;
    fb = `<div class="fb ${it.type === 'card' ? 'nt' : (q.ok ? 'ok' : 'no')}">${head}<div class="exh">${u('simple')}</div><p class="ex">${H(inst(it.explain, it, q.vals))}</p>${fbFigure(it, d)}${d.lesson ? `<p class="small" style="margin:8px 0 0"><a href="#d-${d.id}-read${sec != null ? '-' + sec : ''}">📖 ${esc(u('manual'))} : ${esc(T(d.title))}</a></p>` : ''}</div>`;
  }
  const last = D.pos === D.list.length - 1;
  let act = '';
  if (it.type === 'card' && !q.flipped) act = `<button class="btn p" id="flip">${u('reveal')}</button>`;
  else if (it.type === 'card' && !q.checked) act = `<button class="btn" data-rate="0">${u('again')}</button><button class="btn p" data-rate="1">${u('knew')}</button>`;
  else if (!q.checked) act = `<button class="btn p" id="chk" ${canCheck() ? '' : 'disabled'}>${ex ? ((it.type === 'calc' && q.val === '') || (it.type === 'qcm' && !q.sel.size) ? eu('skip') : eu('submit')) : u('check')}</button>`;
  else act = `<button class="btn p" id="nxt">${last ? u('finish') : u('next')} →</button>`;
  app.innerHTML = `<div class="drill">
    <div class="dtop"><div class="crumb" style="margin:0"><button id="dback">← ${u('back')}</button> · <span>${esc(D.opt.title)}</span></div>
      <div class="row">${D.end ? `<span class="timer" id="timer"></span>` : ''}<span class="pct">${D.pos + 1} / ${D.list.length}</span></div></div>
    <div class="bar"><i style="width:${pct(D.res.length / D.list.length)}"></i></div>
    <article class="qc"><div class="qmeta"><span class="tag">${u('types_')[it.type]}</span>${it.source === 'poly' ? `<span class="tag poly">${u('poly')}</span>` : ''}<span>${esc(T(SUBN[d.subject]))} · ${H(it.chapter)}</span><span>· ${u('lv')[it.level]}</span></div>
      ${body}${fb}<p class="src">${esc(d.file)}</p></article>
    <div class="actions">${act}</div></div>`;
  if (D.end) tickTimer();
  if (it.type === 'label') mountLabel();
  if (it.type === 'spot') mountSpot();
  if (it.type === 'mol') LMol.draw($('#molsvg'), it.mol);
  const ff = document.querySelector('.fbfig');
  if (ff){ mountFigs(ff); ff.addEventListener('toggle', () => store.set('l3.fbfig', ff.open)); }
  else if (q.checked && it.see && !S.lessons[d.id]) loadLesson(d).then(() => { if (D.q === q) showDrill(); }).catch(() => {});
  bindDrill();
}
// A match pick is right if it is the pair's own right side, or one worded identically (duplicate labels).
function mOk(it, q, i){ const m = q.match[i]; return m === i || (m >= 0 && T(it.pairs[m].right).trim() === T(it.pairs[i].right).trim()); }
function canCheck(){
  const q = D.q, it = q.it;
  if (it.type === 'qcm') return true;
  if (it.type === 'tf') return q.ans !== null;
  if (it.type === 'order') return q.seq.length === it.steps.length;
  if (it.type === 'calc') return (D.opt.exam && q.val === '') || (q.val !== '' && !Number.isNaN(parseNum(q.val)));
  if (it.type === 'match') return q.match.every(m => m >= 0);
  if (it.type === 'label') return !!q.ks && q.ks.every(k => q.lab[k]);
  if (it.type === 'spot') return !!q.ks && q.ks.every(k => q.tap[k] != null);
  if (it.type === 'mol') return q.pick != null;
  return false;
}
function bindDrill(){
  const q = D.q, it = q.it;
  $('#dback').onclick = () => { D.active = false; clearInterval(D.tick); go(D.opt.back); };
  const cv = $('#cv'); if (cv){ cv.oninput = e => { q.val = e.target.value; const c = $('#chk'); if (c){ c.disabled = !canCheck(); if (D.opt.exam) c.textContent = q.val === '' ? eu('skip') : eu('submit'); } }; cv.onkeydown = e => { if (e.key === 'Enter' && canCheck()) check(); }; if (!q.checked) cv.focus({preventScroll: true}); }
  for (const s of document.querySelectorAll('select[data-m]')) s.onchange = e => { q.match[+e.target.dataset.m] = +e.target.value; $('#chk').disabled = !canCheck(); };
  app.onclick = e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.o != null){ const i = +b.dataset.o; q.sel.has(i) ? q.sel.delete(i) : q.sel.add(i); return showDrill(); }
    if (b.dataset.tf != null){ q.ans = b.dataset.tf === 'true'; return showDrill(); }
    if (b.dataset.add != null){ q.seq.push(+b.dataset.add); return showDrill(); }
    if (b.dataset.rm != null){ q.seq.splice(+b.dataset.rm, 1); return showDrill(); }
    if (b.dataset.mo != null){ q.pick = +b.dataset.mo; return showDrill(); }
    if (b.dataset.st != null){ q.cur = +b.dataset.st; return showDrill(); }
    if (b.dataset.lc != null){
      if (!q.act) return;
      q.lab[q.act] = labKey(q.chips[+b.dataset.lc]);
      // move on to the next empty box (after the current one, wrapping around)
      const i = q.ks.indexOf(q.act), order = [...q.ks.slice(i + 1), ...q.ks.slice(0, i)];
      q.act = order.find(k => !q.lab[k]) || null;
      return showDrill();
    }
    if (b.id === 'flip'){ q.flipped = true; return showDrill(); }
    if (b.dataset.rate != null){ q.ok = b.dataset.rate === '1'; q.checked = true; record(it.id, q.ok); D.res.push({id: it.id, ok: q.ok, type: it.type, ms: Date.now() - q.t0}); return showDrill(); }
    if (b.id === 'chk') return check();
    if (b.id === 'nxt') return next();
  };
}
function check(){
  const q = D.q, it = q.it; let ok = false;
  if (it.type === 'qcm'){ let d = 0; it.options.forEach((o, i) => { if (it.correct.includes(i) !== q.sel.has(i)) d++; }); q.disc = d; ok = d === 0;
    if (D.opt.exam && !q.sel.size){ q.disc = 99; ok = false; } }  // in an exam a blank QCM scores 0, as on the real answer sheet
  else if (it.type === 'tf') ok = q.ans === it.answer;
  else if (it.type === 'order') ok = q.seq.every((si, k) => si === k);
  else if (it.type === 'calc'){ const v = q.val === '' ? NaN : parseNum(q.val), a = it.gen ? q.answer : it.answer, tol = Math.max(it.tol || 0.02, 1e-9); ok = a === 0 ? Math.abs(v) <= tol : Math.abs(v - a) <= tol * Math.abs(a); }
  else if (it.type === 'match') ok = q.match.every((m, i) => mOk(it, q, i));
  else if (it.type === 'mol') ok = q.pick === it.answer;
  else if (it.type === 'label'){ const b = figOf(it); ok = q.ks.every(k => q.lab[k] === labKey(b.labels[k])); }
  else if (it.type === 'spot'){ const b = figOf(it); ok = q.ks.every(k => spotOk(b, q, k)); }
  q.ok = ok; q.checked = true; record(it.id, ok); D.res.push({id: it.id, ok, disc: q.disc, type: it.type, ms: Date.now() - q.t0, vals: q.vals, blank: D.opt.exam && (it.type === 'qcm' ? !q.sel.size : it.type === 'calc' && q.val === '')});
  if (D.opt.exam && (it.type === 'qcm' || it.type === 'calc')) return next();
  showDrill(); const fb = document.querySelector('.fb'); fb && fb.scrollIntoView({block: 'nearest', behavior: 'smooth'});
}
function next(){ if (D.pos >= D.list.length - 1) return showEnd(); D.pos++; newQ(); showDrill(); scrollTo(0, 0); }
function showEnd(){
  S.view = showEnd; clearInterval(D.tick); scrollTo(0, 0);
  const n = D.res.length, ok = D.res.filter(r => r.ok).length, exam = D.opt.exam;
  const pts = exam ? D.res.reduce((a, r) => a + qPts(r), 0) : ok;
  const wrong = D.res.filter(r => !r.ok).map(r => S.byId.get(r.id));
  let extra = '';
  if (exam){
    // every question of the paper counts, answered or not (an unanswered one scores 0)
    const resOf = new Map(D.res.map(r => [r.id, r]));
    const subs = {}, chap = {};
    for (const it of D.list){
      const d = S.cat.docs[it.fi], p = qPts(resOf.get(it.id));
      (subs[d.subject] ||= [0, 0]); subs[d.subject][0] += p; subs[d.subject][1]++;
      const key = d.id + '|' + T(it.chapter); (chap[key] ||= {d, ch: it.chapter, lost: 0, n: 0}); chap[key].lost += 1 - p; chap[key].n++;
    }
    const used = D.res.reduce((a, r) => a + (r.ms || 0), 0) / 1000, avg = n ? used / n : 0, target = D.opt.secs ? D.opt.secs / D.list.length : 0;
    const weak = Object.values(chap).filter(c => c.lost > 0).sort((a, b) => b.lost - a.lost).slice(0, 6);
    const s20 = twenty(pts, D.list.length);
    if (!D.saved){
      D.saved = true;
      const h = store.get('l3.exams.v1', []);
      h.push({t: Date.now(), n: D.list.length, done: n, s20, avg: Math.round(avg), subs});
      store.set('l3.exams.v1', h.slice(-50));
    }
    extra = `<div class="sec" style="text-align:left;margin-top:18px">
      <p class="small">${eu('time')} : ${fmtDur(used)} · ${eu('avg')} : ${fmtL(Math.round(avg), S.lang)} s${target ? ` (${eu('target')} ${fmtL(Math.round(target), S.lang)} s)` : ''}${D.list.length - n + D.res.filter(r => r.blank).length ? ` · ${D.list.length - n + D.res.filter(r => r.blank).length} ${eu('unans')}` : ''}</p>
      <h3 style="margin:14px 0 6px">${eu('bySub')}</h3>
      <div class="tw"><table><thead><tr><th>${eu('subj')}</th><th>${eu('qs')}</th><th>${eu('note')}</th></tr></thead><tbody>${Object.entries(subs).map(([s, [p, k]]) => `<tr><td>${esc(T(SUBN[s]))}</td><td>${k}</td><td><b>${fmtL(twenty(p, k), S.lang)}</b></td></tr>`).join('')}</tbody></table></div>
      ${weak.length ? `<h3 style="margin:16px 0 6px">${eu('weak')}</h3><div class="reslist">${weak.map(c => `<a class="resit" href="#d-${c.d.id}-read"><span class="dot no"></span><span>${H(c.ch)} · ${fmtL(Math.round(c.lost * 10) / 10, S.lang)} ${eu('lost')}<span class="gl">${esc(T(c.d.title))}</span></span></a>`).join('')}</div>` : ''}
      <h3 style="margin:16px 0 6px">${eu('review')}</h3></div>`;
  }
  app.innerHTML = `<div class="drill"><div class="qc end"><p class="muted">${esc(D.opt.title)}</p><div class="big">${exam ? fmtL(twenty(pts, D.list.length), S.lang) + ' / 20' : ok + ' / ' + n}</div>
    <p class="muted">${u('score')} · ${n ? pct(ok / n) : '–'}${exam ? ` · ${n} / ${D.list.length}` : ''}</p>
    <div class="row" style="justify-content:center;margin-top:14px">${wrong.length ? `<button class="btn p" id="redo">${u('redo')} · ${wrong.length}</button>` : ''}<button class="btn" id="eback">${u('back')}</button></div>
    ${extra}
    <div class="reslist">${D.res.map((r, k) => { const it = S.byId.get(r.id); return `<button class="resit" data-k="${k}"><span class="dot ${r.ok ? '' : 'no'}"></span><span>${esc(qText(it, r.vals))}</span></button>`; }).join('')}</div></div></div>`;
  D.active = false;
  const opt = D.opt;
  app.onclick = e => { const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'redo') return startDrill(shuffle(wrong), {title: u('redo'), back: opt.back});
    if (b.id === 'eback') return go(opt.back);
    if (b.dataset.k != null){ const r = D.res[+b.dataset.k]; startDrill([S.byId.get(r.id)], {title: opt.title, back: opt.back}); } };
}
addEventListener('popstate', () => { if (D.active && location.hash !== '#drill'){ D.active = false; clearInterval(D.tick); } });

/* ---------- progress backup (file) ---------- */
function exportProgress(){
  const data = {app: 'laso', v: 1, saved: new Date().toISOString(), prog: S.prog, read: S.read,
    prefs: {lang: S.lang, fr2: S.fr2, theme: store.get('l3.theme', 'auto'), examSubs: store.get('l3.examSubs2', null), scope: store.get('l3.scope', 'prog'), examN: store.get('l3.examN', null), examCols: store.get('l3.examCols', null)}, exams: store.get('l3.exams.v1', [])};
  const url = URL.createObjectURL(new Blob([JSON.stringify(data)], {type: 'application/json'}));
  const a = document.createElement('a'); a.href = url; a.download = `laso-progression-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
}
async function importProgress(file){
  let data; try { data = JSON.parse(await file.text()); } catch (e) { return toast(xu('badFile')); }
  if (!data || data.app !== 'laso' || typeof data.prog !== 'object') return toast(xu('badFile'));
  let n = 0;
  for (const [id, p] of Object.entries(data.prog)){ if (!p || typeof p !== 'object') continue; const cur = S.prog[id]; if (!cur || (p.t || 0) > (cur.t || 0)){ S.prog[id] = p; n++; } }
  for (const [id, r] of Object.entries(data.read || {})) S.read[id] = Object.assign({}, r, S.read[id]);
  if (Array.isArray(data.exams)){ const h = store.get('l3.exams.v1', []), have = new Set(h.map(e => e.t)); store.set('l3.exams.v1', [...h, ...data.exams.filter(e => e && !have.has(e.t))].sort((a, b) => a.t - b.t).slice(-50)); }
  saveProg(); store.set('l3.read.v1', S.read);
  toast(xu('loaded').replace('{n}', n)); if (S.view === showHome) showHome();
}
// ask the browser not to evict our storage (progress lives in localStorage / IndexedDB)
try { navigator.storage?.persist?.(); } catch (e) {}

/* ---------- home: neural-network map of the whole content ---------- */
const MU = {
  fr:{title:"La carte de tes cours",hint:"Chaque neurone est un chapitre, relié à sa matière. Les synapses relient des chapitres de matières différentes qui enseignent les mêmes notions. Rempli = maîtrisé. Zoome (+/−, pincement ou Ctrl + molette) pour lire le nom de chaque chapitre.",
    find:"Trouver une notion sur la carte (ex. : membrane, Kant, ATP)…",found:"chapitres allumés",none:"Aucun chapitre ne parle de ça.",open:"Ouvrir le chapitre",linked:"Relié à",shared:"notions communes",
    lobes:["Sciences fondamentales","Biologie du vivant","Corps humain","Médicament & société"],legNeuron:"chapitre",legHub:"matière",legSyn:"notions partagées",legFill:"rempli = maîtrisé",
    book:"Livre",course:"Cours",tapAgain:"Touche encore pour ouvrir",map:"Carte neuronale du contenu",reset:"Tout afficher",
    zin:"Zoomer",zout:"Dézoomer",zfit:"Voir toute la carte",wheel:"Ctrl + molette (ou pincement) pour zoomer",intro:"Introduction",more:"+ {n} autres chapitres allumés sur la carte"},
  en:{title:"The map of your courses",hint:"Each neuron is a chapter, wired to its subject. Synapses join chapters from different subjects that teach the same concepts. Filled = mastered. Zoom in (+/−, pinch or Ctrl + wheel) to read every chapter's name.",
    find:"Find a concept on the map (e.g. membrane, Kant, ATP)…",found:"chapters lit",none:"No chapter covers that.",open:"Open the chapter",linked:"Linked to",shared:"shared concepts",
    lobes:["Core sciences","Life sciences","Human body","Drugs & society"],legNeuron:"chapter",legHub:"subject",legSyn:"shared concepts",legFill:"filled = mastered",
    book:"Book",course:"Course",tapAgain:"Tap again to open",map:"Neural map of the content",reset:"Show all",
    zin:"Zoom in",zout:"Zoom out",zfit:"Show the whole map",wheel:"Ctrl + wheel (or pinch) to zoom",intro:"Introduction",more:"+ {n} more chapters lit on the map"},
  de:{title:"Die Karte deiner Kurse",hint:"Jedes Neuron ist ein Kapitel, verbunden mit seinem Fach. Synapsen verbinden Kapitel verschiedener Fächer, die dieselben Begriffe lehren. Gefüllt = beherrscht. Zoome hinein (+/−, zwei Finger oder Strg + Mausrad), um jeden Kapitelnamen zu lesen.",
    find:"Einen Begriff auf der Karte finden (z. B. Membran, Kant, ATP)…",found:"Kapitel leuchten",none:"Kein Kapitel behandelt das.",open:"Kapitel öffnen",linked:"Verbunden mit",shared:"gemeinsame Begriffe",
    lobes:["Grundlagenwissenschaften","Biowissenschaften","Menschlicher Körper","Arzneimittel & Gesellschaft"],legNeuron:"Kapitel",legHub:"Fach",legSyn:"gemeinsame Begriffe",legFill:"gefüllt = beherrscht",
    book:"Buch",course:"Kurs",tapAgain:"Nochmal tippen zum Öffnen",map:"Neuronale Karte des Inhalts",reset:"Alles zeigen",
    zin:"Vergrößern",zout:"Verkleinern",zfit:"Ganze Karte zeigen",wheel:"Strg + Mausrad (oder zwei Finger) zum Zoomen",intro:"Einleitung",more:"+ {n} weitere Kapitel leuchten auf der Karte"}
};
const mu = k => (MU[S.lang] || MU.fr)[k];
const XU = {
  fr:{due:"À revoir aujourd'hui",dueD:"Les questions qui reviennent juste avant que tu les oublies",dueNone:"Rien à revoir pour l'instant — reviens demain ou fais une révision mixte.",
    save:"Sauvegarder ma progression",saveD:"Télécharge un fichier avec toutes tes réponses (à garder ou à ouvrir sur un autre appareil).",load:"Restaurer depuis un fichier",
    loaded:"Progression restaurée : {n} questions.",badFile:"Ce fichier n'est pas une sauvegarde LASO.",backup:"Ta progression",backupD:"Elle reste dans ce navigateur. Sauvegarde-la de temps en temps : effacer les données du site ou changer d'appareil la ferait disparaître."},
  en:{due:"Due today",dueD:"Questions brought back just before you would forget them",dueNone:"Nothing due right now — come back tomorrow or do a mixed review.",
    save:"Save my progress",saveD:"Downloads a file with all your answers (keep it, or open it on another device).",load:"Restore from a file",
    loaded:"Progress restored: {n} questions.",badFile:"This file is not a LASO backup.",backup:"Your progress",backupD:"It stays in this browser. Save it now and then: clearing site data or changing device would erase it."},
  de:{due:"Heute fällig",dueD:"Fragen kommen zurück, kurz bevor du sie vergessen würdest",dueNone:"Gerade nichts fällig — komm morgen wieder oder mach eine gemischte Wiederholung.",
    save:"Fortschritt sichern",saveD:"Lädt eine Datei mit all deinen Antworten herunter (aufbewahren oder auf einem anderen Gerät öffnen).",load:"Aus Datei wiederherstellen",
    loaded:"Fortschritt wiederhergestellt: {n} Fragen.",badFile:"Diese Datei ist keine LASO-Sicherung.",backup:"Dein Fortschritt",backupD:"Er bleibt in diesem Browser. Sichere ihn ab und zu: Websitedaten löschen oder Gerätewechsel würde ihn löschen."}
};
const xu = k => (XU[S.lang] || XU.fr)[k];

const NET = {data: null, q: '', sel: null, idx: null};
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function mapHTML(){
  const L = mu('lobes');
  return `<section class="nmap" aria-label="${esc(mu('map'))}">
    <div class="nmap-h"><div><h2>${esc(mu('title'))}</h2><p class="muted">${esc(mu('hint'))}</p></div>
      <form class="nmap-find" id="nmf" role="search"><input type="search" id="nmq" value="${esc(NET.q)}" placeholder="${esc(mu('find'))}" aria-label="${esc(mu('find'))}" autocomplete="off"><span id="nmc" class="small muted" aria-live="polite"></span></form></div>
    <div class="nmap-stage" id="nms"><canvas id="nmcv" role="img" aria-label="${esc(mu('map'))}"></canvas><div class="nmap-labels" id="nml"></div>
      <div class="nmap-zoom" role="group" aria-label="zoom"><button type="button" data-z="in" aria-label="${esc(mu('zin'))}" title="${esc(mu('zin'))}">+</button><button type="button" data-z="out" aria-label="${esc(mu('zout'))}" title="${esc(mu('zout'))}">−</button><button type="button" data-z="fit" aria-label="${esc(mu('zfit'))}" title="${esc(mu('zfit'))}">⤢</button></div>
      <div class="nmap-whint hide" id="nmh">${esc(mu('wheel'))}</div>
      <div class="nmap-tip hide" id="nmt" role="status"></div></div>
    <ol class="nmap-res" id="nmr" aria-live="polite"></ol>
    <div class="nmap-leg">${L.map((l, k) => `<span><i class="lb" style="--c:var(--lobe${k})"></i>${esc(l)}</span>`).join('')}
      <span class="sep"></span><span><i class="nd"></i>${esc(mu('legNeuron'))}</span><span><i class="nd full"></i>${esc(mu('legFill'))}</span><span><i class="nd bk"></i>${esc(mu('book'))}</span><span><i class="syn"></i>${esc(mu('legSyn'))}</span></div>
  </section>`;
}

async function mountMap(){
  const stage = $('#nms'); if (!stage) return;
  if (!NET.data){ try { NET.data = await getJSON('data/netmap.json'); } catch (e) { $('.nmap')?.remove(); return; } }
  if (!$('#nms')) return;  // navigated away while loading
  const M = NET.data, docs = S.cat.docs, cv = $('#nmcv'), lab = $('#nml'), tip = $('#nmt'), res = $('#nmr'), wh0 = $('#nmh');
  const ctx = cv.getContext('2d');
  const font = getComputedStyle(document.body).fontFamily;
  // adjacency + search text (titles, section titles, key points — every language)
  const adj = docs.map(() => []);
  M.links.forEach((l, k) => { adj[l[0]].push(k); adj[l[1]].push(k); });
  const tN = docs.map(d => norm(LS(d.title).join(' '))), sN = docs.map(d => norm((d.sections || []).flatMap(LS).join(' '))),
        kN = docs.map(d => norm([d.file, ...(d.keypoints || []).flatMap(LS)].join(' ')));
  let W = 0, Hh = 0, dpr = 1, portrait = false, wp = [], wh = [], pts = [], hubs = [], hubRects = [], col = [], ink = [0, 0, 0],
      base = null, hover = -1, raf = 0, visible = true, lit = null, hits = [], tipI = -1;
  const V = {z: 1, x: 0, y: 0}, ZMAX = 10; let anim = 0;
  const lobeOf = n => M.subjects[M.nodes[n].s].lobe;
  const P = xy => portrait ? [xy[1], 1 - xy[0]] : xy;
  // resolve theme colours to rgb (custom properties may hold light-dark(), which canvas can't parse)
  const probe = document.createElement('i'); probe.style.display = 'none'; stage.append(probe);
  const rgb = v => { probe.style.color = ''; probe.style.color = v; const m = getComputedStyle(probe).color.match(/[\d.]+/g) || [0, 0, 0]; return m.slice(0, 3).map(Number); };
  function readColors(){ col = [0, 1, 2, 3].map(k => rgb(`var(--lobe${k})`)); NET.bg = rgb('var(--card)'); ink = rgb('var(--ink)'); }
  function layout(){
    const w = stage.clientWidth; portrait = w < 640;
    const asp = portrait ? 1 / M.aspect : M.aspect;
    W = w; Hh = Math.round(Math.min(w / asp, portrait ? 760 : 640));
    dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = W * dpr; cv.height = Hh * dpr; cv.style.height = Hh + 'px'; stage.style.height = Hh + 'px';
    // drawing units: landscape A × 1, portrait (rotated) 1 × A
    const A = M.aspect, wu = portrait ? 1 : A, hu = portrait ? A : 1, pad = portrait ? 22 : 34;
    const s = Math.min((W - 2 * pad) / wu, (Hh - 2 * pad) / hu), ox = (W - s * wu) / 2, oy = (Hh - s * hu) / 2;
    const map = xy => { const [x, y] = P(xy); return [ox + x * s * wu, oy + y * s * hu]; };
    const nmax = Math.max(...docs.map(d => d.n));
    const k = Math.max(.75, Math.min(1.25, W / 1000));
    wp = M.nodes.map(n => { const [x, y] = map(n.xy); return {x, y, r: (3.2 + 4.3 * Math.sqrt(docs[n.i].n / nmax)) * k}; });
    wh = M.subjects.map(h => { const [x, y] = map(h.xy); return {x, y, r: 9 * k}; });
    lab.innerHTML = M.subjects.map(h => `<button data-sub="${h.id}" style="--c:var(--lobe${h.lobe})">${esc(T(SUBN[h.id]))}</button>`).join('');
    V.z = 1; V.x = 0; V.y = 0;
    view();
    if (hits.length) fit(false);
  }
  // ---- view transform (zoom + pan) ----
  function clampV(){
    V.z = Math.max(1, Math.min(ZMAX, V.z));
    if (V.z <= 1.0001){ V.z = 1; V.x = 0; V.y = 0; return; }
    V.x = Math.min(0, Math.max(W - W * V.z, V.x)); V.y = Math.min(0, Math.max(Hh - Hh * V.z, V.y));
  }
  function project(){
    const rs = Math.sqrt(V.z);
    pts = wp.map(p => ({x: p.x * V.z + V.x, y: p.y * V.z + V.y, r: p.r * Math.min(rs, 2.2)}));
    hubs = wh.map(h => ({x: h.x * V.z + V.x, y: h.y * V.z + V.y, r: h.r * Math.min(rs, 1.6)}));
  }
  function placeHubLabels(){
    const bs = [...lab.children];
    const rs = bs.map((el, k) => ({k, w: el.offsetWidth, h: el.offsetHeight, x: hubs[k].x, y: hubs[k].y - el.offsetHeight / 2 - (portrait ? 11 : 15) - (hubs[k].r - wh[k].r),
      out: hubs[k].x < -30 || hubs[k].x > W + 30 || hubs[k].y < -30 || hubs[k].y > Hh + 30}));
    const vis = rs.filter(r => !r.out);
    // nudge subject labels apart so none overlap (small screens)
    for (let it = 0; it < 60; it++){ let moved = false;
      for (const r1 of vis) for (const r2 of vis){ if (r1.k >= r2.k) continue;
        const ox2 = (r1.w + r2.w) / 2 + 4 - Math.abs(r1.x - r2.x), oy2 = (r1.h + r2.h) / 2 + 2 - Math.abs(r1.y - r2.y);
        if (ox2 > 0 && oy2 > 0){ const d = (oy2 / 2 + .5) * (r1.y <= r2.y ? 1 : -1); r1.y -= d; r2.y += d; moved = true; } }
      for (const r of vis){ r.x = Math.max(r.w / 2 + 4, Math.min(W - r.w / 2 - 4, r.x)); r.y = Math.max(r.h / 2 + 2, Math.min(Hh - r.h / 2 - 2, r.y)); }
      if (!moved) break; }
    rs.forEach(r => { const el = bs[r.k]; el.style.display = r.out ? 'none' : ''; el.style.left = r.x + 'px'; el.style.top = r.y + 'px'; });
    hubRects = vis.map(r => ({x: r.x - r.w / 2, y: r.y - r.h / 2, w: r.w, h: r.h}));
  }
  function view(){
    clampV(); project(); placeHubLabels(); drawBase();
    cv.style.touchAction = V.z > 1 ? 'none' : 'pan-y';
    stage.classList.toggle('zoomed', V.z > 1);
    const zb = stage.querySelectorAll('.nmap-zoom button'); zb[0].disabled = V.z >= ZMAX - .01; zb[1].disabled = zb[2].disabled = V.z <= 1;
    if (tipI >= 0) showTip(tipI);
  }
  function zoomAt(f, cx, cy){
    const nz = Math.max(1, Math.min(ZMAX, V.z * f)); if (nz === V.z) return;
    V.x = cx - (cx - V.x) * nz / V.z; V.y = cy - (cy - V.y) * nz / V.z; V.z = nz; view();
  }
  function animateTo(t){
    cancelAnimationFrame(anim);
    const z = Math.max(1, Math.min(ZMAX, t.z)), tg = {z, x: t.x, y: t.y};
    // clamp the target the same way the view will be clamped
    if (z <= 1){ tg.x = 0; tg.y = 0; } else { tg.x = Math.min(0, Math.max(W - W * z, tg.x)); tg.y = Math.min(0, Math.max(Hh - Hh * z, tg.y)); }
    if (reduceMotion()){ Object.assign(V, tg); return view(); }
    const s0 = {...V}, t0 = performance.now(), dur = 450;
    const step = now => { const u2 = Math.min(1, (now - t0) / dur), e = u2 < .5 ? 2 * u2 * u2 : 1 - Math.pow(-2 * u2 + 2, 2) / 2;
      // interpolate zoom geometrically so the motion feels even
      V.z = s0.z * Math.pow(tg.z / s0.z, e); V.x = s0.x + (tg.x - s0.x) * e; V.y = s0.y + (tg.y - s0.y) * e; view();
      if (u2 < 1 && cv.isConnected) anim = requestAnimationFrame(step); };
    anim = requestAnimationFrame(step);
  }
  const centerOn = (i, z) => animateTo({z, x: W / 2 - wp[i].x * z, y: Hh / 2 - wp[i].y * z});
  function fit(animated = true){
    const set = hits.length ? hits : (lit ? [...lit] : []);
    if (!set.length) return animated ? animateTo({z: 1, x: 0, y: 0}) : null;
    if (set.length === 1) return centerOn(set[0], 4);
    let x1 = 1e9, y1 = 1e9, x2 = -1e9, y2 = -1e9;
    set.forEach(i => { x1 = Math.min(x1, wp[i].x); y1 = Math.min(y1, wp[i].y); x2 = Math.max(x2, wp[i].x); y2 = Math.max(y2, wp[i].y); });
    const pad = 70, z = Math.max(1, Math.min(4.5, Math.min(W / (x2 - x1 + 2 * pad), Hh / (y2 - y1 + 2 * pad))));
    const t = {z, x: W / 2 - (x1 + x2) / 2 * z, y: Hh / 2 - (y1 + y2) / 2 * z};
    if (animated) animateTo(t); else { Object.assign(V, t); view(); }
  }
  // gentle curve: control point pushed sideways, side fixed per edge so the drawing is stable
  const bend = (a, b, f, sgn) => { const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, dx = b.x - a.x, dy = b.y - a.y; return [mx - dy * f * sgn, my + dx * f * sgn]; };
  const alpha = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, Math.min(1, a)).toFixed(3)})`;
  const short = (s, n) => s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s;
  function drawBase(){
    base = document.createElement('canvas'); base.width = cv.width; base.height = cv.height;
    const g = base.getContext('2d'); g.scale(dpr, dpr); g.lineCap = 'round';
    const focus = hover >= 0 ? new Set([hover, ...adj[hover].flatMap(k => [M.links[k][0], M.links[k][1]])]) : null;
    const on = n => (!lit || lit.has(n)) && (!focus || focus.has(n));
    const dim = lit || focus;
    // dendrites: hub → neuron
    M.nodes.forEach((n, i) => { const h = hubs[n.s], p = pts[i], c = col[lobeOf(i)];
      const [cx, cy] = bend(h, p, .18, i % 2 ? 1 : -1);
      g.strokeStyle = alpha(c, on(i) ? .38 : .07); g.lineWidth = on(i) && dim ? 1.1 : .8;
      g.beginPath(); g.moveTo(h.x, h.y); g.quadraticCurveTo(cx, cy, p.x, p.y); g.stroke(); });
    // synapses
    M.links.forEach((l, k) => { const a = pts[l[0]], b = pts[l[1]];
      const act = on(l[0]) && on(l[1]) && (!focus || l[0] === hover || l[1] === hover);
      const grad = g.createLinearGradient(a.x, a.y, b.x, b.y);
      const aa = act ? (dim ? .75 : .16 + l[2] * .35) : .04;
      grad.addColorStop(0, alpha(col[lobeOf(l[0])], aa)); grad.addColorStop(1, alpha(col[lobeOf(l[1])], aa));
      g.strokeStyle = grad; g.lineWidth = (act && dim ? 1.3 : .55) + l[2] * 1.2;
      const [cx, cy] = bend(a, b, .12, k % 2 ? 1 : -1);
      g.beginPath(); g.moveTo(a.x, a.y); g.quadraticCurveTo(cx, cy, b.x, b.y); g.stroke(); });
    // hubs (somas)
    hubs.forEach((h, k) => { const c = col[M.subjects[k].lobe];
      const rg = g.createRadialGradient(h.x, h.y, 0, h.x, h.y, h.r * 3.2); rg.addColorStop(0, alpha(c, .32)); rg.addColorStop(1, alpha(c, 0));
      g.fillStyle = rg; g.beginPath(); g.arc(h.x, h.y, h.r * 3.2, 0, 7); g.fill();
      g.fillStyle = alpha(c, 1); g.beginPath(); g.arc(h.x, h.y, h.r, 0, 7); g.fill();
      g.fillStyle = alpha(NET.bg, 1); g.beginPath(); g.arc(h.x, h.y, h.r * .42, 0, 7); g.fill(); });
    // neurons: ring + pie filled by mastery (like the answer-sheet bubbles)
    M.nodes.forEach((n, i) => { const p = pts[i], c = col[lobeOf(i)], d = docs[n.i], m = docMastery(d), o = on(i);
      g.globalAlpha = o ? 1 : .22;
      if (o && dim){ const rg = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3); rg.addColorStop(0, alpha(c, .45)); rg.addColorStop(1, alpha(c, 0)); g.fillStyle = rg; g.beginPath(); g.arc(p.x, p.y, p.r * 3, 0, 7); g.fill(); }
      g.fillStyle = alpha(NET.bg, 1); g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill();
      g.fillStyle = alpha(c, .16); g.fill();
      if (m > 0){ g.fillStyle = alpha(c, 1); g.beginPath(); g.moveTo(p.x, p.y); g.arc(p.x, p.y, p.r, -Math.PI / 2, -Math.PI / 2 + m * 2 * Math.PI); g.closePath(); g.fill(); }
      g.strokeStyle = alpha(c, 1); g.lineWidth = i === hover ? 2.6 : 1.5; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.stroke();
      if (isBook(d)){ g.fillStyle = alpha(c, 1); g.beginPath(); g.arc(p.x, p.y, Math.max(1.1, p.r * .22), 0, 7); g.fill(); }
      g.globalAlpha = 1; });
    // search results: a target ring around every match
    if (lit) lit.forEach(i => { const p = pts[i], c = col[lobeOf(i)];
      g.strokeStyle = alpha(c, .9); g.lineWidth = 1.6; g.beginPath(); g.arc(p.x, p.y, p.r + 4, 0, 7); g.stroke(); });
    neuronLabels(g, on, focus);
    // numbered markers matching the result list
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 10.5px ${font}`;
    hits.forEach((i, k) => { const p = pts[i], c = col[lobeOf(i)], bx = p.x - p.r * .75 - 7, by = p.y - p.r * .75 - 7;
      g.fillStyle = alpha(c, 1); g.beginPath(); g.arc(bx, by, 8, 0, 7); g.fill();
      g.strokeStyle = alpha(NET.bg, 1); g.lineWidth = 1.5; g.stroke();
      g.fillStyle = alpha(NET.bg, 1); g.fillText(String(k + 1), bx, by + .5); });
    paint(performance.now());
  }
  // chapter names next to the dots: when zoomed in, for search results and around the hovered chapter
  function neuronLabels(g, on, focus){
    const want = new Map();
    const add = (i, pr) => { if (!want.has(i)) want.set(i, pr); };
    if (hover >= 0){ add(hover, 0); if (focus && V.z >= 1.3) focus.forEach(i => add(i, 1)); }
    hits.forEach(i => add(i, 2));
    if (lit && lit.size <= 40) lit.forEach(i => add(i, 3));
    if (V.z >= 1.6) pts.forEach((p, i) => { if (p.x > -20 && p.x < W + 20 && p.y > -20 && p.y < Hh + 20 && on(i)) add(i, 4); });
    if (!want.size) return;
    const order = [...want].sort((a, b) => a[1] - b[1] || pts[b[0]].r - pts[a[0]].r);
    const fs = V.z >= 3 ? 12.5 : 11.5, maxc = V.z >= 4 ? 64 : V.z >= 2.4 ? 40 : 28, lh = fs + 5;
    g.font = `600 ${fs}px ${font}`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    const placed = [...hubRects, {x: W - 58, y: Hh - 146, w: 58, h: 146}];
    const free = r => r.x >= 2 && r.y >= 2 && r.x + r.w <= W - 2 && r.y + r.h <= Hh - 2 &&
      !placed.some(q => r.x < q.x + q.w && q.x < r.x + r.w && r.y < q.y + q.h && q.y < r.y + r.h) &&
      !pts.some((p, j) => on(j) && Math.abs(p.x - (r.x + r.w / 2)) < r.w / 2 + p.r - 1 && Math.abs(p.y - (r.y + r.h / 2)) < r.h / 2 + p.r - 1);
    for (const [i, pr] of order){
      const p = pts[i], s = short(T(docs[M.nodes[i].i].title), maxc), w = g.measureText(s).width + 6;
      const cand = [{x: p.x + p.r + 5, y: p.y - lh / 2}, {x: p.x - p.r - 5 - w, y: p.y - lh / 2}, {x: p.x - w / 2, y: p.y - p.r - 4 - lh}, {x: p.x - w / 2, y: p.y + p.r + 4}]
        .map(c => ({...c, w, h: lh}));
      let r = cand.find(free);
      if (!r){ if (pr > 0) continue; r = cand[0]; r.x = Math.max(2, Math.min(W - w - 2, r.x)); }
      placed.push(r);
      const strong = pr <= 3;
      g.lineWidth = 3.5; g.strokeStyle = alpha(NET.bg, .95); g.strokeText(s, r.x + 3, r.y + lh / 2);
      g.fillStyle = strong ? alpha(col[lobeOf(i)], 1) : alpha(ink, .82); g.fillText(s, r.x + 3, r.y + lh / 2);
    }
  }
  // travelling signals along synapses
  const pulses = [];
  function spawn(now){
    const pool = hover >= 0 ? adj[hover] : (lit ? M.links.map((l, k) => k).filter(k => lit.has(M.links[k][0]) && lit.has(M.links[k][1])) : null);
    const k = pool ? pool[Math.floor(Math.random() * pool.length)] : Math.floor(Math.random() * M.links.length);
    if (k == null || !M.links[k]) return;
    const l = M.links[k], fwd = hover >= 0 ? l[0] === hover : Math.random() < .5;
    pulses.push({k, t0: now, dur: 900 + Math.random() * 900, fwd});
  }
  function paint(now){
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
    if (base) ctx.drawImage(base, 0, 0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (let j = pulses.length - 1; j >= 0; j--){
      const q = pulses[j], t = (now - q.t0) / q.dur; if (t >= 1){ pulses.splice(j, 1); continue; }
      const l = M.links[q.k], a = pts[q.fwd ? l[0] : l[1]], b = pts[q.fwd ? l[1] : l[0]];
      const [cx, cy] = bend(pts[l[0]], pts[l[1]], .12, q.k % 2 ? 1 : -1), u2 = 1 - t;
      const x = u2 * u2 * a.x + 2 * u2 * t * cx + t * t * b.x, y = u2 * u2 * a.y + 2 * u2 * t * cy + t * t * b.y;
      const c = col[lobeOf(q.fwd ? l[1] : l[0])], fade = Math.sin(Math.PI * t);
      const rg = ctx.createRadialGradient(x, y, 0, x, y, 7); rg.addColorStop(0, alpha(c, .9 * fade)); rg.addColorStop(1, alpha(c, 0));
      ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(x, y, 7, 0, 7); ctx.fill();
      ctx.fillStyle = alpha(NET.bg, fade); ctx.beginPath(); ctx.arc(x, y, 1.4, 0, 7); ctx.fill();
    }
  }
  let last = 0;
  function frame(now){
    raf = 0; if (!cv.isConnected) return stop();
    if (visible && !document.hidden){
      const want = hover >= 0 ? 6 : (lit ? 10 : 16);
      if (now - last > 120 && pulses.length < want){ spawn(now); last = now; }
      paint(now);
    }
    raf = requestAnimationFrame(frame);
  }
  function start(){ if (!raf && !reduceMotion()) raf = requestAnimationFrame(frame); }
  function stop(){ if (raf) cancelAnimationFrame(raf); raf = 0; cancelAnimationFrame(anim); ro.disconnect(); io.disconnect(); mo.disconnect(); }
  // hit testing + tooltip
  const at = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  function hit(e){ const [x, y] = at(e); let best = -1, bd = 1e9;
    pts.forEach((p, i) => { const d = Math.hypot(p.x - x, p.y - y); if (d < p.r + (e.pointerType === 'touch' ? 12 : 6) && d < bd){ bd = d; best = i; } }); return best; }
  function showTip(i){
    tipI = i;
    if (i < 0 || pts[i].x < 0 || pts[i].x > W || pts[i].y < 0 || pts[i].y > Hh){ tip.classList.add('hide'); return; }
    const d = docs[M.nodes[i].i], p = pts[i], m = docMastery(d);
    const nb = adj[i].map(k => M.links[k]).sort((a, b) => b[2] - a[2]).slice(0, 3)
      .map(l => { const o = l[0] === i ? l[1] : l[0]; return `<li><span style="--c:var(--lobe${lobeOf(o)})"></span>${esc(T(docs[M.nodes[o].i].title))}${l[3]?.length ? ` <em>${esc(l[3].join(', '))}</em>` : ''}</li>`; }).join('');
    tip.innerHTML = `<div class="k" style="--c:var(--lobe${lobeOf(i)})">${esc(T(SUBN[d.subject]))} · ${esc(isBook(d) ? mu('book') : mu('course'))}</div>
      <b>${esc(T(d.title))}</b><div class="m">${d.n} ${esc(u('items'))} · ${esc(u('mastery'))} ${pct(m)}${d.nErr ? ` · ⚠ ${d.nErr}` : ''}</div>
      ${nb ? `<div class="m">${esc(mu('linked'))} :</div><ul>${nb}</ul>` : ''}
      <button class="btn p" data-open="${d.id}">${esc(mu('open'))} →</button>`;
    tip.classList.remove('hide');
    const tw = tip.offsetWidth, th = tip.offsetHeight;
    let x = p.x + 14, y = p.y + 14; if (x + tw > W - 6) x = p.x - tw - 14; if (x < 6) x = 6; if (y + th > Hh - 6) y = Math.max(6, p.y - th - 14);
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
  }
  function setHover(i){ if (i === hover) return; hover = i; pulses.length = 0; drawBase(); cv.style.cursor = i >= 0 ? 'pointer' : (V.z > 1 ? 'grab' : 'default'); }
  // pointer: hover, tap, drag to pan, pinch to zoom
  const ptr = new Map(); let drag = null, pinch = null, moved = false;
  cv.addEventListener('pointerdown', e => {
    ptr.set(e.pointerId, {x: e.clientX, y: e.clientY}); moved = false;
    if (ptr.size === 2){ const [a, b] = [...ptr.values()]; pinch = {d: Math.hypot(a.x - b.x, a.y - b.y) || 1, z: V.z}; drag = null; }
    else if (ptr.size === 1) drag = {x: e.clientX, y: e.clientY, vx: V.x, vy: V.y};
    try { cv.setPointerCapture(e.pointerId); } catch (er) {}
  });
  cv.addEventListener('pointermove', e => {
    if (ptr.has(e.pointerId)) ptr.set(e.pointerId, {x: e.clientX, y: e.clientY});
    if (pinch && ptr.size === 2){
      const [a, b] = [...ptr.values()], r = cv.getBoundingClientRect(), d = Math.hypot(a.x - b.x, a.y - b.y);
      zoomAt(pinch.z * d / pinch.d / V.z, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top); moved = true; return;
    }
    if (drag && V.z > 1){
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (moved || Math.hypot(dx, dy) > 5){ moved = true; cancelAnimationFrame(anim); V.x = drag.vx + dx; V.y = drag.vy + dy; cv.style.cursor = 'grabbing'; view(); return; }
    }
    if (e.pointerType === 'touch' || drag) return;
    const i = hit(e); setHover(i); showTip(i);
  });
  const up = e => { ptr.delete(e.pointerId); if (ptr.size < 2) pinch = null; if (!ptr.size){ drag = null; if (V.z > 1 && hover < 0) cv.style.cursor = 'grab'; } };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('pointerleave', e => { if (e.pointerType === 'touch' || drag) return; setHover(-1); showTip(-1); });
  cv.addEventListener('click', e => { if (moved){ moved = false; return; } const i = hit(e);
    if (e.pointerType === 'mouse' || e.pointerType === 'pen'){ if (i >= 0) go('d-' + docs[M.nodes[i].i].id); return; }
    if (i >= 0 && i === NET.sel) return go('d-' + docs[M.nodes[i].i].id);
    NET.sel = i; setHover(i); showTip(i); });
  cv.addEventListener('dblclick', e => { if (hit(e) >= 0) return; const [x, y] = at(e); cancelAnimationFrame(anim); zoomAt(2, x, y); });
  // wheel: Ctrl/⌘ + wheel (or a trackpad pinch) zooms; once zoomed in, the plain wheel zooms too
  let hintT = 0;
  cv.addEventListener('wheel', e => {
    if (!(e.ctrlKey || e.metaKey || V.z > 1)){ wh0.classList.remove('hide'); clearTimeout(hintT); hintT = setTimeout(() => wh0.classList.add('hide'), 1300); return; }
    e.preventDefault(); cancelAnimationFrame(anim);
    const [x, y] = at(e), dz = e.deltaY * (e.deltaMode ? 33 : 1) * (e.ctrlKey ? .01 : .0022); zoomAt(Math.exp(-Math.max(-.35, Math.min(.35, dz))), x, y);
  }, {passive: false});
  stage.querySelector('.nmap-zoom').addEventListener('click', e => { const b = e.target.closest('[data-z]'); if (!b) return;
    const z = b.dataset.z;
    if (z === 'fit') return animateTo({z: 1, x: 0, y: 0});
    const f = z === 'in' ? 1.8 : 1 / 1.8, nz = Math.max(1, Math.min(ZMAX, V.z * f));
    animateTo({z: nz, x: W / 2 - (W / 2 - V.x) * nz / V.z, y: Hh / 2 - (Hh / 2 - V.y) * nz / V.z}); });
  tip.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) go('d-' + b.dataset.open); });
  lab.addEventListener('pointerover', e => { const b = e.target.closest('[data-sub]'); if (!b) return; const k = M.subjects.findIndex(h => h.id === b.dataset.sub); lit = new Set(M.nodes.map((n, i) => n.s === k ? i : -1).filter(i => i >= 0)); drawBase(); });
  lab.addEventListener('pointerout', e => { if (!e.target.closest('[data-sub]')) return; lit = NET.q.trim() ? litQ : null; drawBase(); });
  // ---- concept search: light the chapters, number them, zoom onto them, say where in each chapter ----
  let litQ = null, findT = 0, token = 0;
  const words = () => norm(NET.q.trim()).split(/[^\p{L}\p{N}]+/u).filter(w => w.length > 1);
  async function loadIdx(){
    if (NET.idx?.lang === S.lang || NET.idxLoading === S.lang) return;
    NET.idxLoading = S.lang;
    try { const a = await getJSON(`data/mapterms-${S.lang}.json`); NET.idx = {lang: S.lang, a: a.map(s => ' ' + s)}; } catch (e) {}
    NET.idxLoading = null;
    if (cv.isConnected && words().length) applyFind();
  }
  function search(ws){
    const idx = NET.idx?.lang === S.lang ? NET.idx.a : null, out = [];
    M.nodes.forEach((n, i) => { const di = n.i; let sc = 0;
      for (const w of ws){
        const s = tN[di].includes(w) ? 8 : sN[di].includes(w) ? 4 : kN[di].includes(w) ? 3 : idx && idx[di]?.includes(' ' + w) ? 1 : 0;
        if (!s) return; sc += s; }
      out.push([i, sc + docs[di].n / 1000]); });
    return out.sort((a, b) => b[1] - a[1]).map(x => x[0]);
  }
  function applyFind(){
    const ws = words(), c = $('#nmc'); clearTimeout(findT);
    if (!ws.length){ litQ = lit = null; hits = []; NET.sel = null; res.innerHTML = ''; if (c) c.textContent = ''; pulses.length = 0; drawBase(); if (V.z > 1) animateTo({z: 1, x: 0, y: 0}); return; }
    loadIdx();
    const found = search(ws);
    litQ = lit = new Set(found); hits = found.slice(0, 9);
    if (c) c.textContent = found.length ? `${found.length} ${mu('found')}` : mu('none');
    pulses.length = 0; showTip(-1); drawBase();
    renderResults(ws, found);
    findT = setTimeout(() => fit(true), 260);
  }
  function renderResults(ws, found){
    const my = ++token;
    res.innerHTML = hits.map((i, k) => { const d = docs[M.nodes[i].i];
      return `<li style="--c:var(--lobe${lobeOf(i)})"><button type="button" class="nmr-f" data-f="${i}"><span class="n">${k + 1}</span><span class="t"><b>${esc(T(d.title))}</b><span class="s">${esc(T(SUBN[d.subject]))}</span><span class="w" data-w="${i}"></span></span></button><a class="nmr-o" href="#d-${d.id}" data-o="${i}" aria-label="${esc(mu('open'))}">→</a></li>`; }).join('')
      + (found.length > hits.length ? `<li class="more">${esc(mu('more').replace('{n}', found.length - hits.length))}</li>` : '');
    // where exactly: the section of each chapter that mentions the words, with a short excerpt
    hits.forEach(async i => { const d = docs[M.nodes[i].i];
      let L; try { L = await loadLesson(d); } catch (e) { return; }
      if (my !== token || !L) return;
      const where = locate(L, ws), el = res.querySelector(`[data-w="${i}"]`), a = res.querySelector(`[data-o="${i}"]`);
      if (!where || !el) return;
      el.innerHTML = `${where.j >= 0 ? `§ ${where.j + 1}. ${esc(T(L.sections[where.j].title))}` : esc(where.j === -2 ? u('summary') : mu('intro'))}${where.snip ? ` — <q>${where.snip}</q>` : ''}`;
      if (a && where.j >= 0) a.href = `#d-${d.id}-read-${where.j}`;
    });
  }
  const strs = (o, out = []) => { if (!o) return out;
    if (Array.isArray(o)) o.forEach(v => strs(v, out));
    else if (typeof o === 'object'){ if (typeof o.fr === 'string' && !Array.isArray(o)) out.push(T(o)); else for (const [k, v] of Object.entries(o)) if (k !== 'svg') strs(v, out); }
    return out; };
  function locate(L, ws){
    const parts = [{j: -1, t: [T(L.title), T(L.intro), ...(L.simple||[]).map(T)].join(' · ')}, ...L.sections.map((s, j) => ({j, t: strs(s).join(' · '), b: strs(s.blocks).join(' · ')})), {j: -2, t: strs(L.summary).join(' · ')}];
    let best = null, bs = 0;
    for (const p of parts){ const n = norm(p.t), hd = p.j >= 0 ? norm(T(L.sections[p.j].title)) : '';
      // all words present first; then a section whose heading names them; then the one that mentions them most
      const sc = ws.filter(w => n.includes(w)).length * 100 + ws.filter(w => hd.includes(w)).length * 20 + Math.min(15, ws.reduce((a, w) => a + n.split(w).length - 1, 0)) + (p.j >= 0 ? 1 : 0);
      if (sc > bs){ bs = sc; best = {...p, n}; } }
    if (!best || bs < 100) return null;
    // excerpt around the first word found (norm keeps the string length for precomposed text)
    // excerpt from the section body rather than its heading, when the body has the word
    if (best.b){ const nb = norm(best.b); if (ws.some(w => nb.includes(w))){ best.t = best.b; best.n = nb; } }
    const w0 = ws.find(w => best.n.includes(w)), at0 = best.n.indexOf(w0);
    let a = Math.max(0, at0 - 55), b = Math.min(best.t.length, at0 + w0.length + 75);
    const piece = best.t.lastIndexOf(' · ', at0);  // start at the beginning of the text piece when it is close
    if (piece >= 0 && piece + 3 > a) a = piece + 3;
    else if (a > 0){ const sp = best.t.indexOf(' ', a); if (sp > 0 && sp < at0) a = sp + 1; }
    if (b < best.t.length){ const sp = best.t.lastIndexOf(' ', b); if (sp > at0 + w0.length) b = sp; }
    const raw = best.t.slice(a, b), nr = norm(raw);
    if (nr.length !== raw.length) return {j: best.j, snip: (a > 0 ? '…' : '') + esc(raw) + (b < best.t.length ? '…' : '')};
    const marks = []; ws.forEach(w => { let k = nr.indexOf(w); while (k >= 0){ marks.push([k, k + w.length]); k = nr.indexOf(w, k + w.length); } });
    marks.sort((x, y) => x[0] - y[0]);
    let html = '', pos = 0; for (const [s, e] of marks){ if (s < pos) continue; html += esc(raw.slice(pos, s)) + '<mark>' + esc(raw.slice(s, e)) + '</mark>'; pos = e; }
    html += esc(raw.slice(pos));
    return {j: best.j, snip: (a > 0 && best.t.slice(a - 3, a) !== ' · ' ? '…' : '') + html + (b < best.t.length ? '…' : '')};
  }
  res.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; const i = +b.dataset.f;
    NET.sel = i; hover = i; { const z = Math.max(V.z, 4); animateTo({z, x: W / 2 - wp[i].x * z, y: (W < 640 ? .2 : .5) * Hh - wp[i].y * z}); } setTimeout(() => { if (cv.isConnected){ drawBase(); showTip(i); } }, reduceMotion() ? 0 : 470);
    stage.scrollIntoView({block: 'nearest', behavior: reduceMotion() ? 'auto' : 'smooth'}); });
  $('#nmq').addEventListener('input', e => { NET.q = e.target.value; applyFind(); });
  $('#nmf').addEventListener('submit', e => { e.preventDefault(); if (hits.length === 1) go('d-' + docs[M.nodes[hits[0]].i].id); else if (hits.length) res.querySelector('[data-f]')?.click(); });
  // keep sharp on resize, follow theme changes, pause off-screen
  const ro = new ResizeObserver(() => { if (!cv.isConnected) return stop(); if (stage.clientWidth !== W) layout(); });
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; });
  const mo = new MutationObserver(() => { if (!cv.isConnected) return stop(); readColors(); drawBase(); });
  ro.observe(stage); io.observe(stage); mo.observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (cv.isConnected){ readColors(); drawBase(); } });
  readColors(); layout(); if (NET.q.trim()) applyFind(); start();
}

/* ---------- boot + offline ---------- */
paintChrome();
loadCatalog().then(() => { route(); }).catch(err => { app.innerHTML = `<p class="muted">Error loading data: ${esc(err.message)}</p>`; });
if ('serviceWorker' in navigator && location.protocol !== 'file:'){
  navigator.serviceWorker.register('sw.js').then(reg => {
    reg.addEventListener('updatefound', () => { const w = reg.installing; w && w.addEventListener('statechange', () => {
      if (w.state === 'installed'){ if (navigator.serviceWorker.controller) { const t = document.createElement('button'); t.className = 'toast'; t.textContent = u('update'); t.onclick = () => location.reload(); document.body.append(t); } else toast(u('ready')); } }); });
  }).catch(() => {});
}
}
