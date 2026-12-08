import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

/**
 * tailwind-merge ne lit pas le thème : sans ces listes, il prendrait `text-meta`
 * pour une couleur et retirerait `text-faint` à côté. À tenir à jour avec les
 * tokens et utilitaires de globals.css.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["tag", "meta", "body-sm", "body", "body-lg", "reading", "heading-sm", "card-title"],
      tracking: ["mono", "label"],
    },
    classGroups: {
      "font-size": [
        "text-lead",
        "text-lead-sm",
        "heading-display",
        "heading-page",
        "heading-article",
        "heading-section",
        "heading-block",
        "heading-sub",
      ],
    },
  },
})

/** Assemble des classes Tailwind : conditions de clsx, conflits résolus par tailwind-merge (la dernière gagne). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
