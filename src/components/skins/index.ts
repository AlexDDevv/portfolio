import { bookSkin } from "@/components/skins/book"
import { hudSkin } from "@/components/skins/hud"
import type { ProjectSkin, ProjectSkinName } from "@/types"

/** Gabarit par défaut : aucun point d'accroche remplacé. */
export const defaultSkin: ProjectSkin = {}

/** Un habillage par nom de `Project.skin`. Ajouter ici chaque nouvel habillage. */
export const skins: Record<ProjectSkinName, ProjectSkin> = {
  book: bookSkin,
  hud: hudSkin,
}
