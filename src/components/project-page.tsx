import { PageShell } from "@/components/page-shell"
import { ProjectCard } from "@/components/project-card"
import { StructuredData } from "@/components/structured-data"
import { ArrowList } from "@/components/ui/arrow-list"
import { TagList } from "@/components/ui/card"
import { Gallery } from "@/components/ui/gallery"
import { defaultSkin, skins } from "@/components/skins"
import { ProjectCover } from "@/components/ui/project-cover"
import { ProjectLinks } from "@/components/ui/project-links"
import { CardGrid, Container, Eyebrow } from "@/components/ui/section"
import { StatusBadge } from "@/components/ui/status-badge"
import { paths, ui } from "@/content/i18n"
import { projects } from "@/content/projects"
import { buildProjectStructuredData } from "@/lib/structured-data"
import { cn } from "@/lib/utils"
import type { LabelledListProps, ParagraphsProps, ProjectBlock, ProjectPageProps } from "@/types"

/**
 * Étude de cas : Contexte / Problème / Ce que j'ai fait / Difficultés / Résultat / Stack / Liens / Aperçus.
 * Un habillage (`project.skin`, src/components/skins) change le décor, jamais le contenu ni l'ordre.
 */
export function ProjectPage({ project, lang }: ProjectPageProps) {
  const t = ui[lang]
  const c = project.content[lang]
  const others = projects.filter((other) => other.slug !== project.slug)
  const hasLinks = Boolean(project.repo || project.demo)
  const skin = project.skin ? skins[project.skin] : defaultSkin
  const titles = skin.blockTitles?.(lang) ?? {}
  const formatCaption = skin.formatCaption

  // Numérotation continue : les blocs absents (liens, aperçus) ne laissent pas de trou.
  // `appendix` : hors numérotation quand l'habillage le demande.
  const baseBlocks: ProjectBlock[] = [
    {
      id: "contexte",
      title: t.context,
      content: <Paragraphs items={c.context} firstClassName={skin.dropCapClassName} />,
    },
    { id: "probleme", title: t.problem, content: <Paragraphs items={c.problem} /> },
    {
      id: "realisation",
      title: t.work,
      content: (
        <div className="grid gap-10">
          <ArrowList items={c.work} className="gap-3.5" itemClassName="text-body leading-[1.7]" />
          {c.technical.length > 0 ? (
            <div className="grid gap-5">
              <h3 className={cn("text-heading-sm font-semibold", skin.subheadingClassName)}>
                {t.technical}
              </h3>
              <LabelledList entries={c.technical} termClassName={skin.termClassName} />
            </div>
          ) : null}
        </div>
      ),
    },
    ...(c.difficulties && c.difficulties.length > 0
      ? ([
          {
            id: "difficultes",
            title: t.difficulties,
            content: <LabelledList entries={c.difficulties} termClassName={skin.termClassName} />,
          },
        ] satisfies ProjectBlock[])
      : []),
    { id: "resultat", title: t.result, content: <Paragraphs items={c.result} /> },
    {
      id: "stack",
      title: t.stack,
      appendix: true,
      content: skin.Stack ? (
        <skin.Stack items={project.stack} label={t.technologiesOf(c.title)} lang={lang} />
      ) : (
        <TagList items={project.stack} label={t.technologiesOf(c.title)} />
      ),
    },
    ...(hasLinks
      ? ([
          {
            id: "liens",
            title: t.links,
            appendix: true,
            content: <ProjectLinks repo={project.repo} demo={project.demo} lang={lang} />,
          },
        ] satisfies ProjectBlock[])
      : []),
    ...(c.gallery.length > 0
      ? ([
          {
            id: "apercus",
            title: t.previews,
            appendix: true,
            content: (
              <Gallery
                items={c.gallery}
                lang={lang}
                idPrefix={`${project.slug}-shot`}
                formatCaption={formatCaption && ((caption) => formatCaption(caption, lang))}
              />
            ),
          },
        ] satisfies ProjectBlock[])
      : []),
  ]
  const blocks = baseBlocks.map((block) => ({ ...block, title: titles[block.id] ?? block.title }))
  const isNumbered = (block: ProjectBlock) => !(skin.unnumberedAppendix && block.appendix)
  const numbered = blocks.filter(isNumbered)

  return (
    <>
      <StructuredData data={buildProjectStructuredData(project, lang)} />
      <PageShell
        lang={lang}
        alternates={{
          fr: paths.project("fr", project.slug),
          en: paths.project("en", project.slug),
        }}
      >
        <article aria-labelledby="project-title" className={skin.rootClassName}>
          <header className="overflow-x-clip">
            {/* Avec couverture, l'en-tête sort du conteneur sur grand écran : une
                marge alignée sur celle du conteneur, le texte, puis la couverture
                calée contre le bord droit de l'écran, de largeur plafonnée. */}
            <div
              className={cn(
                "mx-auto grid w-full max-w-[1080px] gap-x-12 gap-y-14 px-6 py-20 sm:py-24",
                project.cover &&
                  "lg:max-w-none lg:grid-cols-[max(0rem,calc((100%+1.5rem-1080px)/2))_minmax(0,1fr)_minmax(0,min(56rem,48%))] lg:items-center lg:gap-x-0 lg:pr-0 lg:pl-6"
              )}
            >
              <div
                className={cn(
                  "grid content-start gap-6",
                  project.cover && "lg:col-start-2 lg:pr-12"
                )}
              >
                <Eyebrow>{t.caseStudy}</Eyebrow>
                <h1 id="project-title" className={cn("heading-display", skin.titleClassName)}>
                  {c.title}
                </h1>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <p className="text-accent text-body-sm tracking-mono font-mono">{c.dates}</p>
                  {project.status ? <StatusBadge status={project.status} lang={lang} /> : null}
                </div>
                <p className="text-lead max-w-[44ch] text-pretty">{c.summary}</p>
                <ProjectLinks repo={project.repo} demo={project.demo} lang={lang} />
                {skin.Contents ? <skin.Contents blocks={numbered} lang={lang} /> : null}
              </div>
              {project.cover && c.cover ? (
                <ProjectCover
                  screens={project.cover}
                  alts={c.cover.alts}
                  caption={c.cover.caption}
                />
              ) : null}
            </div>
          </header>

          {blocks.map((block, i) => {
            const rank = numbered.indexOf(block)
            return (
              <section
                key={block.id}
                id={block.id}
                aria-labelledby={`${block.id}-title`}
                className={cn("border-line border-t", i % 2 === 0 && "bg-ink-alt")}
              >
                {skin.Ornament ? <skin.Ornament /> : null}
                <Container
                  className={cn(
                    "grid gap-6 py-12 sm:py-16 md:grid-cols-[220px_1fr] md:gap-12",
                    skin.Ornament && "pt-6 sm:pt-6"
                  )}
                >
                  <div className="grid content-start gap-2">
                    {rank < 0 ? null : skin.BlockLabel ? (
                      <skin.BlockLabel index={rank} lang={lang} />
                    ) : (
                      <Eyebrow>{String(rank + 1).padStart(2, "0")}</Eyebrow>
                    )}
                    <h2
                      id={`${block.id}-title`}
                      className={cn("heading-block", skin.headingClassName)}
                    >
                      {block.title}
                    </h2>
                  </div>
                  <div className="max-w-[760px] min-w-0">{block.content}</div>
                </Container>
              </section>
            )
          })}
        </article>

        <section aria-labelledby="others-title" className="border-line border-t">
          <Container className="py-16 sm:py-20">
            <h2 id="others-title" className="heading-block">
              {t.otherProjects}
            </h2>
            <CardGrid columns={2} className="mt-8">
              {others.map((other) => (
                <li key={other.slug} className="grid">
                  <ProjectCard project={other} lang={lang} />
                </li>
              ))}
            </CardGrid>
          </Container>
        </section>
      </PageShell>
    </>
  )
}

function Paragraphs({ items, firstClassName }: ParagraphsProps) {
  return (
    <div className="grid gap-4">
      {items.map((text, i) => (
        <p
          key={text}
          className={cn("text-muted text-body-lg leading-[1.7]", i === 0 && firstClassName)}
        >
          {text}
        </p>
      ))}
    </div>
  )
}

function LabelledList({ entries, termClassName }: LabelledListProps) {
  return (
    <dl className="grid gap-5">
      {entries.map((entry) => (
        <div key={entry.label} className="border-line-strong grid gap-2 border-l-2 pl-5">
          <dt className={cn("text-accent text-meta font-mono tracking-[0.04em]", termClassName)}>
            {entry.label}
          </dt>
          <dd className="text-muted text-body-sm leading-[1.7]">{entry.value}</dd>
        </div>
      ))}
    </dl>
  )
}
