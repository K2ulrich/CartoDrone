# CartoDrone

Site web pédagogique qui montre comment lire un sol : cartographie d'une parcelle par drone et GPS, fosse pédologique, analyses du sol, puis un outil qui indique si une culture peut réussir sur cette parcelle et quels apports prévoir.

Projet réalisé à la Digital Farming School (Yamoussoukro) · Brief 3 · décembre 2026 · travail individuel.

## Liens

- **Site en ligne (GitHub Pages)** :https://k2ulrich.github.io/CartoDrone/
- **Figma** : https://github.com/K2ulrich/CartoDrone.git
- **Maquette (Figma)** :https://www.figma.com/design/loldKnH10yGTynl8nSWkkX/CartoDrone?node-id=0-1&t=Ed1ojoQkGa3zPEXI-1

## Documents du projet

- [Documentation technique](docs/documentation-technique.md)
- [Rapport de la fosse pédologique](docs/rapport-fosse.md)
- [Rapport de cartographie](docs/rapport-cartographie.md)
- [Consigne du brief](CONSIGNE.md) : liste de contrôle fournie avec le Brief projet

## Contenu du site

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

L'outil de recommandation compare les résultats d'analyse de la parcelle aux besoins de sept cultures : maïs, manioc, tomate, aubergine, poivron, chou et carotte. Les données sont dans `js/donnees.js`.

## Technologies

HTML5, CSS3 et JavaScript, sans framework ni bibliothèque.

## Lancer le site en local

1. Cloner le dépôt : `git clone https://github.com/K2ulrich/CartoDrone.git`
2. Ouvrir le dossier dans VS Code.
3. Clic droit sur `index.html`, puis **Open with Live Server**.

## Auteur
 Ulrich Konan