import type { ReactNode } from "react"
import { CardCta, TagList } from "@/components/ui/card"
import { ProjectLinks } from "@/components/ui/project-links"
import { Body } from "@/components/ui/section"
import { StatusBadge } from "@/components/ui/status-badge"
import { paths, ui, type Lang } from "@/content/i18n"
import type { Project } from "@/types/project"
import { cn } from "@/lib/utils"
import { interactiveCardShell, stretchedLink } from "@/components/ui/card-shell"

/**
 * Carte d'une étude de cas, partagée par l'accueil et les pages projet.
 * Toute la carte mène à l'étude de cas ; les liens Code / Démo restent cliquables
 * au-dessus du lien étiré. La ligne de liens est poussée en bas (`mt-auto`) pour
 * rester alignée entre des cartes de hauteurs de contenu différentes.
 */
export function ProjectCard({
  project,
  lang,
  children,
}: {
  project: Project
  lang: Lang
  /** Contenu additionnel entre le résumé et la stack. */
  children?: ReactNode
}) {
  const t = ui[lang]
  const content = project.content[lang]
  const href = paths.project(lang, project.slug)

  return (
    <article
      className={cn(interactiveCardShell, "relative flex h-full flex-col gap-3.5 p-6 sm:p-[26px]")}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="text-faint text-meta font-mono">{content.dates}</p>
        {project.status ? <StatusBadge status={project.status} lang={lang} /> : null}
      </div>
      <h3 className="text-card-title font-semibold">
        <a href={href} className={stretchedLink}>
          {content.title}
        </a>
      </h3>
      <Body>{content.summary}</Body>
      {children}
      <TagList
        items={project.stack}
        muted
        label={t.technologiesOf(content.title)}
        className="gap-1.5"
      />
      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-5 gap-y-2 pt-1">
        <CardCta>{t.readCaseStudy}</CardCta>
        <ProjectLinks
          repo={project.repo}
          demo={project.demo}
          lang={lang}
          className="relative z-10"
        />
      </div>
    </article>
  )
}
