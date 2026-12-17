# CV professionnel

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES_modules-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Licence](https://img.shields.io/badge/licence-MIT-green?style=flat-square)

🔗 **Démo en ligne** : <!-- TODO : coller le lien GitHub Pages / Netlify ici -->
💻 **Stack** : React, Vite, JavaScript (ES modules), CSS d'impression

<!-- TODO : ajouter une capture d'écran
![Capture d'écran du CV](docs/capture.png)
-->

Application web de présentation d’un CV, réalisée avec **React** et **Vite**.
Elle affiche les informations professionnelles dans une mise en page responsive
et permet d’imprimer le CV ou de l’enregistrer en PDF depuis le navigateur.

## Fonctionnalités

- Présentation du profil, des expériences, de la formation, des compétences,
  des langues et des centres d’intérêt.
- Liens de contact par téléphone et par e-mail.
- Mise en page adaptée aux écrans mobiles et aux grands écrans.
- Bouton **Imprimer / Enregistrer en PDF** et styles prévus pour une impression
  au format A4.

## Prérequis

- Node.js et npm.

## Installation et démarrage

À partir du dossier du projet, installez les dépendances puis lancez le serveur
de développement :

```bash
npm install
npm run dev
```

Ouvrez dans votre navigateur l’adresse locale indiquée par Vite.

## Vérification et version de production

```bash
npm run lint
npm run build
```

Pour prévisualiser localement la version générée après le build :

```bash
npm run preview
```

Les fichiers de production sont générés dans le dossier `dist/`.

## Imprimer ou enregistrer le CV en PDF

Dans l’application, cliquez sur **Imprimer / Enregistrer en PDF**. Dans la
fenêtre d’impression du navigateur, choisissez une imprimante ou l’option
d’enregistrement en PDF. Le bouton n’apparaît pas sur la version imprimée.

## Personnaliser le CV

- Modifiez le contenu et les coordonnées dans `src/App.jsx`.
- Ajustez la mise en page, les règles responsive et les styles d’impression
  dans `src/App.css`.
- Modifiez les styles généraux dans `src/index.css`.
- Adaptez le titre de la page et ses métadonnées dans `index.html`.

## Structure du projet

```text
CV_professionnel/
├── public/             # Ressources statiques
├── src/
│   ├── assets/         # Images et ressources importées
│   ├── App.jsx         # Contenu du CV
│   ├── App.css         # Mise en page et styles d’impression
│   ├── index.css       # Styles globaux
│   └── main.jsx        # Point d’entrée React
├── index.html          # Page HTML d’entrée
├── package.json        # Dépendances et commandes npm
└── vite.config.js      # Configuration de Vite
```
