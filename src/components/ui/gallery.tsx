import Image from "next/image"
import { ui } from "@/content/i18n"
import { cn } from "@/lib/utils"
import { interactiveCardShell } from "@/components/ui/card-shell"
import type { GalleryProps } from "@/types"

/**
 * Galerie de captures. Chaque vignette ouvre l'image en grand dans un
 * popover natif : pas de JavaScript, fermeture par Échap ou clic extérieur.
 * L'image tient dans l'écran sans défilement ; la page derrière est bloquée
 * pendant l'ouverture (globals.css).
 */
export function Gallery({ items, lang, idPrefix, formatCaption }: GalleryProps) {
  const t = ui[lang]
  return (
    <ul role="list" className="grid gap-6 sm:grid-cols-2">
      {items.map((raw, i) => {
        const item = formatCaption ? { ...raw, caption: formatCaption(raw.caption) } : raw
        const id = `${idPrefix}-${i}`
        // Agrandie, l'image est seule à l'écran : sa description reprend la légende.
        const alt = item.description ? `${item.caption}. ${item.description}` : item.caption
        return (
          <li key={id}>
            <figure className="grid gap-3">
              <button
                type="button"
                popoverTarget={id}
                aria-label={t.enlarge(item.caption)}
                className={cn(interactiveCardShell, "block cursor-zoom-in overflow-hidden")}
              >
                {/* Vignette sans alt : le bouton porte son nom, la légende juste dessous la décrit. */}
                <Image
                  src={item.image}
                  alt=""
                  sizes="(max-width: 640px) 100vw, 420px"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </button>
              <figcaption className="text-muted text-sm leading-[1.6]">
                <span className="text-cream font-medium">{item.caption}</span>
                {item.description ? ` · ${item.description}` : null}
              </figcaption>
            </figure>

            <div
              id={id}
              popover="auto"
              className="bg-ink m-auto w-fit max-w-[min(1400px,94vw)] overflow-hidden rounded-xl p-0 backdrop:bg-black/70"
            >
              <button
                type="button"
                popoverTarget={id}
                popoverTargetAction="hide"
                aria-label={t.close}
                className="bg-surface border-line-strong text-cream hover:border-line-hover absolute top-3 right-3 grid size-9 cursor-pointer place-items-center rounded-full border text-xl leading-none"
              >
                ×
              </button>
              <Image
                src={item.image}
                alt={alt}
                sizes="94vw"
                className="block h-auto max-h-[94vh] w-auto max-w-full"
              />
            </div>
          </li>
        )
      })}
    </ul>
  )
}
