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

/** Une manette rétro au trait, comme l'étagère de livres de Nuit d'Encre. */
function Gamepad() {
  return (
    <div aria-hidden="true" className="text-accent flex justify-center pt-12 sm:pt-16">
      <svg
        viewBox="0 0 64 36"
        width="64"
        height="36"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M32 10V7c0-3 3-5 7-5h7" />
        <rect x="2" y="10" width="60" height="24" rx="2.5" />
        <rect x="5" y="13" width="54" height="18" rx="1.2" />
        <path d="M12.5 17.5h3v3h3v3h-3v3h-3v-3h-3v-3h3z" />
        <rect x="23" y="15" width="18" height="14" rx="1" />
        <path d="M25.5 18h13M25.5 20.5h13" />
        <rect x="25" y="23.5" width="6" height="2.6" rx="1.3" />
        <rect x="33" y="23.5" width="6" height="2.6" rx="1.3" />
        <circle cx="47" cy="23" r="2.6" />
        <circle cx="54" cy="23" r="2.6" />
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
