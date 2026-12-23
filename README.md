# Portfolio d'Aminata CISSE

Site personnel en HTML, CSS et JavaScript, sans framework ni WordPress, donc sans maintenance.

## Contenu du dossier

| Dossier ou fichier | Rôle |
|---|---|
| `index.html` | La page du site (tous les textes) |
| `css/style.css` | Les couleurs, la mise en page et les animations |
| `js/main.js` | Les animations, le menu du téléphone et le formulaire de contact |
| `certificats/` | Les 12 certificats en PDF, liés depuis la section Certifications |
| `rapports/` | Les rapports des projets Infrastructure et LEMP |
| `img/photo.jpg` | Ta photo de profil |
| `cv/` | Tes 2 CV (développeuse et administratrice systèmes et réseaux) |
| `GUIDE-MODIFICATION.md` | Comment ajouter un projet, un certificat, une expérience… |
| `.vscode/` | Réglages de VS Code (propose d'installer Live Server) |

## Déjà en place

Ta photo, tes 2 CV, ton e-mail (ceaminata225@gmail.com), ton LinkedIn, tes 12 certificats et tes 2 rapports.
Pour changer quoi que ce soit plus tard, suis le fichier **GUIDE-MODIFICATION.md**.

## Ouvrir et modifier le site dans VS Code

1. Décompresse le zip.
2. Dans VS Code : **Fichier → Ouvrir le dossier…**, puis choisis le dossier `portfolio`.
3. VS Code te propose d'installer l'extension recommandée **Live Server** : clique sur **Installer**. Sinon, cherche « Live Server » (Ritwick Dey) dans l'onglet Extensions.
4. Fais un clic droit sur `index.html`, puis **Open with Live Server**. Le site s'ouvre dans ton navigateur et se recharge tout seul à chaque fois que tu enregistres une modification.

Sans VS Code, tu peux aussi simplement double-cliquer sur `index.html`.

Les textes sont dans `index.html`, les couleurs et les animations dans `css/style.css`.

## Mettre en ligne gratuitement avec GitHub Pages

1. Sur GitHub, crée un nouveau dépôt public nommé exactement **`Ami13356.github.io`**.
2. Envoie tout le contenu de ce dossier à la racine du dépôt :
   - soit par le site GitHub (bouton **Add file → Upload files**, puis glisse les fichiers et dossiers) ;
   - soit en ligne de commande :

   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "Mon portfolio"
   git branch -M main
   git remote add origin https://github.com/Ami13356/Ami13356.github.io.git
   git push -u origin main
   ```

3. Dans le dépôt, va dans **Settings → Pages**. Sous « Build and deployment », choisis **Deploy from a branch**, la branche `main` et le dossier `/ (root)`, puis enregistre.
4. Après une ou deux minutes, ton site est en ligne à l'adresse **https://ami13356.github.io**.

Le site reste en ligne gratuitement et sans limite de durée, tant que le dépôt existe sur GitHub. Il n'y a rien à renouveler ni de serveur à entretenir : il ne change que si tu le modifies.

Pour une mise à jour, modifie les fichiers puis refais `git add .`, `git commit -m "..."` et `git push`. Le site se met à jour tout seul.

## Les animations

- apparition douce des blocs quand on fait défiler la page ;
- texte qui s'écrit tout seul sous ton nom ;
- compteurs qui montent ;
- bandeau d'outils qui défile ;
- cercle doré qui tourne autour de la photo et étiquettes qui flottent ;
- frises d'avancement qui se remplissent dans « Projets en cours » ;
- effets au survol des cartes et des boutons ;
- barre de lecture en haut, menu qui s'adapte au téléphone et bouton de retour en haut.

Si un visiteur a réglé son appareil pour réduire les animations, le site les désactive automatiquement.
