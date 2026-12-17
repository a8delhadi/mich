import type { IconType } from "react-icons";
import {
  SiAstro,
  SiCss3,
  SiGit,
  SiHtml5,
  SiInertia,
  SiLaravel,
  SiLeptos,
  SiMarkdown,
  SiMysql,
  SiNextdotjs,
  SiPhp,
  SiPostgresql,
  SiReact,
  SiRust,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  SiWebassembly,
} from "react-icons/si";

const tech = {
  astro: { name: "Astro", icon: SiAstro },
  css: { name: "CSS", icon: SiCss3 },
  git: { name: "Git", icon: SiGit },
  html: { name: "HTML", icon: SiHtml5 },
  inertia: { name: "Inertia", icon: SiInertia },
  laravel: { name: "Laravel", icon: SiLaravel },
  leptos: { name: "Leptos", icon: SiLeptos },
  markdown: { name: "Markdown / MDX", icon: SiMarkdown },
  mysql: { name: "MySQL", icon: SiMysql },
  nextjs: { name: "Next.js", icon: SiNextdotjs },
  php: { name: "PHP", icon: SiPhp },
  postgresql: { name: "PostgreSQL", icon: SiPostgresql },
  react: { name: "React", icon: SiReact },
  rust: { name: "Rust", icon: SiRust },
  sqlite: { name: "SQLite", icon: SiSqlite },
  tailwind: { name: "Tailwind CSS", icon: SiTailwindcss },
  typescript: { name: "TypeScript", icon: SiTypescript },
  vite: { name: "Vite", icon: SiVite },
  webassembly: { name: "WebAssembly", icon: SiWebassembly },
} satisfies Record<string, { name: string; icon: IconType }>;

export type TechName = keyof typeof tech;

export default tech;
