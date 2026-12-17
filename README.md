# Vincent De Cooman

Portfolio statique généré avec Astro. La version française est à la racine de [vincent.decooman.ca](https://vincent.decooman.ca/) et la version anglaise sous [`/en/`](https://vincent.decooman.ca/en/).

## Développement local

Utiliser Node.js 24.19.0 (voir `.nvmrc`) et npm. Depuis la racine du dépôt, lancer les commandes suivantes.

```sh
npm ci
npm run dev
```

Pour vérifier les types, générer `dist/`, tester les deux pages et prévisualiser le résultat sur [localhost:4321](http://localhost:4321/), utiliser les commandes suivantes.

```sh
npm run check
npm test
npm run preview
```

`npm test` exécute déjà `npm run build`. Pour arrêter un aperçu lancé en arrière-plan, utiliser `npm run preview -- stop`.

## Mise à jour du site

- [src/content.ts](src/content.ts) regroupe les textes bilingues, les profils sociaux et les emplois, du plus récent au plus ancien. Le premier emploi alimente aussi la présentation et les données structurées.
- [Project.astro](src/components/Project.astro) présente la réalisation FDC Multiservices. [Experience.astro](src/components/Experience.astro) regroupe le parcours professionnel et la formation dans deux sections distinctes.
- [Portfolio.astro](src/layouts/Portfolio.astro) génère les balises de partage, les liens entre langues et le profil JSON-LD. En cas de changement de domaine, mettre aussi à jour [astro.config.mjs](astro.config.mjs), [robots.txt](public/robots.txt), les tests et les images de partage dans `public/`.
- [Contact.astro](src/components/Contact.astro) envoie les messages directement à Web3Forms avec la clé publique existante. Le lien courriel reste accessible en cas d’échec. Un envoi depuis l’aperçu local utilise lui aussi le service réel.

## Déploiement sur Cloudflare

Le projet Cloudflare Pages `decooman` dessert `vincent.decooman.ca`. La branche de production est `main`. Astro génère les deux langues et la page 404 dans `dist/`.

### Pages

[wrangler.jsonc](wrangler.jsonc) définit le dossier de publication de Pages avec [`pages_build_output_dir`](https://developers.cloudflare.com/pages/functions/wrangler-configuration/). La commande de compilation reste définie dans les [paramètres de Pages](https://developers.cloudflare.com/pages/configuration/build-configuration/).

| Paramètre | Valeur |
| --- | --- |
| Répertoire racine | Racine du dépôt |
| Commande de compilation | `npm run build` |
| Répertoire de sortie | `dist` (dans `wrangler.jsonc`) |
| Version de Node.js | `24.19.0` (dans `.nvmrc`) |

Pour vérifier localement la sortie après compilation, exécuter `npx wrangler@4 pages dev`. Après chaque envoi sur GitHub, vérifier le contrôle **Cloudflare Pages** du commit.

### Workers (optionnel)

Le fichier [wrangler.workers.jsonc](wrangler.workers.jsonc) sert les [fichiers statiques du Worker](https://developers.cloudflare.com/workers/static-assets/) et la page `404.html`. Il est fourni explicitement à Wrangler pour laisser Pages indépendant de cette configuration.

Pour une vérification locale après compilation, utiliser la commande suivante.

```sh
npx wrangler@4 dev --config wrangler.workers.jsonc --name decooman-preview
```

Pour publier sur le Worker existant, remplacer `NOM_DU_WORKER` par son nom exact dans le bon compte Cloudflare. Vérifier d’abord si le Worker contient aussi des routes dynamiques à conserver. Cette commande publie uniquement le site statique.

```sh
npx wrangler@4 deploy --config wrangler.workers.jsonc --name NOM_DU_WORKER
```

Avant la mise en production, vérifier sur l’URL de prévisualisation que `/` et `/en/` répondent dans la bonne langue, que `/sitemap-index.xml` est accessible et qu’une URL inconnue renvoie bien le statut HTTP 404.
