# alexisdelporte.dev

Portfolio et CV bilingues (FR / EN) d'Alexis Delporte, développeur full-stack : accueil (projets, parcours, contact, CV), une étude de cas par projet, mentions légales. Site statique Next.js déployé sur Vercel.

## Commands

```bash
pnpm dev            # Serveur de dev (http://localhost:3000)
pnpm build          # Build de production (génère toutes les pages en statique)
pnpm lint           # ESLint (--max-warnings 0)
pnpm typecheck      # tsc --noEmit
pnpm format         # Prettier (écriture)
pnpm format:check   # Prettier (vérification seule)
```

Avant de commiter : `pnpm typecheck`, `pnpm lint` et `pnpm format:check` doivent passer, et `pnpm build` pour tout changement de route, de metadata ou de contenu. Pas de suite de tests : la vérification d'un changement visuel se fait dans le navigateur, en thème clair **et** sombre, sur mobile et sur grand écran.

## Architecture

```
src/
├── app/
│   ├── (fr)/                     # Root layout FR (<html lang="fr-FR">) : /, /projets/[slug], /mentions-legales
│   ├── (en)/en/                  # Root layout EN (<html lang="en-US">) : /en, /en/projects/[slug], /en/legal-notice
│   ├── global-not-found.tsx      # 404 commune aux deux root layouts (experimental.globalNotFound)
│   ├── globals.css               # Tokens, échelle typographique, utilitaires de titres
│   ├── opengraph-image.tsx       # og:image de l'accueil (src/lib/og.tsx)
│   ├── llms.txt/route.ts         # Résumé du site pour les LLM
│   └── sitemap.ts / robots.ts    # Sitemap avec hreflang FR / EN
├── content/                      # Source unique des textes
│   ├── i18n.ts                   #   Langues, chemins (paths), libellés d'interface (ui)
│   ├── profile.ts                #   Accueil : intro, expériences, formations, contact, CV
│   └── projects/                 #   Une étude de cas par fichier, FR + EN ; index.ts les ordonne
├── components/
│   ├── home-page.tsx / project-page.tsx / legal-page.tsx   # Gabarits de page
│   ├── page-shell.tsx            # Lien d'évitement, en-tête, <main>, pied de page
│   ├── skins/                    # Habillages des études de cas (voir plus bas)
│   └── ui/                       # Briques partagées
├── lib/                          # site, metadata, og, structured-data, page-routes, fonts, theme, utils, legal
├── types/                        # Types par domaine, réexportés par @/types
└── assets/projets/<slug>/        # Captures, optimisées par next/image
public/cv/                        # alexis-delporte-{fr,en}.pdf (URL stables, liées depuis le site et ailleurs)
```

## Key Patterns

### Contenus et i18n

- **Tout texte affiché vit dans `src/content/`**, jamais en dur dans un composant. Libellés d'interface dans `ui.fr` / `ui.en` (`i18n.ts`, `as const`) : les deux langues ont la même forme, une clé ajoutée d'un côté doit l'être de l'autre (le type `UI` le vérifie).
- **Chemins** : `paths.home`, `paths.legal`, `paths.project(lang, slug)`. Nav, sitemap, hreflang et sélecteur de langue passent par eux ; jamais d'URL écrite à la main.
- **Étude de cas** : un objet `Project` (`src/types/project.ts`) par fichier dans `content/projects/`, avec `content.fr` et `content.en`. Blocs dans un ordre fixe : Contexte, Problème, Ce que j'ai fait (+ Choix techniques), Difficultés, Résultat, Stack, Liens, Aperçus. Un bloc vide ou absent est masqué et la numérotation reste continue.
- **Routes FR et EN** : les fichiers de `app/(fr)` et `app/(en)` ne diffèrent que par la langue passée aux fabriques de `lib/page-routes.tsx` (`projectRoute`, `projectOgRoute`). `dynamicParams` reste écrit dans chaque fichier : Next le lit sans exécuter le module.
- **Langue d'écriture** : français soigné, accents compris ; l'anglais est une traduction, pas un résumé.

### Habillages des études de cas (`src/components/skins/`)

Une étude de cas peut porter l'identité de son projet : c'est un **habillage**, pas une autre mise en page. Il change le décor (polices, ornements, intitulés, numérotation), **jamais** le contenu, l'ordre des blocs, le défilement vertical ni la lisibilité. Un recruteur doit retrouver Contexte → Problème → Réalisation → Résultat comme sur n'importe quelle autre étude de cas.

