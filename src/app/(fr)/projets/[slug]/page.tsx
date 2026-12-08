import { projectRoute } from "@/lib/page-routes"

const route = projectRoute("fr")

export const dynamicParams = false
export const generateStaticParams = route.generateStaticParams
export const generateMetadata = route.generateMetadata
export default route.Page
