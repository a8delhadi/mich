"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getUi } from "@/content/site";

export default function NotFound() {
  const lang = usePathname().startsWith("/es") ? "es" : "en";

  return (
    <section className="wide flex flex-col items-center gap-4 py-24">
      <h1 className="title text-8xl sm:text-9xl">404</h1>
      <Link href={`/${lang}`} className="btn">
        {getUi(lang).notFound}
      </Link>
    </section>
  );
}
