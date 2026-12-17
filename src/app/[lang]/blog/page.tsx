import type { Metadata } from "next";
import Link from "next/link";
import { toLocale } from "@/content/i18n";
import { getUi } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { getPosts } from "@/lib/posts";

type Props = { params: { lang: string } };

export function generateMetadata({ params }: Props): Metadata {
  const lang = toLocale(params.lang);
  const ui = getUi(lang).blog;
  return pageMetadata({ lang, path: "/blog", title: ui.title, description: ui.metaDescription });
}

export default function Blog({ params }: Props) {
  const lang = toLocale(params.lang);
  const ui = getUi(lang).blog;
  const posts = getPosts();

  return (
    <>
      <section className="wide rise relative flex flex-col items-center gap-3 py-8 text-center">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 -z-10 h-64 w-screen -translate-x-1/2 bg-[radial-gradient(60%_100%_at_50%_100%,rgba(157,115,129,0.3),transparent_70%)]"
        />
        <h1 className="font-slab text-3xl font-bold text-peach sm:text-4xl">{ui.title}</h1>
        <p>{ui.intro}</p>
      </section>

      {posts.length === 0 ? (
        <p className="wide lead text-center text-white/80">{ui.empty}</p>
      ) : (
        <ul className="wide grid gap-8 md:grid-cols-2">
          {posts.map((post) => (
            <li key={post.slug} className="flex">
              <Link href={`/${lang}/blog/${post.slug}`} className="group flex w-full">
                <article className="lift w-full rounded-xl border border-line/80 p-5">
                  <h2 className="font-slab text-xl font-bold">{post.title}</h2>
                  <p className="text-sm text-white/80">{post.description}</p>
                  <p className="mt-2 text-xs text-mist">
                    {post.date.toLocaleDateString(lang, { dateStyle: "long" })} · {post.minutes}
                  </p>
                </article>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
