import type { Lang } from "@/content/i18n"

export type ArticleBlock =
  | { type: "h2"; id: string; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }

export type ArticleContent = {
  /** Segment d'URL, sans le préfixe /articles. */
  slug: string
  title: string
  /** Title complet, sans suffixe de marque ajouté. */
  metaTitle: string
  description: string
  /** Chapeau affiché sous le titre. */
  lead: string
  /** Mots-clés de l'article (JSON-LD). */
  keywords: string[]
  /** Résumé en points clés, en tête d'article : la partie que citent les moteurs IA. */
  takeaways: string[]
  blocks: ArticleBlock[]
}

export type Article = {
  key: string
  /** AAAA-MM-JJ */
  publishedAt: string
  updatedAt: string
  /** Étude de cas liée. */
  project?: string
  readingMinutes: number
  content: Record<Lang, ArticleContent>
}

export type ArticlePageProps = { article: Article; lang: Lang }

export type ArticleBlockProps = { block: ArticleBlock }

/** Texte où le `code` entre backticks passe en monospace. */
export type InlineTextProps = { text: string }
