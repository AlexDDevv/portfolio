import type { Metadata } from "next"
import { RootHtml } from "@/components/root-html"
import { baseMetadata } from "@/lib/metadata"
import { site } from "@/lib/site"
import type { ChildrenProps } from "@/types"

export { viewport } from "@/lib/metadata"

/**
 * Root layout français : accueil (portfolio), études de cas FR, articles, mentions légales.
 * Le SEO de l'accueil vit dans sa page, pour ne pas fuiter sur les autres pages.
 */
export const metadata: Metadata = {
  ...baseMetadata,
  description: `${site.name}, développeur full-stack React, TypeScript et NestJS, basé près de Lyon.`,
}

export default function FrLayout({ children }: ChildrenProps) {
  return <RootHtml lang="fr">{children}</RootHtml>
}
