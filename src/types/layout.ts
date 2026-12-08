import type { ReactNode } from "react"
import type { Lang } from "@/content/i18n"
import type { Alternates } from "@/types/i18n"

/** Layout ou enveloppe qui ne reçoit que ses enfants. */
export type ChildrenProps = { children: ReactNode }

export type RootHtmlProps = { lang: Lang; children: ReactNode }

export type SiteHeaderProps = {
  lang?: Lang
  /** Équivalents FR / EN de la page : affiche le sélecteur de langue. */
  alternates?: Alternates
  /** Cible du bouton Contact : par défaut, la section Contact de l'accueil. */
  contactHref?: string
}

export type PageShellProps = SiteHeaderProps & { children: ReactNode }

/** Colonne de liens du pied de page. */
export type FooterColumnProps = { id: string; title: string; children: ReactNode }

export type NavLink = { href: string; label: string }

/** Rubrique des mentions légales. */
export type LegalArticleProps = { title: string; children: ReactNode }

export type LegalRowProps = { label: string; children: ReactNode; lang: Lang }
