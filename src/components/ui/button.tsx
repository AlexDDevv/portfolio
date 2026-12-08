import { ui } from "@/content/i18n"
import { cn } from "@/lib/utils"
import type { ButtonLinkProps, ButtonVariant } from "@/types"

const variants: Record<ButtonVariant, string> = {
  /** CTA principal : ambre plein. */
  primary: "bg-amber text-on-amber hover:bg-amber-light rounded-lg px-6 py-4 font-semibold",
  /** CTA secondaire : bordure neutre sur le fond de la page. */
  outline: "border-line-input hover:border-subtle rounded-lg border px-6 py-4 font-medium",
  /** Bouton compact de la barre de navigation. */
  pill: "border-accent text-accent hover:bg-amber hover:text-on-amber rounded-lg border px-3.5 py-2 font-medium",
}

const base = "inline-block text-center text-base transition-colors"

/** Bouton d'action rendu en lien : ancre interne ou URL externe. */
export function ButtonLink({
  href,
  variant = "primary",
  children,
  className,
  external = false,
  arrow = false,
  lang = "fr",
  ...props
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(base, variants[variant], className)}
      {...props}
    >
      {children}
      {arrow ? <span aria-hidden> →</span> : null}
      {external ? <span className="sr-only"> {ui[lang].newTab}</span> : null}
    </a>
  )
}
