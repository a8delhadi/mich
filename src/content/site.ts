import type { IconType } from "react-icons";
import {
  TbBrandGithub,
  TbBrandInstagram,
  TbBrandLinkedin,
  TbBrandX,
  TbHeadset,
  TbMail,
  TbPaint,
  TbSeo,
  TbShieldLock,
  TbTerminal2,
} from "react-icons/tb";
import type { Locale, Text } from "./i18n";
import type { TechName } from "./tech";

// Set NEXT_PUBLIC_SITE_URL to the public address of the deployed site.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const profile = {
  name: "Abdelhadi HADDADI",
  github: "https://github.com/a8delhadi",
  linkedin: "https://www.linkedin.com/in/abdelhadihaddadi/",
  email: "contact@inspir.dev",
  // An icon appears in the header as soon as an address is filled in.
  x: "",
  instagram: "",
  // Put a PDF in public/documents/ and list it here to show the CV buttons.
  cv: [] as { label: string; href: string }[],
};

export const socials: { name: string; href: string; icon: IconType }[] = [
  { name: "GitHub", href: profile.github, icon: TbBrandGithub },
  { name: "LinkedIn", href: profile.linkedin, icon: TbBrandLinkedin },
  { name: "Email", href: profile.email && `mailto:${profile.email}`, icon: TbMail },
  { name: "X", href: profile.x, icon: TbBrandX },
  { name: "Instagram", href: profile.instagram, icon: TbBrandInstagram },
].filter((social) => social.href);

/** Slugs of the four projects shown on the home page. */
export const relevantProjects = ["qanz", "raison", "jbala", "qanz-rust"];

export const technologies: TechName[] = ["laravel", "php", "nextjs", "react", "typescript", "tailwind", "rust", "leptos", "astro"];

export const applications: TechName[] = ["git", "postgresql", "mysql", "sqlite", "vite"];

export const services: { icon: IconType; label: Text }[] = [
  { icon: TbTerminal2, label: { en: "Web Development", es: "Desarrollo Web" } },
  { icon: TbPaint, label: { en: "Design & UX", es: "Diseño y UX" } },
  { icon: TbSeo, label: { en: "SEO & Speed", es: "SEO y Velocidad" } },
  { icon: TbShieldLock, label: { en: "Security & HTTPS", es: "Seguridad y HTTPS" } },
  { icon: TbHeadset, label: { en: "Ongoing Support", es: "Soporte Continuo" } },
];

/** Lighthouse results of this site, desktop preset. Measure again after big changes. */
export const siteScores = { performance: 100, accessibility: 100, bestPractices: 100, seo: 100 };

const en = {
  role: "Full-Stack Developer",
  nav: { home: "Home", projects: "Projects", services: "Services", blog: "Blog", go: "Navigate to", other: "ES", otherName: "ES, Español" },
  home: {
    metaTitle: "Abdelhadi HADDADI — Full-Stack Developer",
    metaDescription: "Full-stack developer in Morocco building SaaS, websites and news magazines with Laravel, Next.js, React and Rust.",
    aboutTitle: "About me",
    about: [
      "I love turning real business needs into web products. I build fast, clear applications with Laravel, Next.js and React, keeping them secure and easy to maintain, and I enjoy working in Rust.",
      "My main project is Qanz, a management platform for Moroccan small and medium companies. I also build websites and news magazines, with particular care for interface design and right-to-left layouts. First make it secure. Then make it fast. Finally, make it beautiful.",
    ],
    relevantTitle: "Relevant projects",
    relevant: "These are the key projects I have worked on: a multi-company SaaS and its Rust port, a catalogue site for a furniture atelier and an Arabic news magazine.",
    workTitle: "Work",
    work: "I build websites and web applications as a full-stack developer, and take on projects through inspir.dev. You can find my background on",
    workLink: "LinkedIn",
    technologies: "Technologies I work with",
    applications: "Applications I work with",
  },
  projects: {
    title: "Projects",
    metaDescription: "SaaS, websites and news magazines built by Abdelhadi HADDADI, each with a short case study.",
    intro: "These are some of the websites and web apps I have built, from a management platform for Moroccan companies to Arabic news magazines. Each project has a short case study covering the challenge, the solution and the design.",
    featured: "Manage a whole business from one place: documents, stock, payments and WhatsApp notifications, in Arabic, French and English.",
    discover: "Discover more",
    rustVersion: "The Rust version",
  },
  study: {
    share: "Share my project!",
    online: "Watch online",
    overview: "Overview",
    challenge: "The Challenge",
    solution: "The Solution",
    design: "Design",
    technologies: "Technologies Used",
    performance: "The Performance",
    measured: "Lighthouse scores of the live site (desktop, December 2026), with a {lcp} largest contentful paint.",
    previous: "Previous image",
    next: "Next image",
    show: "Show image",
  },
  scores: { performance: "Performance", accessibility: "Accessibility", bestPractices: "Best Practices", seo: "SEO" },
  services: {
    title: "My Services",
    metaDescription: "Web development, design, SEO, security and support by Abdelhadi HADDADI.",
    intro: "I build modern, optimized and easy-to-maintain websites and web applications, following good practice in accessibility, SEO and performance to give your users a smooth experience.",
    scoresNote: "This portfolio's own Lighthouse scores: performance, accessibility, best practices and SEO.",
  },
  blog: {
    title: "Web Development Blog",
    metaDescription: "Stories and lessons from building software, by Abdelhadi HADDADI.",
    intro: "Stories and lessons from building software in the real world.",
    empty: "The first article is on its way.",
    back: "Back to the blog",
  },
  contact: {
    title: "Looking for support or have any questions?",
    text: "Have a project in mind or need help improving your website? Leave me your email and let's talk about how to turn your idea into a fast, modern and effective web experience.",
    placeholder: "Write your email here",
    send: "Send",
    sent: "Thank you, I will get back to you soon.",
    failed: "Something went wrong, please try again later.",
    subject: "A project for you",
    body: "Hello, you can reach me at",
  },
  notFound: "Back to home",
};

