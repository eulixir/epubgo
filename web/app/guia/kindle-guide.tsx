import { ArrowRight, FileText } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { defaultLocale, localePaths, locales, type Locale } from "@/i18n/locales";
import { kindleGuidePaths, ocrGuidePath, siteOrigin } from "@/lib/site";

const sendToKindleUrl = "https://www.amazon.com/sendtokindle";
const languageNames = { "pt-BR": "Português", en: "English", es: "Español" };
const openGraphLocales = { "pt-BR": "pt_BR", en: "en_US", es: "es_ES" };
const copy = {
  "pt-BR": {
    title: "Como converter PDF para EPUB e ler no Kindle",
    description: "Converta seu PDF para EPUB grátis no navegador e envie o arquivo ao Kindle pelo serviço oficial da Amazon.",
    language: "Idioma do guia",
    intro: "Se a letra do PDF fica pequena no Kindle, converta o documento para um EPUB com texto adaptável. Depois, use o serviço Enviar para o Kindle da Amazon para adicionar o livro à sua biblioteca.",
    cta: "Converter PDF para EPUB",
    convertTitle: "Converta o PDF no EpubGo",
    convertSteps: [
      "Abra o EpubGo e selecione o PDF no seu dispositivo.",
      "Escolha Texto adaptável para poder ajustar a fonte durante a leitura.",
      "Clique em Converter para EPUB e depois em Baixar EPUB.",
    ],
    ocr: "Se o PDF for uma digitalização, ative o OCR e escolha o idioma do livro. O EpubGo processa o PDF no seu dispositivo.",
    sendTitle: "Envie o EPUB para o Kindle",
    amazon: "Enviar para o Kindle",
    signIn: "Entre na conta Amazon que você usa no Kindle.",
    sendSteps: [
      "Selecione o EPUB que baixou e envie o arquivo para a sua biblioteca Amazon.",
      "Conecte o Kindle ao Wi-Fi, sincronize e abra o documento na biblioteca.",
    ],
    layoutTitle: "E se eu precisar manter o visual da página?",
    layout: "Para tabelas, diagramas ou colunas cuja posição importa, você também pode enviar o PDF original pelo serviço da Amazon. O PDF conserva a diagramação e pode exigir zoom em uma tela pequena.",
  },
  en: {
    title: "How to convert PDF to EPUB and read it on Kindle",
    description: "Convert your PDF to EPUB for free in your browser, then send the ebook to your Kindle with Amazon’s official service.",
    language: "Guide language",
    intro: "If the text in your PDF looks too small on Kindle, convert it to a reflowable EPUB. Then use Amazon’s Send to Kindle service to add the ebook to your library.",
    cta: "Convert PDF to EPUB",
    convertTitle: "Convert the PDF with EpubGo",
    convertSteps: [
      "Open EpubGo and select the PDF from your device.",
      "Choose Reflowable text so you can change the font size while reading.",
      "Click Convert to EPUB, then Download EPUB.",
    ],
    ocr: "For scanned PDFs, turn on OCR and choose the book language. EpubGo processes the PDF on your device.",
    sendTitle: "Send the EPUB to your Kindle",
    amazon: "Send to Kindle",
    signIn: "Sign in with the Amazon account you use on your Kindle.",
    sendSteps: [
      "Select the EPUB you downloaded and send it to your Amazon library.",
      "Connect your Kindle to Wi-Fi, sync it, and open the document from your library.",
    ],
    layoutTitle: "What if I need to keep the original page layout?",
    layout: "For tables, diagrams, or columns whose placement matters, you can also send the original PDF through Amazon’s service. The PDF preserves the page layout and may require zooming on a small screen.",
  },
  es: {
    title: "Cómo convertir PDF a EPUB y leerlo en Kindle",
    description: "Convierte tu PDF a EPUB gratis en el navegador y envía el libro a tu Kindle con el servicio oficial de Amazon.",
    language: "Idioma de la guía",
    intro: "Si el texto de tu PDF se ve demasiado pequeño en Kindle, conviértelo a un EPUB con texto adaptable. Después, usa el servicio Enviar a Kindle de Amazon para añadir el libro a tu biblioteca.",
    cta: "Convertir PDF a EPUB",
    convertTitle: "Convierte el PDF con EpubGo",
    convertSteps: [
      "Abre EpubGo y selecciona el PDF de tu dispositivo.",
      "Elige Texto adaptable para poder cambiar el tamaño de la letra durante la lectura.",
      "Pulsa Convertir a EPUB y después Descargar EPUB.",
    ],
    ocr: "Si el PDF está escaneado, activa el OCR y elige el idioma del libro. EpubGo procesa el PDF en tu dispositivo.",
    sendTitle: "Envía el EPUB a tu Kindle",
    amazon: "Enviar a Kindle",
    signIn: "Inicia sesión con la cuenta de Amazon que usas en tu Kindle.",
    sendSteps: [
      "Selecciona el EPUB que descargaste y envíalo a tu biblioteca de Amazon.",
      "Conecta el Kindle a la red Wi-Fi, sincronízalo y abre el documento desde la biblioteca.",
    ],
    layoutTitle: "¿Y si necesito conservar el diseño original de la página?",
    layout: "Si importa la posición de las tablas, los diagramas o las columnas, también puedes enviar el PDF original con el servicio de Amazon. El PDF conserva el diseño de la página y puede requerir zoom en una pantalla pequeña.",
  },
};

