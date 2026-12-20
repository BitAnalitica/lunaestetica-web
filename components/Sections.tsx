import type { ReactNode } from "react";
import Image from "next/image";
import { BUSINESS, SERVICES, WA_GENERAL, waLink } from "@/lib/site";
import Reveal from "./Reveal";
import { ArrowIcon, ClockIcon, PinIcon, WhatsAppIcon } from "./icons";

export function SectionLabel({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className={`flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.3em] ${
        light ? "text-champagne" : "text-mauve"
      }`}
    >
      <span aria-hidden="true" className={`h-px w-8 ${light ? "bg-champagne/60" : "bg-mauve/60"}`} />
      {children}
    </p>
  );
}

const MARQUEE = [
  "Limpieza facial",
  "Dermaplaning",
  "Dermapen",
  "Peeling",
  "Lifting de pestañas",
  "Lifting de cejas",
];

export function Marquee() {
  return (
    <div aria-hidden="true" className="border-y border-champagne bg-white/60 py-4">
      <ul className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-5 gap-y-2 px-5 sm:gap-x-8">
        {MARQUEE.map((item, i) => (
          <li key={item} className="flex items-center gap-5 sm:gap-8">
            <span className="font-display text-lg italic text-plum sm:text-xl">{item}</span>
            {i < MARQUEE.length - 1 && <span className="h-1 w-1 rounded-full bg-mauve/60" />}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Services() {
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <SectionLabel>Servicios</SectionLabel>
              <h2
                id="servicios-title"
                className="mt-4 font-display text-[2.6rem] font-medium leading-[1.02] text-plum sm:text-5xl lg:text-[3.6rem]"
              >
                Tratamientos faciales <em className="italic text-mauve">pensados para ti</em>
              </h2>
              <p className="mt-5 max-w-md leading-relaxed text-ink-soft">
                Consulta por cada servicio directamente por WhatsApp. Te orientamos sobre el
                tratamiento que mejor se adapta a lo que buscas y cómo agendar tu cita.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="relative mt-10 hidden lg:block">
              <div className="arch relative aspect-[4/5] w-[78%] overflow-hidden bg-champagne">
                <Image
                  src="/images/limpieza-mascarilla.webp"
                  alt="Aplicación de una mascarilla facial con brocha durante un tratamiento de belleza"
                  fill
                  sizes="30vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 right-0 w-[46%] overflow-hidden rounded-2xl border-4 border-blush bg-champagne shadow-xl">
                <div className="relative aspect-[3/4]">
                  <Image
                    src="/images/cuidado-piel.webp"
                    alt="Mujer aplicando con suavidad su rutina de cuidado en el contorno de los ojos"
                    fill
                    sizes="16vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>

          <ol className="flex flex-col">
            {SERVICES.map((s, i) => (
              <Reveal as="li" key={s.id} delay={i * 0.05} className="group border-t border-champagne py-7 last:border-b sm:py-8">
                <article aria-labelledby={`svc-${s.id}`} className="grid grid-cols-[auto_1fr] gap-x-5 sm:gap-x-7">
                  <span
                    aria-hidden="true"
                    className="font-display text-2xl italic text-mauve sm:text-3xl"
                  >
                    0{i + 1}
                  </span>
                  <div>
                    <h3 id={`svc-${s.id}`} className="font-display text-[2rem] font-medium leading-tight text-plum sm:text-[2.3rem]">
                      {s.name}
                    </h3>
                    <p className="mt-1 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-mauve">
                      {s.tagline}
                    </p>
                    <p className="mt-3 leading-relaxed text-ink-soft">{s.description}</p>
                    <a
                      href={s.wa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-plum/20 bg-white px-4 text-sm font-semibold text-plum transition-colors hover:border-plum hover:bg-plum hover:text-white"
                    >
                      <WhatsAppIcon className="h-[18px] w-[18px]" />
                      Consultar {s.name.toLowerCase()}
                      <span className="sr-only"> por WhatsApp (se abre en una nueva pestaña)</span>
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="relative mt-14 lg:hidden">
          <div className="grid grid-cols-[1.15fr_0.85fr] items-end gap-3">
            <div className="arch relative aspect-[3/4] overflow-hidden bg-champagne">
              <Image
                src="/images/limpieza-mascarilla.webp"
                alt="Aplicación de una mascarilla facial con brocha durante un tratamiento de belleza"
                fill
                sizes="55vw"
                className="object-cover"
              />
            </div>
            <div className="relative mb-6 aspect-[3/4] overflow-hidden rounded-2xl bg-champagne">
              <Image
                src="/images/cuidado-piel.webp"
                alt="Mujer aplicando con suavidad su rutina de cuidado en el contorno de los ojos"
                fill
                sizes="40vw"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const STEPS = [
  {
    title: "Escríbenos",
    text: "Cuéntanos por WhatsApp qué tratamiento te interesa o qué te gustaría mejorar de tu piel.",
  },
  {
    title: "Consulta tu cita",
    text: "Te compartimos la disponibilidad y resolvemos tus dudas antes de agendar.",
  },
  {
    title: "Visítanos",
    text: "Te esperamos en Av. Central 377, Los Olivos, para tu sesión de estética facial.",
  },
];

export function Experience() {
  return (
    <section id="experiencia" aria-labelledby="experiencia-title" className="scroll-mt-20 bg-champagne/60 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-[460px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-champagne">
            <Image
              src="/images/cabina-estetica.webp"
              alt="Esteticista junto a una camilla durante un tratamiento facial en una cabina de belleza"
              fill
              sizes="(max-width: 1023px) 90vw, 460px"
              className="object-cover"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute -right-3 -top-3 -z-0 hidden h-28 w-28 rounded-full border border-mauve/30 sm:block"
          />
          <div className="absolute -bottom-6 left-4 right-4 rounded-2xl border border-white/70 bg-white/90 p-4 shadow-[0_24px_50px_-30px_rgba(78,42,61,0.55)] backdrop-blur sm:left-auto sm:right-[-1.5rem] sm:w-64">
            <p className="font-display text-xl italic leading-snug text-plum">
              Estética facial en Los Olivos
            </p>
            <p className="mt-1 text-sm text-ink-soft">Atención y citas por WhatsApp</p>
          </div>
        </Reveal>

        <div className="pt-4 lg:pt-0">
          <Reveal>
            <SectionLabel>Cómo agendar</SectionLabel>
            <h2
              id="experiencia-title"
              className="mt-4 font-display text-[2.6rem] font-medium leading-[1.02] text-plum sm:text-5xl"
            >
              Tu cita, <em className="italic text-mauve">a un mensaje</em> de distancia
            </h2>
          </Reveal>
          <ol className="mt-8 flex flex-col gap-6">
            {STEPS.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 0.08} className="flex gap-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-mauve/30 bg-blush font-display text-xl italic text-plum">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-plum">{step.title}</h3>
                  <p className="mt-1 leading-relaxed text-ink-soft">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={0.2}>
            <a
              href={WA_GENERAL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-plum px-7 font-semibold text-white transition-colors hover:bg-plum-deep"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Consultar disponibilidad
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  return (
    <section id="galeria" aria-labelledby="galeria-title" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <SectionLabel>Galería</SectionLabel>
          <h2
            id="galeria-title"
            className="mt-4 font-display text-[2.6rem] font-medium leading-[1.02] text-plum sm:text-5xl"
          >
            Momentos de <em className="italic text-mauve">cuidado</em>
          </h2>
          <p className="mt-4 leading-relaxed text-ink-soft">
            Imágenes referenciales de estética facial y cuidado de pestañas y cejas.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-12">
          <Reveal as="figure" className="col-span-2 md:col-span-5 md:row-span-2">
            <div className="arch relative aspect-[4/5] overflow-hidden bg-champagne md:h-full md:aspect-auto">
              <Image
                src="/images/lifting-pestanas.webp"
                alt="Profesional realizando un lifting de pestañas a una clienta recostada"
                fill
                sizes="(max-width: 767px) 92vw, 40vw"
                className="object-cover object-[50%_40%]"
              />
            </div>
          </Reveal>
          <Reveal as="figure" delay={0.08} className="md:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-champagne md:aspect-[16/9]">
              <Image
                src="/images/cejas.webp"
                alt="Profesional realizando el cuidado de cejas de una clienta en un estudio luminoso"
                fill
                sizes="(max-width: 767px) 46vw, 56vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal as="figure" delay={0.14} className="md:col-span-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-champagne md:aspect-[4/3]">
              <Image
                src="/images/cuidado-piel.webp"
                alt="Mujer con los ojos cerrados durante su rutina de cuidado facial"
                fill
                sizes="(max-width: 767px) 46vw, 32vw"
                className="object-cover object-[50%_30%]"
              />
            </div>
          </Reveal>
          <Reveal as="figure" delay={0.2} className="col-span-2 md:col-span-3">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[22px] bg-champagne md:aspect-[4/3]">
              <Image
                src="/images/limpieza-mascarilla.webp"
                alt="Rostro con mascarilla facial durante una limpieza"
                fill
                sizes="(max-width: 767px) 92vw, 24vw"
                className="object-cover object-[50%_30%]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function HoursLocation() {
  return (
    <section id="horarios" aria-labelledby="horarios-title" className="scroll-mt-20 bg-plum py-20 text-white md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <Reveal>
            <SectionLabel light>Horarios y ubicación</SectionLabel>
            <h2
              id="horarios-title"
              className="mt-4 font-display text-[2.6rem] font-medium leading-[1.02] sm:text-5xl"
            >
              Te esperamos en <em className="italic text-champagne">Los Olivos</em>
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="mt-9">
            <h3 className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-[0.2em] text-champagne">
              <ClockIcon className="h-5 w-5" />
              Horario de atención
            </h3>
            <dl className="mt-4 divide-y divide-white/15 border-y border-white/15">
              {BUSINESS.hours.map((h) => (
                <div key={h.days} className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="font-display text-2xl">{h.days}</dt>
                  <dd className="text-right text-[0.98rem] text-white/90">{h.time}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.14} className="mt-9" >
            <div id="ubicacion" className="scroll-mt-24">
              <h3 className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-[0.2em] text-champagne">
                <PinIcon className="h-5 w-5" />
                Dirección
              </h3>
              <address className="mt-3 font-display text-2xl not-italic leading-snug">
                {BUSINESS.address.street}
                <br />
                {BUSINESS.address.district} {BUSINESS.address.postalCode}, Lima, Perú
              </address>
              <div className="mt-6 flex flex-col gap-3 min-[420px]:flex-row">
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-plum transition-colors hover:bg-champagne"
                >
                  Cómo llegar
                  <ArrowIcon className="h-4 w-4" />
                  <span className="sr-only"> (Google Maps, se abre en una nueva pestaña)</span>
                </a>
                <a
                  href={waLink("Hola, quiero consultar la ubicación y cómo llegar a Luna Estética Lima")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/40 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <WhatsAppIcon className="h-[18px] w-[18px]" />
                  Preguntar por WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="relative">
          <div className="relative overflow-hidden rounded-[28px] border border-white/15 bg-plum-deep p-7 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)] sm:p-10 lg:min-h-[520px]">
            {/* Motivo decorativo de mapa (sin datos de terceros) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 600 520"
              preserveAspectRatio="xMidYMid slice"
              className="pointer-events-none absolute inset-0 h-full w-full text-champagne"
            >
              <g stroke="currentColor" strokeOpacity="0.10" strokeWidth="14" fill="none">
                <path d="M-20 120 C 140 90, 260 180, 420 140 S 620 60, 660 90" />
                <path d="M-20 330 C 120 300, 240 380, 380 340 S 560 280, 640 320" />
                <path d="M120 -20 C 150 140, 90 280, 160 540" />
                <path d="M420 -20 C 400 160, 470 300, 430 540" />
              </g>
              <g stroke="currentColor" strokeOpacity="0.06" strokeWidth="4" fill="none">
                <path d="M-20 220 L 640 200" />
                <path d="M-20 440 L 640 420" />
                <path d="M280 -20 L 300 540" />
                <path d="M540 -20 L 520 540" />
              </g>
              <circle cx="300" cy="250" r="120" fill="currentColor" fillOpacity="0.04" />
              <circle cx="300" cy="250" r="70" fill="currentColor" fillOpacity="0.05" />
            </svg>

            <div className="relative flex h-full flex-col items-start justify-center lg:min-h-[440px]">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-champagne text-plum shadow-[0_0_0_10px_rgba(243,231,226,0.12)]">
                <PinIcon className="h-8 w-8" />
              </span>
              <p className="mt-7 text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-champagne">
                Encuéntranos
              </p>
              <p className="mt-2 font-display text-[2.2rem] leading-[1.05] sm:text-[2.6rem]">
                {BUSINESS.address.street}
              </p>
              <p className="mt-1 text-lg text-white/85">
                {BUSINESS.address.district}, {BUSINESS.address.region}, Perú
              </p>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-plum transition-colors hover:bg-champagne"
              >
                Abrir en Google Maps
                <ArrowIcon className="h-4 w-4" />
                <span className="sr-only"> (se abre en una nueva pestaña)</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden py-20 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-champagne/80 blur-3xl"
      />
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-mauve">
            Luna Estética Lima
          </p>
          <h2
            id="cta-title"
            className="mt-4 font-display text-[2.8rem] font-medium leading-[1] text-plum sm:text-6xl"
          >
            Regálale a tu piel <em className="italic text-mauve">un momento para ella</em>
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-ink-soft">
            Escríbenos por WhatsApp para solicitar información y consultar cómo agendar tu cita.
          </p>
          <a
            href={WA_GENERAL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-plum px-8 text-[1.02rem] font-semibold text-white shadow-[0_18px_40px_-18px_rgba(78,42,61,0.7)] transition-colors hover:bg-plum-deep"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Escribir por WhatsApp
          </a>
          <p className="mt-4 text-sm text-ink-soft">{BUSINESS.phoneDisplay}</p>
        </Reveal>
      </div>
    </section>
  );
}
