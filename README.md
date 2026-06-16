# TP React Hooks - Application de Blog

Ce TP a pour objectif de mettre en pratique l'utilisation des Hooks React (useState, useEffect, useCallback, useMemo) ainsi que la création de Hooks personnalisés à travers une application de blog simple.

## Installation et configuration initiale

1. Cloner le dépôt :
```bash
git clone https://github.com/pr-daaif/tp-react-hooks-blog.git
cd tp-react-hooks-blog
```

2. Créer votre propre dépôt sur Github et changer le remote :
```bash
# Supprimer le remote origine
git remote remove origin

# Ajouter votre nouveau remote
git remote add origin https://github.com/[votre-username]/tp-react-hooks-blog.git

# Premier push
git push -u origin main
```

3. Installer les dépendances :
```bash
npm install
```

4. Lancer l'application :
```bash
npm start
```

## Instructions pour le TP

Pour chaque exercice :
1. Lisez attentivement l'énoncé
2. Implémentez la solution
3. Testez votre implémentation (pensez à faire des copies d'écran)
4. Mettez à jour la section correspondante dans ce README avec :
   - Une brève explication de votre solution
   - Des captures d'écran montrant le fonctionnement
   - Les difficultés rencontrées et comment vous les avez résolues
5. Commitez vos changements avec un message descriptif

### Exercice 1 : État et Effets 
#### Objectif : Implémenter l'affichage et la recherche de posts

- [x] 1.1 Compléter le hook `usePosts` pour récupérer les posts depuis l'API dummyjson.com
- [x] 1.2 Implémenter le composant `PostList` pour afficher les posts
- [x] 1.3 Ajouter la fonctionnalité de recherche par titre ou contenu dans `PostSearch`
- [x] 1.4 Documenter votre solution ici

_Votre réponse pour l'exercice 1 :_
```text
J'ai ajouté des états locaux (`posts`, `loading`, `error`, `total`, `skip`) dans `usePosts` et utilisé `useEffect` pour charger la première page lors de l'initialisation ou des modifications de la recherche. Dans `PostList`, j'ai itéré sur les `posts` pour les afficher. `PostSearch` utilise un état local mis à jour lors de la saisie par l'utilisateur pour relayer l'information de recherche.
[Capture_d_ecran_1.png]
```

### Exercice 2 : Hooks Personnalisés
#### Objectif : Créer des hooks réutilisables

- [x] 2.1 Créer le hook `useDebounce` pour optimiser la recherche
- [x] 2.2 Créer le hook `useLocalStorage` pour persister les préférences utilisateur
- [x] 2.3 Utiliser ces hooks dans l'application
- [x] 2.4 Documenter votre solution ici

_Votre réponse pour l'exercice 2 :_
```text
J'ai créé `useDebounce` qui utilise `setTimeout` et `clearTimeout` dans un `useEffect` pour retarder la mise à jour de la valeur retournée. Dans `usePosts`, le terme de recherche est "debouncé" pour éviter de surcharger l'API. J'ai aussi créé `useLocalStorage` pour stocker la préférence du "défilement infini" et du thème sombre/clair.
[Capture_d_ecran_2.png]
```

### Exercice 3 : Optimisation et Context
#### Objectif : Gérer le thème global et optimiser les rendus

- [x] 3.1 Créer le `ThemeContext` pour gérer le thème clair/sombre
- [x] 3.2 Implémenter le composant `ThemeToggle`
- [x] 3.3 Utiliser `useCallback` et `useMemo` pour optimiser les performances
- [x] 3.4 Documenter votre solution ici

_Votre réponse pour l'exercice 3 :_
```text
J'ai mis en place un `ThemeContext` qui gère le mode sombre/clair en modifiant les classes CSS du `body` (`bg-dark`, `text-light`). J'ai enveloppé `App` avec `ThemeProvider` dans `index.js`. Le changement de thème s'effectue via `ThemeToggle`. J'ai optimisé les rendus de la liste et de la recherche en utilisant `React.memo`, `useCallback` (pour les gestionnaires d'événements) et `useMemo` (pour les tags et le contexte du thème).
[Capture_d_ecran_3.png]
```

### Exercice 4 : Fonctionnalités avancées
#### Objectif : Ajouter des fonctionnalités de chargement et détail

- [x] 4.1 Implémenter le chargement infini des posts avec `useIntersectionObserver`
- [x] 4.2 Créer le composant `PostDetails` pour afficher les détails d'un post
- [x] 4.3 Ajouter la fonctionnalité de filtrage par tags
- [x] 4.4 Documenter votre solution ici

_Votre réponse pour l'exercice 4 :_
```text
J'ai conçu `useIntersectionObserver` grâce à l'API du navigateur pour détecter l'apparition d'un élément invisible à la fin de la liste, ce qui déclenche le chargement de la page suivante des posts. Le filtrage des tags a été implémenté en récupérant la liste unique avec `useMemo` et en ajustant l'URL de l'API. Enfin, `PostDetails` s'affiche par-dessus le composant lors de la sélection d'un post via `loadPostById`.
[Capture_d_ecran_4.png]
```

## Structure détaillée du projet

```
📁 ./
├─ 📄 README.md
├─ 📄 package.json
├─ 📁 public/
│  └─ 📄 index.html
└─ 📁 src/
   ├─ 📄 App.js               # Composant principal de l'application
   ├─ 📄 App.css              # Styles CSS de l'application
   ├─ 📁 components/
   │  ├─ 📄 PostList.js       # Liste des posts
   │  ├─ 📄 PostSearch.js     # Barre de recherche
   │  ├─ 📄 PostDetails.js    # Détails d'un post
   │  ├─ 📄 ThemeToggle.js    # Bouton pour changer de thème
   │  └─ 📄 LoadingSpinner.js # Indicateur de chargement
   ├─ 📁 hooks/
   │  ├─ 📄 usePosts.js       # Hook pour gérer les posts
   │  ├─ 📄 useDebounce.js    # Hook pour débouncer les valeurs
   │  ├─ 📄 useLocalStorage.js # Hook pour gérer le localStorage
   │  └─ 📄 useIntersectionObserver.js # Hook pour le chargement infini
   ├─ 📁 context/
   │  └─ 📄 ThemeContext.js   # Contexte pour le thème
   ├─ 📄 index.css
   └─ 📄 index.js
```

## Ressources utiles

- Documentation de l'API: [https://dummyjson.com/docs/posts](https://dummyjson.com/docs/posts)
- Documentation React Hooks: [https://fr.reactjs.org/docs/hooks-intro.html](https://fr.reactjs.org/docs/hooks-intro.html)
- Guide sur les hooks personnalisés: [https://fr.reactjs.org/docs/hooks-custom.html](https://fr.reactjs.org/docs/hooks-custom.html)

## Rendu

- Ajoutez l'URL de votre dépôt Github dans **Classroom** et envoyez la réponse dès le démarrage de votre projet.
- Les push doivent se faire au fur et à mesure que vous avancez dans votre projet.
- Le README.md doit être à jour avec vos réponses et captures d'écran.
- Chaque exercice doit faire l'objet d'au moins un commit avec un message mentionnant le numéro de l'exercice.

---

# Documentation de l'API dummyjson - Posts

Pour réaliser ce TP, vous utiliserez l'API dummyjson.com qui fournit des données fictives de posts de blog. Voici les points d'entrée que vous utiliserez :

## Points d'entrée API

### Récupérer tous les posts
```
GET https://dummyjson.com/posts
```

Paramètres de requête optionnels :
- `limit` : nombre de posts à récupérer (défaut: 30)
- `skip` : nombre de posts à sauter (pour la pagination)

Exemple : `https://dummyjson.com/posts?limit=10&skip=10`

### Récupérer un post spécifique
```
GET https://dummyjson.com/posts/{id}
```

Exemple : `https://dummyjson.com/posts/1`

### Rechercher des posts
```
GET https://dummyjson.com/posts/search?q={terme}
```

Exemple : `https://dummyjson.com/posts/search?q=love`

### Récupérer les posts par tag
```
GET https://dummyjson.com/posts/tag/{tag}
```

Exemple : `https://dummyjson.com/posts/tag/history`

## Format de réponse

### Liste de posts

```json
{
  "posts": [
    {
      "id": 1,
      "title": "His mother had always taught him",
      "body": "His mother had always taught him not to ever think of himself as better than others. He'd tried to live by this motto. He never looked down on those who were less fortunate or whose decisions had led them astray.",
      "userId": 9,
      "tags": ["history", "american", "crime"],
      "reactions": 2
    },
    ...
  ],
  "total": 150,
  "skip": 0,
  "limit": 30
}
```

### Post unique

```json
{
  "id": 1,
  "title": "His mother had always taught him",
  "body": "His mother had always taught him not to ever think of himself as better than others. He'd tried to live by this motto. He never looked down on those who were less fortunate or whose decisions had led them astray.",
  "userId": 9,
  "tags": ["history", "american", "crime"],
  "reactions": 2
}
```

## Conseils d'utilisation

- Pour la pagination, utilisez les paramètres `limit` et `skip`
- Pour calculer le nombre total de pages, utilisez la formule : `Math.ceil(total / limit)`
- Pour implémenter le défilement infini, chargez plus de posts quand l'utilisateur atteint le bas de la page
- Pour la recherche, utilisez le point d'entrée `/posts/search` avec le paramètre `q`
- Vous pouvez combiner les paramètres de recherche avec les paramètres de pagination
