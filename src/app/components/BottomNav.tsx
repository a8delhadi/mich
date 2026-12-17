"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TbArticle, TbBriefcase, TbHome, TbWorldStar } from "react-icons/tb";
import type { Locale } from "@/content/i18n";
import { getUi } from "@/content/site";

const pill = "flex items-center gap-2 rounded-lg px-4 py-2 transition-all";
const idle = "bg-ink group-hover:-translate-y-1 group-hover:rotate-1 group-hover:bg-mauve/50";

export default function BottomNav({ lang }: { lang: Locale }) {
  const pathname = usePathname();
  const ui = getUi(lang).nav;
  const rest = pathname.replace(/^\/(en|es)(?=\/|$)/, "").replace(/^\/$/, "");
  const other = lang === "en" ? "es" : "en";

  const items = [
    { path: "", label: ui.home, icon: TbHome },
    { path: "/projects", label: ui.projects, icon: TbBriefcase },
    { path: "/services", label: ui.services, icon: TbWorldStar },
    { path: "/blog", label: ui.blog, icon: TbArticle },
  ];

  return (
    <nav
      aria-label="Main"
      className="fixed bottom-0 z-40 flex w-full justify-center gap-2 bg-gradient-to-t from-dusk/75 to-transparent p-4 backdrop-blur-sm"
    >
      {items.map(({ path, label, icon: Icon }) => {
        const active = path ? rest === path || rest.startsWith(`${path}/`) : rest === "";
        return (
          <Link key={path} href={`/${lang}${path}`} aria-current={active ? "page" : undefined} className="group flex">
            <span className={`${pill} ${active ? "-translate-y-1 rotate-1 bg-mauve/50" : idle}`}>
              <Icon aria-hidden className="size-6" />
              <span className="sr-only text-xl leading-none sm:not-sr-only">{label}</span>
            </span>
          </Link>
        );
      })}
      {/* A full page load, so the document language changes with the content. */}
      <a href={`/${other}${rest}`} hrefLang={other} aria-label={ui.otherName} className="group flex">
        <span className={`${pill} ${idle} text-xl leading-none`}>{ui.other}</span>
      </a>
    </nav>
  );
}
