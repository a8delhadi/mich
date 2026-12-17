import type { Metadata } from "next";
import { TbDownload, TbExternalLink } from "react-icons/tb";
import { toLocale } from "@/content/i18n";
import { getProject } from "@/content/projects";
import { applications, getUi, profile, relevantProjects, technologies } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { ProjectChip } from "../components/ProjectCard";
import TechTiles from "../components/TechTiles";

type Props = { params: { lang: string } };

export function generateMetadata({ params }: Props): Metadata {
  const lang = toLocale(params.lang);
  const ui = getUi(lang).home;
  return {
    ...pageMetadata({ lang, path: "", title: ui.metaTitle, description: ui.metaDescription }),
    title: { absolute: ui.metaTitle },
  };
}

export default function Home({ params }: Props) {
  const lang = toLocale(params.lang);
  const ui = getUi(lang);
  const relevant = relevantProjects.flatMap((slug) => getProject(slug) ?? []);

  return (
    <>
      <section className="wide rise flex flex-col gap-4 sm:gap-6">
        <h1 className="sr-only">
          {profile.name} — {ui.role}
        </h1>
        <h2 className="title">{ui.home.aboutTitle}</h2>
        {ui.home.about.map((paragraph) => (
          <p key={paragraph} className="lead">
            {paragraph}
          </p>
        ))}
      </section>

      <section className="wide flex flex-col gap-4">
        <h2 className="subtitle">{ui.home.relevantTitle}</h2>
        <p className="lead">{ui.home.relevant}</p>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {relevant.map((project) => (
            <ProjectChip key={project.slug} project={project} lang={lang} />
          ))}
        </ul>
      </section>

      <section className="wide flex flex-col gap-4">
        <h2 className="subtitle">{ui.home.workTitle}</h2>
        <p className="lead">
          {ui.home.work}{" "}
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="font-bold text-mist underline-offset-4 hover:underline">
            {ui.home.workLink}
          </a>
          .
        </p>
        <div className="flex flex-wrap gap-2">
          {profile.cv.map((cv) => (
            <a key={cv.href} href={cv.href} download className="btn">
              <TbDownload aria-hidden className="size-4" />
              {cv.label}
            </a>
          ))}
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn">
            <TbExternalLink aria-hidden className="size-4" />
            {ui.home.workLink}
          </a>
        </div>
      </section>

      <div className="wide grid gap-8 sm:grid-cols-2">
        <section className="flex flex-col gap-4">
          <h2 className="subtitle">{ui.home.technologies}</h2>
          <TechTiles names={technologies} />
        </section>
        <section className="flex flex-col gap-4">
          <h2 className="subtitle">{ui.home.applications}</h2>
          <TechTiles names={applications} />
        </section>
      </div>
    </>
  );
}
