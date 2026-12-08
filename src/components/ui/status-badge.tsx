import { ui } from "@/content/i18n"
import { cn } from "@/lib/utils"
import type { StatusBadgeProps } from "@/types"

/**
 * Badge de statut d'un projet. « En cours » reprend le point vert du hero,
 * « Terminé » reste neutre.
 */
export function StatusBadge({ status, lang }: StatusBadgeProps) {
  const inProgress = status === "in-progress"
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-xs",
        inProgress ? "border-sage/40 text-sage" : "border-line-strong text-subtle"
      )}
    >
      <span
        aria-hidden
        className={cn("inline-block size-1.5 rounded-full", inProgress ? "bg-sage" : "bg-faint")}
      />
      {ui[lang].status[status]}
    </span>
  )
}
