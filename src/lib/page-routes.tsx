import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ProjectPage } from "@/components/project-page"
import { paths, type Lang } from "@/content/i18n"
import { getProject, projects } from "@/content/projects"
import { pageMetadata } from "@/lib/metadata"
import { renderOgImage } from "@/lib/og"
import type { SlugParams } from "@/types"

/*
 * Fabriques des routes dynamiques, une par type de page : les fichiers de
 * app/(fr) et app/(en) ne diffèrent que par la langue. `dynamicParams` reste
 * écrit dans chaque fichier, Next le lisant sans exécuter le module.
 */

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

