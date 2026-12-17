import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { toLocale } from "@/content/i18n";
import projects from "@/content/projects";
import { getUi } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import ProjectCard from "../../components/ProjectCard";

type Props = { params: { lang: string } };

const FEATURED = "qanz";

export function generateMetadata({ params }: Props): Metadata {
  const lang = toLocale(params.lang);
  const ui = getUi(lang).projects;
  return pageMetadata({ lang, path: "/projects", title: ui.title, description: ui.metaDescription });
}

export default function Projects({ params }: Props) {
  const lang = toLocale(params.lang);
  const ui = getUi(lang).projects;

  return (
    <>
      <section className="wide rise flex flex-col gap-4">
        <h1 className="title">{ui.title}</h1>
        <p className="lead">{ui.intro}</p>
      </section>

      <section className="wide my-8 flex flex-col-reverse items-center gap-8 sm:grid sm:grid-cols-2">
        <div className="flex flex-col items-center gap-4 text-center sm:items-start sm:text-left">
          <h2 className="flex items-center gap-4 text-5xl font-bold">
            <span className="flex size-16 items-center justify-center rounded-xl bg-white p-1">
              <Image src="/work/qanz/logo.webp" alt="" width={56} height={56} />
            </span>
            Qanz
          </h2>
          <p>{ui.featured}</p>
          <div className="flex flex-wrap justify-center gap-2">
            <Link href={`/${lang}/projects/${FEATURED}`} className="btn">
              {ui.discover}
            </Link>
            <Link href={`/${lang}/projects/qanz-rust`} className="btn">
              {ui.rustVersion}
            </Link>
          </div>
        </div>
        {/* Phone and screen turned in 3D; they straighten under the pointer. */}
        <Link
          href={`/${lang}/projects/${FEATURED}`}
          tabIndex={-1}
          aria-hidden
          className="group relative flex items-center justify-center [perspective:1200px]"
        >
          <span className="absolute left-1/2 top-1/2 -z-10 aspect-video w-full -translate-x-1/2 rounded-full bg-white/10 blur-xl" />
          <Image
            src="/work/qanz/phone.webp"
            alt=""
            width={120}
            height={256}
            priority
            className="relative z-10 h-48 w-auto origin-left rounded-2xl border-4 border-ink shadow-2xl transition-transform duration-500 [transform:rotateY(14deg)] group-hover:[transform:rotateY(0deg)] sm:h-64"
          />
          <Image
            src="/work/qanz/screen.webp"
            alt=""
            width={372}
            height={256}
            priority
            sizes="(max-width: 640px) 70vw, 372px"
            className="-ml-6 h-48 w-auto origin-left rounded-xl border-4 border-ink object-cover shadow-2xl transition-transform duration-500 [transform:rotateY(-14deg)] group-hover:[transform:rotateY(0deg)] sm:h-64"
          />
        </Link>
      </section>

      <ul className="wide grid gap-8 md:grid-cols-2">
        {projects
          .filter((project) => project.slug !== FEATURED)
          .map((project, index) => (
            <ProjectCard key={project.slug} project={project} lang={lang} eager={index < 2} />
          ))}
      </ul>
    </>
  );
}