- **Activation** : `skin: "<nom>"` dans le `Project`. Absent : gabarit par défaut. Registre : `skins/index.ts` (`Record<ProjectSkinName, ProjectSkin>`).
- **Points d'accroche** (`ProjectSkin`, `src/types/project.ts`) : classes du h1, des h2 et h3, des intitulés de liste et de la lettrine ; composants `BlockLabel`, `Ornament`, `Contents`, `Stack` ; `blockTitles`, `unnumberedAppendix`, `formatCaption`. Tout champ absent garde le rendu par défaut. Un nouvel habillage s'écrit dans son fichier sans toucher `project-page.tsx` ; s'il lui faut un point d'accroche de plus, l'ajouter au type avec un rendu par défaut identique à l'actuel.
- **Palette du site, toujours** : un habillage ne redéfinit pas les couleurs. Il joue sur la typographie et les ornements, avec les tokens existants (`text-accent`, `bg-ink-alt`…), et marche donc d'office en clair et en sombre.
- **Garder le gabarit commun** : damier `bg-ink-alt` une section sur deux et bordures entre blocs, colonne titre de 220 px, texte courant en IBM Plex. Le décor reste sur les titres et les ornements, jamais sur les paragraphes.
- **Ornements décoratifs** : `aria-hidden`, dessinés en SVG au trait (`stroke="currentColor"`) plutôt qu'en caractère Unicode : un glyphe absent de la police est remplacé par celui d'une autre (le fleuron ❦ rendu en « pomme »).
- **Libellés de l'habillage** dans `ui[lang].<habillage>` (ex. `ui.fr.book`), jamais en dur dans `skins/`.
- **Habillage « livre »** (`book`, Nuit d'Encre) : titres en EB Garamond, surtitres « Chapitre I », lettrine sur le contexte, intitulés en petites capitales, étagère de livres en tête de chaque bloc, sommaire sous l'en-tête, stack en colophon, captures en « Planche III · ». Stack, liens et aperçus sortent de la numérotation (`unnumberedAppendix`) et du sommaire.
- **Habillage « HUD »** (`hud`, Game Hub) : titres en capitales Chakra Petch, rangs `[01]` comme la barre latérale du hub, manette rétro au trait entre les blocs (comme l'étagère du livre), sommaire en menu (`// Sommaire`), stack en « Équipement » (une case par technologie), captures en « Capture 01 // ». Mêmes annexes hors numérotation que le livre.
- **Police d'un habillage** : chargée par `next/font` sans préchargement (`preload: false`) avec une `variable`, posée sur l'`<article>` par `rootClassName`. L'utilitaire de police se déclare dans `@theme inline` (`--font-garamond`) : un `@theme` simple résoudrait `var()` à la racine, où la variable n'existe pas, et le titre retomberait en IBM Plex.

### Styling

- **Tailwind CSS 4** via PostCSS ; tokens dans `src/app/globals.css` (`@theme`). Toute couleur passe par un token (`ink`, `ink-alt`, `surface`, `cream`, `muted`, `subtle`, `faint`, `accent`, `line`…). `amber` est l'aplat de marque ; un **texte** ambre s'écrit `text-accent` (bronze en clair, lisible AA), jamais `text-amber`.
- **Thème clair / sombre** : chaque valeur écrite une seule fois avec `light-dark()` dans `:root`. Le choix explicite est posé en `data-theme` sur `<html>` par `lib/theme.ts`, dont le script s'exécute avant le premier rendu pour éviter un éclair sombre.
- **Échelle typographique nommée** : tailles `text-tag`, `text-meta`, `text-body-sm`, `text-body`, `text-body-lg`, `text-reading`, `text-heading-sm`, `text-card-title` ; rôles de titre `heading-display`, `-page`, `-article`, `-section`, `-block`, `-sub`, `text-lead`. Pas de `text-[Npx]` au cas par cas, sauf dans un habillage, où la police impose sa propre taille.
- **`cn()`** (`lib/utils.ts`, clsx + tailwind-merge) pour toute classe conditionnelle ou fusionnée : la classe passée par l'appelant remplace celle du composant. Un token ou utilitaire ajouté dans `globals.css` (taille, approche, police) doit être déclaré dans `extendTailwindMerge`, sinon tailwind-merge le prend pour une couleur et supprime sa voisine.
- **Polices** : IBM Plex Sans et Mono pour tout le site ; EB Garamond réservée à Nuit d'Encre (couverture et habillage), Chakra Petch à Game Hub (habillage). Chaque police d'habillage est déclarée dans `lib/fonts.ts`, dans `@theme inline` (`--font-garamond`, `--font-chakra`) et dans `extendTailwindMerge`.

### Accessibilité

- **jsx-a11y en mode strict**, aucun avertissement toléré. `role="list"` reste permis sur `ul` / `ol` : Safari retire la sémantique de liste aux listes sans puces.
- **Chaque `<section>` est reliée à son `<h2>`** par `aria-labelledby` ; un seul `h1` par page, hiérarchie de titres linéaire.
- **Pas d'attribut `title`** pour nommer un élément : `aria-label` ou texte visible.
- **Images** : une vignette dont le bouton porte déjà le nom a `alt=""` ; l'image agrandie porte la description complète. Ornements en `aria-hidden`.
- **Liens externes** : `rel="noopener noreferrer"` et « (nouvel onglet) » réservé aux lecteurs d'écran.
- **Contrastes AA** dans les deux thèmes, focus visibles, `prefers-reduced-motion` respecté (globals.css neutralise animations et transitions), lien d'évitement vers le contenu.

### Composants et briques à réutiliser

- **Gabarits** dans `components/`, **briques** dans `components/ui/`. Avant d'écrire un bloc, chercher la brique : `Container`, `Eyebrow`, `Section`, `CardGrid`, `Body` (`section.tsx`) ; `cardShell`, `interactiveCardShell`, `stretchedLink` (`card-shell.ts`) ; `ArrowList`, `TagList`, `CardCta`, `ButtonLink`, `TextLink`, `BackLink`, `ProjectLinks`, `StatusBadge`, `Timeline`, `Gallery`, `ProjectCover`.
- **Carte entièrement cliquable** : `stretchedLink` sur le lien principal, les autres liens en `relative z-10` ; l'appel en bas de carte (`CardCta`) est décoratif.
- **Galerie** : popover natif (`popover="auto"`), sans JavaScript ; fermeture par Échap ou clic extérieur.
- **Composants serveur** par défaut ; `"use client"` seulement là où il faut un état (sélecteur de thème).

### Types

- **Types et props dans `src/types/<domaine>.ts`** (i18n, layout, profile, project, seo, ui), réexportés par `@/types`. Aucun type inline dans un composant. Exception : un type dérivé d'une valeur reste à côté d'elle (`Lang`, `UI` dans `i18n.ts`).
- Props partagées nommées une fois : `LangProps`, `OptionalLangProps`, `ContentProps`, `ChildrenProps`.

### SEO

- **Metadata** par page via `lib/metadata.ts` : title, description, canonical, hreflang FR / EN, Open Graph, Twitter. Next remplace l'objet `openGraph` du layout au lieu de le fusionner : chaque page le redéclare en entier.
- **og:image** générée par `ImageResponse` (`lib/og.tsx`), une par page.
- **Données structurées** Schema.org (`lib/structured-data.ts`) : `ProfilePage`, `Person`, `WebSite`, un `CreativeWork` par étude de cas, fil d'Ariane. `Project.updatedAt` alimente le sitemap et le JSON-LD : le mettre à jour quand une étude de cas change.
- **Anciennes URL** : redirections 308 vers l'accueil de la langue dans `next.config.ts`. Une page retirée y gagne sa redirection plutôt qu'une 404.

## Gotchas

- **Deux root layouts** (`(fr)` et `(en)`) pour que `<html lang>` soit juste dès le rendu serveur : il n'y a pas de layout racine commun. Ce qui est partagé passe par `RootHtml` ; la 404 porte son propre document (`global-not-found.tsx`).
- **Ancres** : `html` a un `scroll-padding` qui compense l'en-tête fixe ; ne pas ajouter de `scroll-margin` aux sections.
- **Liens de nav** absolus (`/#projets`) pour fonctionner depuis les sous-pages ; les ancres sont en français sur `/`, en anglais sur `/en`.
- **`pnpm build` pendant `pnpm dev`** réécrit `.next` : relancer le serveur de dev ensuite.
- **Package manager : pnpm uniquement** (`packageManager` dans `package.json`).

## Environment Variables

Toutes documentées dans `.env.example`.

- `NEXT_PUBLIC_SITE_URL` : URL publique (metadata, canonical, sitemap, og:image). Requise.

## Deployment

- **Vercel**. Hébergeur cité dans les mentions légales (`lib/legal.ts`) : à revérifier si Vercel change d'adresse.
- **CV** : `public/cv/alexis-delporte-{fr,en}.pdf`, URL stables ; remplacer le fichier sans le renommer.

## Code Style

- **Prettier** : sans points-virgules, guillemets doubles, 2 espaces, 100 colonnes, `trailingComma: es5`, `prettier-plugin-tailwindcss` pour le tri des classes.
- **ESLint** : `next/core-web-vitals` + `next/typescript` + jsx-a11y strict + `eslint-config-prettier` ; variables inutilisées interdites sauf préfixe `_`.
- **TypeScript strict**, alias `@/*` → `src/*`.
- **Commentaires en français**, qui disent pourquoi plutôt que quoi ; JSDoc sur chaque composant et fonction exportés.
- **Commits** : Conventional Commits en français, `type(portée): description` (`feat(projets): …`, `refactor(styles): …`, `fix(a11y): …`, `chore: …`), corps qui explique le pourquoi.
