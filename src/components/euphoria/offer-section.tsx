import { OFFER } from "@/constants/content";

export function EuphoriaOffer() {
  return (
    <section id="offer" aria-labelledby="offer-title" className="mt-24 scroll-mt-24 text-center lg:mt-36">
      <header className="mx-auto max-w-xl">
        <p className="enter mb-4 flex items-center justify-center gap-3 text-[0.625rem] uppercase tracking-[0.32em] text-accent-yellow sm:text-[0.6875rem]">
          <span aria-hidden="true" className="h-px w-8 bg-accent-yellow/40" />
          Оферта
          <span aria-hidden="true" className="h-px w-8 bg-accent-yellow/40" />
        </p>
        <h2 id="offer-title" className="enter font-serif text-[1.85rem] font-semibold leading-[1.18] tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
          <span className="text-gradient-euphoria">{OFFER.title}</span>
        </h2>
        <p className="enter mx-auto mt-[18px] max-w-lg font-sans text-[0.92rem] font-normal leading-[1.55] text-white md:text-[0.84375rem] md:leading-[1.5] lg:text-[0.9375rem] lg:leading-[1.55]">
          На оказание услуг по нанесению татуировки и на предоставление рабочего места (коворкинг)
        </p>
      </header>
      <div className="enter mt-6 flex flex-wrap justify-center gap-3">
        <a
          href={OFFER.pdfPath}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-cta inline-flex min-h-11 items-center justify-center rounded-full px-6 text-sm font-semibold focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-accent-gold"
        >
          Открыть PDF
        </a>
        <a
          href={OFFER.pdfPath}
          download
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-accent/70 px-6 text-sm font-semibold text-foreground transition-colors hover:bg-accent/10 focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          Скачать PDF
        </a>
      </div>
    </section>
  );
}
