# CartoDrone — documentation technique

## Description

CartoDrone est un site web statique qui présente la cartographie d'une parcelle par drone et GPS, la réalisation d'une fosse pédologique et les analyses du sol. Il propose aussi un outil de recommandation. L'utilisateur choisit une culture, l'outil de calcul indique si elle peut réussir sur le sol analysé et les quantités d'azote, de phosphore et de potassium à ajouter. Il s'adresse aux futurs élèves du cours de pédologie et aux agriculteurs.

## Liens

- Site en ligne (GitHub Pages) :
- Dépôt GitHub : https://github.com/K2ulrich/CartoDrone.git
- Maquette Figma :https://www.figma.com/design/loldKnH10yGTynl8nSWkkX/CartoDrone?node-id=0-1&t=Ed1ojoQkGa3zPEXI-1

## Arborescence

```
cartodrone/
├──consigne.md
├── index.htm
├── pages/
│   ├── cartographie.html
│   ├── fosse.html
│   ├── analyses.html
│   ├── recommandation.html
│   ├── a-propos.html
│   └── contact.html
├── css/
│   └── style.css
├── js/
│   ├── script.js
│   └── donnees.js
├── images/
├── videos/
└── docs/
    ├── documentation-technique.md
    ├── rapport-fosse.md
    └── rapport-cartographie.md
```

## Pages et fonctionnalités

| Page | Contenu | Ce que le visiteur peut faire |
|---|---|---|
| `index.html` | Présentation du projet, trois cartes (cartographie, fosse, analyses) |
| `cartographie.html` | Capsule vidéo, image, trois étapes (planifier, relever les points GPS, traiter dans QGIS) | Regarder la vidéo, ouvrir la ressource web |
| `fosse.html` | Capsule vidéo, image, trois étapes, tableau des 5 horizons de notre fosse | Regarder la vidéo, lire les horizons, ouvrir la ressource web |
| `analyses.html` | Capsule vidéo, image, trois étapes, tableau des résultats | Regarder la vidéo, consulter les résultats, ouvrir la ressource web |
| `recommandation.html` | Menu déroulant de 7 cultures, bouton de calcul, zones de résultat | Choisir une culture et lire le verdict et les apports |
| `a-propos.html` | Informations sur l'auteur |
| `contact.html` | Formulaire de contact |

## Choix techniques

### HTML

- Balises sémantiques : `header`, `nav` (avec `aria-label="Menu principal"` et `aria-current="page"` sur la page active), `main`, `section` reliées à leur titre par `aria-labelledby`, `article` pour les cartes de l'accueil, `figure` et `figcaption` pour les vidéos, `aside` pour la ressource web, `footer`.
- Les trois étapes de chaque catégorie sont dans une liste ordonnée `ol`, car l'ordre compte.
- Chaque page a un seul `h1`, puis des `h2` et des `h3` sans saut de niveau.
- Les tableaux ont une légende (`caption`) et des `th` avec `scope`.
- Le menu déroulant de la page recommandation a son `label`, et ses `value` sont les `id` des cultures de `donnees.js` (`mais`, `manioc`, `tomate`…).
- Chaque image a un `alt` ; les vidéos ont des commandes (`controls`) et un texte de secours.
- Les zones de résultat de l'outil sont masquées par l'attribut `hidden` et annoncées avec `aria-live="polite"`.
- **À compléter** : validation W3C et accessibilité (voir tests).

### CSS

charte graphique (variables dans `:root`), mise en page (Flexbox, Grid), points de rupture choisis et pourquoi. Les classes prévues dans le HTML : `.hero`, `.bouton`, `.cartes`, `.carte`, `.medias`, `.capsule-video`, `.etapes`, `.ressource`, `.tableau-defilant`, `.outil`, `.champ`, `.verdict`, `.fiche`, `.note`, `.message-erreur`.

### JavaScript

- **Menu** :
- **Outil de recommandation** :
  - *Données* : `js/donnees.js` contient `analyseSol` (résultats de la parcelle) et `besoinsCultures`, un tableau de 7 objets (maïs, manioc, tomate, aubergine, poivron, chou, carotte) qui ont **exactement les mêmes champs** : `id`, `nom`, `nomScientifique`, `rendementVise` (t/ha), `phMin`, `phMax`, `azote` (kg N/ha), `phosphore` (kg P₂O₅/ha), `potassium` (kg K₂O/ha), `matiereOrganiqueMin` (%), `textures`, `aVerifier`, `source`.
- **Formulaire de contact** : (champs ajoutés, validation, messages).

## Tests réalisés

| Test | Outil | Résultat |
|---|---|---|
| Validation HTML (chaque page) | validator.w3.org | |
| Validation CSS | jigsaw.w3.org/css-validator | |
| Navigateurs | Chrome, Firefox,| |
| Appareils | téléphone, tablette, ordinateur | |


## Difficultés rencontrées et solutions

Ma plus grande difficulté à été au niveau de page recommabdation.html, notamment avec DOM que je dois utiliser dans le js pour l'analyse des cultures qui sont dans données.js

## Sources et crédits

**Besoins des cultures** :

- Maïs : donné par le coach
- Manioc : FAO (2013), *Produire plus avec moins : le manioc*, https://fao.org/4/i3278f/i3278f03.pdf
- Tomate : RECA Niger, *Conseil en fertilisation, note 2*, https://reca-niger.org/IMG/pdf/conseil_en_fertilisation_note_2_reca.pdf ; CDFA, *Tomato fertilization guidelines* (pH), https://www.cdfa.ca.gov/is/ffldrs/frep/FertilizationGuidelines/Tomato.html
- Aubergine : Chambre d'agriculture de Guyane, *Fiche aubergine 2019* (données ITAB), https://guyane.chambre-agriculture.fr/fileadmin/user_upload/National/FAL_commun/publications/Guyane/PI-aubergine-2019.pdf
- Poivron : Chambre d'agriculture de Martinique, *Fiche d'itinéraire technique Poivron (2014)*, https://martinique.chambre-agriculture.fr/fileadmin/user_upload/National/FAL_commun/publications/Outre-Mer/FIT_Poivron_2014.pdf
- Chou : Chambre d'agriculture de Martinique, *Fiche d'itinéraire technique Chou pommé (2014)*, https://martinique.chambre-agriculture.fr/fileadmin/user_upload/National/FAL_commun/publications/Outre-Mer/FIT_Chou_pomme_2014.pdf ; fiche technico-économique CAB sur les choux, https://www.la-cab.fr/wp-content/uploads/2020/10/fichetk_choux.pdf
- Carotte : DRAAF Occitanie, *Fiche prophylaxie Carotte 2021*, https://draaf.occitanie.agriculture.gouv.fr/IMG/pdf/BSV_MARAICHAGE_HS_Fiche_Prophylaxie_Carotte_2021_cle8e6491.pdf

**Terrain** : fosse pédologique du 12 décembre 2026 (équipe A4B4, Digital Farming School, Yamoussoukro), code de couleurs Munsell.

**Images et vidéos** :  (Youtube, google et d'autres realisé par moi meme).
