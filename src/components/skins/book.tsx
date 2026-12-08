import { ui } from "@/content/i18n"
import { ebGaramond } from "@/lib/fonts"
import { toRoman } from "@/lib/utils"
import type { ProjectSkin, SkinBlockLabelProps, SkinContentsProps, SkinStackProps } from "@/types"

/**
 * Habillage « livre » (Nuit d'Encre) : chapitres, lettrine, étagère entre les
 * blocs, sommaire, colophon et planches. Palette du site inchangée ; seul le
 * décor emprunte au livre, en EB Garamond.
 */
export const bookSkin: ProjectSkin = {
  rootClassName: ebGaramond.variable,
  titleClassName: "font-garamond font-medium tracking-[-0.01em]",
  headingClassName:
    "font-garamond font-medium leading-[1.2] tracking-[-0.01em] text-[clamp(1.75rem,3.4vw,2.25rem)]",
  subheadingClassName: "font-garamond font-medium text-[1.375rem]",
  termClassName:
    "font-garamond text-[1.0625rem] tracking-[0.06em] [font-variant-caps:all-small-caps]",
  dropCapClassName:
    "first-letter:text-accent first-letter:font-garamond first-letter:float-left first-letter:mt-[0.06em] first-letter:mr-2.5 first-letter:text-[4.1em] first-letter:leading-[0.82] first-letter:font-medium",
  BlockLabel: ChapterLabel,
  Ornament: Shelf,
  Contents,
  Stack: Colophon,
  blockTitles: (lang) => ({ stack: ui[lang].book.colophon, apercus: ui[lang].book.plates }),
  unnumberedAppendix: true,
  formatCaption: (caption, lang) =>
    caption.replace(
      /^Fig\. (\d+)\s*:\s*/,
      (_, n: string) => `${ui[lang].book.plate(toRoman(Number(n)))} · `
    ),
}

function ChapterLabel({ index, lang }: SkinBlockLabelProps) {
  return (
    <p className="font-garamond text-accent text-body-sm font-medium italic">
      {ui[lang].book.chapter(toRoman(index + 1))}
    </p>
  )
}

/** Trois livres debout, un quatrième penché contre eux, sur une étagère. */
function Shelf() {
  return (
    <div aria-hidden="true" className="text-accent flex justify-center pt-12 sm:pt-16">
      <svg
        viewBox="0 0 46 24"
        width="46"
        height="24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2 22.5h42" />
        <rect x="5" y="5.5" width="5" height="17" rx="0.6" transform="rotate(17.9 10 22.5)" />
        <rect x="15" y="7" width="6" height="15.5" rx="0.6" />
        <path d="M15 10h6M15 19.5h6" />
        <rect x="22.5" y="3.5" width="7" height="19" rx="0.6" />
        <path d="M22.5 7h7M22.5 19h7M24.5 12.5h3" />
        <rect x="31" y="9" width="4.5" height="13.5" rx="0.6" />
      </svg>
    </div>
  )
}

/** Table des matières : chiffres romains alignés à droite, chaque ligne mène à son chapitre. */
function Contents({ blocks, lang }: SkinContentsProps) {
  const label = ui[lang].book.contents
  return (
    <nav
      aria-label={label}
      className="font-garamond border-line-strong mt-2 grid gap-3 border-t pt-5"
    >
      <p className="text-faint text-body-sm font-medium italic">{label}</p>
      <ol role="list" className="grid gap-1.5 text-[1.0625rem] font-medium">
        {blocks.map((block, i) => (
          <li key={block.id}>
            <a
              href={`#${block.id}`}
              className="group text-muted hover:text-cream flex items-baseline gap-3 transition-colors"
            >
              <span className="text-accent w-8 shrink-0 text-right">{toRoman(i + 1)}.</span>
              <span className="underline-offset-4 group-hover:underline">{block.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

/** La stack comme le colophon d'un livre : la note qui dit avec quoi il a été fabriqué. */
function Colophon({ items, label, lang }: SkinStackProps) {
  return (
    <div className="font-garamond text-muted grid gap-4 text-[1.1875rem] leading-[1.7] font-medium">
      <p className="italic">{ui[lang].book.colophonIntro}</p>
      <ul role="list" aria-label={label} className="flex flex-wrap gap-x-2 gap-y-1">
        {items.map((item, i) => (
          <li key={item} className="text-cream">
            {item}
            {i < items.length - 1 ? (
              <span aria-hidden="true" className="text-accent ml-2">
                ·
              </span>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  )
}
