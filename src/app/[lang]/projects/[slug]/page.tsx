import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { TbBrandFacebook, TbBrandLinkedin, TbBrandReddit, TbBrandX, TbExternalLink } from "react-icons/tb";
import { toLocale } from "@/content/i18n";
import projects, { getProject } from "@/content/projects";
import { getUi, siteUrl } from "@/content/site";
import tech from "@/content/tech";
import { pageMetadata } from "@/lib/metadata";
import Contact from "../../../components/Contact";
import Gallery from "../../../components/Gallery";
import Scores from "../../../components/Scores";

type Props = { params: { lang: string; slug: string } };

export const dynamicParams = false;

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: Props): Metadata {
  const lang = toLocale(params.lang);
  const project = getProject(params.slug);
  if (!project) return {};
  return pageMetadata({
    lang,
    path: `/projects/${project.slug}`,
    title: project.name,
    description: project.summary[lang],
    image: `/projects/${project.slug}.jpg`,
  });
}

/** Section title written vertically beside its content. */
const side = "shrink-0 text-center font-slab text-2xl font-bold text-mist [writing-mode:vertical-rl] sm:text-4xl";

export default function CaseStudy({ params }: Props) {
  const lang = toLocale(params.lang);
  const project = getProject(params.slug);
  if (!project) notFound();

  const ui = getUi(lang).study;
  const address = encodeURIComponent(`${siteUrl}/${lang}/projects/${project.slug}`);
  const share = [
    { name: "Facebook", icon: TbBrandFacebook, href: `https://www.facebook.com/sharer/sharer.php?u=${address}` },
    { name: "X", icon: TbBrandX, href: `https://twitter.com/intent/tweet?url=${address}` },
    { name: "LinkedIn", icon: TbBrandLinkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${address}` },
    { name: "Reddit", icon: TbBrandReddit, href: `https://www.reddit.com/submit?url=${address}` },
  ];

  return (
    <article className="flex flex-col gap-20">
      <div className="relative -mt-6">
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-72 overflow-hidden">
          <Image
            src={`/work/${project.slug}/cover.webp`}
            alt=""
            fill
            priority
            // A tiny file stretched over the width is blurred by itself, with no CSS filter.
            sizes="96px"
            className="fade-down object-cover object-top opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-night/70 to-night" />
        </div>
        <div className="wide rise flex flex-col gap-6 pt-28 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex max-w-xl flex-col items-start gap-3">
            <span className="flex size-14 items-center justify-center overflow-hidden rounded bg-white p-1 shadow-lg">
              <Image src={`/work/${project.slug}/logo.webp`} alt="" width={48} height={48} />
            </span>
            <h1 className="font-slab text-2xl font-bold sm:text-3xl">{project.name}</h1>
            <p className="text-white/80">{project.summary[lang]}</p>
            {project.online && (
              <a href={project.online} target="_blank" rel="noopener noreferrer" className="btn">
                <TbExternalLink aria-hidden className="size-4" />
                {ui.online}
              </a>
            )}
          </div>
          <div className="flex flex-col gap-2 sm:items-end">
            <p className="font-slab font-medium">{ui.share}</p>
            <ul className="flex gap-3">
              {share.map(({ name, icon: Icon, href }) => (
                <li key={name}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name} className="block text-peach transition-all hover:-translate-y-1">
                    <Icon aria-hidden className="size-6" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <section className="wide flex gap-4 sm:gap-6">
        <h2 className={`${side} rotate-180`}>{ui.overview}</h2>
        <div className="flex flex-col gap-4 text-white/90">
          {project.overview.map((paragraph) => (
            <p key={paragraph.en}>{paragraph[lang]}</p>
          ))}
        </div>
      </section>

      <section className="wide flex flex-row-reverse gap-4 sm:gap-6">
        <h2 className={side}>{ui.challenge}</h2>
        <ul className="grid flex-1 grid-cols-2 content-center gap-x-4 gap-y-12 sm:grid-cols-3">
          {project.challenges.map(({ icon: Icon, label }) => (
            <li key={label.en} className="flex flex-col items-center gap-4 text-center">
              <Icon aria-hidden className="size-11" />
              <h3 className="max-w-[12rem] font-slab">{label[lang]}</h3>
            </li>
          ))}
        </ul>
      </section>

      <section className="wide flex gap-4 sm:gap-6">
        <h2 className={`${side} rotate-180`}>{ui.solution}</h2>
        <ul className="grid flex-1 content-center gap-x-8 gap-y-10 md:grid-cols-2">
          {project.solutions.map(({ icon: Icon, title, text }) => (
            <li key={title.en} className="flex items-center gap-4">
              <Icon aria-hidden className="size-11 shrink-0" />
              <div>
                <h3 className="font-slab text-lg font-bold">{title[lang]}</h3>
                <p className="text-sm text-white/80">{text[lang]}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="wide flex flex-col gap-6">
        <h2 className="title">{ui.design}</h2>
        <Gallery slug={project.slug} name={project.name} count={project.shots} labels={ui} />
        <p className="lead mx-auto max-w-4xl text-center">{project.design[lang]}</p>
      </section>

      <section className="wide flex flex-col gap-6">
        <h2 className="title">{ui.technologies}</h2>
        <ul className={`grid grid-cols-3 gap-3 sm:grid-cols-5 ${project.tech.length > 5 ? "lg:grid-cols-6" : ""}`}>
          {project.tech.map((key) => {
            const { name, icon: Icon } = tech[key];
            return (
              <li
                key={key}
                title={name}
                className="flex aspect-square items-center justify-center rounded-lg border border-line transition-all hover:-translate-y-1 hover:rotate-2 hover:bg-steel/10"
              >
                <Icon aria-hidden className="size-12 sm:size-16" />
                <span className="sr-only">{name}</span>
              </li>
            );
          })}
        </ul>
      </section>

      {project.scores && (
        <section className="wide flex flex-col gap-8">
          <h2 className="title">{ui.performance}</h2>
          <Scores values={project.scores} lang={lang} />
          <p className="text-center text-lg">{ui.measured.replace("{lcp}", project.scores.lcp)}</p>
        </section>
      )}

      <Contact lang={lang} />
    </article>
  );
}
