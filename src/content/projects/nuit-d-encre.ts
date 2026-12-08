import bilan from "@/assets/projets/nuit-d-encre/bilan.png"
import bilanCoupDeCoeur from "@/assets/projets/nuit-d-encre/bilan-coup-de-coeur.webp"
import bilanOuverture from "@/assets/projets/nuit-d-encre/bilan-ouverture.webp"
import bilanRecap from "@/assets/projets/nuit-d-encre/bilan-recap.webp"
import bibliotheque from "@/assets/projets/nuit-d-encre/bibliotheque.png"
import citations from "@/assets/projets/nuit-d-encre/citations.png"
import classement from "@/assets/projets/nuit-d-encre/classement.png"
import carnetLecteur from "@/assets/projets/nuit-d-encre/carnet-lecteur.png"
import defi from "@/assets/projets/nuit-d-encre/defi.png"
import ficheLivre from "@/assets/projets/nuit-d-encre/fiche-livre.png"
import fil from "@/assets/projets/nuit-d-encre/fil.png"
import liste from "@/assets/projets/nuit-d-encre/liste.png"
import maLecture from "@/assets/projets/nuit-d-encre/ma-lecture.png"
import mobile from "@/assets/projets/nuit-d-encre/mobile.png"
import noterMaPage from "@/assets/projets/nuit-d-encre/noter-ma-page.png"
import recherche from "@/assets/projets/nuit-d-encre/recherche.png"
import spoiler from "@/assets/projets/nuit-d-encre/spoiler.png"
import type { Project } from "@/types"

