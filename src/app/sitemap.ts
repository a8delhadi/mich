import type { MetadataRoute } from "next";
import { locales } from "@/content/i18n";
import projects from "@/content/projects";
import { siteUrl } from "@/content/site";
import { getPosts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/projects",
    "/services",
    "/blog",
    ...projects.map(({ slug }) => `/projects/${slug}`),
    ...getPosts().map(({ slug }) => `/blog/${slug}`),
  ];

  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: `${siteUrl}/${lang}${path}`,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${path}`])) },
    })),
  );
}
