"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export function OfferBackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const start = document.getElementById("offer-start");
    if (!start) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });

    observer.observe(start);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <a
      href="#offer-start"
      aria-label="В начало оферты"
      title="В начало оферты"
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40 grid h-11 w-11 place-items-center rounded-full border border-accent/50 bg-[#1a181b] text-white shadow-[0_0_0.875rem_rgba(242,27,131,0.2)] transition-colors hover:border-accent-gold hover:text-accent-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-gold sm:bottom-6 sm:right-6 lg:right-10"
    >
      <ArrowUp className="h-5 w-5" strokeWidth={1.5} aria-hidden />
    </a>
  );
}
