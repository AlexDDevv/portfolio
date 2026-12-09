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
      font: ["sans", "mono", "garamond", "chakra"],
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

const romanNumerals: [number, string][] = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
]

/** Chiffres romains, pour les chapitres et planches de l'habillage « livre » (n ≥ 1). */
export function toRoman(n: number) {
  let rest = n
  let out = ""
  for (const [value, symbol] of romanNumerals) {
    while (rest >= value) {
      out += symbol
      rest -= value
    }
  }
  return out
}
