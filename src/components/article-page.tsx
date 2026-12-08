import { Fragment } from "react"
import { PageShell } from "@/components/page-shell"
import { StructuredData } from "@/components/structured-data"
import { Body, Container, Eyebrow } from "@/components/ui/section"
import { BackLink, TextLink } from "@/components/ui/text-link"
import { articles, articlesIndex } from "@/content/articles"
import { htmlLang, paths, ui, type Lang } from "@/content/i18n"
import { getProject } from "@/content/projects"
import { buildArticleStructuredData, buildArticlesIndexStructuredData } from "@/lib/structured-data"
import { cn } from "@/lib/utils"
import { cardShell, interactiveCardShell, stretchedLink } from "@/components/ui/card-shell"
import { CardCta } from "@/components/ui/card"
import { ArrowList } from "@/components/ui/arrow-list"
import type {
  Alternates,
  Article,
  ArticleBlockProps,
  ArticlePageProps,
  InlineTextProps,
  LangProps,
} from "@/types"

/** Texte où les passages entre backticks sont rendus en `<code>`. */
function Inline({ text }: InlineTextProps) {
  return text.split(/(`[^`]+`)/).map((part, i) =>
    part.startsWith("`") && part.endsWith("`") ? (
      <code key={i} className="bg-ink-alt text-cream rounded px-1.5 py-0.5 font-mono text-[0.88em]">
        {part.slice(1, -1)}
      </code>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  )
}

function formatDate(date: string, lang: Lang) {
  return new Date(date).toLocaleDateString(htmlLang[lang], {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

export function articleAlternates(article: Article): Alternates {
  return {
    fr: paths.article("fr", article.content.fr.slug),
    en: paths.article("en", article.content.en.slug),
  }
}

function Block({ block }: ArticleBlockProps) {
  switch (block.type) {
    case "h2":
      return (
        <h2 id={block.id} className="heading-sub mt-8 scroll-mt-24">
          {block.text}
        </h2>
      )
    case "p":
      return (
        <p className="text-muted text-reading leading-[1.75]">
          <Inline text={block.text} />
        </p>
      )
    case "ul":
      return (
        <ArrowList
          items={block.items}
          render={(item) => <Inline text={item} />}
          itemClassName="text-reading leading-[1.7]"
        />
      )
  }
}

/** Article technique : titre, points clés, corps, lien vers l'étude de cas. */
export function ArticlePage({ article, lang }: ArticlePageProps) {
  const t = articlesIndex[lang]
  const c = article.content[lang]
  const project = article.project ? getProject(article.project) : undefined

  return (
    <>
      <StructuredData data={buildArticleStructuredData(article, lang)} />
      <PageShell lang={lang} alternates={articleAlternates(article)}>
        <article aria-labelledby="article-title">
          <Container className="py-16 sm:py-20">
            <div className="mx-auto grid max-w-[720px] gap-7">
              <BackLink href={paths.articles[lang]}>{t.back}</BackLink>
              <header className="grid gap-5">
                <h1 id="article-title" className="heading-article text-pretty">
                  {c.title}
                </h1>
                <p className="text-subtle text-meta font-mono">
                  {t.published}{" "}
                  <time dateTime={article.publishedAt}>
                    {formatDate(article.publishedAt, lang)}
                  </time>
                  {article.updatedAt !== article.publishedAt ? (
                    <>
                      {" · "}
                      {t.updated}{" "}
                      <time dateTime={article.updatedAt}>
                        {formatDate(article.updatedAt, lang)}
                      </time>
                    </>
                  ) : null}
                  {" · "}
                  {t.minutes(article.readingMinutes)}
                </p>
                <p className="text-lead-sm text-pretty">{c.lead}</p>
              </header>

              <aside aria-labelledby="takeaways-title" className={cn(cardShell, "grid gap-4 p-6")}>
                <Eyebrow>
                  <span id="takeaways-title">{t.takeaways}</span>
                </Eyebrow>
                <ArrowList
                  items={c.takeaways}
                  render={(item) => <Inline text={item} />}
                  itemClassName="text-body leading-[1.65]"
                />
              </aside>

              <div className="grid gap-5">
                {c.blocks.map((block, i) => (
                  <Block key={i} block={block} />
                ))}
              </div>

              {project ? (
                <p className="border-line-strong text-body border-t pt-7">
                  <TextLink href={paths.project(lang, project.slug)} arrow className="font-medium">
                    {t.caseStudy}
                    {lang === "fr" ? " : " : ": "}
                    {project.content[lang].title}
                  </TextLink>
                </p>
              ) : null}
            </div>
          </Container>
        </article>
      </PageShell>
    </>
  )
}

/** Liste des articles (/articles et /en/articles). */
export function ArticlesIndexPage({ lang }: LangProps) {
  const t = articlesIndex[lang]
  return (
    <>
      <StructuredData data={buildArticlesIndexStructuredData(lang)} />
      <PageShell lang={lang} alternates={paths.articles}>
        <Container className="py-16 sm:py-20">
          <div className="mx-auto grid max-w-[720px] gap-10">
            <header className="grid gap-4">
              <h1 className="heading-page">{ui[lang].articles}</h1>
              <p className="text-subtle text-reading max-w-[52ch] leading-relaxed">{t.lead}</p>
            </header>
            <ul role="list" className="grid gap-6">
              {articles.map((article) => {
                const c = article.content[lang]
                return (
                  <li key={article.key}>
                    <article className={cn(interactiveCardShell, "relative grid gap-3 p-6 sm:p-7")}>
                      <p className="text-faint text-meta font-mono">
                        <time dateTime={article.publishedAt}>
                          {formatDate(article.publishedAt, lang)}
                        </time>
                        {" · "}
                        {t.minutes(article.readingMinutes)}
                      </p>
                      <h2 className="text-card-title leading-[1.3] font-semibold">
                        <a href={paths.article(lang, c.slug)} className={stretchedLink}>
                          {c.title}
                        </a>
                      </h2>
                      <Body>{c.description}</Body>
                      <CardCta>{t.read}</CardCta>
                    </article>
                  </li>
                )
              })}
            </ul>
          </div>
        </Container>
      </PageShell>
    </>
  )
}
