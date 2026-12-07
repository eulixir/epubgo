import { ArrowRight, FileText } from "lucide-react";
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { kindleGuidePath, ocrGuidePath, siteOrigin } from "@/lib/site";

const title = "Como converter PDF para EPUB e ler no Kindle";
const description = "Converta seu PDF para EPUB grátis no navegador e envie o arquivo ao Kindle pelo serviço oficial da Amazon.";
const sendToKindleUrl = "https://www.amazon.com/sendtokindle";
const url = `${siteOrigin}${kindleGuidePath}`;

export const metadata: Metadata = {
  title: `${title} | EpubGo`,
  description,
  alternates: { canonical: url },
  openGraph: { type: "article", siteName: "EpubGo", locale: "pt_BR", url, title, description },
};

export default function KindleGuide() {
  return (
    <>
      <header className="border-b border-border">
        <div className="studio-shell flex h-[77px] items-center">
          <a href="/" className="inline-flex items-center gap-2.5 text-[17px] font-semibold tracking-tight">
            <span className="grid size-7 place-items-center rounded-[7px] bg-accent text-accent-foreground">
              <FileText aria-hidden="true" className="size-4" />
            </span>
            EpubGo
          </a>
        </div>
      </header>

      <main className="studio-shell pb-16 pt-10 sm:pt-16">
        <article className="mx-auto max-w-4xl space-y-12">
          <header className="space-y-5">
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Se a letra do PDF fica pequena no Kindle, converta o documento para um EPUB com texto adaptável.
              Depois, use o serviço Enviar para o Kindle da Amazon para adicionar o livro à sua biblioteca.
            </p>
            <Button asChild className="h-11 rounded-full px-5">
              <a href="/">Converter PDF para EPUB <ArrowRight aria-hidden="true" /></a>
            </Button>
          </header>

          <section aria-labelledby="converter" className="max-w-3xl space-y-4">
            <h2 id="converter" className="text-2xl font-semibold tracking-tight">1. Converta o PDF no EpubGo</h2>
            <ol className="list-decimal space-y-3 ps-6 leading-relaxed text-muted-foreground">
              <li>Abra o EpubGo e selecione o PDF no seu dispositivo.</li>
              <li>Escolha <strong className="text-foreground">Texto adaptável</strong> para poder ajustar a fonte durante a leitura.</li>
              <li>Clique em <strong className="text-foreground">Converter para EPUB</strong> e depois em <strong className="text-foreground">Baixar EPUB</strong>.</li>
            </ol>
            <p className="leading-relaxed text-muted-foreground">
              Se o PDF for uma digitalização, ative o OCR e escolha o idioma do livro.
              Veja o <a href={ocrGuidePath} className="text-primary underline underline-offset-4">guia de conversão com OCR</a> para testar com um exemplo.
              O EpubGo processa o PDF no seu dispositivo.
            </p>
          </section>

          <section aria-labelledby="enviar" className="max-w-3xl space-y-4">
            <h2 id="enviar" className="text-2xl font-semibold tracking-tight">2. Envie o EPUB para o Kindle</h2>
            <ol className="list-decimal space-y-3 ps-6 leading-relaxed text-muted-foreground">
              <li>Abra o <a href={sendToKindleUrl} className="text-primary underline underline-offset-4">Enviar para o Kindle</a> e entre na conta Amazon que você usa no dispositivo.</li>
              <li>Selecione o EPUB que baixou e envie o arquivo para a sua biblioteca Amazon.</li>
              <li>Conecte o Kindle ao Wi-Fi, sincronize e abra o documento na biblioteca.</li>
            </ol>
          </section>

          <section aria-labelledby="formatacao" className="max-w-3xl space-y-4">
            <h2 id="formatacao" className="text-2xl font-semibold tracking-tight">E se eu precisar manter o visual da página?</h2>
            <p className="leading-relaxed text-muted-foreground">
              Para tabelas, diagramas ou colunas cuja posição importa, você também pode enviar o PDF original pelo
              serviço da Amazon. O PDF conserva a diagramação e pode exigir zoom em uma tela pequena.
            </p>
          </section>
        </article>
      </main>
    </>
  );
}
