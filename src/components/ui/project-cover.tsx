import Image from "next/image"
import { ebGaramond } from "@/lib/fonts"
import { cn } from "@/lib/utils"
import type { ProjectCoverProps } from "@/types"

/**
 * Couverture d'une étude de cas, mise en scène comme une fenêtre sur l'app :
 * panneau nocturne aux tons de la capture, halo de chandelle, bords de
 * l'image fondus pour que ses téléphones flottent. Recadrée sur les deux
 * écrans centraux en mobile, sur les quatre au-delà.
 */
export function ProjectCover({ image, alt, caption }: ProjectCoverProps) {
  return (
    <figure className="cover-stage -mx-6 mt-8 grid gap-2 pb-7 sm:mx-0 sm:rounded-2xl">
      <div className="cover-fade relative aspect-square sm:aspect-[7/4]">
        <Image
          src={image}
          alt={alt}
          fill
          priority
          sizes="(max-width: 1080px) 100vw, 1032px"
          className="object-cover"
        />
      </div>
      <figcaption
        className={cn(
          ebGaramond.className,
          "cover-caption -mt-4 px-6 text-center text-lg italic sm:-mt-10 sm:text-xl"
        )}
      >
        {caption}
      </figcaption>
    </figure>
  )
}
