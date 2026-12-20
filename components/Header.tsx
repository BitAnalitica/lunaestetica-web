"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV, WA_GENERAL } from "@/lib/site";
import { MoonMark, WhatsAppIcon } from "./icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled || open
          ? "border-b border-champagne/80 bg-blush/85 shadow-[0_8px_30px_-20px_rgba(78,42,61,0.35)] backdrop-blur-xl"
          : "border-b border-transparent bg-blush/40 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/#inicio"
          className="flex min-h-11 items-center gap-2.5 text-plum"
          
          onClick={() => setOpen(false)}
        >
          <MoonMark className="h-8 w-8" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.45rem] font-semibold tracking-wide">Luna</span>
            <span className="mt-0.5 text-[0.62rem] font-medium uppercase tracking-[0.28em] text-mauve">
              Estética Lima
            </span>
          </span>
        </Link>

        <nav aria-label="Navegación principal" className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative py-2 text-sm font-medium text-ink/80 transition-colors hover:text-plum after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-mauve after:transition-transform hover:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={WA_GENERAL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-plum px-5 text-sm font-semibold text-white transition-colors hover:bg-plum-deep"
          >
            <WhatsAppIcon className="h-[18px] w-[18px]" />
            Escríbenos
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-plum/15 text-plum lg:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3.5 w-5" aria-hidden="true">
            <span
              className={`absolute left-0 top-0 h-[1.5px] w-5 bg-current transition-transform duration-300 ${
                open ? "translate-y-[6px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[6px] h-[1.5px] w-5 bg-current transition-opacity duration-200 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[12px] h-[1.5px] w-5 bg-current transition-transform duration-300 ${
                open ? "-translate-y-[6px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <div
        id="menu-movil"
        hidden={!open}
        className="max-h-[calc(100dvh-68px)] overflow-y-auto border-t border-champagne bg-blush/95 backdrop-blur-xl lg:hidden"
      >
        <nav aria-label="Navegación móvil" className="mx-auto flex max-w-6xl flex-col px-5 pb-6 pt-2 sm:px-8">
          {NAV.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex min-h-14 items-center justify-between border-b border-champagne/80 font-display text-[1.7rem] text-plum"
            >
              {item.label}
              <span className="font-sans text-xs tracking-[0.2em] text-mauve">0{i + 1}</span>
            </Link>
          ))}
          <a
            href={WA_GENERAL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-5 inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-plum px-6 text-base font-semibold text-white"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Escríbenos por WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
