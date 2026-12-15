#!/usr/bin/env python3
"""Stage sliders: mitosis, meiosis and the first four weeks of development (block {"t": "stages", "set": …}).

    python3 tools/stages_spec.py     # writes content/stages.json and inserts the blocks (idempotent)

Texts live here; the drawings are in assets/stages.js (one function per stage id). The build attaches the set to each
block and generates picture questions ("which stage is this?", "put the pictures in order") in the chapter of the
first placement of each set (see QUIZ).
"""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
L = lambda fr, en, de: {"fr": fr, "en": en, "de": de}

CHR = L("Chromosomes / cellule", "Chromosomes / cell", "Chromosomen / Zelle")
CTD = L("Chromatides / chromosome", "Chromatids / chromosome", "Chromatiden / Chromosom")
DNA = L("ADN / cellule", "DNA / cell", "DNA / Zelle")
CELLS = L("Cellules", "Cells", "Zellen")


def rows(c, t, q, n=None):
    r = [[CHR, c], [CTD, t], [DNA, q]]
    if n: r.insert(0, [CELLS, n])
    return r


SETS = {
"mitosis": {
    "title": L("Les phases de la mitose", "The phases of mitosis", "Die Phasen der Mitose"),
    "note": L("Cellule à 2n = 4 (2 paires d’homologues ; bleu = origine paternelle, rose = maternelle). Q = quantité d’ADN d’un lot haploïde à une chromatide.",
              "Cell with 2n = 4 (2 pairs of homologues; blue = from the father, pink = from the mother). Q = DNA in one haploid set of one-chromatid chromosomes.",
              "Zelle mit 2n = 4 (2 homologe Paare; blau = väterlich, rosa = mütterlich). Q = DNA-Menge eines haploiden Satzes aus Ein-Chromatid-Chromosomen."),
    "stages": [
        {"id": "g2", "t": L("Interphase (G2)", "Interphase (G2)", "Interphase (G2)"),
         "s": L("L’ADN est déjà répliqué mais la chromatine reste décondensée ; le nucléole est visible et les deux centrosomes sont côte à côte.",
                "DNA is already replicated but chromatin is still decondensed; the nucleolus is visible and the two centrosomes lie side by side.",
                "Die DNA ist schon repliziert, das Chromatin aber noch dekondensiert; der Nukleolus ist sichtbar, die beiden Zentrosomen liegen nebeneinander."),
         "r": rows("2n = 4", "2", "4Q")},
        {"id": "pro", "t": L("Prophase", "Prophase", "Prophase"),
         "s": L("Les chromosomes se condensent et deviennent visibles (deux chromatides sœurs) ; le nucléole disparaît ; les centrosomes se séparent et le fuseau commence à se former.",
                "Chromosomes condense and become visible (two sister chromatids); the nucleolus disappears; the centrosomes move apart and the spindle starts to form.",
                "Die Chromosomen kondensieren und werden sichtbar (zwei Schwesterchromatiden); der Nukleolus verschwindet; die Zentrosomen trennen sich, die Spindel beginnt sich zu bilden."),
         "r": rows("2n = 4", "2", "4Q")},
        {"id": "prom", "t": L("Prométaphase", "Prometaphase", "Prometaphase"),
         "s": L("L’enveloppe nucléaire se rompt ; les microtubules du fuseau capturent les chromosomes par leurs kinétochores.",
                "The nuclear envelope breaks down; spindle microtubules capture the chromosomes by their kinetochores.",
                "Die Kernhülle zerfällt; Spindelmikrotubuli fangen die Chromosomen an ihren Kinetochoren ein."),
         "r": rows("2n = 4", "2", "4Q")},
        {"id": "meta", "t": L("Métaphase", "Metaphase", "Metaphase"),
         "s": L("Condensation maximale : chaque chromosome, attaché aux deux pôles, s’aligne sur la plaque équatoriale. C’est le moment du caryotype.",
                "Maximal condensation: each chromosome, attached to both poles, lines up on the equatorial plate. This is when a karyotype is made.",
                "Maximale Kondensation: Jedes Chromosom, an beide Pole gebunden, ordnet sich in der Äquatorialplatte an. Jetzt wird ein Karyogramm erstellt."),
         "r": rows("2n = 4", "2", "4Q")},
        {"id": "ana", "t": L("Anaphase", "Anaphase", "Anaphase"),
         "s": L("La cohésine est coupée : les chromatides sœurs se séparent et migrent vers les pôles opposés ; chaque pôle reçoit un jeu complet.",
                "Cohesin is cleaved: sister chromatids separate and move to opposite poles; each pole receives a complete set.",
                "Kohäsin wird gespalten: Die Schwesterchromatiden trennen sich und wandern zu den Polen; jeder Pol erhält einen vollständigen Satz."),
         "r": rows(L("2 × 2n (8 au total)", "2 × 2n (8 in all)", "2 × 2n (insgesamt 8)"), "1", "4Q")},
        {"id": "telo", "t": L("Télophase", "Telophase", "Telophase"),
         "s": L("Les chromosomes arrivés aux pôles se décondensent ; deux enveloppes nucléaires se reforment ; l’anneau contractile se met en place.",
                "Chromosomes at the poles decondense; two nuclear envelopes re-form; the contractile ring assembles.",
                "Die Chromosomen an den Polen dekondensieren; zwei Kernhüllen bilden sich neu; der kontraktile Ring entsteht."),
         "r": rows(L("2n par noyau", "2n per nucleus", "2n pro Kern"), "1", "4Q")},
        {"id": "cyto", "t": L("Cytodiérèse", "Cytokinesis", "Zytokinese"),
         "s": L("L’anneau d’actine-myosine étrangle le cytoplasme : deux cellules filles identiques, diploïdes, en G1.",
                "The actin–myosin ring pinches the cytoplasm: two identical diploid daughter cells, in G1.",
                "Der Aktin-Myosin-Ring schnürt das Zytoplasma ein: zwei identische diploide Tochterzellen in G1."),
         "r": rows("2n = 4", "1", "2Q", n="2")},
    ]},
"meiosis": {
    "title": L("Les étapes de la méiose", "The stages of meiosis", "Die Stadien der Meiose"),
    "note": L("Cellule à 2n = 4 (bleu = paternel, rose = maternel). Les segments échangés au crossing-over gardent leur couleur d’origine. Q = quantité d’ADN d’un lot haploïde à une chromatide.",
              "Cell with 2n = 4 (blue = paternal, pink = maternal). Segments exchanged by crossing-over keep their original colour. Q = DNA in one haploid set of one-chromatid chromosomes.",
              "Zelle mit 2n = 4 (blau = väterlich, rosa = mütterlich). Beim Crossing-over ausgetauschte Abschnitte behalten ihre Farbe. Q = DNA-Menge eines haploiden Satzes aus Ein-Chromatid-Chromosomen."),
    "stages": [
        {"id": "g2", "t": L("Interphase (G2)", "Interphase (G2)", "Interphase (G2)"),
         "s": L("Après la phase S : 2n chromosomes à deux chromatides, encore décondensés.", "After S phase: 2n chromosomes with two chromatids, still decondensed.", "Nach der S-Phase: 2n Chromosomen mit zwei Chromatiden, noch dekondensiert."),
         "r": rows("2n = 4", "2", "4Q")},
        {"id": "pro1", "t": L("Prophase I (pachytène)", "Prophase I (pachytene)", "Prophase I (Pachytän)"),
         "s": L("Les homologues s’apparient sur toute leur longueur : bivalents (tétrades, 4 chromatides). Le crossing-over échange des segments entre chromatides paternelle et maternelle ; les chiasmas les relient.",
                "Homologues pair along their whole length: bivalents (tetrads, 4 chromatids). Crossing-over swaps segments between paternal and maternal chromatids; chiasmata hold them together.",
                "Die Homologen paaren sich auf ganzer Länge: Bivalente (Tetraden, 4 Chromatiden). Crossing-over tauscht Abschnitte zwischen väterlicher und mütterlicher Chromatide; Chiasmata halten sie zusammen."),
         "r": rows(L("2n = 4 (2 bivalents)", "2n = 4 (2 bivalents)", "2n = 4 (2 Bivalente)"), "2", "4Q")},
        {"id": "meta1", "t": L("Métaphase I", "Metaphase I", "Metaphase I"),
         "s": L("Ce sont les bivalents qui s’alignent sur la plaque équatoriale, un homologue de chaque côté. Leur orientation au hasard fait le brassage interchromosomique.",
                "Bivalents line up on the equatorial plate, one homologue on each side. Their random orientation causes independent assortment.",
                "Die Bivalente ordnen sich in der Äquatorialplatte an, je ein Homologes auf jeder Seite. Ihre zufällige Ausrichtung bewirkt die unabhängige Verteilung."),
         "r": rows("2n = 4", "2", "4Q")},
        {"id": "ana1", "t": L("Anaphase I", "Anaphase I", "Anaphase I"),
         "s": L("Les homologues se séparent (les chromatides sœurs restent unies) : division réductionnelle.", "Homologues separate (sister chromatids stay together): the reductional division.", "Die Homologen trennen sich (Schwesterchromatiden bleiben verbunden): Reduktionsteilung."),
         "r": rows(L("2 × n", "2 × n", "2 × n"), "2", "4Q")},
        {"id": "telo1", "t": L("Télophase I", "Telophase I", "Telophase I"),
         "s": L("Deux cellules haploïdes : n chromosomes à deux chromatides chacune. Pas de phase S avant la méiose II.", "Two haploid cells: n chromosomes with two chromatids each. No S phase before meiosis II.", "Zwei haploide Zellen: n Chromosomen mit je zwei Chromatiden. Keine S-Phase vor der Meiose II."),
         "r": rows("n = 2", "2", "2Q", n="2")},
        {"id": "meta2", "t": L("Métaphase II", "Metaphase II", "Metaphase II"),
         "s": L("Dans chaque cellule, les n chromosomes s’alignent sur une nouvelle plaque équatoriale (fuseau perpendiculaire au premier).", "In each cell, the n chromosomes line up on a new equatorial plate (spindle at right angles to the first).", "In jeder Zelle ordnen sich die n Chromosomen in einer neuen Äquatorialplatte an (Spindel senkrecht zur ersten)."),
         "r": rows("n = 2", "2", "2Q", n="2")},
        {"id": "ana2", "t": L("Anaphase II", "Anaphase II", "Anaphase II"),
         "s": L("Les chromatides sœurs se séparent, comme en mitose : division équationnelle.", "Sister chromatids separate, as in mitosis: the equational division.", "Die Schwesterchromatiden trennen sich wie in der Mitose: Äquationsteilung."),
         "r": rows(L("2 × n par cellule", "2 × n per cell", "2 × n pro Zelle"), "1", "2Q", n="2")},
        {"id": "telo2", "t": L("Télophase II", "Telophase II", "Telophase II"),
         "s": L("Quatre cellules haploïdes, toutes différentes à cause du crossing-over et de l’orientation des bivalents.", "Four haploid cells, all different because of crossing-over and the orientation of the bivalents.", "Vier haploide Zellen, alle verschieden durch Crossing-over und die Ausrichtung der Bivalente."),
         "r": rows("n = 2", "1", "Q", n="4")},
    ]},
"embryo": {
    "title": L("Du zygote à l’embryon de 4 semaines", "From zygote to 4-week embryo", "Von der Zygote zum 4 Wochen alten Embryo"),
    "note": L("Schémas simplifiés, tailles non respectées. Dates en jours après la fécondation (J0), selon le calendrier du cours.",
              "Simplified diagrams, not to scale. Days after fertilisation (D0), following the course calendar.",
              "Vereinfachte Schemata, nicht maßstabsgetreu. Tage nach der Befruchtung (T0) nach dem Kalender des Kurses."),
    "stages": [
        {"id": "zyg", "d": "J0", "t": L("Zygote", "Zygote", "Zygote"),
         "s": L("Dans la trompe : l’ovocyte II achève sa méiose (2ᵉ globule polaire) ; les pronoyaux mâle et femelle se rapprochent dans la zone pellucide.",
                "In the uterine tube: the secondary oocyte completes meiosis (2nd polar body); the male and female pronuclei come together inside the zona pellucida.",
                "Im Eileiter: Die sekundäre Oozyte beendet die Meiose (2. Polkörperchen); männlicher und weiblicher Vorkern nähern sich in der Zona pellucida.")},
        {"id": "c2", "d": "J1–J2", "t": L("2 puis 4 blastomères", "2 then 4 blastomeres", "2, dann 4 Blastomeren"),
         "s": L("Segmentation : mitoses sans croissance, totales et asynchrones ; les blastomères rapetissent dans la zone pellucide.",
                "Cleavage: mitoses without growth, complete and asynchronous; blastomeres get smaller inside the zona pellucida.",
                "Furchung: Mitosen ohne Wachstum, total und asynchron; die Blastomeren werden in der Zona pellucida kleiner.")},
        {"id": "c8", "d": "J3", "t": L("8 cellules, compaction", "8 cells, compaction", "8 Zellen, Kompaktion"),
         "s": L("Les blastomères s’aplatissent les uns contre les autres et établissent des jonctions : début de la compaction.",
                "Blastomeres flatten against each other and form junctions: compaction begins.",
                "Die Blastomeren flachen sich gegeneinander ab und bilden Zellkontakte: Beginn der Kompaktion.")},
        {"id": "mor", "d": "J4", "t": L("Morula", "Morula", "Morula"),
         "s": L("Environ 16 cellules : cellules externes (futur trophoblaste) et internes (future masse cellulaire interne). Elle arrive dans la cavité utérine.",
                "About 16 cells: outer cells (future trophoblast) and inner cells (future inner cell mass). It reaches the uterine cavity.",
                "Etwa 16 Zellen: äußere (künftiger Trophoblast) und innere Zellen (künftige innere Zellmasse). Sie erreicht die Uterushöhle.")},
        {"id": "bla", "d": "J5", "t": L("Blastocyste", "Blastocyst", "Blastozyste"),
         "s": L("Une cavité, le blastocèle, se creuse : trophoblaste en périphérie, bouton embryonnaire (MCI) à un pôle. Le blastocyste éclot hors de la zone pellucide.",
                "A cavity, the blastocoele, opens up: trophoblast at the periphery, inner cell mass at one pole. The blastocyst hatches out of the zona pellucida.",
                "Eine Höhle, das Blastozöl, entsteht: Trophoblast außen, innere Zellmasse an einem Pol. Die Blastozyste schlüpft aus der Zona pellucida.")},
        {"id": "imp", "d": "J6–J7", "t": L("Début de l’implantation", "Implantation begins", "Beginn der Implantation"),
         "s": L("Le blastocyste s’accole à l’endomètre par le pôle embryonnaire. Le trophoblaste se dédouble : cytotrophoblaste et syncytiotrophoblaste, qui érode la muqueuse. Le bouton s’organise en disque didermique (épiblaste, hypoblaste).",
                "The blastocyst attaches to the endometrium by its embryonic pole. The trophoblast splits into cytotrophoblast and syncytiotrophoblast, which erodes the lining. The inner cell mass forms a bilaminar disc (epiblast, hypoblast).",
                "Die Blastozyste lagert sich mit dem Embryonalpol an das Endometrium an. Der Trophoblast teilt sich in Zyto- und Synzytiotrophoblast, der die Schleimhaut erodiert. Die innere Zellmasse bildet eine zweiblättrige Keimscheibe (Epiblast, Hypoblast).")},
        {"id": "amn", "d": "J8", "t": L("Cavité amniotique", "Amniotic cavity", "Amnionhöhle"),
         "s": L("Une cavité se creuse dans l’épiblaste : la cavité amniotique, dont l’épiblaste forme le plancher. L’embryon s’enfonce dans l’endomètre.",
                "A cavity opens within the epiblast: the amniotic cavity, whose floor is the epiblast. The embryo sinks into the endometrium.",
                "Im Epiblasten entsteht eine Höhle: die Amnionhöhle, deren Boden der Epiblast bildet. Der Embryo sinkt ins Endometrium ein.")},
        {"id": "w2", "d": "J9–J12", "t": L("Vésicule vitelline primaire, lacunes", "Primary yolk sac, lacunae", "Primärer Dottersack, Lakunen"),
         "s": L("La membrane de Heuser tapisse le blastocèle (vésicule vitelline primaire). Des lacunes du syncytiotrophoblaste se remplissent de sang maternel. Le mésoblaste extra-embryonnaire se creuse : cœlome extra-embryonnaire.",
                "Heuser’s membrane lines the blastocoele (primary yolk sac). Lacunae in the syncytiotrophoblast fill with maternal blood. The extra-embryonic mesoderm splits: extra-embryonic coelom.",
                "Die Heuser-Membran kleidet das Blastozöl aus (primärer Dottersack). Lakunen im Synzytiotrophoblasten füllen sich mit mütterlichem Blut. Das extraembryonale Mesoderm spaltet sich: extraembryonales Zölom.")},
        {"id": "w2b", "d": "J13–J14", "t": L("Fin de la 2ᵉ semaine", "End of week 2", "Ende der 2. Woche"),
         "s": L("Vésicule vitelline secondaire, cavité choriale, pédicule embryonnaire, premières villosités. L’embryon est toujours didermique et complètement enfoui.",
                "Secondary yolk sac, chorionic cavity, connecting stalk, first villi. The embryo is still bilaminar and fully embedded.",
                "Sekundärer Dottersack, Chorionhöhle, Haftstiel, erste Zotten. Der Embryo ist noch zweiblättrig und vollständig eingebettet.")},
        {"id": "gas", "d": "J15–J16", "t": L("Gastrulation", "Gastrulation", "Gastrulation"),
         "s": L("Ligne primitive et nœud de Hensen : les cellules de l’épiblaste plongent, remplacent l’hypoblaste (entoblaste) puis forment le mésoblaste. Le disque devient tridermique ; l’épiblaste restant devient l’ectoblaste.",
                "Primitive streak and Hensen’s node: epiblast cells dive in, replace the hypoblast (endoderm) then form the mesoderm. The disc becomes trilaminar; the remaining epiblast becomes ectoderm.",
                "Primitivstreifen und Hensen-Knoten: Epiblastzellen wandern ein, ersetzen den Hypoblasten (Entoderm) und bilden dann das Mesoderm. Die Scheibe wird dreiblättrig; der übrige Epiblast wird zum Ektoderm.")},
        {"id": "cho", "d": "J17–J19", "t": L("Chorde et plaque neurale", "Notochord and neural plate", "Chorda und Neuralplatte"),
         "s": L("Le processus chordal forme la chorde sous la ligne médiane ; elle induit l’ectoblaste qui la recouvre à s’épaissir en plaque neurale.",
                "The notochordal process forms the notochord along the midline; it induces the overlying ectoderm to thicken into the neural plate.",
                "Der Chordafortsatz bildet die Chorda in der Mittellinie; sie induziert das darüberliegende Ektoderm, sich zur Neuralplatte zu verdicken.")},
        {"id": "neu", "d": "J20–J22", "t": L("Gouttière neurale et somites", "Neural groove and somites", "Neuralrinne und Somiten"),
         "s": L("Les bords de la plaque se soulèvent (bourrelets neuraux) puis se rejoignent : le tube neural se ferme d’abord au milieu. Le mésoblaste para-axial se segmente en somites ; les lames latérales se clivent (cœlome).",
                "The edges of the plate rise (neural folds) then meet: the neural tube closes first in the middle. Paraxial mesoderm segments into somites; the lateral plate splits (coelom).",
                "Die Ränder der Platte heben sich (Neuralwülste) und treffen sich: Das Neuralrohr schließt sich zuerst in der Mitte. Das paraxiale Mesoderm gliedert sich in Somiten; die Seitenplatte spaltet sich (Zölom).")},
        {"id": "del", "d": "J24–J28", "t": L("Tube neural et délimitation", "Neural tube and folding", "Neuralrohr und Abfaltung"),
         "s": L("Le tube neural est fermé (neuropore antérieur puis postérieur), les crêtes neurales s’en détachent. L’embryon se plie (délimitation) : le disque plat devient un cylindre courbé, entouré par l’amnios.",
                "The neural tube is closed (anterior then posterior neuropore) and neural crest cells leave it. The embryo folds: the flat disc becomes a curved cylinder surrounded by the amnion.",
                "Das Neuralrohr ist geschlossen (vorderer, dann hinterer Neuroporus), die Neuralleistenzellen lösen sich. Der Embryo faltet sich ab: Die flache Scheibe wird zu einem gekrümmten Zylinder, vom Amnion umgeben.")},
    ]},
"gitwall": {
    "title": L("Paroi du tube digestif : les 4 tuniques", "Wall of the digestive tract: the 4 layers", "Wand des Verdauungstrakts: die 4 Schichten"),
    "note": L("Coupe transversale schématique (intestin grêle), de la lumière vers l’extérieur. Non à l’échelle.", "Schematic cross-section (small intestine), from the lumen outwards. Not to scale.", "Schematischer Querschnitt (Dünndarm), vom Lumen nach außen. Nicht maßstabsgetreu."),
    "which": L("Quelle tunique est surlignée ?", "Which layer is highlighted?", "Welche Schicht ist hervorgehoben?"),
    "order": L("de la lumière vers l’extérieur", "from the lumen outwards", "vom Lumen nach außen"),
    "stages": [
        {"id": "all", "t": L("Vue d’ensemble", "Overview", "Übersicht"),
         "s": L("De la lumière vers l’extérieur : muqueuse, sous-muqueuse, musculeuse, séreuse (ou adventice). Le contenu de la lumière est encore « dehors ».",
                "From the lumen outwards: mucosa, submucosa, muscularis, serosa (or adventitia). What is in the lumen is still “outside” the body.",
                "Vom Lumen nach außen: Mukosa, Submukosa, Muskularis, Serosa (oder Adventitia). Der Lumeninhalt ist noch „außerhalb“ des Körpers.")},
        {"id": "muq", "t": L("Muqueuse", "Mucosa", "Mukosa"),
         "s": L("Épithélium (ici des villosités), chorion (tissu conjonctif lâche, vaisseaux, lymphoïdes) et musculaire muqueuse, une fine couche de muscle lisse.",
                "Epithelium (here villi), lamina propria (loose connective tissue, vessels, lymphoid cells) and muscularis mucosae, a thin layer of smooth muscle.",
                "Epithel (hier Zotten), Lamina propria (lockeres Bindegewebe, Gefäße, Lymphozyten) und Lamina muscularis mucosae, eine dünne glatte Muskelschicht.")},
        {"id": "smq", "t": L("Sous-muqueuse", "Submucosa", "Submukosa"),
         "s": L("Tissu conjonctif dense riche en vaisseaux sanguins et lymphatiques ; il contient le plexus nerveux sous-muqueux (de Meissner), qui commande sécrétions et flux sanguin local.",
                "Dense connective tissue rich in blood and lymph vessels; it holds the submucosal nerve plexus (Meissner’s), which controls secretions and local blood flow.",
                "Dichtes Bindegewebe mit vielen Blut- und Lymphgefäßen; es enthält den submukösen Nervenplexus (Meissner), der Sekretion und lokale Durchblutung steuert.")},
        {"id": "mus", "t": L("Musculeuse", "Muscularis externa", "Muskularis"),
         "s": L("Deux couches de muscle lisse : circulaire interne et longitudinale externe ; entre elles, le plexus myentérique (d’Auerbach) commande le péristaltisme.",
                "Two layers of smooth muscle: inner circular and outer longitudinal; between them, the myenteric plexus (Auerbach’s) drives peristalsis.",
                "Zwei glatte Muskelschichten: innen zirkulär, außen longitudinal; dazwischen steuert der Plexus myentericus (Auerbach) die Peristaltik.")},
        {"id": "ser", "t": L("Séreuse", "Serosa", "Serosa"),
         "s": L("Péritoine viscéral : fine couche conjonctive tapissée d’un mésothélium pavimenteux simple. Les segments hors de la cavité péritonéale (œsophage thoracique…) ont une adventice à la place.",
                "Visceral peritoneum: a thin connective layer lined by simple squamous mesothelium. Segments outside the peritoneal cavity (thoracic oesophagus…) have an adventitia instead.",
                "Viszerales Peritoneum: dünne Bindegewebsschicht mit einschichtigem Plattenepithel (Mesothel). Abschnitte außerhalb der Peritonealhöhle (thorakaler Ösophagus…) haben stattdessen eine Adventitia.")},
    ]},
"vessel": {
    "title": L("Paroi des vaisseaux : les 3 tuniques", "Vessel wall: the 3 layers", "Gefäßwand: die 3 Schichten"),
    "note": L("Artère musculaire schématique, puis comparaison avec une veine de même calibre. Non à l’échelle.", "Schematic muscular artery, then a vein of the same size for comparison. Not to scale.", "Schematische muskuläre Arterie, dann eine gleich große Vene zum Vergleich. Nicht maßstabsgetreu."),
    "which": L("Quelle structure est surlignée ?", "Which structure is highlighted?", "Welche Struktur ist hervorgehoben?"),
    "order": L("de la lumière vers l’extérieur", "from the lumen outwards", "vom Lumen nach außen"),
    "stages": [
        {"id": "all", "t": L("Artère : vue d’ensemble", "Artery: overview", "Arterie: Übersicht"),
         "s": L("De l’intérieur vers l’extérieur : intima, lame élastique interne, média, lame élastique externe, adventice.", "From inside out: intima, internal elastic lamina, media, external elastic lamina, adventitia.", "Von innen nach außen: Intima, Membrana elastica interna, Media, Membrana elastica externa, Adventitia.")},
        {"id": "int", "t": L("Intima", "Intima", "Intima"),
         "s": L("Endothélium (cellules aplaties au contact du sang) sur un mince tissu conjonctif.", "Endothelium (flat cells in contact with the blood) on a thin layer of connective tissue.", "Endothel (flache Zellen in Kontakt mit dem Blut) auf dünnem Bindegewebe.")},
        {"id": "lei", "t": L("Lame élastique interne", "Internal elastic lamina", "Membrana elastica interna"),
         "s": L("Sépare l’intima de la média dans les artères et les grosses artérioles ; absente des capillaires, veinules et petites veines.", "Separates intima from media in arteries and large arterioles; absent from capillaries, venules and small veins.", "Trennt Intima und Media in Arterien und großen Arteriolen; fehlt in Kapillaren, Venolen und kleinen Venen.")},
        {"id": "med", "t": L("Média", "Media", "Media"),
         "s": L("Cellules musculaires lisses en spirale et fibres élastiques ; c’est elle qui règle le diamètre (vasomotricité, innervation sympathique).", "Smooth muscle cells in a spiral and elastic fibres; it sets the diameter (vasomotion, sympathetic nerves).", "Spiralig angeordnete glatte Muskelzellen und elastische Fasern; sie bestimmt den Durchmesser (Vasomotorik, Sympathikus).")},
        {"id": "lee", "t": L("Lame élastique externe", "External elastic lamina", "Membrana elastica externa"),
         "s": L("Bien visible dans les artères : elle sépare la média de l’adventice.", "Clearly seen in arteries: it separates the media from the adventitia.", "In Arterien deutlich: Sie trennt Media und Adventitia.")},
        {"id": "adv", "t": L("Adventice", "Adventitia", "Adventitia"),
         "s": L("Conjonctif lâche de fibres orientées dans l’axe du vaisseau ; ancre le vaisseau et contient les vasa vasorum et les nerfs.", "Loose connective tissue with fibres along the vessel axis; anchors the vessel and carries the vasa vasorum and nerves.", "Lockeres Bindegewebe mit längs verlaufenden Fasern; verankert das Gefäß und führt Vasa vasorum und Nerven.")},
        {"id": "vei", "t": L("Veine (comparaison)", "Vein (comparison)", "Vene (Vergleich)"),
         "s": L("Paroi plus mince et lumière plus large, souvent aplatie ; média mince, pas de lame élastique nette, adventice épaisse ; valvules dans les veines des membres.", "Thinner wall and wider, often flattened lumen; thin media, no distinct elastic lamina, thick adventitia; valves in limb veins.", "Dünnere Wand und weiteres, oft abgeflachtes Lumen; dünne Media, keine deutliche elastische Membran, dicke Adventitia; Klappen in Extremitätenvenen.")},
    ]},
"skin": {
    "title": L("Couches de la peau", "Layers of the skin", "Schichten der Haut"),
    "note": L("Coupe schématique de peau épaisse (paume, plante), de la profondeur vers la surface pour l’épiderme. Non à l’échelle.", "Schematic section of thick skin (palm, sole), deep to surface for the epidermis. Not to scale.", "Schematischer Schnitt durch Leistenhaut (Handfläche, Fußsohle), für die Epidermis von tief nach oberflächlich. Nicht maßstabsgetreu."),
    "which": L("Quelle couche est surlignée ?", "Which layer is highlighted?", "Welche Schicht ist hervorgehoben?"),
    "order": L("de la profondeur vers la surface", "from deep to surface", "von tief nach oberflächlich"),
    "stages": [
        {"id": "all", "t": L("Vue d’ensemble", "Overview", "Übersicht"),
         "s": L("Épiderme (épithélium pavimenteux stratifié kératinisé, sans vaisseaux ni nerfs), derme (papilles, vaisseaux, récepteurs), puis hypoderme graisseux.", "Epidermis (keratinised stratified squamous epithelium, no vessels or nerves), dermis (papillae, vessels, receptors), then fatty hypodermis.", "Epidermis (verhorntes mehrschichtiges Plattenepithel, ohne Gefäße und Nerven), Dermis (Papillen, Gefäße, Rezeptoren), dann fettreiche Subkutis.")},
        {"id": "hyp", "t": L("Hypoderme", "Hypodermis", "Subkutis"),
         "s": L("Surtout du tissu adipeux ; il amarre la peau au fascia et lui apporte vaisseaux et nerfs (pas la peau au sens strict).", "Mostly adipose tissue; anchors the skin to the fascia and brings it vessels and nerves (not skin in the strict sense).", "Vor allem Fettgewebe; verankert die Haut an der Faszie und versorgt sie mit Gefäßen und Nerven (nicht Haut im engeren Sinn).")},
        {"id": "der", "t": L("Derme", "Dermis", "Dermis"),
         "s": L("Tissu conjonctif épais : ses papilles s’engrènent avec l’épiderme ; il porte vaisseaux, récepteurs sensitifs et glandes sudoripares.", "Thick connective tissue: its papillae interlock with the epidermis; it carries vessels, sensory receptors and sweat glands.", "Dickes Bindegewebe: Seine Papillen verzahnen sich mit der Epidermis; es enthält Gefäße, Sinnesrezeptoren und Schweißdrüsen.")},
        {"id": "bas", "t": L("Couche basale", "Stratum basale", "Stratum basale"),
         "s": L("Une rangée de cellules germinales sur la lame basale, qui se divisent et produisent les kératinocytes.", "A single row of germinative cells on the basal lamina; they divide and produce keratinocytes.", "Eine Reihe teilungsfähiger Zellen auf der Basallamina, die Keratinozyten bilden.")},
        {"id": "epi", "t": L("Couche épineuse", "Stratum spinosum", "Stratum spinosum"),
         "s": L("Cellules « à épines » (ponts entre cellules) ; apparaissent les granules lamellaires et la kératohyaline.", "“Prickle” cells (bridges between cells); lamellar granules and keratohyalin appear.", "„Stachelzellen“ (Brücken zwischen den Zellen); Lamellenkörperchen und Keratohyalin erscheinen.")},
        {"id": "gra", "t": L("Couche granuleuse", "Stratum granulosum", "Stratum granulosum"),
         "s": L("Grains de kératohyaline ; les lipides des granules sont libérés entre les cellules et rendent la barrière imperméable.", "Keratohyalin granules; lipids from the granules are released between the cells and make the barrier waterproof.", "Keratohyalinkörner; Lipide aus den Granula werden zwischen die Zellen abgegeben und dichten die Barriere ab.")},
        {"id": "cla", "t": L("Couche claire", "Stratum lucidum", "Stratum lucidum"),
         "s": L("Quelques assises de cellules mortes aplaties, floues au microscope ; nette seulement dans la peau épaisse.", "A few rows of flat dead cells, blurred under the microscope; distinct only in thick skin.", "Einige Reihen flacher toter Zellen, unscharf im Mikroskop; nur in Leistenhaut deutlich.")},
        {"id": "cor", "t": L("Couche cornée", "Stratum corneum", "Stratum corneum"),
         "s": L("Cellules mortes pleines de kératine, soudées par des lipides, qui desquament en surface.", "Dead cells full of keratin, sealed by lipids, shed at the surface.", "Tote, keratingefüllte Zellen, durch Lipide verbunden, die an der Oberfläche abschilfern.")},
    ]},

}

