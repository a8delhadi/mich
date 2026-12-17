import type { Metadata } from "next";
import { locales, type Locale } from "@/content/i18n";
import { profile } from "@/content/site";

type Page = { lang: Locale; path: string; title: string; description: string; image?: string };

/** Title, social card, canonical address and the language alternates of one page. */
export function pageMetadata({ lang, path, title, description, image = "/thumbnail.jpg" }: Page): Metadata {
  const url = `/${lang}${path}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])), "x-default": `/en${path}` },
    },
    openGraph: { title, description, url, siteName: profile.name, images: [image], type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
