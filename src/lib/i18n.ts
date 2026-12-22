import type { AstroGlobal } from "astro";

export type Language = "fr" | "en";

export const whatsappDiscoveryUrl = "https://wa.me/15145703037?text=Bonjour%20GlowLink,%20je%20souhaite%20planifier%20un%20appel%20d%C3%A9couverte%20pour%20mon%20projet.";

export function getLanguage({ url, cookies }: Pick<AstroGlobal, "url" | "cookies">): Language {
  const requested = url.searchParams.get("lang");
  if (requested === "fr" || requested === "en") return requested;
  return cookies.get("glowlink-lang")?.value === "en" ? "en" : "fr";
}

export const createTranslator = (lang: Language) => (fr: string, en: string) => lang === "en" ? en : fr;

export function localizedHref(href: string, lang: Language): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const url = new URL(href, "https://glowlink.local");
  url.searchParams.set("lang", lang);
  return `${url.pathname}${url.search}${url.hash}`;
}
