import { ui } from "@/content/i18n"
import { chakraPetch } from "@/lib/fonts"
import type { ProjectSkin, SkinBlockLabelProps, SkinContentsProps, SkinStackProps } from "@/types"

/** Rang sur deux chiffres, comme la navigation du hub : 1 → « 01 ». */
const pad = (n: number) => String(n).padStart(2, "0")

/**
 * Habillage « HUD » (Game Hub) : titres en capitales Chakra Petch, rangs entre
 * crochets comme la barre latérale du hub, manette entre les blocs,
 * sommaire en menu, stack en équipement, captures numérotées. Palette du site
 * inchangée ; seul le décor emprunte à l'interface du hub.
 */
export const hudSkin: ProjectSkin = {
  rootClassName: chakraPetch.variable,
  titleClassName: "font-chakra font-bold uppercase tracking-[0.02em]",
  headingClassName:
    "font-chakra font-semibold uppercase leading-[1.15] tracking-[0.1em] text-[clamp(1.25rem,2.4vw,1.5rem)]",
  subheadingClassName: "font-chakra font-semibold uppercase tracking-[0.08em] text-[1.125rem]",
  termClassName: "font-mono text-accent text-[0.8125rem] uppercase tracking-[0.12em]",
  BlockLabel: RankLabel,
  Ornament: Gamepad,
  Contents,
  Stack: Loadout,
  blockTitles: (lang) => ({ stack: ui[lang].hud.loadout, apercus: ui[lang].hud.screenshots }),
  unnumberedAppendix: true,
  formatCaption: (caption, lang) =>
    caption.replace(
      /^Fig\. (\d+)\s*:\s*/,
      (_, n: string) => `${ui[lang].hud.screenshot(pad(Number(n)))} // `
    ),
}

/** « [01] », comme les entrées de la navigation du hub. */
function RankLabel({ index }: SkinBlockLabelProps) {
  return (
    <p className="text-accent text-body-sm tracking-mono font-mono">
      <span aria-hidden="true">[</span>
      {pad(index + 1)}
      <span aria-hidden="true">]</span>
    </p>
  )
}

/** Une manette au trait, comme l'étagère de livres de Nuit d'Encre. */
function Gamepad() {
  return (
    <div aria-hidden="true" className="text-accent flex justify-center pt-12 sm:pt-16">
      <svg
        viewBox="0 0 48 28"
        width="48"
        height="28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14 5h20c4.6 0 7.7 2.2 9.3 6.2l2.4 8.4c1 3.6-1.6 6.4-4.6 5.6-2-.6-3.4-2.4-4.8-4.2-.9-1.2-1.9-1.7-3.3-1.7H15c-1.4 0-2.4.5-3.3 1.7-1.4 1.8-2.8 3.6-4.8 4.2-3 .8-5.6-2-4.6-5.6l2.4-8.4C6.3 7.2 9.4 5 14 5z" />
        <path d="M9.5 11.5h5M12 9v5" />
        <circle cx="35.5" cy="9.6" r="0.9" />
        <circle cx="38" cy="12" r="0.9" />
        <circle cx="35.5" cy="14.4" r="0.9" />
        <circle cx="33" cy="12" r="0.9" />
        <circle cx="19" cy="16" r="2" />
        <circle cx="29" cy="16" r="2" />
        <path d="M21.8 9.5h1.6M24.6 9.5h1.6" />
      </svg>
    </div>
  )
}

/** Sommaire en menu : « [01] CONTEXTE », barre à gauche au survol. */
function Contents({ blocks, lang }: SkinContentsProps) {
  const label = ui[lang].hud.contents
  return (
    <nav aria-label={label} className="border-line-strong mt-2 grid gap-3 border-t pt-5 font-mono">
      <p className="text-faint text-body-sm tracking-mono uppercase">
        <span aria-hidden="true">{"// "}</span>
        {label}
      </p>
      <ol role="list" className="text-body-sm grid gap-1 uppercase">
        {blocks.map((block, i) => (
          <li key={block.id}>
            <a
              href={`#${block.id}`}
              className="text-muted hover:text-cream hover:border-accent flex items-baseline gap-3 border-l-2 border-transparent py-1 pl-3 tracking-[0.08em] transition-colors"
            >
              <span aria-hidden="true" className="text-accent">
                [{pad(i + 1)}]
              </span>
              <span>{block.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

/** La stack comme un équipement : une case par technologie. */
function Loadout({ items, label }: SkinStackProps) {
  return (
    <ul role="list" aria-label={label} className="flex flex-wrap gap-2 font-mono">
      {items.map((item) => (
        <li
          key={item}
          className="border-line-strong text-cream text-body-sm border px-3 py-1.5 tracking-[0.06em] uppercase"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}
