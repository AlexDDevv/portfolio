import type { StaticImageData } from "next/image"
import type { ComponentType, ReactNode } from "react"
import type { Lang } from "@/content/i18n"

/** Statut affiché en badge. Absent = pas de badge (ex. un poste salarié). */
export type ProjectStatus = "in-progress" | "done" | "stopped"

export type GalleryItem = {
  image: StaticImageData
  /** Titre de la figure, ex. « Fig. 1 : Recherche de livres ». */
  caption: string
  description?: string
}

/** Ligne intitulé / texte : choix techniques, difficultés. */
export type LabelledEntry = { label: string; value: string }

/** Contenu rédigé d'une étude de cas, dans une langue. */
export type ProjectContent = {
  title: string
  /** Résumé court : cartes et meta description. */
  summary: string
  dates: string
  /** Chaque section est une liste de paragraphes. */
  context: string[]
  problem: string[]
  /** Ce que j'ai fait, en liste à puces. */
  work: string[]
  /** Détail des choix techniques, par domaine. Vide = bloc masqué. */
  technical: LabelledEntry[]
  /** Obstacles rencontrés en route et leur correctif. Absent ou vide = bloc masqué. */
  difficulties?: LabelledEntry[]
  result: string[]
  gallery: GalleryItem[]
  /** Ce que le projet démontre : affiché sur la carte de l'accueil. */
  highlights?: string[]
  /** Couverture : description de chaque écran (ordre de `Project.cover`) et légende. */
  cover?: { alts: CoverTriple<string>; caption: string }
}

/** Habillages disponibles (src/components/skins). Absent = gabarit par défaut. */
export type ProjectSkinName = "book" | "hud"

/** Blocs de l'étude de cas, dans leur ordre d'affichage. Leur id sert d'ancre. */
export type ProjectBlockId =
  | "contexte"
  | "probleme"
  | "realisation"
  | "difficultes"
  | "resultat"
  | "stack"
  | "liens"
  | "apercus"

/** Un bloc de l'étude de cas. `appendix` : stack, liens, aperçus, que l'habillage peut sortir de la numérotation. */
export type ProjectBlock = {
  id: ProjectBlockId
  title: string
  content: ReactNode
  appendix?: boolean
}

/**
 * Habillage d'une étude de cas : il change le décor (polices, ornements,
 * intitulés), jamais le contenu ni l'ordre des blocs. Tout champ absent garde le
 * rendu par défaut ; un nouvel habillage ne touche donc pas `project-page.tsx`
 * tant qu'il se contente de ces points d'accroche.
 */
export type ProjectSkin = {
  /** Classe de l'<article> : variables de police, par exemple. */
  rootClassName?: string
  /** Titre de la page (h1), titres de blocs (h2), intertitres (h3). */
  titleClassName?: string
  headingClassName?: string
  subheadingClassName?: string
  /** Intitulés des listes « Choix techniques » et « Difficultés ». */
  termClassName?: string
  /** Lettrine du premier paragraphe du contexte (classes `first-letter:`). */
  dropCapClassName?: string
  /** Surtitre d'un bloc numéroté, à la place de « 01 ». */
  BlockLabel?: ComponentType<SkinBlockLabelProps>
  /** Ornement en tête de chaque bloc, purement décoratif. */
  Ornament?: ComponentType
  /** Sommaire des blocs numérotés, sous les liens de l'en-tête. */
  Contents?: ComponentType<SkinContentsProps>
  /** Rendu de la stack, à la place des étiquettes. */
  Stack?: ComponentType<SkinStackProps>
  /** Titres de blocs remplacés. */
  blockTitles?: (lang: Lang) => Partial<Record<ProjectBlockId, string>>
  /** Stack, liens et aperçus sortent de la numérotation (annexes). */
  unnumberedAppendix?: boolean
  /** Réécrit la légende des captures, ex. « Fig. 3 : » → « Planche III · ». */
  formatCaption?: (caption: string, lang: Lang) => string
}

/** `index` : rang du bloc parmi les blocs numérotés, à partir de 0. */
export type SkinBlockLabelProps = { index: number; lang: Lang }

export type SkinContentsProps = {
  blocks: { id: ProjectBlockId; title: string }[]
  lang: Lang
}

export type SkinStackProps = { items: string[]; label: string; lang: Lang }

export type Project = {
  slug: string
  /** `personal` : projet perso, listé sur l'accueil. `work` : expérience en entreprise. */
  kind: "personal" | "work"
  status?: ProjectStatus
  stack: string[]
  /** Dernière révision de l'étude de cas (AAAA-MM-JJ) : sitemap et JSON-LD. */
  updatedAt: string
  /** Liens Code / Démo : une chaîne vide masque le lien. */
  repo?: string
  demo?: string
  /** Trois écrans en éventail à côté du titre, dans l'ordre du récit. */
  cover?: CoverTriple<StaticImageData>
  skin?: ProjectSkinName
  content: Record<Lang, ProjectContent>
}

export type ProjectPageProps = { project: Project; lang: Lang }

export type ProjectCardProps = {
  project: Project
  lang: Lang
  /** Contenu additionnel entre le résumé et la stack. */
  children?: ReactNode
}

export type ProjectLinksProps = {
  repo?: string
  demo?: string
  lang: Lang
  className?: string
}

export type StatusBadgeProps = { status: ProjectStatus; lang: Lang }

export type GalleryProps = {
  items: GalleryItem[]
  lang: Lang
  idPrefix: string
  /** Réécriture de la légende par l'habillage. */
  formatCaption?: (caption: string) => string
}

export type ParagraphsProps = {
  items: string[]
  /** Classes du premier paragraphe seul : la lettrine d'un habillage. */
  firstClassName?: string
}

export type LabelledListProps = { entries: LabelledEntry[]; termClassName?: string }

/**
 * Trois écrans d'une couverture, dans l'ordre du récit : le premier part à
 * gauche, le deuxième à droite, le dernier au centre, au-dessus des deux autres.
 */
export type CoverTriple<T> = readonly [T, T, T]

export type ProjectCoverProps = {
  screens: CoverTriple<StaticImageData>
  alts: CoverTriple<string>
  caption: string
}
