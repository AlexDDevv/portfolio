import type { Lang } from "@/content/i18n"
import type { Alternates } from "@/types/i18n"

export type PageMetadataInput = {
  lang: Lang
  title: string
  description: string
  alternates: Alternates
  type?: "website" | "article"
  /** Titre affiché tel quel, sans le suffixe « | Alexis Delporte » (accueil). */
  absoluteTitle?: boolean
  keywords?: string[]
}

export type OgImageInput = {
  kicker: string
  title: string
  subtitle: string
  footer: string
}

/** Paramètres d'une route dynamique [slug]. */
export type SlugParams = { params: Promise<{ slug: string }> }

export type StructuredDataProps = { data: object }