# (doc, section, set, init stage id, first stage id, last stage id)
PLACES = [
    ("biocell-favro-10", 3, "mitosis", None, None, None),
    ("ecue-2-2-diapo-cours-3-introduction-au-cycle-cellulaire", 2, "mitosis", None, None, None),
    ("ecue-2-2-poly-de-cours-pr", 20, "mitosis", None, None, None),
    ("physio-04", 6, "mitosis", None, None, None),
    ("fiche-1-la-cellule", 7, "mitosis", None, None, None),
    ("paces-qcm-10", 6, "mitosis", None, None, None),
    ("biocell-favro-11", 2, "meiosis", "pro1", None, None),
    ("physio-04", 8, "meiosis", None, None, None),
    ("paces-qcm-09", 1, "meiosis", None, None, None),
    ("paces-qcm-10", 13, "meiosis", None, None, None),
    ("paces-qcm-08", 0, "embryo", None, "zyg", "imp"),
    ("embryologie-fiche-02-1ere-semaine-de-developpement", 1, "embryo", None, "zyg", "imp"),
    ("paces-qcm-08", 1, "embryo", "amn", "imp", "w2b"),
    ("paces-qcm-08", 3, "embryo", "gas", "w2b", "cho"),
    ("paces-qcm-08", 4, "embryo", "neu", "cho", "del"),
    ("paces-qcm-10", 11, "embryo", None, None, None),
    ("paces-qcm-09", 7, "embryo", "w2", "imp", "del"),
    ("physio-43", 1, "gitwall", None, None, None),
    ("physio-27", 4, "vessel", None, None, None),
    ("physio-42", 1, "skin", None, None, None),
    ("paces-qcm-32", 11, "skin", None, None, None),
    ("paces-qcm-07", 1, "skin", None, None, None),
]
# picture questions: set → chapter (doc, section) that receives them
QUIZ = {"mitosis": ("biocell-favro-10", 3), "meiosis": ("biocell-favro-11", 2), "embryo": ("paces-qcm-08", 0),
        "gitwall": ("physio-43", 1), "vessel": ("physio-27", 4), "skin": ("physio-42", 1)}


def main():
    json.dump({"sets": SETS, "quiz": QUIZ}, open(os.path.join(ROOT, "content", "stages.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    by = {}
    for doc, si, k, init, a, b in PLACES:
        by.setdefault(doc, []).append((si, k, init, a, b))
    n = 0
    for doc, pl in by.items():
        path = os.path.join(ROOT, "content", "docs", doc + ".json")
        d = json.load(open(path, encoding="utf-8")); secs = d["lesson"]["sections"]; ch = False
        for si, k, init, a, b in pl:
            blocks = secs[si]["blocks"]
            if any(x.get("t") == "stages" and x.get("set") == k for x in blocks):
                continue
            blk = {"t": "stages", "set": k}
            if init: blk["init"] = init
            if a: blk["from"] = a
            if b: blk["to"] = b
            at = next((j for j, x in enumerate(blocks) if x.get("t") == "p"), 0)
            blocks.insert(at + 1, blk); ch = True; n += 1
            print(f"+ {doc} §{si} «{secs[si]['title']['fr'][:50]}» → {k}")
        if ch:
            open(path, "w", encoding="utf-8").write(json.dumps(d, ensure_ascii=False, indent=1))
    print(f"{n} stage slider(s) added")


if __name__ == "__main__":
    main()
