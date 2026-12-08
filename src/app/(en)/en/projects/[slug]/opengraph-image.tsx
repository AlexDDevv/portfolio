import { projectOgRoute } from "@/lib/page-routes"

const route = projectOgRoute("en")

export { ogSize as size } from "@/lib/og"
export const contentType = "image/png"
export const alt = route.alt
export const generateStaticParams = route.generateStaticParams
export default route.Image
