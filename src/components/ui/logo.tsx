import Image from "next/image"
import logo from "@/assets/logo.png"
import { cn } from "@/lib/utils"
import type { LogoProps } from "@/types"

/**
 * Logo « ad. » suivi du nom en monospace. Le carré garde son fond sombre dans
 * les deux thèmes, comme la favicon. Servi tel quel (256 px, `unoptimized`) :
 * net sur les écrans haute densité, sans la recompression de next/image.
 */
export function Logo({ size = 36, priority = false, compact = false }: LogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Image
        src={logo}
        alt=""
        width={size}
        height={size}
        priority={priority}
        unoptimized
        className="rounded-[22%]"
        style={{ width: size, height: size }}
      />
      <span
        className={cn(
          "text-subtle text-meta font-mono tracking-[0.06em]",
          compact && "hidden lg:inline"
        )}
      >
        alexis<span className="text-accent">.</span>delporte
      </span>
    </span>
  )
}
