import Markdown from "markdown-to-jsx";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TbArrowLeft } from "react-icons/tb";
import { toLocale } from "@/content/i18n";
import { getUi } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { getPosts } from "@/lib/posts";

type Props = { params: { lang: string; slug: string } };

export const generateStaticParams = () => getPosts().map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: Props): Metadata {
  const post = getPosts().find(({ slug }) => slug === params.slug);
  if (!post) return {};
  return pageMetadata({ lang: toLocale(params.lang), path: `/blog/${post.slug}`, title: post.title, description: post.description });
}

export default function Article({ params }: Props) {
  const lang = toLocale(params.lang);
  const post = getPosts().find(({ slug }) => slug === params.slug);
  if (!post) notFound();

  return (
    <article className="wide rise flex flex-col gap-4">
      <Link href={`/${lang}/blog`} className="btn self-start">
        <TbArrowLeft aria-hidden className="size-4" />
        {getUi(lang).blog.back}
      </Link>
      <h1 className="title">{post.title}</h1>
      <p className="text-sm text-mist">
        {post.date.toLocaleDateString(lang, { dateStyle: "long" })} · {post.minutes}
      </p>
      <div className="prose prose-invert max-w-none">
        <Markdown>{post.content}</Markdown>
      </div>
    </article>
  );
}
