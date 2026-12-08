import Image from "next/image"
import { ebGaramond } from "@/lib/fonts"
import { cn } from "@/lib/utils"
import type { ProjectCoverProps } from "@/types"

/** Place de chaque écran dans l'éventail, en % de la boîte (400 × 436 au plus). */
const positions = [
  "left-0 top-[14%] w-[40%] -rotate-[8deg]",
  "left-[60%] top-[14%] w-[40%] rotate-[8deg]",
  "left-[27%] top-0 w-[46%]",
] as const

/**
 * Couverture d'une étude de cas : trois écrans en éventail, posés sur un
 * panneau nocturne qui part derrière eux et sort par le bord droit de la page
 * (l'en-tête coupe le débordement). Les écrans suivent l'ordre du récit dans
 * le DOM : le dernier, au centre, passe au-dessus des deux autres.
 */
export function ProjectCover({ screens, alts, caption }: ProjectCoverProps) {
  return (
    <figure className="relative grid">
      <div
        aria-hidden
        className="cover-stage absolute top-[10%] -right-[100vw] bottom-0 left-[18%] rounded-l-3xl"
      />
      <div className="relative mx-auto aspect-[44/48] w-[92%] max-w-[400px]">
        {screens.map((screen, i) => (
          <Image
            key={i}
            src={screen}
            alt={alts[i]}
            priority
            sizes="(max-width: 640px) 50vw, 230px"
            className={cn("cover-screen absolute h-auto", positions[i])}
          />
        ))}
      </div>
      <figcaption
        className={cn(
          ebGaramond.className,
          "cover-caption relative py-6 pl-[18%] text-center text-lg text-balance italic sm:text-xl lg:-mr-6 lg:text-lg lg:whitespace-nowrap xl:-mr-16 xl:text-xl"
        )}
      >
        {caption}
      </figcaption>
    </figure>
  )
}
