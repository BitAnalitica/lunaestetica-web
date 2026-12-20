import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CREDITS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Créditos de fotos",
  description: "Créditos y fuentes de las fotografías utilizadas en el sitio de demostración de Luna Estética Lima.",
  alternates: { canonical: "/creditos" },
  robots: { index: false, follow: true },
};

export default function CreditosPage() {
  return (
    <>
      <Header />
      <main id="contenido" className="pt-[68px]">
        <div className="mx-auto max-w-4xl px-5 pb-20 pt-12 sm:px-8 md:pt-16">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-mauve">Créditos</p>
          <h1 className="mt-4 font-display text-[2.8rem] font-medium leading-none text-plum sm:text-5xl">
            Créditos de fotos
          </h1>
          <p className="mt-5 max-w-2xl leading-relaxed text-ink-soft">
            Las fotografías de este sitio de demostración provienen de Pexels y se usan bajo la{" "}
            <a
              href="https://www.pexels.com/license/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-plum underline underline-offset-4"
            >
              licencia de Pexels
            </a>
            . Son imágenes referenciales y no corresponden necesariamente a las instalaciones de Luna
            Estética Lima.
          </p>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {CREDITS.map((c) => (
              <li key={c.source} className="flex gap-4 rounded-2xl border border-champagne bg-white p-4">
                <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-champagne">
                  <Image src={c.file} alt="" fill sizes="80px" className="object-cover" />
                </div>
                <div className="text-sm leading-relaxed">
                  <p className="font-medium text-ink">{c.title}</p>
                  <p className="mt-1 text-ink-soft">
                    Foto de{" "}
                    <a
                      href={c.authorUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-plum underline underline-offset-4"
                    >
                      {c.author}
                    </a>
                  </p>
                  <a
                    href={c.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex min-h-11 items-center text-mauve underline underline-offset-4"
                  >
                    Ver en Pexels
                  </a>
                </div>
              </li>
            ))}
          </ul>

          <Link
            href="/"
            className="mt-10 inline-flex min-h-12 items-center rounded-full border border-plum/20 px-6 text-sm font-semibold text-plum hover:bg-champagne"
          >
            ← Volver al inicio
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
