import { EB_Garamond } from "next/font/google"

/**
 * EB Garamond, la police des titres de Nuit d'Encre : titre et couverture de
 * son étude de cas. Sans préchargement : seules les pages qui l'emploient la
 * téléchargent.
 */
export const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: "500",
  style: ["normal", "italic"],
  display: "swap",
  preload: false,
})
