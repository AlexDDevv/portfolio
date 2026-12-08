import { articleOgRoute } from "@/lib/page-routes"

const route = articleOgRoute("en")

export { ogSize as size } from "@/lib/og"
export const contentType = "image/png"
export const alt = route.alt
export const generateStaticParams = route.generateStaticParams
export default route.Image