const es: typeof en = {
  role: "Desarrollador Full-Stack",
  nav: { home: "Inicio", projects: "Proyectos", services: "Servicios", blog: "Blog", go: "Ir a", other: "EN", otherName: "EN, English" },
  home: {
    metaTitle: "Abdelhadi HADDADI — Desarrollador Full-Stack",
    metaDescription: "Desarrollador full-stack en Marruecos que crea SaaS, sitios web y revistas de noticias con Laravel, Next.js, React y Rust.",
    aboutTitle: "Acerca de mí",
    about: [
      "Me encanta convertir necesidades reales de negocio en productos web. Creo aplicaciones rápidas y claras con Laravel, Next.js y React, seguras y fáciles de mantener, y disfruto trabajando con Rust.",
      "Mi proyecto principal es Qanz, una plataforma de gestión para pequeñas y medianas empresas marroquíes. También creo sitios web y revistas de noticias, con especial cuidado por el diseño de interfaces y los diseños de derecha a izquierda. Primero que sea seguro. Luego, rápido. Por último, bonito.",
    ],
    relevantTitle: "Proyectos destacados",
    relevant: "Estos son los principales proyectos en los que he trabajado: un SaaS multiempresa y su versión en Rust, un sitio catálogo para un taller de muebles y una revista de noticias en árabe.",
    workTitle: "Trabajo",
    work: "Creo sitios y aplicaciones web como desarrollador full-stack, y acepto proyectos a través de inspir.dev. Puedes ver mi trayectoria en",
    workLink: "LinkedIn",
    technologies: "Tecnologías que uso",
    applications: "Aplicaciones que uso",
  },
  projects: {
    title: "Proyectos",
    metaDescription: "SaaS, sitios web y revistas de noticias creados por Abdelhadi HADDADI, cada uno con un breve caso de estudio.",
    intro: "Estos son algunos de los sitios y aplicaciones web que he creado, desde una plataforma de gestión para empresas marroquíes hasta revistas de noticias en árabe. Cada proyecto tiene un breve caso de estudio con el reto, la solución y el diseño.",
    featured: "Gestiona toda una empresa desde un solo lugar: documentos, stock, pagos y notificaciones por WhatsApp, en árabe, francés e inglés.",
    discover: "Descubrir más",
    rustVersion: "La versión en Rust",
  },
  study: {
    share: "¡Comparte mi proyecto!",
    online: "Ver en línea",
    overview: "Resumen",
    challenge: "El Reto",
    solution: "La Solución",
    design: "Diseño",
    technologies: "Tecnologías Usadas",
    performance: "El Rendimiento",
    measured: "Puntuaciones Lighthouse del sitio en línea (escritorio, diciembre de 2026), con un largest contentful paint de {lcp}.",
    previous: "Imagen anterior",
    next: "Imagen siguiente",
    show: "Ver imagen",
  },
  scores: { performance: "Rendimiento", accessibility: "Accesibilidad", bestPractices: "Buenas Prácticas", seo: "SEO" },
  services: {
    title: "Mis Servicios",
    metaDescription: "Desarrollo web, diseño, SEO, seguridad y soporte por Abdelhadi HADDADI.",
    intro: "Creo sitios y aplicaciones web modernos, optimizados y fáciles de mantener, siguiendo buenas prácticas de accesibilidad, SEO y rendimiento para que tus usuarios tengan una experiencia fluida.",
    scoresNote: "Puntuaciones Lighthouse de este mismo portafolio: rendimiento, accesibilidad, buenas prácticas y SEO.",
  },
  blog: {
    title: "Blog de Desarrollo Web",
    metaDescription: "Historias y lecciones sobre la creación de software, por Abdelhadi HADDADI.",
    intro: "Historias y lecciones sobre la creación de software en el mundo real.",
    empty: "El primer artículo está en camino.",
    back: "Volver al blog",
  },
  contact: {
    title: "¿Buscas apoyo o tienes preguntas?",
    text: "¿Tienes un proyecto en mente o necesitas mejorar tu sitio web? Déjame tu correo y hablemos de cómo convertir tu idea en una experiencia web rápida, moderna y eficaz.",
    placeholder: "Escribe tu correo aquí",
    send: "Enviar",
    sent: "Gracias, te responderé pronto.",
    failed: "Algo salió mal, inténtalo más tarde.",
    subject: "Un proyecto para ti",
    body: "Hola, puedes escribirme a",
  },
  notFound: "Volver al inicio",
};

export const getUi = (lang: Locale) => (lang === "es" ? es : en);
