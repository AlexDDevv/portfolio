import { Chakra_Petch, EB_Garamond } from "next/font/google"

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

/**
 * Chakra Petch, la police des titres de Game Hub : habillage « HUD » de son
 * étude de cas. Sans préchargement, comme EB Garamond. `variable` expose
 * `--font-chakra-petch`, lu par l'utilitaire `font-chakra` (globals.css).
 */
export const chakraPetch = Chakra_Petch({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  preload: false,
  variable: "--font-chakra-petch",
})
