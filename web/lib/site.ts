import { defaultLocale, localePaths, type Locale } from "../i18n/locales";

export const siteOrigin = "https://www.epubgo.com";
export const maintainerUrl = "https://github.com/eulixir";
export const ocrGuidePath = "/guia/pdf-digitalizado-para-epub";
export const kindleGuidePaths = {
  "pt-BR": "/guia/converter-pdf-para-epub-kindle",
  en: "/en/guides/pdf-to-epub-kindle",
  es: "/es/guias/convertir-pdf-a-epub-kindle",
} satisfies Record<Locale, string>;
export const guidePaths = [ocrGuidePath, ...Object.values(kindleGuidePaths)];

export const languageAlternates = {
  ...localePaths,
  "x-default": localePaths[defaultLocale],
};