export function kindleGuideMetadata(locale: Locale): Metadata {
  const { title, description } = copy[locale];
  const url = `${siteOrigin}${kindleGuidePaths[locale]}`;

  return {
    metadataBase: new URL(siteOrigin),
    title: `${title} | EpubGo`,
    description,
    alternates: {
      canonical: url,
      languages: { ...kindleGuidePaths, "x-default": kindleGuidePaths[defaultLocale] },
    },
    openGraph: { type: "article", siteName: "EpubGo", locale: openGraphLocales[locale], url, title, description },
  };
}

export function KindleGuide({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const homePath = localePaths[locale];

  return (
    <>
      <header className="border-b border-border">
        <div className="studio-shell flex min-h-[77px] flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3">
          <Link href={homePath} className="inline-flex items-center gap-2.5 text-[17px] font-semibold tracking-tight">
            <span className="grid size-7 place-items-center rounded-[7px] bg-accent text-accent-foreground">
              <FileText aria-hidden="true" className="size-4" />
            </span>
            EpubGo
          </Link>
          <nav aria-label={t.language} className="flex flex-wrap gap-3 text-sm">
            {locales.map((language) => (
              <a
                key={language}
                href={kindleGuidePaths[language]}
                hrefLang={language}
                lang={language}
                aria-current={language === locale ? "page" : undefined}
                className="text-muted-foreground underline-offset-4 hover:underline aria-[current=page]:font-semibold aria-[current=page]:text-foreground"
              >
                {languageNames[language]}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="studio-shell pb-16 pt-10 sm:pt-16">
        <article className="mx-auto max-w-4xl space-y-12">
          <header className="space-y-5">
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">{t.title}</h1>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{t.intro}</p>
            <Button asChild className="h-11 rounded-full px-5">
              <Link href={homePath}>{t.cta} <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </header>

          <section aria-labelledby="convert" className="max-w-3xl space-y-4">
            <h2 id="convert" className="text-2xl font-semibold tracking-tight">1. {t.convertTitle}</h2>
            <ol className="list-decimal space-y-3 ps-6 leading-relaxed text-muted-foreground">
              {t.convertSteps.map((step) => <li key={step}>{step}</li>)}
            </ol>
            <p className="leading-relaxed text-muted-foreground">
              {t.ocr}
              {locale === defaultLocale && (
                <> Veja o <Link href={ocrGuidePath} className="text-primary underline underline-offset-4">guia de conversão com OCR</Link> para testar com um exemplo.</>
              )}
            </p>
          </section>

          <section aria-labelledby="send" className="max-w-3xl space-y-4">
            <h2 id="send" className="text-2xl font-semibold tracking-tight">2. {t.sendTitle}</h2>
            <ol className="list-decimal space-y-3 ps-6 leading-relaxed text-muted-foreground">
              <li>
                <a href={sendToKindleUrl} className="text-primary underline underline-offset-4">{t.amazon}</a>. {t.signIn}
              </li>
              {t.sendSteps.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </section>

          <section aria-labelledby="format" className="max-w-3xl space-y-4">
            <h2 id="format" className="text-2xl font-semibold tracking-tight">{t.layoutTitle}</h2>
            <p className="leading-relaxed text-muted-foreground">{t.layout}</p>
          </section>
        </article>
      </main>
    </>
  );
}
