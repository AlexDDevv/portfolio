import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/** Assemble des classes Tailwind : conditions de clsx, conflits résolus par tailwind-merge (la dernière gagne). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
