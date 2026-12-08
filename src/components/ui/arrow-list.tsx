import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/** Liste à puces fléchées « → » : réalisations, points clés, listes d'article. */
export function ArrowList({
  items,
  render = (item) => item,
  className,
  itemClassName,
}: {
  items: string[]
  /** Rendu d'un élément, ex. avec le code en ligne d'un article. */
  render?: (item: string) => ReactNode
  className?: string
  /** Taille et interlignage des éléments. */
  itemClassName?: string
}) {
  return (
    <ul role="list" className={cn("grid gap-3", className)}>
      {items.map((item) => (
        <li key={item} className={cn("text-muted flex gap-3", itemClassName)}>
          <span aria-hidden className="text-accent mt-[0.1em] shrink-0 font-mono">
            →
          </span>
          <span>{render(item)}</span>
        </li>
      ))}
    </ul>
  )
}
