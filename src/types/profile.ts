import type { ReactNode } from "react"
import type { Lang } from "@/content/i18n"

export type TimelineItem = {
  title: string
  org: string
  dates: string
  /** Étude de cas liée, ex. l'expérience Likewatt. */
  caseStudy?: string
}

export type Profile = {
  subtitle: string
  location: string
  intro: string
  experiences: TimelineItem[]
  education: TimelineItem[]
}

/** Entrée de frise prête à afficher. */
export type TimelineEntry = {
  title: string
  org: string
  dates: string
  /** Contenu additionnel sous l'entrée, ex. un lien vers une étude de cas. */
  extra?: ReactNode
}

export type TimelineProps = { items: TimelineEntry[] }

export type ContactLinksProps = {
  lang: Lang
  /** Affiche aussi la valeur (adresse, identifiant) : section Contact. */
  detailed?: boolean
  className?: string
}
