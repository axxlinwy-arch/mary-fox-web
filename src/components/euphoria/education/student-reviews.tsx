"use client";

import { useReducedMotion } from "@/lib/use-reduced-motion";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { STUDENT_REVIEWS } from "@/constants/content";
import { Reveal } from "@/components/euphoria/education/reveal";

const ease = [0.22, 1, 0.36, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

export function StudentReviews() {
  const reduced = useReducedMotion();
  const reviews = STUDENT_REVIEWS.reviews;
  const total = reviews.length;
  const [index, setIndex] = useState(0);
  const [overflows, setOverflows] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const readMoreRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const review = reviews[index];

  const go = useCallback(
    (next: number) => {
      setDialogOpen(false);
      setIndex(((next % total) + total) % total);
    },
    [total]
  );

  const measureQuote = useCallback((quote: HTMLQuoteElement | null) => {
    if (!quote) return;

    const measure = () => {
      setOverflows(quote.scrollHeight > quote.clientHeight + 1);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(quote);
    document.fonts?.ready.then(() => {
      if (quote.isConnected) measure();
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!dialogOpen) return;
    const readMore = readMoreRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDialogOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      readMore?.focus();
    };
  }, [dialogOpen]);

  return (
    <div id={STUDENT_REVIEWS.id} className="scroll-mt-20 mx-auto mt-24 max-w-5xl text-center lg:mt-36">
      <header>
        <Reveal>
          <p className="mb-4 flex items-center justify-center gap-3 text-[0.625rem] uppercase tracking-[0.32em] text-accent-yellow sm:text-[0.6875rem]">
            <span className="h-px w-8 bg-accent-yellow/40" />
            Выпускники
            <span className="h-px w-8 bg-accent-yellow/40" />
          </p>
        </Reveal>
        <Reveal delay={0.12}>
          <h2 className="font-serif text-[1.85rem] font-semibold leading-[1.18] tracking-tight sm:text-4xl lg:text-[2.6rem]">
            <span className="text-gradient-euphoria">{STUDENT_REVIEWS.title}</span>
          </h2>
        </Reveal>
      </header>

      <Reveal className="relative mx-auto mt-14 max-w-[47.5rem] lg:mt-16" delay={0.08}>
        <span
          aria-hidden
          className="pointer-events-none absolute -left-1 -top-12 select-none font-serif text-[7.5rem] leading-none text-accent-gold opacity-[0.15] sm:-top-16 sm:text-[9rem]"
        >
          «
        </span>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={index}
            initial={reduced ? false : { opacity: 0, y: "1rem" }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: "-1rem" }}
            transition={{ duration: reduced ? 0 : 0.45, ease }}
          >
            <blockquote
              ref={measureQuote}
              className="review-lines is-clamped relative whitespace-pre-line font-serif text-[0.9375rem] text-foreground md:text-[clamp(0.9375rem,1vw,1rem)]"
            >
              {review.text}
            </blockquote>
            <button
              ref={readMoreRef}
              type="button"
              aria-hidden={!overflows}
              disabled={!overflows}
              onClick={() => setDialogOpen(true)}
              className="review-read-more mt-6 font-sans"
            >
              <span aria-hidden className="gem-rule gem-rule--rev review-more-rule" />
              <span aria-hidden className="gem review-more-gem" />
              Читать полностью
              <span aria-hidden className="gem review-more-gem" />
              <span aria-hidden className="gem-rule review-more-rule" />
            </button>
            <p className="mt-8 font-serif text-base text-foreground">{review.name}</p>
            <div className="mt-2 flex justify-center gap-0.5" role="img" aria-label="5 из 5">
              {Array.from({ length: 5 }).map((_, star) => (
                <Star
                  key={star}
                  className="h-3.5 w-3.5 fill-accent-gold text-accent-gold"
                  strokeWidth={0}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </Reveal>

      <Reveal className="mt-8" delay={0.12}>
      <div className="flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Предыдущий отзыв"
          className="review-arrow"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
        </button>
        <span
          className="font-serif text-[0.8125rem] tracking-[0.2em] text-secondary-foreground"
          aria-live="polite"
        >
          {pad(index + 1)} / {pad(total)}
        </span>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Следующий отзыв"
          className="review-arrow"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>

      <div className="mx-auto mt-5 h-px w-36 bg-foreground/10" aria-hidden>
        <div
          className="h-px bg-gradient-euphoria transition-[width] duration-500 motion-reduce:transition-none"
          style={{ width: `${((index + 1) / total) * 100}%` }}
        />
      </div>
      </Reveal>
      {dialogOpen && typeof document !== "undefined"
        ? createPortal(
            <div className="review-read" onClick={() => setDialogOpen(false)}>
              <button
                ref={closeRef}
                type="button"
                className="review-arrow review-read-close"
                aria-label="Закрыть"
                onClick={() => setDialogOpen(false)}
              >
                ×
              </button>
              <div
                role="dialog"
                aria-modal="true"
                aria-label={`Отзыв ${review.name}`}
                className="review-read-column scrollbar-hide"
                onClick={(event) => {
                  if (event.target !== event.currentTarget) event.stopPropagation();
                }}
              >
                <p className="text-center font-serif text-[1.125rem] text-foreground">{review.name}</p>
                <div className="mt-2 flex justify-center gap-0.5" role="img" aria-label="5 из 5">
                  {Array.from({ length: 5 }).map((_, star) => (
                    <Star
                      key={star}
                      className="h-3.5 w-3.5 fill-accent-gold text-accent-gold"
                      strokeWidth={0}
                    />
                  ))}
                </div>
                <p className="review-read-text whitespace-pre-line">{review.text}</p>
              </div>
            </div>,
            document.body
          )
        : null}
    </div>
  );
}
