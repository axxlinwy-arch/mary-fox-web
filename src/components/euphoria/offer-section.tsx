import { Download, ExternalLink } from "lucide-react";
import { Fragment } from "react";
import { cn } from "@/lib/utils";
import { OFFER } from "@/constants/content";
import { OfferBackToTop } from "@/components/euphoria/offer-back-to-top";
import offerDocument from "@/constants/offer-document.json";

type OfferRun = { text: string; bold?: boolean; italic?: boolean };
type OfferBlock =
  | { kind: "heading" | "paragraph"; runs: OfferRun[] }
  | { kind: "list"; items: OfferRun[][] };

function OfferText({ runs }: { runs: OfferRun[] }) {
  return (
    <>
      {runs.map((run, index) => {
        const text = run.italic ? <em>{run.text}</em> : run.text;
        return run.bold ? (
          <strong key={index} className="font-semibold">{text}</strong>
        ) : (
          <Fragment key={index}>{text}</Fragment>
        );
      })}
    </>
  );
}

function OfferParagraph({ runs, section }: { runs: OfferRun[]; section: string }) {
  const first = runs[0];
  const prefix = first?.text.match(/^(?:\d+(?:\.\d+)*\.\s+|(?:Бренд услуг|Сайт, на котором опубликована оферта|Место оказания услуг):\s*)/);
  const formattedRuns = prefix
    ? [
        { ...first, text: prefix[0], bold: true },
        { ...first, text: first.text.slice(prefix[0].length) },
        ...runs.slice(1),
      ]
    : runs;
  const text = runs.map((run) => run.text).join("");
  const isLead = text === "Оферта регулирует два разных договора.";
  const isBankParagraph = section === "25." && text.startsWith("Банковские реквизиты");
  const isStudioInfo = section === "3.";
  const isStudioDetails = section === "25." && !isBankParagraph;
  const isListItem = /^\d+\.\s/.test(text);
  const compact = isStudioDetails || (isStudioInfo && /^(Исполнитель и оператор персональных данных:|УНП:|Адрес места оказания услуг:|Телефон:|Электронная почта:|Республика Беларусь, г\. Минск\.)/.test(text));
  const indented = !isStudioInfo && !isStudioDetails && !isListItem;

  return (
    <p className={cn("text-left", compact ? "mb-2" : "mb-4", indented && "indent-5 md:indent-7", isLead && "font-semibold")}>
      <OfferText runs={formattedRuns} />
    </p>
  );
}

export function EuphoriaOffer() {
  const blocks = offerDocument.blocks as OfferBlock[];
  const [titleLead, ...titleRest] = offerDocument.title.toLocaleLowerCase("ru-RU").split(" ");
  let currentSection = "";

  return (
    <section className="bg-[#090709] pb-16 pt-24 sm:pb-24 sm:pt-28 xl:pt-32">
      <div className="mx-auto w-full max-w-[52rem] px-3 sm:px-6 lg:px-8">
        <article className="min-w-0 rounded-lg border border-[#f21b83]/25 bg-[#1a181b] px-4 py-7 text-[#f1eeee] shadow-[0_0_1.5rem_rgba(242,27,131,0.12),0_8px_28px_rgba(0,0,0,0.35)] sm:px-10 sm:py-12 lg:px-14">
          <div className="mx-auto min-w-0 max-w-[72ch] text-base leading-[1.45] [overflow-wrap:anywhere]" style={{ fontFamily: '"Times New Roman", Times, serif' }}>
            <header id="offer-start" tabIndex={-1} className="mb-6 scroll-mt-24 border-b border-white/10 pb-5 text-center focus:outline-none md:text-left sm:mb-8 sm:pb-7">
              <h1 className="text-center text-[1.8rem] font-semibold leading-[1.2] text-white min-[360px]:text-[2.05rem] sm:text-[2.85rem]">
                <span className="block capitalize">{titleLead}</span>
                <span className="block">{titleRest.join(" ")}</span>
              </h1>
              <p className="mt-4 text-center leading-normal text-white/85 sm:mt-5">{offerDocument.subtitle}</p>
              <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div className="text-sm leading-normal">
                  <p className="font-medium text-white">{offerDocument.revision}</p>
                  <p className="mt-1 text-white/70">{offerDocument.city}</p>
                </div>
                <div className="grid grid-cols-2 gap-2 font-sans sm:flex sm:justify-center md:shrink-0 md:justify-start">
                  <a
                    href={OFFER.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-sm border border-accent-gold/60 bg-white/[0.07] px-2.5 text-sm text-white transition-colors hover:bg-white/[0.13] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-4"
                  >
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden />
                    Открыть PDF
                  </a>
                  <a
                    href={OFFER.pdfPath}
                    download
                    className="inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-sm border border-accent/60 px-2.5 text-sm text-white transition-colors hover:bg-white/[0.07] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-4"
                  >
                    <Download className="h-4 w-4 shrink-0" aria-hidden />
                    Скачать PDF
                  </a>
                </div>
              </div>
            </header>

            <details className="mb-6 border-b border-white/10 pb-4 sm:mb-8 sm:pb-5">
              <summary className="cursor-pointer font-medium text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                Содержание договора
              </summary>
              <nav aria-label="Содержание договора" className="mt-4">
                <ul className="space-y-2 text-sm leading-normal text-white/85">
                  {blocks.map((block, index) =>
                    block.kind === "heading" ? (
                      <li key={index}>
                        <a
                          href={`#offer-section-${index}`}
                          className="underline decoration-white/30 underline-offset-4 hover:decoration-current"
                        >
                          <OfferText runs={block.runs} />
                        </a>
                      </li>
                    ) : null
                  )}
                </ul>
              </nav>
            </details>

            {blocks.map((block, index) => {
              if (block.kind === "heading") {
                currentSection = block.runs.map((run) => run.text).join("").match(/^\d+\./)?.[0] ?? "";
                return (
                  <h2
                    key={index}
                    id={`offer-section-${index}`}
                    className="mb-4 mt-9 scroll-mt-24 text-[1.25rem] font-semibold leading-snug text-white sm:mt-10 sm:text-[1.45rem]"
                  >
                    <OfferText runs={block.runs} />
                  </h2>
                );
              }
              if (block.kind === "list") {
                return (
                  <ul key={index} className="mb-4 list-disc space-y-2 pl-5">
                    {block.items.map((item, itemIndex) => (
                      <li key={itemIndex}>
                        <OfferText runs={item} />
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <OfferParagraph key={index} runs={block.runs} section={currentSection} />
              );
            })}
          </div>
        </article>
      </div>
      <OfferBackToTop />
    </section>
  );
}
