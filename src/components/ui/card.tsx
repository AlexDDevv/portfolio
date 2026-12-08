import { cn } from "@/lib/utils"
import type { CardCtaProps, TagListProps, TagProps } from "@/types"

/** Étiquette monospace de la stack technique. `muted` pour la variante sur fond plein. */
function Tag({ children, muted = false }: TagProps) {
  return muted ? (
    <span className="bg-ink text-subtle rounded-[5px] px-2.5 py-1.5 font-mono text-xs">
      {children}
    </span>
  ) : (
    <span className="border-line-strong text-muted text-tag rounded-md border px-3 py-1.5 font-mono">
      {children}
    </span>
  )
}

/** Liste d'étiquettes, rendue en `<ul>` pour rester annonçable comme une liste. */
export function TagList({ items, muted = false, label, className }: TagListProps) {
  return (
    <ul role="list" aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {items.map((item) => (
        <li key={item}>
          <Tag muted={muted}>{item}</Tag>
        </li>
      ))}
    </ul>
  )
}

/** Appel en bas d'une carte entièrement cliquable : décoratif, le lien étiré porte déjà le nom. */
export function CardCta({ children }: CardCtaProps) {
  return (
    <p aria-hidden className="text-accent text-body-sm font-medium">
      {children} →
    </p>
  )
}
