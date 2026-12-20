"use client";

import Image from "next/image";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { BUSINESS, WA_GENERAL } from "@/lib/site";
import { ArrowIcon, WhatsAppIcon } from "./icons";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section
      ref={ref}
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pt-[68px]"
    >
      {/* Fondo decorativo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 -z-10 h-[420px] w-[420px] rounded-full bg-champagne/80 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-[55%] -z-10 h-[360px] w-[360px] rounded-full bg-[#f6e3ea]/70 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-8 sm:px-8 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-12 md:pb-24 md:pt-14 lg:gap-16">
        <div className="">
          <m.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-mauve"
          >
            <span aria-hidden="true" className="h-px w-8 bg-mauve/60" />
            Estética facial · Los Olivos
          </m.p>

          <m.h1
            id="hero-title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08, ease }}
            className="mt-5 font-display text-[3.1rem] font-medium leading-[0.98] tracking-[-0.01em] text-plum min-[390px]:text-[3.45rem] sm:text-6xl lg:text-[5.1rem]"
          >
            Tu piel,
            <br />
            en su <em className="font-normal italic text-mauve">mejor momento</em>
          </m.h1>

          <m.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease }}
            className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-ink-soft sm:text-lg"
          >
            En <strong className="font-semibold text-ink">Luna Estética Lima</strong> cuidamos tu
            rostro con limpieza facial, dermaplaning, dermapen, peeling y lifting de pestañas y
            cejas. Escríbenos y consulta cómo agendar tu cita.
          </m.p>

          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease }}
            className="mt-8 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:items-center"
          >
            <a
              href={WA_GENERAL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-plum px-7 text-[0.98rem] font-semibold text-white shadow-[0_18px_40px_-18px_rgba(78,42,61,0.7)] transition-colors hover:bg-plum-deep"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Agenda por WhatsApp
            </a>
            <a
              href="#servicios"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-plum/20 px-6 text-[0.98rem] font-semibold text-plum transition-colors hover:border-plum/40 hover:bg-white"
            >
              Ver servicios
              <ArrowIcon className="h-4 w-4" />
            </a>
          </m.div>

          <m.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.42, ease }}
            className="mt-9 grid grid-cols-2 gap-4 border-t border-champagne pt-5 text-sm"
          >
            <div>
              <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-mauve">
                Dirección
              </dt>
              <dd className="mt-1.5 leading-snug text-ink">
                {BUSINESS.address.street}, {BUSINESS.address.district}
              </dd>
            </div>
            <div>
              <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-mauve">
                Horario
              </dt>
              <dd className="mt-1.5 leading-snug text-ink">
                <span className="block whitespace-nowrap">Lun–Sáb</span>
                <span className="block whitespace-nowrap">10 a. m. – 7 p. m.</span>
                <span className="mt-1 block whitespace-nowrap">Dom · 10 a. m. – 2 p. m.</span>
              </dd>
            </div>
          </m.dl>
        </div>

        <div className="">
          <m.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease }}
            className="relative mx-auto mt-4 w-[74%] max-w-[320px] md:mt-0 md:w-full md:max-w-[440px]"
          >
            <div
              aria-hidden="true"
              className="arch absolute -inset-3 -z-10 translate-x-3 translate-y-3 border border-mauve/25 md:-inset-4 md:translate-x-5 md:translate-y-5"
            />
            <div className="arch relative aspect-[4/5] overflow-hidden bg-champagne shadow-[0_40px_80px_-40px_rgba(78,42,61,0.55)]">
              <m.div
                className="absolute -inset-y-[8%] inset-x-0"
                style={reduce ? undefined : { y: imgY }}
              >
                <Image
                  src="/images/hero-facial.webp"
                  alt="Mujer recostada recibiendo la aplicación de una mascarilla facial durante un tratamiento"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 767px) 80vw, (max-width: 1200px) 42vw, 440px"
                  className="object-cover object-[50%_35%]"
                />
              </m.div>
            </div>

            <m.div
              style={reduce ? undefined : { y: cardY }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease }}
              className="absolute -bottom-5 -left-[14%] flex items-center gap-3 rounded-2xl border border-white/70 bg-white/90 px-4 py-3 shadow-[0_20px_40px_-24px_rgba(78,42,61,0.5)] backdrop-blur md:-left-[12%]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-champagne text-plum">
                <WhatsAppIcon className="h-5 w-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-mauve">
                  Citas
                </span>
                <span className="block text-sm font-semibold text-plum">{BUSINESS.phoneDisplay}</span>
              </span>
            </m.div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
