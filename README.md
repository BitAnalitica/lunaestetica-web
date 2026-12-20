# Luna Estética Lima — sitio de demostración

Sitio web de muestra para **Luna Estética Lima** (estética facial, Av. Central 377, Los Olivos, Lima), creado por BitAnalítica.

## Stack
- Next.js (App Router) + TypeScript + Tailwind CSS 4
- Framer Motion (`LazyMotion` + `m`), con respeto a `prefers-reduced-motion`
- `next/image` (AVIF/WebP) y `next/font` (Cormorant Garamond + Plus Jakarta Sans)

## Scripts
```bash
npm install
npm run dev
npm run build
npm start
npm run lint
```

## Configuración
- `NEXT_PUBLIC_SITE_URL`: URL pública del sitio (por defecto `https://lunaestetica-web.vercel.app`). Se usa en canonical, `robots.txt`, `sitemap.xml`, Open Graph y JSON-LD.

## Contenido
- Solo datos verificados del negocio. Sin precios, nombres del equipo, testimonios, ni calificaciones o reseñas de Google Maps.
- Créditos de las fotos (Pexels) en [`CREDITS.md`](./CREDITS.md) y en `/creditos`.
