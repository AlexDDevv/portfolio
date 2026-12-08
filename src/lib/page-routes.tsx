import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArticlePage, articleAlternates } from "@/components/article-page"
import { ProjectPage } from "@/components/project-page"
import { articles, getArticle } from "@/content/articles"
import { paths, type Lang } from "@/content/i18n"
import { getProject, projects } from "@/content/projects"
import { pageMetadata } from "@/lib/metadata"
import { renderOgImage } from "@/lib/og"

/*
 * Fabriques des routes dynamiques, une par type de page : les fichiers de
 * app/(fr) et app/(en) ne diffèrent que par la langue. `dynamicParams` reste
 * écrit dans chaque fichier, Next le lisant sans exécuter le module.
 */

type SlugParams = { params: Promise<{ slug: string }> }

const caseStudyLabel = { fr: "Étude de cas", en: "Case study" } satisfies Record<Lang, string>

/** Étude de cas : /projets/[slug] et /en/projects/[slug]. */
export function projectRoute(lang: Lang) {
  return {
    generateStaticParams: () => projects.map((project) => ({ slug: project.slug })),

    async generateMetadata({ params }: SlugParams): Promise<Metadata> {
      const project = getProject((await params).slug)
      if (!project) return {}
      const content = project.content[lang]
      return pageMetadata({
        lang,
        title: `${content.title}, ${caseStudyLabel[lang].toLowerCase()}`,
        description: content.summary,
        alternates: {
          fr: paths.project("fr", project.slug),
          en: paths.project("en", project.slug),
        },
        type: "article",
      })
    },

    async Page({ params }: SlugParams) {
      const project = getProject((await params).slug)
      if (!project) notFound()
      return <ProjectPage project={project} lang={lang} />
    },
  }
}

/** Image Open Graph d'une étude de cas. */
export function projectOgRoute(lang: Lang) {
  const kicker = `${caseStudyLabel[lang]} · Alexis Delporte`
  return {
    alt: kicker,
    generateStaticParams: () => projects.map((project) => ({ slug: project.slug })),

    async Image({ params }: SlugParams) {
      const project = getProject((await params).slug)
      const content = project?.content[lang]
      return renderOgImage({
        kicker,
        title: content?.title ?? "Alexis Delporte",
        subtitle: project?.stack.slice(0, 5).join(" · ") ?? "",
        footer: content?.dates ?? "",
      })
    },
  }
}

/** Article : /articles/[slug] et /en/articles/[slug]. */
export function articleRoute(lang: Lang) {
  return {
    generateStaticParams: () => articles.map((article) => ({ slug: article.content[lang].slug })),

    async generateMetadata({ params }: SlugParams): Promise<Metadata> {
      const article = getArticle(lang, (await params).slug)
      if (!article) return {}
      const c = article.content[lang]
      return pageMetadata({
        lang,
        title: c.metaTitle,
        absoluteTitle: true,
        description: c.description,
        alternates: articleAlternates(article),
        type: "article",
      })
    },

    async Page({ params }: SlugParams) {
      const article = getArticle(lang, (await params).slug)
      if (!article) notFound()
      return <ArticlePage article={article} lang={lang} />
    },
  }
}

/** Image Open Graph d'un article. */
export function articleOgRoute(lang: Lang) {
  return {
    alt: "Article · Alexis Delporte",
    generateStaticParams: () => articles.map((article) => ({ slug: article.content[lang].slug })),

    async Image({ params }: SlugParams) {
      const c = getArticle(lang, (await params).slug)?.content[lang]
      return renderOgImage({
        kicker: "Article · Alexis Delporte",
        title: c?.keywords.slice(1, 3).join(" · ") ?? "Article",
        subtitle: c?.title ?? "",
        footer: "alexisdelporte.dev",
      })
    },
  }
}
