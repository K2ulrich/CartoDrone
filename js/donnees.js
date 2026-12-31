// =========================================================
// CartoDrone — donnees.js
// Les données de l'outil de recommandation, séparées de la logique (script.js).
// Chargé uniquement par pages/recommandation.html, AVANT script.js.
//
// Unités : toutes les quantités d'éléments sont en kilogrammes par hectare (kg/ha) :
//   azote exprimé en N, phosphore en P2O5, potassium en K2O.
// Les deux objets utilisent les MÊMES noms de champs et les MÊMES unités :
// votre script peut ainsi comparer, champ par champ, ce que le sol contient
// et ce dont la culture a besoin.
// =========================================================

// ===== VOTRE SOL : résultats de VOS analyses =====
// TODO : remplacez chaque null par vos résultats (fosse, laboratoire, drone).
// Le laboratoire donne souvent des mg/kg ou des % : la conversion en kg/ha
// fait partie du travail (MATH6). Piste : masse de terre d'un hectare (en t)
// = 10 000 m² × profondeur (m) × densité apparente (t/m³).
// Détaillez votre calcul dans docs/rapport-fosse.md.
const analyseSol = {
  parcelle: "INP-HB Nord — Digital Farming School (Yamoussoukro)",
  surfaceHa: 1.20,
  profondeurCm: 38,
  densiteApparente: 1.30,
  ph: 6.20,
  azote: 85,
  phosphore: 32,
  potassium: 110,
  matiereOrganique: 2.40,
  texture: "sablo-limoneuse"
};


// Textures possibles : écrivez-les TOUJOURS avec ces mots exacts, dans
// analyseSol comme dans besoinsCultures, sinon la comparaison échouera.
// "sableuse", "sablo-limoneuse", "limoneuse", "limono-argileuse", "argileuse"

