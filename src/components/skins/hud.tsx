import { ui } from "@/content/i18n"
import { chakraPetch } from "@/lib/fonts"
import type { ProjectSkin, SkinBlockLabelProps, SkinContentsProps, SkinStackProps } from "@/types"

/** Rang sur deux chiffres, comme la navigation du hub : 1 → « 01 ». */
const pad = (n: number) => String(n).padStart(2, "0")

/**
 * Habillage « HUD » (Game Hub) : titres en capitales Chakra Petch, rangs entre
 * crochets comme la barre latérale du hub, losange du logo entre les blocs,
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
  Ornament: Diamond,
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

/** Le losange du logo entre deux traits, comme un séparateur d'interface. */
function Diamond() {
  return (
    <div aria-hidden="true" className="text-accent flex justify-center pt-12 sm:pt-16">
      <svg
        viewBox="0 0 64 16"
        width="64"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
      >
        <path d="M2 8h20M42 8h20" />
        <path d="M32 2l6 6-6 6-6-6z" />
        <path d="M32 6l2 2-2 2-2-2z" />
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
