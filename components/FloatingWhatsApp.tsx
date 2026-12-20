"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { WA_GENERAL } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("inicio");
    if (!hero || typeof IntersectionObserver === "undefined") {
      const onScroll = () => setVisible(window.scrollY > 520);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0.05 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <m.a
          key="floating-wa"
          href={WA_GENERAL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escríbenos por WhatsApp (se abre en una nueva pestaña)"
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 inline-flex h-14 min-w-14 items-center justify-center gap-2 rounded-full bg-plum px-4 text-white shadow-[0_16px_40px_-12px_rgba(78,42,61,0.6)] ring-1 ring-white/20 transition-colors hover:bg-plum-deep sm:right-6"
        >
          <WhatsAppIcon className="h-7 w-7" />
          <span className="hidden pr-1 text-sm font-semibold sm:inline">WhatsApp</span>
        </m.a>
      )}
    </AnimatePresence>
  );
}
