"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "@/content/i18n";
import { getUi, profile } from "@/content/site";
import SocialLinks from "./SocialLinks";

/** Large on the home page, shrinks on every other one. It stays mounted, so the change is animated. */
export default function Header({ lang }: { lang: Locale }) {
  const pathname = usePathname();
  const isHome = /^\/(en|es)?\/?$/.test(pathname);
  const [december, setDecember] = useState(false);

  useEffect(() => setDecember(new Date().getMonth() === 11), []);

  return (
    <header
      className={`wide flex flex-wrap justify-between gap-6 transition-[padding] duration-500 sm:flex-nowrap ${
        isHome ? "pt-8 sm:pt-16" : "pt-4 sm:pt-8"
      }`}
    >
      <Link href={`/${lang}`} className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <span className={`relative block aspect-square transition-all duration-500 ${isHome ? "w-[84px]" : "w-12"}`}>
          <Image
            src="/avatar.png"
            alt={isHome ? "" : profile.name}
            width={84}
            height={84}
            priority
            className="h-auto w-full rounded-2xl"
          />
          {december && (
            <Image
              src="/events/christmas.webp"
              alt=""
              width={84}
              height={84}
              className="pointer-events-none absolute -top-[30%] left-[14%] h-auto w-[86%]"
            />
          )}
        </span>
        {isHome && (
          <span className="rise block">
            <span className="block text-3xl font-bold sm:text-4xl">{profile.name}</span>
            <span className="block font-slab text-xl text-mist">{getUi(lang).role}</span>
          </span>
        )}
      </Link>
      <SocialLinks className="self-center" />
    </header>
  );
}
