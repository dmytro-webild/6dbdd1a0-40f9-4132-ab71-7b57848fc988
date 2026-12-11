import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: (string | undefined | null | false)[]) {
  return inputs.filter(Boolean).join(" ");
}

export function cls(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getLinkTargetAndRel(text: string, href: string, target?: string, rel?: string) {
  const isWhatsAppOrAgendar = /whatsapp|agendar/i.test(text);
  const isExternal = /^(https?:\/\/|www\.|wa\.me)/.test(href);
  const finalTarget = target ?? (isWhatsAppOrAgendar || isExternal ? "_blank" : undefined);
  const finalRel = rel ?? (finalTarget === "_blank" ? "noopener noreferrer" : undefined);
  return { finalTarget, finalRel };
}