// ===== BESOINS DES CULTURES : un objet par culture =====
// ⚠ Les valeurs du maïs sont INDICATIVES (un ordre de grandeur, pas une référence).
// Vérifiez-les avec votre formateur d'agronomie, indiquez votre source,
// puis passez aVerifier à false. La validité des informations est évaluée.
const besoinsCultures = [
  {
    id: "mais",                      // texte : identifiant unique, minuscules, sans accent ni espace
    nom: "Maïs",                     // texte : nom affiché
    nomScientifique: "Zea mays",     // texte
    rendementVise: 4,                // nombre : rendement visé, en tonnes de grain par hectare (t/ha)
    phMin: 5.5,                      // nombre : pH minimal toléré
    phMax: 7.5,                      // nombre : pH maximal toléré
    azote: 100,                      // nombre : besoin en azote, en kg N/ha
    phosphore: 40,                   // nombre : besoin en phosphore, en kg P2O5/ha
    potassium: 70,                   // nombre : besoin en potassium, en kg K2O/ha
    matiereOrganiqueMin: 2,          // nombre : matière organique minimale, en %
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"], // textures favorables
    aVerifier: true,                 // booléen : passez à false une fois les valeurs vérifiées
    source: "À compléter (fiche technique, cours AG4…)" // texte : d'où viennent ces valeurs
  },

  // TODO : ajoutez vos cultures ici, avec exactement les mêmes champs et les mêmes unités.
  // N'oubliez pas la virgule entre deux objets du tableau.

  {
    id: "manioc",
    nom: "Manioc",
    nomScientifique: "Manihot esculenta",
    rendementVise: 20,
    phMin: 4.5,
    phMax: 7.5,
    azote: 75,
    phosphore: 35,
    potassium: 90,
    matiereOrganiqueMin: 1.5,
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"],
    aVerifier: true,
    source: "FAO (2013), « Produire plus avec moins : le manioc » : apports annuels de 50-100 kg N, 10-20 kg P et 65-80 kg K par ha (convertis en P2O5 et K2O) ; le rendement ne baisse qu'en dessous de pH 4,2 (phMin pris avec une marge)."
  },
  {
    id: "tomate",
    nom: "Tomate",
    nomScientifique: "Solanum lycopersicum",
    rendementVise: 30,
    phMin: 5.5,
    phMax: 7.5,
    azote: 72,
    phosphore: 25,
    potassium: 104,
    matiereOrganiqueMin: 2,
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"],
    aVerifier: true,
    source: "RECA Niger, note de conseil en fertilisation n°2 : N = rendement × 2,4 ; P2O5 = N × 0,35 ; K2O = N × 1,45 (30 t/ha). pH optimal 6,2-6,8 (CDFA), plage tolérée choisie 5,5-7,5."
  },
  {
    id: "aubergine",
    nom: "Aubergine",
    nomScientifique: "Solanum melongena",
    rendementVise: 20,
    phMin: 5.5,
    phMax: 7.5,
    azote: 180,
    phosphore: 50,
    potassium: 180,
    matiereOrganiqueMin: 2,
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"],
    aVerifier: true,
    source: "Chambre d'agriculture de Guyane, fiche Aubergine (2019), données ITAB : exportations moyennes de 180 N, 50 P2O5 et 180 K2O kg/ha pour 200 kg/100 m². Sol meuble, profond, bien drainé, pH proche de la neutralité."
  },
  {
    id: "poivron",
    nom: "Poivron",
    nomScientifique: "Capsicum annuum",
    rendementVise: 25,
    phMin: 6,
    phMax: 7.5,
    azote: 200,
    phosphore: 120,
    potassium: 300,
    matiereOrganiqueMin: 2,
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"],
    aVerifier: true,
    source: "Chambre d'agriculture de Martinique, fiche d'itinéraire technique Poivron (2014) : besoins de 200 N, 120 P2O5 et 300 K2O (unités/ha). Rendement visé non précisé dans la fiche (25 t/ha supposé)."
  },
  {
    id: "chou",
    nom: "Chou",
    nomScientifique: "Brassica oleracea var. capitata",
    rendementVise: 25,
    phMin: 6,
    phMax: 7.5,
    azote: 150,
    phosphore: 100,
    potassium: 150,
    matiereOrganiqueMin: 2,
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"],
    aVerifier: true,
    source: "Chambre d'agriculture de Martinique, fiche d'itinéraire technique Chou pommé (2014) : besoins de 150 N, 100 P2O5 et 150 K2O (unités/ha). Rendement de 20 à 35 t/ha en chou précoce (fiche technico-économique CAB). pH supérieur à 6, plutôt proche de 7 contre la hernie (Chambres d'agriculture de Bretagne)."
  },
  {
    id: "carotte",
    nom: "Carotte",
    nomScientifique: "Daucus carota",
    rendementVise: 30,
    phMin: 5.5,
    phMax: 7.5,
    azote: 90,
    phosphore: 80,
    potassium: 200,
    matiereOrganiqueMin: 2,
    textures: ["sableuse", "sablo-limoneuse", "limoneuse"],
    aVerifier: true,
    source: "DRAAF Occitanie, fiche prophylaxie Carotte (2021) : apports n'excédant pas 80-100 kg N, 80 kg P2O5 et 200 kg K2O par ha ; sol léger, sablonneux à sablo-limoneux. Rendement moyen de 30 à 40 t/ha (Agrobio Bretagne). pH optimal 6,5-7,5, plage tolérée choisie 5,5-7,5."
  }
];

// Sources utilisées (documentation)
const sourcesDocumentation = [
  "FAO (2013), Produire plus avec moins : le manioc, https://fao.org/4/i3278f/i3278f03.pdf",
  "https://www.guyane.developpement-durable.gouv.fr/IMG/pdf/7._etude_agronomique-2.pdf",
  "https://maepwebdocu.gouv.bj/pdf/archives/prosol/",
  "https://reca-niger.org/IMG/pdf/conseil_en_fertilisation_note_2_reca.pdf",
  // etc.
];