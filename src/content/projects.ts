import type { IconType } from "react-icons";
import {
  TbApi,
  TbArmchair,
  TbArrowsExchange,
  TbArticle,
  TbBolt,
  TbBrandRust,
  TbBrandWhatsapp,
  TbCash,
  TbClock,
  TbDatabase,
  TbDeviceMobile,
  TbEdit,
  TbFileInvoice,
  TbFileText,
  TbGauge,
  TbHeart,
  TbLanguage,
  TbLayoutDashboard,
  TbNews,
  TbPackage,
  TbPhoto,
  TbRefresh,
  TbReportMoney,
  TbSearch,
  TbSeo,
  TbShieldLock,
  TbSparkles,
  TbStack2,
  TbTextDirectionRtl,
  TbUsers,
} from "react-icons/tb";
import type { Text } from "./i18n";
import type { TechName } from "./tech";

export type Project = {
  slug: string;
  name: string;
  summary: Text;
  online?: string;
  /** Number of images in public/work/<slug>/ named 1.webp, 2.webp… */
  shots: number;
  tech: TechName[];
  overview: Text[];
  challenges: { icon: IconType; label: Text }[];
  solutions: { icon: IconType; title: Text; text: Text }[];
  design: Text;
  /** Only for sites measured online. */
  scores?: { performance: number; accessibility: number; bestPractices: number; seo: number; lcp: string };
};

