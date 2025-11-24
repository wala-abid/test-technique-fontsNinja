# Fonts Ninja - Explorateur de Polices

## Table des matières

- [Installation et lancement](#installation-et-lancement)
- [Mes choix techniques](#mes-choix-techniques)

---

## 🚀 Installation et lancement

### Prérequis

- **Node.js** : version 18.x ou supérieure

### Installation

```bash
npm install
```

### Lancer le projet

**Mode développement :**

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

---

## Mes choix techniques

En développant cette application, j'ai voulu créer quelque chose de propre, performant et agréable à utiliser. Voici pourquoi j'ai fait certains choix :

### Next.js 15 avec App Router

J'ai choisi Next.js pour plusieurs raisons pratiques. D'abord, le Server-Side Rendering me permet d'avoir un premier chargement ultra-rapide - l'utilisateur voit immédiatement le contenu. Ensuite, l'App Router sépare ce qui doit être côté serveur (Server Components) et ce qui nécessite de l'interactivité (Client Components). Résultat : moins de JavaScript envoyé au navigateur, donc une app plus légère et plus rapide.

### TypeScript partout

TypeScript pour l'autocomplite et la détection d'erreurs en temps réel, c'est un vrai gain de temps.

### Tailwind CSS 4

Pour le style, j'ai opté pour Tailwind parce que ça me permet d'être super productif. Au lieu de jongler entre des fichiers CSS et mes composants, j'écris les classes directement et le résultat est immédiat. Et pour le responsive ? C'est juste `sm:`, `md:`, `lg:` devant les classes. Pas besoin de media queries complexes, tout est là sous les yeux.

### Gestion du thème avec Context + Cookies

Pour Le mode clair/sombre j'ai utilisé le Context API de React parce que c'est simple et ça évite le prop drilling. Et j'ai ajouté la persistance avec des cookies plutôt que localStorage car ça fonctionne côté serveur (important avec Next.js).

### Architecture modulaire

J'ai vraiment pris le temps de bien organiser le code. Les composants sont isolés et réutilisables (`FontCard`, `Pagination`), les utilitaires dans `lib/`... Comme ça, si je dois modifier quelque chose plus tard, je sais exactement où chercher. Et si quelqu'un reprend le projet, il ne sera pas perdu.

### SVG dynamiques avec manipulation DOM

Les SVG viennent avec des couleurs fixes, mais je voulais qu'ils s'adaptent au thème. Donc j'ai manipulé le SVG en JavaScript pour remplacer les couleurs par `currentColor`.

### Responsive mobile-first

J'ai développé d'abord pour mobile, puis j'ai ajouté les améliorations pour les grands écrans. C'est plus logique que l'inverse : la majorité du web est consulté sur mobile maintenant.

### Pagination intelligente

Pour la pagination, j'ai voulu quelque chose d'intelligent : sur mobile, on affiche 3 pages visibles maximum pour ne pas surcharger, et 5 sur desktop. Les ellipses apparaissent automatiquement quand il y a beaucoup de pages. L'URL est synchronisée avec la page actuelle, donc on peut partager un lien direct vers la page 2, 3, etc.

En résumé, j'ai essayé de trouver le bon équilibre entre performance, expérience utilisateur et maintenabilité du code. Chaque choix technique a été fait pour rendre l'application plus rapide, plus agréable à utiliser, ou plus facile à maintenir à long terme.

---
