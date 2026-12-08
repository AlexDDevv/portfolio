import type { Lang } from "@/content/i18n"

/** Équivalents FR / EN d'une page : hreflang, sitemap, sélecteur de langue. */
export type Alternates = Record<Lang, string>

/** Props des composants qui ne dépendent que de la langue. */
export type LangProps = { lang: Lang }

/** Langue facultative, français par défaut. */
export type OptionalLangProps = { lang?: Lang }

export type LangSwitcherProps = { lang: Lang; alternates: Alternates }
