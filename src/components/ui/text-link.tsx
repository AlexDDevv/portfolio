import { ui } from "@/content/i18n"
import { cn } from "@/lib/utils"
import type { BackLinkProps, TextLinkProps } from "@/types"

const tones = {
  accent: "text-accent hover:text-accent-hover",
  subtle: "text-subtle hover:text-cream",
}

export function TextLink({
  href,
  children,
  tone = "accent",
  external = false,
  arrow = false,
  className,
  lang = "fr",
}: TextLinkProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(tones[tone], "transition-colors", className)}
    >
      {children}
      {arrow ? <span aria-hidden> →</span> : null}
      {external ? <span className="sr-only"> {ui[lang].newTab}</span> : null}
    </a>
  )
}

/** Lien de retour en tête de page, discret, en monospace. */
export function BackLink({ href, children }: BackLinkProps) {
  return (
    <TextLink href={href} tone="subtle" className="text-meta font-mono">
      <span aria-hidden>←</span> {children}
    </TextLink>
  )
}