const projects: Project[] = [
  {
    slug: "qanz",
    name: "Qanz",
    shots: 3,
    tech: ["laravel", "php", "inertia", "react", "typescript", "tailwind"],
    summary: {
      en: "Multi-company SaaS for Moroccan SMEs: quotes, delivery notes, stock, payments, point of sale and WhatsApp notifications.",
      es: "SaaS multiempresa para pymes marroquíes: presupuestos, albaranes, stock, pagos, punto de venta y notificaciones por WhatsApp.",
    },
    overview: [
      {
        en: "Qanz is a business management platform for Moroccan small and medium companies. It covers the path from a first quote to the last payment: sales and purchase documents, stock and warehouses, contacts, payments and cheques, point of sale and accounting, for several companies in one installation.",
        es: "Qanz es una plataforma de gestión para pequeñas y medianas empresas marroquíes. Cubre el camino desde el primer presupuesto hasta el último pago: documentos de venta y compra, stock y almacenes, contactos, pagos y cheques, punto de venta y contabilidad, para varias empresas en una sola instalación.",
      },
      {
        en: "It is a Laravel 12 application with a React 19 and TypeScript interface served through Inertia. The interface is available in Arabic, French and English, and documents are printed as PDF with each company's own branding.",
        es: "Es una aplicación Laravel 12 con una interfaz en React 19 y TypeScript servida con Inertia. Está disponible en árabe, francés e inglés, y los documentos se imprimen en PDF con la identidad de cada empresa.",
      },
    ],
    challenges: [
      { icon: TbLanguage, label: { en: "Arabic and French in one app", es: "Árabe y francés en una app" } },
      { icon: TbShieldLock, label: { en: "Companies kept strictly apart", es: "Empresas totalmente separadas" } },
      { icon: TbPackage, label: { en: "Stock that follows documents", es: "Stock ligado a los documentos" } },
      { icon: TbCash, label: { en: "Partial payments and cheques", es: "Pagos parciales y cheques" } },
      { icon: TbFileText, label: { en: "PDFs in two scripts", es: "PDF en dos alfabetos" } },
      { icon: TbDeviceMobile, label: { en: "Daily use on phones", es: "Uso diario en el móvil" } },
    ],
    solutions: [
      {
        icon: TbArrowsExchange,
        title: { en: "Document workflow", es: "Flujo de documentos" },
        text: { en: "Quotes move to delivery and credit notes through clear statuses and sequential numbers", es: "Los presupuestos pasan a albaranes y abonos con estados claros y numeración correlativa" },
      },
      {
        icon: TbPackage,
        title: { en: "Live stock", es: "Stock al día" },
        text: { en: "Validated documents move stock per warehouse and keep the full history", es: "Los documentos validados mueven el stock por almacén y guardan el historial" },
      },
      {
        icon: TbBrandWhatsapp,
        title: { en: "WhatsApp notifications", es: "Avisos por WhatsApp" },
        text: { en: "Documents and payment confirmations reach the client after a review", es: "Documentos y confirmaciones de pago llegan al cliente tras revisarlos" },
      },
      {
        icon: TbUsers,
        title: { en: "Roles and permissions", es: "Roles y permisos" },
        text: { en: "Each company manages its own users, rights and plan", es: "Cada empresa gestiona sus usuarios, permisos y plan" },
      },
    ],
    design: {
      en: "Dense business screens kept calm: a grouped sidebar, a dashboard you read at a glance, keyboard-friendly line editing and colour only where it means something.",
      es: "Pantallas densas pero tranquilas: barra lateral agrupada, un panel que se lee de un vistazo, edición de líneas con teclado y color solo donde significa algo.",
    },
  },
  {
    slug: "qanz-landing",
    name: "Qanz Landing",
    shots: 3,
    tech: ["react", "typescript", "vite", "tailwind"],
    summary: {
      en: "Marketing site for Qanz, prerendered so it loads fast and search engines can read it.",
      es: "Sitio de presentación de Qanz, prerenderizado para cargar rápido y que los buscadores lo lean.",
    },
    overview: [
      {
        en: "The public face of Qanz: what the platform does, how a quote becomes a delivery and a payment, the plans and the answers to common questions, written in French for Moroccan companies.",
        es: "La cara pública de Qanz: qué hace la plataforma, cómo un presupuesto se convierte en entrega y pago, los planes y las preguntas frecuentes, escrito en francés para empresas marroquíes.",
      },
      {
        en: "It is built with React, TypeScript, Vite and Tailwind CSS, prerendered at build time and made interactive only where needed.",
        es: "Está hecho con React, TypeScript, Vite y Tailwind CSS, prerenderizado al compilar e interactivo solo donde hace falta.",
      },
    ],
    challenges: [
      { icon: TbStack2, label: { en: "Many modules, explained simply", es: "Muchos módulos, explicados fácil" } },
      { icon: TbBolt, label: { en: "Fast on mobile networks", es: "Rápido en redes móviles" } },
      { icon: TbSearch, label: { en: "Findable on Google", es: "Visible en Google" } },
    ],
    solutions: [
      {
        icon: TbLayoutDashboard,
        title: { en: "Interactive demos", es: "Demos interactivas" },
        text: { en: "Visitors try document actions without an account", es: "Los visitantes prueban acciones sin crear cuenta" },
      },
      {
        icon: TbRefresh,
        title: { en: "Prerendered pages", es: "Páginas prerenderizadas" },
        text: { en: "Content is there before any script runs", es: "El contenido aparece antes de ejecutar scripts" },
      },
      {
        icon: TbBolt,
        title: { en: "Lazy hydration", es: "Hidratación diferida" },
        text: { en: "Sections come alive when the reader gets to them", es: "Las secciones se activan al llegar a ellas" },
      },
      {
        icon: TbSparkles,
        title: { en: "Light and dark", es: "Claro y oscuro" },
        text: { en: "The page follows the reader's preference", es: "La página respeta la preferencia del lector" },
      },
    ],
    design: {
      en: "An editorial serif for headlines, real product screens instead of illustrations and one clear call to action.",
      es: "Una serif editorial en los titulares, pantallas reales del producto en lugar de ilustraciones y una sola llamada a la acción.",
    },
  },
  {
    slug: "qanz-rust",
    name: "Qanz in Rust",
    shots: 2,
    tech: ["rust", "leptos", "webassembly", "postgresql", "tailwind"],
    summary: {
      en: "A Rust port of Qanz: an Actix Web API on PostgreSQL with a Leptos (WebAssembly) interface.",
      es: "Versión de Qanz en Rust: una API con Actix Web sobre PostgreSQL y una interfaz en Leptos (WebAssembly).",
    },
    overview: [
      {
        en: "A second implementation of Qanz, written entirely in Rust, aiming for the same behaviour with a compiled back end and a WebAssembly front end.",
        es: "Una segunda implementación de Qanz, escrita por completo en Rust, con el mismo comportamiento sobre un back end compilado y un front end en WebAssembly.",
      },
      {
        en: "The API is built with Actix Web and sqlx on PostgreSQL and mirrors the Laravel routes. The interface is written with Leptos and keeps the original look.",
        es: "La API usa Actix Web y sqlx sobre PostgreSQL y replica las rutas de Laravel. La interfaz está escrita con Leptos y conserva el aspecto original.",
      },
    ],
    challenges: [
      { icon: TbArrowsExchange, label: { en: "Same behaviour as the original", es: "Mismo comportamiento que el original" } },
      { icon: TbShieldLock, label: { en: "Laravel's validation rules in Rust", es: "Las validaciones de Laravel en Rust" } },
      { icon: TbStack2, label: { en: "About a hundred pages to rebuild", es: "Unas cien páginas que rehacer" } },
    ],
    solutions: [
      {
        icon: TbGauge,
        title: { en: "Side-by-side checks", es: "Comparación en paralelo" },
        text: { en: "The same actions were replayed on both apps and the database results compared", es: "Las mismas acciones se repitieron en ambas apps comparando la base de datos" },
      },
      {
        icon: TbStack2,
        title: { en: "Generic page engines", es: "Motores de páginas" },
        text: { en: "Lists and forms are generated from module definitions", es: "Listas y formularios se generan desde la definición de cada módulo" },
      },
      {
        icon: TbApi,
        title: { en: "Compiled API", es: "API compilada" },
        text: { en: "Actix Web and sqlx serve typed queries against PostgreSQL", es: "Actix Web y sqlx ejecutan consultas tipadas en PostgreSQL" },
      },
      {
        icon: TbBrandRust,
        title: { en: "Rust in the browser", es: "Rust en el navegador" },
        text: { en: "Leptos compiles the interface to WebAssembly", es: "Leptos compila la interfaz a WebAssembly" },
      },
    ],
    design: {
      en: "The goal was fidelity: the same sidebar, tables and dashboard, so a user would not notice the change of engine.",
      es: "El objetivo era la fidelidad: la misma barra lateral, tablas y panel, para que el usuario no note el cambio de motor.",
    },
  },
  {
    slug: "raison",
    name: "Raison d'Être Luxury",
    shots: 2,
    online: "https://www.raisondetreluxury.com/",
    tech: ["nextjs", "react", "typescript", "tailwind", "laravel"],
    summary: {
      en: "Website and product catalogue for a made-to-order furniture and interior architecture atelier.",
      es: "Sitio web y catálogo para un taller de muebles a medida y arquitectura de interiores.",
    },
    overview: [
      {
        en: "Raison d'Être Luxury designs made-to-order furniture and interiors. The site presents its collections, completed spaces and journal, and lets visitors ask for a quote.",
        es: "Raison d'Être Luxury diseña muebles e interiores a medida. El sitio presenta sus colecciones, espacios realizados y diario, y permite pedir presupuesto.",
      },
      {
        en: "The front end is built with Next.js, React and TypeScript, with a Laravel API behind it for the catalogue, accounts, wishlist and requests.",
        es: "El front end usa Next.js, React y TypeScript, con una API Laravel para el catálogo, las cuentas, la lista de deseos y las solicitudes.",
      },
    ],
    challenges: [
      { icon: TbPhoto, label: { en: "Show craft through images", es: "Mostrar el oficio en imágenes" } },
      { icon: TbArmchair, label: { en: "A catalogue that stays easy to browse", es: "Un catálogo fácil de recorrer" } },
      { icon: TbFileInvoice, label: { en: "Turn visits into quote requests", es: "Convertir visitas en presupuestos" } },
    ],
    solutions: [
      {
        icon: TbArmchair,
        title: { en: "Catalogue by category", es: "Catálogo por categorías" },
        text: { en: "Sofas, chairs, headboards and more, each with its own page", es: "Sofás, sillas, cabeceros y más, cada uno con su página" },
      },
      {
        icon: TbNews,
        title: { en: "Portfolio and journal", es: "Realizaciones y diario" },
        text: { en: "Completed spaces and articles about materials and craft", es: "Espacios terminados y artículos sobre materiales y oficio" },
      },
      {
        icon: TbHeart,
        title: { en: "Wishlist and quotes", es: "Favoritos y presupuestos" },
        text: { en: "Visitors keep pieces aside and request a quote", es: "Los visitantes guardan piezas y piden presupuesto" },
      },
      {
        icon: TbShieldLock,
        title: { en: "Covered by tests", es: "Cubierto por pruebas" },
        text: { en: "Unit and browser tests watch accounts, consent and security headers", es: "Pruebas unitarias y de navegador vigilan cuentas, consentimiento y cabeceras" },
      },
    ],
    design: {
      en: "Large photography, generous space and a single burgundy accent, so the furniture stays in front.",
      es: "Fotografía grande, mucho aire y un único acento burdeos, para que el mueble sea el protagonista.",
    },
    scores: { performance: 92, accessibility: 96, bestPractices: 100, seo: 100, lcp: "1.4 s" },
  },
  {
    slug: "jbala",
    name: "Jbala",
    shots: 3,
    online: "https://www.jbala.ma/",
    tech: ["astro", "html", "css"],
    summary: {
      en: "Arabic news magazine covering the Jbala region and northern Morocco.",
      es: "Revista de noticias en árabe sobre la región de Jbala y el norte de Marruecos.",
    },
    overview: [
      {
        en: "Jbala is a regional news magazine in Arabic: politics, economy, culture, sport and society for the Jbala region and the north of Morocco.",
        es: "Jbala es una revista regional en árabe: política, economía, cultura, deporte y sociedad de la región de Jbala y el norte de Marruecos.",
      },
      {
        en: "The site is built with Astro and reads right to left, with categories, tags, search, an RSS feed and a dark mode.",
        es: "El sitio está hecho con Astro y se lee de derecha a izquierda, con categorías, etiquetas, buscador, RSS y modo oscuro.",
      },
    ],
    challenges: [
      { icon: TbTextDirectionRtl, label: { en: "Comfortable right-to-left reading", es: "Lectura cómoda de derecha a izquierda" } },
      { icon: TbSearch, label: { en: "Being found on Google", es: "Aparecer en Google" } },
      { icon: TbDeviceMobile, label: { en: "Fast on phones", es: "Rápido en el móvil" } },
    ],
    solutions: [
      {
        icon: TbBolt,
        title: { en: "Static pages", es: "Páginas estáticas" },
        text: { en: "Astro ships pages with very little JavaScript", es: "Astro entrega páginas con muy poco JavaScript" },
      },
      {
        icon: TbNews,
        title: { en: "Clear sections", es: "Secciones claras" },
        text: { en: "Categories, tags and a breaking-news strip help readers follow a story", es: "Categorías, etiquetas y una banda de última hora ayudan a seguir cada tema" },
      },
      {
        icon: TbBrandWhatsapp,
        title: { en: "Close to readers", es: "Cerca del lector" },
        text: { en: "The newsroom is one tap away on WhatsApp and social networks", es: "La redacción está a un toque por WhatsApp y redes sociales" },
      },
      {
        icon: TbSeo,
        title: { en: "Search basics", es: "Base de SEO" },
        text: { en: "Sitemap, feed and a clear title on every page", es: "Sitemap, feed y un título claro en cada página" },
      },
    ],
    design: {
      en: "A warm yellow identity, large photographs and headlines set for comfortable Arabic reading.",
      es: "Una identidad amarilla y cálida, fotografías grandes y titulares pensados para leer árabe con comodidad.",
    },
    scores: { performance: 93, accessibility: 96, bestPractices: 100, seo: 92, lcp: "1.7 s" },
  },
  {
    slug: "nabd",
    name: "NABD",
    shots: 3,
    tech: ["nextjs", "react", "typescript", "tailwind"],
    summary: {
      en: "UI/UX study of a large Arabic news portal, with original branding and placeholder content.",
      es: "Estudio UI/UX de un gran portal de noticias en árabe, con marca propia y contenido de ejemplo.",
    },
    overview: [
      {
        en: "NABD is a study of how a large Arabic news portal is organised: home page, sections, articles, opinion, video, live coverage and search.",
        es: "NABD es un estudio de cómo se organiza un gran portal de noticias en árabe: portada, secciones, artículos, opinión, vídeo, directo y buscador.",
      },
      {
        en: "Name, colours, text and images are original placeholders. It is built with Next.js, TypeScript and Tailwind CSS, right to left from the first component.",
        es: "Nombre, colores, textos e imágenes son propios y de ejemplo. Está hecho con Next.js, TypeScript y Tailwind CSS, de derecha a izquierda desde el primer componente.",
      },
    ],
    challenges: [
      { icon: TbLayoutDashboard, label: { en: "A dense home page that stays readable", es: "Una portada densa pero legible" } },
      { icon: TbTextDirectionRtl, label: { en: "Right-to-left everywhere", es: "De derecha a izquierda en todo" } },
      { icon: TbStack2, label: { en: "Many page types", es: "Muchos tipos de página" } },
    ],
    solutions: [
      {
        icon: TbTextDirectionRtl,
        title: { en: "Logical CSS", es: "CSS lógico" },
        text: { en: "Spacing and borders follow the reading direction", es: "Márgenes y bordes siguen el sentido de lectura" },
      },
      {
        icon: TbBolt,
        title: { en: "Server components", es: "Componentes de servidor" },
        text: { en: "Pages render on the server by default", es: "Las páginas se generan en el servidor por defecto" },
      },
      {
        icon: TbFileText,
        title: { en: "Documented screens", es: "Pantallas documentadas" },
        text: { en: "Screens, user flows and design system are written down with the code", es: "Pantallas, flujos y sistema de diseño están escritos junto al código" },
      },
      {
        icon: TbDatabase,
        title: { en: "Ready for a CMS", es: "Listo para un CMS" },
        text: { en: "Demo content sits behind one data layer", es: "El contenido de ejemplo pasa por una sola capa de datos" },
      },
    ],
    design: {
      en: "A dark navy header, an orange pulse for urgency and a clear hierarchy between the lead story and the rest.",
      es: "Cabecera azul noche, un pulso naranja para lo urgente y una jerarquía clara entre la noticia principal y el resto.",
    },
  },
  {
    slug: "meridian",
    name: "Meridian",
    shots: 3,
    tech: ["nextjs", "react", "typescript", "tailwind", "markdown"],
    summary: {
      en: "Editorial magazine built with Next.js and MDX, with its own identity.",
      es: "Revista editorial creada con Next.js y MDX, con identidad propia.",
    },
    overview: [
      {
        en: "Meridian is an editorial website about food, technology, lifestyle and entertainment. Its structure was inspired by an existing magazine; the name, writing, images and code are original.",
        es: "Meridian es un sitio editorial sobre cocina, tecnología, estilo de vida y ocio. Su estructura se inspira en una revista existente; el nombre, los textos, las imágenes y el código son propios.",
      },
      {
        en: "Articles are MDX files with validated front matter, rendered by Next.js server components. There is no back end to run.",
        es: "Los artículos son archivos MDX con metadatos validados, generados por componentes de servidor de Next.js. No hay back end que mantener.",
      },
    ],
    challenges: [
      { icon: TbArticle, label: { en: "Comfortable long reading", es: "Lectura larga y cómoda" } },
      { icon: TbEdit, label: { en: "Publishing without a CMS", es: "Publicar sin CMS" } },
      { icon: TbGauge, label: { en: "Strong performance", es: "Buen rendimiento" } },
    ],
    solutions: [
      {
        icon: TbEdit,
        title: { en: "MDX content", es: "Contenido en MDX" },
        text: { en: "A new article is one file", es: "Un artículo nuevo es un archivo" },
      },
      {
        icon: TbShieldLock,
        title: { en: "Validated front matter", es: "Metadatos validados" },
        text: { en: "A wrong field stops the build before it reaches readers", es: "Un campo erróneo detiene la compilación antes de publicarse" },
      },
      {
        icon: TbSearch,
        title: { en: "Categories and search", es: "Categorías y buscador" },
        text: { en: "Readers move around without getting lost", es: "El lector navega sin perderse" },
      },
      {
        icon: TbSeo,
        title: { en: "Technical SEO", es: "SEO técnico" },
        text: { en: "Sitemap, canonical links and social cards", es: "Sitemap, enlaces canónicos y tarjetas sociales" },
      },
    ],
    design: {
      en: "Serif headlines on a paper tone, soft category colours and plenty of white space.",
      es: "Titulares con serifa sobre tono papel, colores suaves por categoría y mucho espacio en blanco.",
    },
  },
  {
    slug: "inspir",
    name: "inspir.dev",
    shots: 3,
    tech: ["react", "typescript", "vite", "tailwind"],
    summary: {
      en: "Website of inspir.dev, a web agency in Morocco: services, work, pricing and blog.",
      es: "Sitio de inspir.dev, una agencia web en Marruecos: servicios, proyectos, tarifas y blog.",
    },
    overview: [
      {
        en: "inspir.dev builds websites for Moroccan businesses. Its own site presents the services, the process, past concepts, pricing and a blog, in French.",
        es: "inspir.dev crea sitios web para empresas marroquíes. Su propio sitio presenta los servicios, el proceso, conceptos realizados, tarifas y un blog, en francés.",
      },
      {
        en: "It is built with React, TypeScript, Vite and Tailwind CSS.",
        es: "Está hecho con React, TypeScript, Vite y Tailwind CSS.",
      },
    ],
    challenges: [
      { icon: TbClock, label: { en: "Explain the offer in seconds", es: "Explicar la oferta en segundos" } },
      { icon: TbShieldLock, label: { en: "Earn trust", es: "Generar confianza" } },
      { icon: TbBrandWhatsapp, label: { en: "Lead to a first contact", es: "Llevar al primer contacto" } },
    ],
    solutions: [
      {
        icon: TbStack2,
        title: { en: "Services and process", es: "Servicios y proceso" },
        text: { en: "What is offered and how a project runs, step by step", es: "Qué se ofrece y cómo avanza un proyecto, paso a paso" },
      },
      {
        icon: TbPhoto,
        title: { en: "Showcase", es: "Escaparate" },
        text: { en: "Demo sites a visitor can open and try", es: "Sitios de muestra que se pueden abrir y probar" },
      },
      {
        icon: TbReportMoney,
        title: { en: "Pricing", es: "Tarifas" },
        text: { en: "Offers laid out before the first call", es: "Las ofertas a la vista antes de la primera llamada" },
      },
      {
        icon: TbArticle,
        title: { en: "Blog", es: "Blog" },
        text: { en: "Articles about speed, design and SEO", es: "Artículos sobre velocidad, diseño y SEO" },
      },
    ],
    design: {
      en: "Black and orange, a large confident headline and code as the illustration.",
      es: "Negro y naranja, un titular grande y seguro, y el código como ilustración.",
    },
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);

export default projects;
