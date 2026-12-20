import Link from "next/link";
import { BUSINESS, NAV, WA_GENERAL } from "@/lib/site";
import { InstagramIcon, MoonMark, TikTokIcon, WhatsAppIcon } from "./icons";

export default function Footer() {
  return (
    <footer className="border-t border-champagne bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5 text-plum">
            <MoonMark className="h-9 w-9" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-2xl font-semibold tracking-wide">Luna</span>
              <span className="mt-0.5 text-[0.62rem] font-medium uppercase tracking-[0.28em] text-mauve">
                Estética Lima
              </span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
            Estética facial en Los Olivos, Lima. Limpieza facial, dermaplaning, dermapen, peeling y
            lifting de pestañas y cejas.
          </p>
          <div className="mt-5 flex items-center gap-2">
            <a
              href={BUSINESS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Luna Estética Lima (se abre en una nueva pestaña)"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-plum/15 text-plum transition-colors hover:bg-champagne"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href={BUSINESS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok de Luna Estética Lima (se abre en una nueva pestaña)"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-plum/15 text-plum transition-colors hover:bg-champagne"
            >
              <TikTokIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        <nav aria-label="Enlaces del pie de página">
          <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-mauve">Explora</h2>
          <ul className="mt-3 flex flex-col">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center text-sm text-ink/85 hover:text-plum">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-mauve">Contacto</h2>
          <address className="mt-4 text-sm not-italic leading-relaxed text-ink/85">
            {BUSINESS.address.street}
            <br />
            {BUSINESS.address.district} {BUSINESS.address.postalCode}, Lima, Perú
          </address>
          <a
            href={WA_GENERAL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-plum hover:underline"
          >
            <WhatsAppIcon className="h-[18px] w-[18px]" />
            {BUSINESS.phoneDisplay}
          </a>
          <p className="mt-1 text-sm text-ink-soft">
            Lun – Sáb: 10:00 a. m. – 7:00 p. m.
            <br />
            Dom: 10:00 a. m. – 2:00 p. m.
          </p>
        </div>
      </div>

      <div className="border-t border-champagne">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} Luna Estética Lima ·{" "}
            <span className="font-medium text-mauve">Sitio de demostración</span>
          </p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link href="/creditos" className="inline-flex min-h-11 items-center hover:text-plum hover:underline">
              Créditos de fotos
            </Link>
            <a
              href="https://bitanalitica.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center font-medium text-plum hover:underline"
            >
              Diseñado por Bitanalitica.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
