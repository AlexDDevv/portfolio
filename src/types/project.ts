import type { StaticImageData } from "next/image"
import type { ReactNode } from "react"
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

/** Police du titre de l'étude de cas, empruntée au projet. Absente = police du site. */
export type ProjectTitleFont = "garamond"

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
  titleFont?: ProjectTitleFont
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
}

export type ParagraphsProps = { items: string[] }

export type LabelledListProps = { entries: LabelledEntry[] }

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
