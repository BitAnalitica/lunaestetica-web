export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://lunaestetica-web.vercel.app"
).replace(/\/$/, "");

export const BUSINESS = {
  name: "Luna Estética Lima",
  shortName: "Luna Estética",
  niche: "Estética facial",
  phoneDisplay: "+51 910 682 306",
  phoneE164: "+51910682306",
  whatsappNumber: "51910682306",
  address: {
    street: "Av. Central 377",
    district: "Los Olivos",
    postalCode: "15001",
    region: "Lima",
    country: "PE",
    full: "Av. Central 377, Los Olivos 15001, Lima, Perú",
  },
  geo: { lat: -11.9591583, lng: -77.0713693 },
  mapsUrl:
    "https://www.google.com/maps/place/Luna+Est%C3%A9tica+Lima/@-11.9591583,-77.0713693,17z/data=!3m1!4b1!4m6!3m5!1s0x9105cfd071369bcf:0x4303b5cf54b2b2e9!8m2!3d-11.9591583!4d-77.0713693!16s%2Fg%2F11sdmqfry6?authuser=0&hl=es-419&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
  instagram: "https://www.instagram.com/luna_estetica_lima/",
  tiktok: "https://www.tiktok.com/@luna.estetica.lima",
  hours: [
    { days: "Lunes a sábado", time: "10:00 a. m. – 7:00 p. m." },
    { days: "Domingos", time: "10:00 a. m. – 2:00 p. m." },
  ],
};

export function waLink(message: string) {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const WA_GENERAL = waLink(
  "Hola, quiero solicitar información y consultar cómo agendar una cita en Luna Estética Lima",
);

export type Service = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  wa: string;
};

export const SERVICES: Service[] = [
  {
    id: "limpieza-facial",
    name: "Limpieza facial",
    tagline: "Incluye limpieza facial profunda",
    description:
      "Un cuidado pensado para retirar impurezas, exceso de grasa y células muertas de la superficie de la piel. La limpieza facial profunda trabaja con más detalle las zonas donde se acumulan residuos, para dejar el rostro limpio y fresco.",
    wa: waLink("Hola, quiero consultar por una limpieza facial en Luna Estética Lima"),
  },
  {
    id: "dermaplaning",
    name: "Dermaplaning",
    tagline: "Exfoliación suave de la superficie",
    description:
      "Exfoliación mecánica suave que retira el vello fino y las células muertas de la superficie del rostro, dejando la piel con una textura más uniforme al tacto.",
    wa: waLink("Hola, quiero consultar por el servicio de dermaplaning en Luna Estética Lima"),
  },
  {
    id: "dermapen",
    name: "Dermapen",
    tagline: "Microneedling facial",
    description:
      "Tratamiento de microneedling que trabaja la superficie de la piel mediante microagujas, como parte de una rutina de cuidado facial orientada a mejorar el aspecto de la textura.",
    wa: waLink("Hola, quiero consultar por el servicio de dermapen en Luna Estética Lima"),
  },
  {
    id: "peeling",
    name: "Peeling",
    tagline: "Renovación de la capa superficial",
    description:
      "Exfoliación que ayuda a renovar la capa superficial de la piel. Escríbenos para conocer qué opción se adapta mejor a lo que buscas.",
    wa: waLink("Hola, quiero consultar por el servicio de peeling en Luna Estética Lima"),
  },
  {
    id: "lifting-pestanas-cejas",
    name: "Lifting de pestañas y cejas",
    tagline: "Mirada definida y natural",
    description:
      "El lifting de pestañas curva y eleva tus pestañas naturales para una mirada más abierta. El lifting de cejas ordena y fija los pelitos en una dirección definida, con un acabado natural.",
    wa: waLink(
      "Hola, quiero consultar por el lifting de pestañas y cejas en Luna Estética Lima",
    ),
  },
];

export const NAV = [
  { href: "/#servicios", label: "Servicios" },
  { href: "/#experiencia", label: "El espacio" },
  { href: "/#galeria", label: "Galería" },
  { href: "/#horarios", label: "Horarios" },
  { href: "/#ubicacion", label: "Ubicación" },
];

export const CREDITS = [
  {
    file: "/images/hero-facial.webp",
    title: "Aplicación de mascarilla facial durante un tratamiento de spa",
    author: "DΛVΞ GΛRCIΛ",
    authorUrl: "https://www.pexels.com/@davegarcia/",
    source: "https://www.pexels.com/photo/relaxing-spa-facial-treatment-session-37229301/",
  },
  {
    file: "/images/limpieza-mascarilla.webp",
    title: "Mujer durante un tratamiento de belleza con mascarilla facial",
    author: "Kerim Eveyik",
    authorUrl: "https://www.pexels.com/@kerimeveyik/",
    source: "https://www.pexels.com/photo/woman-during-beauty-treatment-15866041/",
  },
  {
    file: "/images/cabina-estetica.webp",
    title: "Esteticista realizando un tratamiento facial en una cabina de belleza",
    author: "Gustavo Fring",
    authorUrl: "https://www.pexels.com/@gustavo-fring/",
    source:
      "https://www.pexels.com/photo/woman-getting-a-facial-treatment-done-by-a-beautician-7446662/",
  },
  {
    file: "/images/lifting-pestanas.webp",
    title: "Profesional realizando un lifting de pestañas",
    author: "Nataliya Vaitkevich",
    authorUrl: "https://www.pexels.com/@n-voitkevich/",
    source: "https://www.pexels.com/photo/woman-working-on-eyelash-lift-on-patient-5128222/",
  },
  {
    file: "/images/cejas.webp",
    title: "Cuidado y diseño de cejas en un estudio luminoso",
    author: "Antoni Shkraba",
    authorUrl: "https://www.pexels.com/@shkrabaanthony/",
    source:
      "https://www.pexels.com/photo/woman-in-white-shirt-doing-another-woman-s-eyebrows-5177991/",
  },
  {
    file: "/images/cuidado-piel.webp",
    title: "Mujer aplicando su rutina de cuidado facial",
    author: "Alena Darmel",
    authorUrl: "https://www.pexels.com/@a-darmel/",
    source:
      "https://www.pexels.com/photo/a-woman-in-white-shirt-patting-the-sides-of-her-eyes-8989973/",
  },
];
