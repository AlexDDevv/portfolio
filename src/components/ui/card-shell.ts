import { cn } from "@/lib/utils"

/** Coque commune des cartes : surface, bordure, ombre du thème clair. */
export const cardShell = "bg-surface border-line-strong shadow-card rounded-xl border"

/** Carte cliquable : la bordure et l'ombre se renforcent au survol. */
export const interactiveCardShell = cn(
  cardShell,
  "hover:border-line-hover hover:shadow-card-raised transition-[box-shadow,border-color]"
)

/**
 * Lien principal d'une carte `relative`, étiré sur toute la carte par un
 * pseudo-élément. Les autres liens de la carte passent au-dessus (`relative z-10`).
 */
export const stretchedLink = "after:absolute after:inset-0 after:rounded-xl"
