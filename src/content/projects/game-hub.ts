import ajouterUnJeu from "@/assets/projets/game-hub/ajouter-un-jeu.png"
import anglaisClavier from "@/assets/projets/game-hub/anglais-clavier.png"
import bibliotheque from "@/assets/projets/game-hub/bibliotheque.png"
import composants from "@/assets/projets/game-hub/composants.png"
import type { Project } from "@/types"

/** Source de vérité : README, CLAUDE.md et docs/FORMATION.md du dépôt game-hub. */
export const gameHub: Project = {
  slug: "game-hub",
  kind: "personal",
  status: "in-progress",
  stack: [
    "Rust",
    "Tauri 2",
    "React 19",
    "TypeScript",
    "Vite",
    "Tailwind CSS 4",
    "SQLite (rusqlite)",
    "serde",
    "thiserror",
    "tokio",
    "i18next",
  ],
  updatedAt: "2026-12-09",
  // Dépôt encore privé : le lien Code apparaîtra à la publication.
  repo: "",
  demo: "",
  skin: "hud",
  content: {
    fr: {
      title: "Game Hub",
      summary:
        "Un launcher de jeux local pour Windows, en Rust et Tauri, qui me sert de formation au Rust : l'IA y joue le formateur, pas le développeur. Design system à thèmes, interface en français et en anglais, pensé dès le départ pour être publié en open source.",
      dates: "Nov. 2026 → aujourd'hui",
      context: [
        "Je suis développeur React et TypeScript, et je voulais apprendre Rust sur un projet que j'utiliserais vraiment. Game Hub est un launcher local, dans l'esprit de Playnite, pour mes jeux installés directement en .exe, hors des boutiques comme Steam ou Epic : on ajoute un jeu, on le lance depuis le hub, et le hub mesure le temps de jeu et affiche jaquettes, bannières et statistiques. Tout reste sur la machine.",
        "Le projet est d'abord une formation. Il est découpé en dix modules, du Rust essentiel à la publication, et chacun se termine par une vraie partie de l'application. Une fois terminé, il sera publié en open source pour que chacun puisse cloner le dépôt et se faire son propre hub.",
      ],
      problem: [
        "Apprendre un langage exigeant sans me faire écrire le code par une IA, tout en gardant le rythme d'un vrai projet. Et poser, avant la première ligne de Rust, des fondations qui tiennent quand d'autres personnes utiliseront l'application : leur propre direction artistique, leur langue, leurs données à ne jamais perdre d'une version à l'autre.",
      ],
      work: [
        "Un parcours de formation en dix modules. Chaque fiche suit le même format : objectifs, lectures précises dans la documentation officielle (le Rust Book, docs.rs, Tauri), énoncé découpé en étapes sans code, critères de validation, défi bonus. La correction n'arrive qu'après ma propre version.",
        "L'IA en formateur. Les instructions du dépôt interdisent à Claude Code d'écrire le Rust à ma place. Quand je bloque, je demande un indice gradué : une piste, puis la notion avec le chapitre à lire, puis un squelette, la solution commentée seulement en dernier recours. Chaque module se termine par une revue de code comme un TP corrigé.",
        "Une direction artistique, « Système » : un HUD holographique sombre et violet. Planche de tokens et maquettes des sept écrans de la V1 et de la V2 (bibliothèque, fiche jeu, statistiques, réglages, ajout d'un jeu, validation du scan de dossiers).",
        "Un design system à thèmes, avant les pages. Un fichier fixe le contrat des tokens (rôles, échelle typographique, formes, effets) ; un thème ne fait que donner des valeurs aux couleurs, aux polices et à la couleur des lueurs. Les palettes par défaut de Tailwind sont désactivées : une couleur hors thème ne peut pas s'écrire par accident.",
        "Une interface bilingue dès le départ. Français et anglais avec i18next, clés typées : une traduction manquante ou une clé mal écrite ne compile pas. Rust ne renvoie que des codes d'erreur stables, que le front traduit.",
        "La préparation de l'open source. Licence MIT ou Apache-2.0 au choix, comme l'écosystème Rust ; identifiant d'application définitif, qui fixe le dossier de données de chaque utilisateur ; règles écrites : aucune clé d'API dans le dépôt, application utilisable sans clé, migrations jamais modifiées une fois publiées.",
      ],
      technical: [
        {
          label: "Architecture",
          value:
            "Tauri 2 : une fenêtre native légère, un front React, un back en Rust. Le front ne touche jamais au système : il appelle des commandes Rust et écoute les événements qu'elles émettent. SQLite pour les jeux et les sessions, parce que les statistiques demandent des sommes et des regroupements par période ; un fichier JSON suffit pour les réglages. Les visuels sont téléchargés une seule fois puis servis depuis le disque.",
        },
        {
          label: "Accessibilité",
          value:
            "Un launcher se pilote au clavier, et bientôt à la manette : chaque contraste du thème a été calculé (texte à 4,5:1 au moins, contour des champs à 3:1), le focus reste toujours visible, les modales reposent sur l'élément <dialog> natif, qui retient le focus et le rend au déclencheur. Mouvement réduit respecté, et un réglage qui éteint toutes les lueurs.",
        },
        {
          label: "Méthode",
          value:
            "Des sources officielles pour chaque notion, avec le chapitre et le temps de lecture. Des tests unitaires dès le module 2, écrits avant le code quand une règle s'y prête (nettoyage des noms de dossiers, formatage du temps de jeu). Une checklist pour chaque nouvelle commande Rust : erreur typée, aucun unwrap hors des tests, entrées validées côté Rust, permissions Tauri minimales.",
        },
        {
          label: "Répartition avec l'IA",
          value:
            "Le Rust et Tauri sont l'objet de la formation : je les écris moi-même. Le design, la configuration et le front React pur sont hors formation : Claude Code les produit sous les règles que je fixe (tokens, accessibilité, traduction), et je relis chaque changement.",
        },
      ],
      difficulties: [
        {
          label: "Des noms de tokens qui se percutent",
          value:
            "Avec Tailwind, le fond « bg-base » donnait la classe bg-bg-base, et un texte « text-base » serait entré en conflit avec la taille de texte du même nom. Les couleurs ont été renommées par rôle (canvas, foreground, muted).",
        },
        {
          label: "Une maquette belle mais inaccessible",
          value:
            "La bordure de la maquette ne contrastait qu'à 1,6:1, et les champs retiraient le contour de focus. Un token dédié aux champs, dérivé de la couleur principale, atteint 3:1, et un focus visible a été rétabli partout.",
        },
        {
          label: "Des équerres qui cassaient la modale",
          value:
            "L'ornement des coins repositionnait l'élément <dialog> lui-même, qui perdait son centrage. Les équerres sont passées sur le panneau intérieur.",
        },
      ],
      result: [
        "Pas encore de Rust : à ce stade, le cadre est posé. Parcours, design system, traduction, règles d'open source et briques d'interface sont en place ; le module 2 (le modèle de données, les erreurs typées, les premières commandes et leurs tests) commence.",
        "Cette page suivra l'avancement, module après module, jusqu'à une première version installable publiée sur GitHub.",
      ],
      gallery: [
        {
          image: bibliotheque,
          caption: "Fig. 1 : Grille de jeux et chiffres clés",
          description:
            "Jaquettes de repli qui portent le nom du jeu, temps de jeu en police mono, bandeaux de statistiques. Données fictives.",
        },
        {
          image: composants,
          caption: "Fig. 2 : Champs et réglages",
          description:
            "Champ de chemin avec vérification, aide sous le champ, erreur, liste à vérifier, interrupteurs, pastilles d'état toujours doublées d'un texte.",
        },
        {
          image: ajouterUnJeu,
          caption: "Fig. 3 : Ajouter un jeu",
          description:
            "Modale bâtie sur <dialog> : focus retenu, fermeture par Échap ou clic sur le voile, focus rendu au bouton qui l'a ouverte.",
        },
        {
          image: anglaisClavier,
          caption: "Fig. 4 : Interface anglaise, navigation au clavier",
          description:
            "La même vitrine en anglais, langue choisie d'après celle du système ; le focus clavier est visible sur la navigation.",
        },
      ],
    },
    en: {
      title: "Game Hub",
      summary:
        "A local game launcher for Windows, built with Rust and Tauri, that I use to learn Rust: AI plays the trainer, not the developer. Themeable design system, French and English interface, designed from the start to be released as open source.",
      dates: "Nov. 2026 → present",
      context: [
        "I am a React and TypeScript developer, and I wanted to learn Rust on a project I would actually use. Game Hub is a local launcher, in the spirit of Playnite, for my games installed directly as .exe files, outside stores like Steam or Epic: you add a game, launch it from the hub, and the hub tracks playtime and shows covers, banners and statistics. Everything stays on the machine.",
        "The project is first and foremost a training course. It is split into ten modules, from Rust essentials to publication, and each one ends with a real part of the application. Once finished, it will be released as open source so anyone can clone the repository and build their own hub.",
      ],
      problem: [
        "Learning a demanding language without having an AI write the code for me, while keeping the pace of a real project. And laying down, before the first line of Rust, foundations that hold once other people use the application: their own art direction, their language, their data never to be lost from one version to the next.",
      ],
      work: [
        "A ten-module training course. Every module sheet follows the same format: goals, precise readings in the official documentation (the Rust Book, docs.rs, Tauri), an exercise broken into steps with no code, validation criteria, a bonus challenge. The solution only comes after my own version.",
        "AI as a trainer. The repository's instructions forbid Claude Code from writing the Rust for me. When I get stuck, I ask for a graded hint: a lead, then the concept with the chapter to read, then a skeleton, and the commented solution only as a last resort. Each module ends with a code review, like a marked assignment.",
        "An art direction, “Système”: a dark, purple holographic HUD. Token sheet and mockups of the seven V1 and V2 screens (library, game page, statistics, settings, add a game, folder scan review).",
        "A themeable design system, before any page. One file sets the token contract (roles, type scale, shapes, effects); a theme only provides values for colours, fonts and glow colour. Tailwind's default palettes are disabled: an off-theme colour cannot be written by accident.",
        "A bilingual interface from day one. French and English with i18next and typed keys: a missing translation or a misspelled key does not compile. Rust only returns stable error codes, which the front end translates.",
        "Getting ready for open source. MIT or Apache-2.0 licence, at the user's choice, as is customary in the Rust ecosystem; a final application identifier, which sets every user's data folder; written rules: no API key in the repository, the app works without a key, migrations are never edited once released.",
      ],
      technical: [
        {
          label: "Architecture",
          value:
            "Tauri 2: a lightweight native window, a React front end, a Rust back end. The front end never touches the system: it calls Rust commands and listens to the events they emit. SQLite for games and play sessions, because statistics need sums and grouping by period; a JSON file is enough for settings. Artwork is downloaded once, then served from disk.",
        },
        {
          label: "Accessibility",
          value:
            "A launcher is driven by keyboard, and soon by gamepad: every contrast in the theme was calculated (text at 4.5:1 or more, field borders at 3:1), focus is always visible, and modals rely on the native <dialog> element, which traps focus and returns it to the trigger. Reduced motion is respected, and a setting turns off every glow.",
        },
        {
          label: "Method",
          value:
            "Official sources for every concept, with the chapter and reading time. Unit tests from module 2 onwards, written before the code when a rule lends itself to it (cleaning folder names, formatting playtime). A checklist for every new Rust command: typed error, no unwrap outside tests, inputs validated on the Rust side, minimal Tauri permissions.",
        },
        {
          label: "Sharing the work with AI",
          value:
            "Rust and Tauri are what the course is about: I write them myself. Design, configuration and plain React front end are outside the course: Claude Code produces them under the rules I set (tokens, accessibility, translation), and I review every change.",
        },
      ],
      difficulties: [
        {
          label: "Colliding token names",
          value:
            "With Tailwind, a “bg-base” background produced the class bg-bg-base, and a “text-base” colour would have clashed with the text size of the same name. Colours were renamed by role (canvas, foreground, muted).",
        },
        {
          label: "A beautiful but inaccessible mockup",
          value:
            "The mockup's border only reached a 1.6:1 contrast, and its fields removed the focus outline. A dedicated field token, derived from the primary colour, reaches 3:1, and a visible focus was restored everywhere.",
        },
        {
          label: "Corner brackets that broke the modal",
          value:
            "The corner ornament repositioned the <dialog> element itself, which lost its centring. The brackets moved to the inner panel.",
        },
      ],
      result: [
        "No Rust yet: at this stage, the groundwork is laid. Training course, design system, translation, open-source rules and interface building blocks are in place; module 2 (the data model, typed errors, the first commands and their tests) is starting.",
        "This page will follow the progress, module by module, up to a first installable release published on GitHub.",
      ],
      gallery: [
        {
          image: bibliotheque,
          caption: "Fig. 1: Game grid and key figures",
          description:
            "Fallback covers carrying the game's name, playtime in a monospace font, statistics strips. Sample data.",
        },
        {
          image: composants,
          caption: "Fig. 2: Fields and settings",
          description:
            "Path field with validation, hint under the field, error, a choice to review, switches, status dots always paired with text.",
        },
        {
          image: ajouterUnJeu,
          caption: "Fig. 3: Add a game",
          description:
            "A modal built on <dialog>: focus trapped, closed with Escape or a click on the backdrop, focus returned to the button that opened it.",
        },
        {
          image: anglaisClavier,
          caption: "Fig. 4: English interface, keyboard navigation",
          description:
            "The same showcase in English, the language picked from the system's; keyboard focus is visible on the navigation.",
        },
      ],
    },
  },
}
