import { EB_Garamond } from "next/font/google"

/**
 * EB Garamond, la police des titres de Nuit d'Encre : couverture et habillage
 * « livre » de son étude de cas. Sans préchargement : seules les pages qui
 * l'emploient la téléchargent. `variable` expose `--font-eb-garamond`, lu par
 * l'utilitaire `font-garamond` (globals.css) sous la classe `ebGaramond.variable`.
 */
export const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: "500",
  style: ["normal", "italic"],
  display: "swap",
  preload: false,
  variable: "--font-eb-garamond",
})