/** Source de vérité : CONTEXT.md et la roadmap du dépôt Nuit d'Encre. */
export const nuitDEncre: Project = {
  slug: "nuit-d-encre",
  kind: "personal",
  status: "in-progress",
  stack: [
    "React 19",
    "TypeScript",
    "Vite",
    "Tailwind CSS 4",
    "Radix UI",
    "Apollo Client",
    "GraphQL",
    "Apollo Server 5",
    "TypeGraphQL",
    "TypeORM",
    "PostgreSQL 15",
    "pg_trgm",
    "Vitest",
    "Jest",
    "Docker",
    "pnpm",
    "GitHub Actions",
    "CapRover",
    "nginx",
    "Cloudinary",
    "Brevo",
    "Pino",
    "PostHog",
  ],
  updatedAt: "2026-12-07",
  repo: "https://github.com/AlexDDevv/Nuit-d-Encre",
  demo: "https://nuitdencre.fr/",
  cover: [bilanOuverture, bilanCoupDeCoeur, bilanRecap],
  titleFont: "garamond",
  content: {
    fr: {
      title: "Nuit d'Encre",
      cover: {
        alts: [
          "Ouverture du bilan : « Votre année 2026 ».",
          "Coup de cœur de l'année : Le Petit Prince, noté cinq étoiles.",
          "Récapitulatif : 6 livres, 15 jours de lecture, 2 212 pages, 4 critiques, 3 citations, 2 listes, avec les boutons pour télécharger l'image et partager le lien.",
        ],
        caption: "Le bilan de l'année, ouvert chaque 1er décembre.",
      },
      summary:
        "Plateforme sociale de lecture menée seul de la base de données à la production : bibliothèque, carnet de lecture, citations, listes, bilan de l'année, fil d'activité et gamification, avec les exigences d'un vrai produit en sécurité, RGPD, accessibilité et déploiement.",
      dates: "2024 → aujourd'hui",
      context: [
        "Nuit d'Encre est une bibliothèque en ligne sociale et gamifiée. Chaque lecteur y tient sa bibliothèque et son carnet de lecture, écrit des critiques, relève des citations, compose des listes, suit d'autres lecteurs et gagne de l'XP en enrichissant un catalogue commun.",
        "C'est un projet de démonstration, pas un service commercial, mais je l'ai construit comme un produit à mettre en production : RGPD, CI, déploiement, préprod. Commencé fin 2024, il a été considéré comme terminé en juillet 2026, puis repris en novembre 2026. La reprise a commencé par un audit de sécurité, avant toute nouvelle fonctionnalité.",
      ],
      problem: [
        "Faire grandir un catalogue sans le remplir moi-même, et rendre l'application digne d'une mise en production. Cela posait plusieurs questions : comment récompenser les lecteurs sans qu'on puisse tricher, comment protéger des données personnelles quand l'activité est sociale, et comment faire évoluer le projet sans réintroduire les failles déjà corrigées.",
      ],
      work: [
        "Une gamification au service du catalogue. L'XP récompense autant l'enrichissement du catalogue que la lecture : ajouter un livre, importer une fiche, compléter une fiche incomplète. Les livres importés de Google Books ou d'Open Library arrivent volontairement incomplets, et les compléter rapporte de l'XP.",
        "L'XP ne se perd jamais, et ne se gagne qu'une fois. Retirer de l'XP serait frustrant ; il fallait donc empêcher de la regagner en annulant puis refaisant une action. Chaque gain porte une clé dérivée d'un identifiant stable (livre, ISBN, auteur), garantie par un index unique PostgreSQL dans une table dédiée, y compris en cas de requêtes concurrentes.",
        "Une recherche hybride. Les résultats de la base s'affichent tout de suite, ceux de Google Books et d'Open Library arrivent à côté, dédoublonnés par ISBN et par œuvre, avec l'édition francophone en priorité. La recherche tolère une faute de frappe (pg_trgm) et un ISBN tapé est cherché exactement. Un cache et un budget quotidien d'appels protègent le quota des API externes.",
        "Un carnet de lecture. On note la page atteinte, le jour et une note facultative, partageable note par note. Les relectures sont numérotées et gardent les notes des lectures précédentes. La saisie se fait surtout sur téléphone, souvent le lendemain : l'XP de régularité est donc limitée aux séances d'aujourd'hui et d'hier, pour décourager l'antidatage.",
        "Un social qui protège la vie privée. L'activité est publique, mais la bibliothèque est privée par défaut. La règle s'applique à la lecture des données, dans un seul module : basculer le réglage cache ou réaffiche aussi l'activité passée.",
        "Des fonctionnalités inspirées des applications de lecture existantes (Babelio, Goodreads, StoryGraph) : statut « abandonné », balises spoiler, classement mensuel des lecteurs, défi de lecture annuel.",
        "Le cœur lecteur. Des citations relevées depuis le carnet, publiques ou pour soi seul, floutées si elles divulgâchent, que les autres peuvent aimer. Des listes de lecture privées par défaut, réordonnables, annoncées dans le fil seulement quand elles sont publiques et comptent au moins trois livres. Un bilan de l'année en diapositives plein écran, ouvert à partir du 1er décembre, dont l'image de partage est dessinée en canvas.",
      ],
      technical: [
        {
          label: "Sécurité",
          value:
            "Un audit complet de l'API avant la reprise des fonctionnalités, en six lots : rate limiting fondé sur l'IP réelle, pagination bornée par une classe commune, Apollo Server 5, résolution unique de l'utilisateur courant, sessions révocables, limites de profondeur des requêtes, CSP appliquée. À l'inscription s'ajoutent une adresse email prouvée avant toute connexion (jetons à usage unique dont seul le hash est stocké) et le refus des adresses jetables. Les écritures concurrentes sur les listes d'un lecteur passent l'une après l'autre (verrou PostgreSQL). Une checklist rend le chemin sûr le plus simple pour tout nouvel endpoint.",
        },
        {
          label: "RGPD",
          value:
            "Export des données en JSON ; effacement du compte en une transaction, qui supprime les données personnelles mais conserve les critiques sous « Lecteur supprimé » pour ne pas appauvrir le catalogue commun. Durées de conservation appliquées par une tâche quotidienne : journal d'activité purgé après 13 mois, compte inactif depuis 3 ans prévenu par email 30 jours avant d'être effacé. Polices auto-hébergées et script Google chargé seulement sur les pages de connexion.",
        },
        {
          label: "Accessibilité",
          value:
            "Un design system à base de tokens d'état. Chaque couleur de texte a été mesurée sur les surfaces du thème et mise au niveau WCAG AA ; les contours de champs atteignent 3:1. Lien d'évitement, focus déplacé à chaque changement de page, modales qui retiennent puis rendent le focus, bulles accessibles au clavier à la place des attributs title, un titre d'onglet par page. Le lint jsx-a11y en mode strict fait échouer la CI. Sur téléphone, une barre d'onglets en bas et des feuilles de saisie à portée de pouce.",
        },
        {
          label: "API",
          value:
            "GraphQL avec Apollo Server et TypeGraphQL, PostgreSQL et TypeORM avec migrations versionnées. DataLoaders par requête contre les N+1, valeurs fermées en enums GraphQL, erreurs reconnues par code et non par message.",
        },
        {
          label: "Observabilité",
          value:
            "Logs structurés avec Pino, sans donnée personnelle. Health check qui interroge la base, branché au HEALTHCHECK Docker et à des sondes externes (Upptime, page de statut publique). Suivi d'erreurs PostHog hébergé dans l'UE, limité aux erreurs : ni cookie, ni identifiant de lecteur, ni replay, donc aucun consentement à demander.",
        },
        {
          label: "Tests et CI/CD",
          value:
            "Des tests ciblés sur ce qui coûte cher en cas de bug (authentification, autorisations, XP, RGPD), écrits en TDD. CI GitHub Actions stricte, avec un contrôle du copier-coller (jscpd) dont le seuil ne fait que baisser, branche main protégée, préprod et prod séparées sur CapRover, images Docker multi-stage construites à partir du lockfile vérifié par la CI.",
        },
      ],
      difficulties: [
        {
          label: "XP gagnée en boucle",
          value:
            "Retirer puis remettre une recommandation rapportait de l'XP à chaque fois. Le bug a été découvert en écrivant les tests et corrigé par l'index unique.",
        },
        {
          label: "Une règle durable dans un journal éphémère",
          value:
            "La clé qui empêche de regagner une XP vivait dans le journal d'activité. Avec la purge à 13 mois imposée par le RGPD, chaque récompense serait redevenue disponible. Les clés ont migré dans leur propre table, sans date ni texte, qui vit autant que le compte.",
        },
        {
          label: "Rate limiting contournable",
          value:
            "L'IP venait d'un en-tête fourni par le client, si bien qu'il suffisait d'en changer pour tenter des mots de passe sans limite. Désormais, nginx résout l'IP réelle ; le correctif a été vérifié en conteneur.",
        },
        {
          label: "Prise de compte possible",
          value:
            "Quelqu'un pouvait créer un compte avec l'adresse d'une autre personne, puis garder l'accès après qu'elle s'y était connectée avec Google. Corrigé par la vérification d'email ; une connexion Google sur un compte non vérifié efface aussi le mot de passe et ferme les sessions.",
        },
        {
          label: "Erreurs toujours génériques",
          value:
            "Toute erreur métier arrivait au client comme une erreur serveur, et le front affichait un 404 pour n'importe quelle panne. Découvert en testant l'image de production en local.",
        },
      ],
      result: [
        "Une application en production sur nuitdencre.fr, avec une préprod séparée et une CI qui bloque tout commit non vérifié. Le projet m'a appris à penser chaque couche, pas seulement les fonctionnalités, et que la conception côté utilisateur en fait partie : ce qu'on récompense oriente ce que les utilisateurs font.",
        "Développé avec l'assistance de Claude Code, que j'ai utilisé comme un pair : je fixe les règles (conventions, checklist, tests d'abord) et je relis chaque changement.",
      ],
      gallery: [
        {
          image: recherche,
          caption: "Fig. 1 : Recherche hybride",
          description:
            "Un livre absent du catalogue : les résultats viennent de Google Books et d'Open Library, prêts à être importés.",
        },
        {
          image: ficheLivre,
          caption: "Fig. 2 : Fiche d'un livre",
          description:
            "Note moyenne calculée côté serveur, nombre de critiques et de recommandations, statut de lecture et ajout à une liste.",
        },
        {
          image: spoiler,
          caption: "Fig. 3 : Critique avec spoiler",
          description:
            "Un passage entouré de ||…|| est flouté et se dévoile au clic ou au clavier.",
        },
        {
          image: citations,
          caption: "Fig. 4 : Citations",
          description:
            "Les passages relevés par les lecteurs, triés par likes ou par date ; une citation qui divulgâche reste floutée.",
        },
        {
          image: bibliotheque,
          caption: "Fig. 5 : Bibliothèque",
          description:
            "Statuts de lecture (dont « abandonné »), jauge de pages sur les livres en cours, vue Livres ou Listes.",
        },
        {
          image: liste,
          caption: "Fig. 6 : Liste de lecture",
          description:
            "Une liste publique : description, livres ordonnés avec un mot pour chacun, lien à partager.",
        },
        {
          image: maLecture,
          caption: "Fig. 7 : Ma lecture",
          description:
            "Le bloc de la fiche livre : progression, journal par lecture, relecture numérotée et notes partagées une à une.",
        },
        {
          image: noterMaPage,
          caption: "Fig. 8 : Noter ma page",
          description:
            "Saisie rapide d'une séance : page atteinte, jour de lecture, note ou citation. Seules les séances d'aujourd'hui et d'hier rapportent de l'XP.",
        },
        {
          image: carnetLecteur,
          caption: "Fig. 9 : Carnet d'un autre lecteur",
          description:
            "Lecture seule, ouverte depuis le fil : seules les notes que le lecteur a choisi de partager apparaissent.",
        },
        {
          image: fil,
          caption: "Fig. 10 : Fil d'activité",
          description:
            "Abonnements ou communauté, filtres par type d'action appliqués côté serveur.",
        },
        {
          image: classement,
          caption: "Fig. 11 : Classement",
          description:
            "XP gagnée ce mois-ci, podium et places suivantes, parmi tous les lecteurs ou ses abonnements.",
        },
        {
          image: defi,
          caption: "Fig. 12 : Défi de lecture annuel",
          description:
            "Objectif de l'année, livres lus datés dans l'année et XP versée une seule fois à l'arrivée.",
        },
        {
          image: bilan,
          caption: "Fig. 13 : Bilan de l'année",
          description:
            "Diapositives plein écran ouvertes le 1er décembre : mois par mois, coup de cœur, récapitulatif à télécharger en image.",
        },
        {
          image: mobile,
          caption: "Fig. 14 : Sur téléphone",
          description:
            "Barre d'onglets en bas, carnet et saisie d'une séance en feuille, à portée de pouce.",
        },
      ],
    },
    en: {
      title: "Nuit d'Encre",
      cover: {
        alts: [
          "Opening of the year in review: “Votre année 2026” (your year 2026).",
          "Favourite of the year: Le Petit Prince, rated five stars.",
          "Summary: 6 books, 15 reading days, 2,212 pages, 4 reviews, 3 quotes, 2 lists, with buttons to download the image and share the link.",
        ],
        caption: "The year in review, opening every 1 December.",
      },
      summary:
        "A social reading platform I built on my own, from the database to production: library, reading journal, quotes, lists, year in review, activity feed and gamification, held to the standards of a real product in security, GDPR, accessibility and deployment.",
      dates: "2024 → present",
      context: [
        "Nuit d'Encre is a social, gamified online library. Each reader keeps a library and a reading journal, writes reviews, collects quotes, builds lists, follows other readers and earns XP by enriching a shared catalog.",
        "It is a demo project, not a commercial service, but I built it as a product meant for production: GDPR, CI, deployment, staging. Started in late 2024, it was considered finished in July 2026, then picked up again in November 2026. The restart began with a security audit, before any new feature.",
      ],
      problem: [
        "Growing a catalog without filling it myself, and making the application fit for production. That raised several questions: how to reward readers without letting them cheat, how to protect personal data when activity is social, and how to keep the project moving without reintroducing flaws that had already been fixed.",
      ],
      work: [
        "Gamification that builds the catalog. XP rewards enriching the catalog as much as reading: adding a book, importing a record, completing an incomplete one. Books imported from Google Books or Open Library are deliberately incomplete, and completing them earns XP.",
        "XP is never lost, and only earned once. Taking XP away would be frustrating, so earning it again by undoing and redoing an action had to be prevented. Each gain carries a key derived from a stable identifier (book, ISBN, author), enforced by a PostgreSQL unique index in a dedicated table, including under concurrent requests.",
        "Hybrid search. Database results show up at once, Google Books and Open Library results arrive alongside them, deduplicated by ISBN and by work, with French editions first. Search tolerates a typo (pg_trgm) and a typed ISBN is matched exactly. A cache and a daily call budget protect the external API quota.",
        "A reading journal. Readers log the page reached, the day and an optional note, which can be shared one note at a time. Rereads are numbered and keep the notes from earlier reads. Most entries are made on a phone, often the next day, so consistency XP is limited to sessions dated today or yesterday, to discourage backdating.",
        "A social layer that protects privacy. Activity is public, but the library is private by default. The rule is applied when data is read, in a single module: toggling the setting also hides or shows past activity.",
        "Features inspired by existing reading apps (Babelio, Goodreads, StoryGraph): a “did not finish” status, spoiler tags, a monthly reader leaderboard, a yearly reading challenge.",
        "The reader's core. Quotes collected from the journal, public or private, blurred when they spoil, that others can like. Reading lists, private by default, reorderable, announced in the feed only once public and holding at least three books. A full-screen year in review, opening on December 1st, whose share image is drawn on a canvas.",
      ],
      technical: [
        {
          label: "Security",
          value:
            "A full API audit before resuming feature work, in six batches: rate limiting based on the real client IP, pagination capped by a shared class, Apollo Server 5, a single source for the current user, revocable sessions, query depth limits, an enforced CSP. Sign-up adds an email address proven before any login (single-use tokens, only their hash stored) and rejects disposable addresses. Concurrent writes to a reader's lists run one after another (PostgreSQL lock). A checklist makes the safe path the easiest one for every new endpoint.",
        },
        {
          label: "GDPR",
          value:
            "Data export as JSON; account erasure in a single transaction, which deletes personal data but keeps reviews under “Deleted reader” so the shared catalog is not depleted. Retention periods enforced by a daily job: activity log purged after 13 months, accounts inactive for 3 years warned by email 30 days before erasure. Self-hosted fonts, and the Google script loaded only on the sign-in pages.",
        },
        {
          label: "Accessibility",
          value:
            "A design system built on state tokens. Every text color was measured against the theme surfaces and brought to WCAG AA; form field outlines reach 3:1. Skip link, focus moved on every page change, dialogs that trap then restore focus, keyboard-accessible tooltips instead of title attributes, one tab title per page. Strict jsx-a11y linting fails the CI. On phones, a bottom tab bar and input sheets within thumb reach.",
        },
        {
          label: "API",
          value:
            "GraphQL with Apollo Server and TypeGraphQL, PostgreSQL and TypeORM with versioned migrations. Per-request DataLoaders against N+1 queries, closed values as GraphQL enums, errors identified by code rather than by message.",
        },
        {
          label: "Observability",
          value:
            "Structured logs with Pino, free of personal data. A health check that queries the database, wired to the Docker HEALTHCHECK and to external probes (Upptime, public status page). PostHog error tracking hosted in the EU, errors only: no cookie, no reader identifier, no replay, so no consent to ask for.",
        },
        {
          label: "Testing and CI/CD",
          value:
            "Tests focused on what is costly when broken (authentication, authorization, XP, GDPR), written test-first. Strict GitHub Actions CI, with a copy-paste check (jscpd) whose threshold only goes down, protected main branch, separate staging and production on CapRover, multi-stage Docker images built from the lockfile verified by CI.",
        },
      ],
      difficulties: [
        {
          label: "XP earned in a loop",
          value:
            "Removing and re-adding a recommendation granted XP every time. The bug surfaced while writing tests and was fixed by the unique index.",
        },
        {
          label: "A lasting rule in a short-lived log",
          value:
            "The key preventing XP from being earned twice lived in the activity log. With the 13-month purge required by GDPR, every reward would have become available again. The keys moved to their own table, with no date or text, which lives as long as the account.",
        },
        {
          label: "Bypassable rate limiting",
          value:
            "The IP came from a header supplied by the client, so changing it was enough to try passwords without limit. nginx now resolves the real IP; the fix was verified in a container.",
        },
        {
          label: "Possible account takeover",
          value:
            "Someone could create an account with another person's email address, then keep access after that person signed in with Google. Fixed by email verification; a Google sign-in on an unverified account also wipes its password and closes its sessions.",
        },
        {
          label: "Errors always generic",
          value:
            "Every business error reached the client as a server error, and the front end showed a 404 for any failure. Found by testing the production image locally.",
        },
      ],
      result: [
        "An application in production at nuitdencre.fr, with separate staging and a CI that blocks any unverified commit. The project taught me to think through every layer, not just the features, and that user-side design is part of it: what you reward shapes what users do.",
        "Built with the help of Claude Code, which I used as a pair: I set the rules (conventions, checklist, tests first) and review every change.",
      ],
      gallery: [
        {
          image: recherche,
          caption: "Fig. 1: Hybrid search",
          description:
            "A book missing from the catalog: results come from Google Books and Open Library, ready to import.",
        },
        {
          image: ficheLivre,
          caption: "Fig. 2: Book page",
          description:
            "Server-computed average rating, review and recommendation counts, reading status and adding to a list.",
        },
        {
          image: spoiler,
          caption: "Fig. 3: Review with a spoiler",
          description:
            "A passage wrapped in ||…|| is blurred and revealed on click or from the keyboard.",
        },
        {
          image: citations,
          caption: "Fig. 4: Quotes",
          description:
            "Passages collected by readers, sorted by likes or date; a quote that spoils stays blurred.",
        },
        {
          image: bibliotheque,
          caption: "Fig. 5: Library",
          description:
            "Reading statuses (including “did not finish”), page progress on current reads, Books or Lists view.",
        },
        {
          image: liste,
          caption: "Fig. 6: Reading list",
          description:
            "A public list: description, ordered books with a note for each, a link to share.",
        },
        {
          image: maLecture,
          caption: "Fig. 7: My reading",
          description:
            "The book page block: progress, journal per read, numbered reread and notes shared one at a time.",
        },
        {
          image: noterMaPage,
          caption: "Fig. 8: Log my page",
          description:
            "Quick session entry: page reached, reading day, note or quote. Only sessions dated today or yesterday earn XP.",
        },
        {
          image: carnetLecteur,
          caption: "Fig. 9: Another reader's journal",
          description:
            "Read-only, opened from the feed: only the notes the reader chose to share are shown.",
        },
        {
          image: fil,
          caption: "Fig. 10: Activity feed",
          description: "Following or community, filters by action type applied on the server.",
        },
        {
          image: classement,
          caption: "Fig. 11: Leaderboard",
          description:
            "XP earned this month, podium and following ranks, among all readers or the ones you follow.",
        },
        {
          image: defi,
          caption: "Fig. 12: Yearly reading challenge",
          description:
            "The year's goal, books finished and dated this year, and XP granted once on completion.",
        },
        {
          image: bilan,
          caption: "Fig. 13: Year in review",
          description:
            "Full-screen slides opening on December 1st: month by month, favorite book, a summary to download as an image.",
        },
        {
          image: mobile,
          caption: "Fig. 14: On a phone",
          description: "Bottom tab bar, journal and session entry in a sheet, within thumb reach.",
        },
      ],
    },
  },
}
