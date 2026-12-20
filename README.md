# Bucossa Tech – Site web

Site vitrine en HTML, CSS et JavaScript pur (aucune installation nécessaire).

## Ouvrir le projet dans VS Code
1. Décompressez le zip, puis dans VS Code : **Fichier > Ouvrir un dossier** et choisissez `bucossa-tech`.
2. Acceptez d’installer l’extension recommandée **Live Server**.
3. Clic droit sur `index.html` > **Open with Live Server**. Le site s’ouvre dans le navigateur et se recharge à chaque sauvegarde.

(Vous pouvez aussi simplement double-cliquer sur `index.html`.)

## Structure
```
bucossa-tech/
├── index.html          Contenu et structure de la page
├── css/style.css       Styles (couleurs, mise en page, modes clair/sombre)
├── js/main.js          Menu, recherche, filtres, diaporama, formulaires
└── assets/
    ├── favicon.svg
    └── images/         Photos du diaporama et des cartes « Ce que nous faisons »
```

## À personnaliser
- Textes d’exemple : slogan, « À propos », actualités, chiffres clés
- Équipe : `[Nom du membre]` (16 cartes) et rôles
- Événements : dates et `[Lieu à préciser]`
- Contact : `[EMAIL]`, `[TÉLÉPHONE]`, `[ADRESSE]`, réseaux sociaux
- Partenaires : `[Partenaire]`
- Images : remplacez les fichiers de `assets/images/` en gardant les mêmes noms
- Couleur verte : variable `--acc` en haut de `css/style.css`

## Notes
- Les formulaires (contact, newsletter) valident les champs mais n’envoient rien : il faut les relier à un service d’envoi d’e-mails.
- Les polices (Space Grotesk, Inter) viennent de Google Fonts : une connexion internet est nécessaire pour les afficher.
