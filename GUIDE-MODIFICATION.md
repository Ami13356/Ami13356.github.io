# Modifier ton portfolio toi-même

Tout se fait dans VS Code, sans rien installer de plus que l'extension Live Server.
Dans `index.html`, chaque section commence par un grand commentaire, par exemple `<!-- ===== PROJETS ===== -->`.
Pour aller vite, fais **Ctrl + F** (ou **Cmd + F** sur Mac) et tape le nom de la section.

Règle d'or : **copie un bloc qui existe déjà, colle-le juste en dessous, puis change le texte.**
Enregistre (**Ctrl + S**) : Live Server recharge la page tout de suite et tu vois le résultat.

---

## Changer un texte

Cherche le texte avec Ctrl + F dans `index.html`, change-le et enregistre.
Ne touche pas à ce qui est entre `<` et `>`, seulement au texte visible.

## Changer ta photo

Remplace le fichier `img/photo.jpg` par ta nouvelle photo, avec exactement le même nom.
Une photo carrée (environ 600 × 600 pixels), le visage au centre, donne le meilleur résultat.

## Remplacer un CV

Remplace le fichier dans `cv/` en gardant exactement le même nom :
- `cv/CV_Aminata_CISSE_Developpeuse.pdf`
- `cv/CV_Aminata_CISSE_Admin_Systemes_Reseaux.pdf`

Conseil : sur le site public, utilise une version **sans numéro de téléphone ni date de naissance** (comme celles déjà en place).

## Ajouter un projet terminé

1. Cherche `NOUVEAU PROJET` dans `index.html`.
2. Copie un bloc complet `<article class="card project reveal"> … </article>` (par exemple celui de Campus Flow) et colle-le à l'endroit du commentaire.
3. Change :
   - `class="p-top t-gold"` : la couleur de l'en-tête (`t-rose`, `t-gold` ou `t-lilac`) ;
   - `<span class="kind">` : le type de projet et la date ;
   - `<h3>` : le nom ;
   - `<p>` : la description ;
   - les `<span>` dans `tags` : les technologies ;
   - le lien `link-pill` (GitHub ou rapport) ; supprime la ligne s'il n'y a pas de lien.
4. Mets à jour le chiffre « projets réalisés » : cherche `data-to="4"` et change le nombre.

## Faire avancer un projet en cours

Dans la section `PROJETS EN COURS`, pour le projet concerné :
- le pourcentage : `data-to="50"` → `data-to="75"` ;
- le nombre d'étapes faites : `style="--done: 2"` → `style="--done: 3"` ;
- l'étape terminée : `<div class="st"><span>3</span>…` devient `<div class="st ok"><span>✓</span>…`.

Quand un projet est fini, déplace-le dans « Projets réalisés » (voir plus haut) et change les deux compteurs du haut de page.

## Ajouter un certificat

1. Copie le PDF dans le dossier `certificats/` avec un nom simple, sans espace ni accent (exemple : `docker-bases.pdf`).
2. Cherche `NOUVEAU CERTIFICAT` dans `index.html`.
3. Copie une ligne `<a class="cert" …> … </a>`, colle-la, puis change :
   - `href="certificats/docker-bases.pdf"` ;
   - le titre dans `<b>` et l'organisme et la date dans `<small>`.
4. Mets à jour les compteurs : le petit chiffre à côté du titre de la colonne, `data-to="12"` en haut de page et le titre « 12 formations validées ».

## Ajouter une formation ou une expérience

Cherche `NOUVELLE FORMATION` ou `NOUVELLE EXPÉRIENCE`, copie une ligne `<li> … </li>` au-dessus et change la date, le titre et la description.
Mets la plus récente en premier.

## Ajouter une compétence

Dans la section `COMPÉTENCES`, ajoute `<span>Nom de l'outil</span>` dans la bonne liste.
Pense aussi au bandeau qui défile (cherche `band-track`) : ajoute l'outil **deux fois**, dans la première et dans la seconde moitié, pour que le défilement reste fluide.

## Changer les couleurs

Tout est en haut de `css/style.css`, dans le bloc `:root` (exemple : `--wine: #7A2E52;`).
Change une couleur à cet endroit et tout le site suit.

## Changer ton e-mail ou ton LinkedIn

En haut de `js/main.js`, dans `CONFIG`, et dans `index.html` (cherche `ceaminata225` ou `linkedin.com`).

## Les phrases qui s'écrivent toutes seules

En haut de `js/main.js`, dans la liste `roles`. Ajoute, enlève ou change les phrases entre guillemets.

---

## Mettre en ligne une modification

Dans le terminal de VS Code (**Terminal → Nouveau terminal**) :

```bash
git add .
git commit -m "Ajout du projet X"
git push
```

Après une minute, la nouvelle version est sur https://ami13356.github.io.

## Si quelque chose casse

- Fais **Ctrl + Z** dans VS Code pour annuler tes dernières modifications.
- Si c'est déjà en ligne, GitHub garde toutes les versions : `git log` puis `git revert <numéro>` pour revenir en arrière.
- Vérifie qu'un bloc copié est bien complet : chaque `<article>` doit se fermer par `</article>`, chaque `<li>` par `</li>`.
