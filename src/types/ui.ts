import type { ComponentPropsWithoutRef, ReactNode } from "react"
import type { Lang } from "@/content/i18n"

export type Theme = "light" | "dark"

/** Bloc à contenu libre, classes de l'appelant fusionnées par cn(). */
export type ContentProps = { children: ReactNode; className?: string }

export type EyebrowProps = {
  children: ReactNode
  /** `span` dans un contenu en ligne (lien, bouton). */
  as?: "p" | "span"
  id?: string
}

export type CardGridProps = {
  children: ReactNode
  columns?: 2 | 3 | 4
  className?: string
}

export type SectionProps = {
  /** Sert d'ancre de navigation et de préfixe à l'id du titre. */
  id: string
  eyebrow: string
  title: string
  /** Paragraphe d'introduction optionnel, sous le titre. */
  intro?: string
  children: ReactNode
  /** Fond légèrement plus clair, alterné d'une section à l'autre. */
  alt?: boolean
}

export type TextLinkProps = {
  href: string
  children: ReactNode
  /** `accent` pour un lien ambre mis en avant, `subtle` pour un lien secondaire. */
  tone?: "accent" | "subtle"
  /** Ouvre dans un nouvel onglet, avec `rel` sécurisé et la mention lue par les lecteurs d'écran. */
  external?: boolean
  /** Flèche décorative « → ». Indépendante de `external` : la maquette n'en met pas partout. */
  arrow?: boolean
  className?: string
  /** Langue de la mention « nouvel onglet » lue par les lecteurs d'écran. */
  lang?: Lang
}

export type BackLinkProps = { href: string; children: ReactNode }

export type ButtonVariant = "primary" | "outline" | "pill"

export type ButtonLinkProps = {
  href: string
  variant?: ButtonVariant
  children: ReactNode
  className?: string
  /** Ouvre dans un nouvel onglet, avec `rel` sécurisé et la mention lue par les lecteurs d'écran. */
  external?: boolean
  /** Flèche décorative « → ». */
  arrow?: boolean
  /** Langue de la mention « nouvel onglet » lue par les lecteurs d'écran. */
  lang?: Lang
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "className" | "lang">

export type TagProps = { children: ReactNode; muted?: boolean }

export type TagListProps = {
  items: readonly string[]
  muted?: boolean
  /** Nom accessible de la liste, ex. « Technologies utilisées ». */
  label: string
  className?: string
}

export type CardCtaProps = { children: ReactNode }

export type ArrowListProps = {
  items: string[]
  /** Rendu d'un élément, ex. avec le code en ligne d'un article. */
  render?: (item: string) => ReactNode
  className?: string
  /** Taille et interlignage des éléments. */
  itemClassName?: string
}

export type LogoProps = {
  size?: number
  /** Logo visible dès l'arrivée (en-tête) : chargé sans attendre. */
  priority?: boolean
  /** Masque le nom sous 1024 px : la navigation a besoin de la place. */
  compact?: boolean
}

export type IconProps = { className?: string }
