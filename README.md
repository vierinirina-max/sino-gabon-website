# SinoGabon Edu

Site bilingue (français / anglais) en HTML, CSS et JavaScript. Aucune dépendance à installer.

## Essayer sur votre ordinateur
Installez Node.js 20 ou plus récent, puis dans ce dossier :

    npm run dev

Ouvrez http://localhost:3000

## Déployer sur Vercel
**Important :** le forfait gratuit Hobby de Vercel est réservé à un usage personnel et non commercial. SinoGabon propose des services payants : prenez le forfait Pro (ou un autre hébergeur).

### Avec GitHub
1. Décompressez le ZIP et envoyez le contenu de ce dossier dans un dépôt GitHub.
2. Sur vercel.com : **Add New > Project**, puis importez le dépôt.
3. Ne changez aucun réglage (`vercel.json` les fournit) et cliquez sur **Deploy**.

### En ligne de commande
    npm install -g vercel
    vercel login
    vercel --prod

## Activer les formulaires (obligatoire)
Les candidatures, questions et documents passent par FormSubmit vers sinogabon.edu@gmail.com.

1. Sur le site en ligne, envoyez une candidature d'essai avec un petit document.
2. Ouvrez l'e-mail d'activation de FormSubmit (voir aussi les spams) et cliquez sur le lien.
3. Envoyez un second essai et vérifiez le texte et les pièces jointes.

Limite : 10 Mo de pièces jointes au total.

## Modifier le site
- Coordonnées et images : `src/js/config.js` (images dans `src/assets/img/`)
- Textes : `src/js/i18n/fr.js` et `src/js/i18n/en.js`
- Couleurs et mise en page : `src/css/styles.css`
- Pages : `src/js/app.js`

L'adresse e-mail de secours dans `src/index.html` et les numéros affichés (`062888654` dans `app.js`) sont à changer aussi si vos coordonnées changent.

## Avant la mise en ligne
- Obtenir l'accord des personnes visibles sur les photos, les témoignages, les documents et les conversations.
- Ajouter une politique de confidentialité mentionnant FormSubmit, et l'accord d'un parent pour les mineurs.
- Confirmer ce qui est compris dans les tarifs et les conditions de remboursement.
