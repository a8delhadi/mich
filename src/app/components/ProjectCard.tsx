import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import type { Locale } from "@/content/i18n";

const glow = "absolute inset-0 -z-10 rounded-xl bg-mist/10 opacity-0 blur-2xl transition-all group-hover:opacity-100";

/** Card of the projects page: screenshot fading into the page, logo on top of it. */
export default function ProjectCard({ project, lang, eager }: { project: Project; lang: Locale; eager?: boolean }) {
  return (
    <li className="flex">
      <Link href={`/${lang}/projects/${project.slug}`} className="group relative z-0 flex w-full">
        <span aria-hidden className={glow} />
        <article className="lift relative flex w-full flex-col rounded-xl border border-line/80 p-3">
          <Image
            src={`/work/${project.slug}/cover.webp`}
            alt=""
            width={470}
            height={118}
            sizes="(max-width: 768px) 92vw, 470px"
            priority={eager}
            className="fade-down h-[118px] w-full rounded-lg object-cover object-top"
          />
          <span className="absolute left-[22px] top-[58px] flex size-16 items-center justify-center overflow-hidden rounded bg-white p-1.5 shadow-[3px_3px_24px_0_#2a354f]">
            <Image src={`/work/${project.slug}/logo.webp`} alt="" width={52} height={52} className="size-full object-contain" />
          </span>
          <div className="relative -mt-1 px-4 pb-4">
            <h2 className="font-slab text-lg font-bold sm:text-xl">{project.name}</h2>
            <p className="mt-2 line-clamp-2 text-sm text-white/80">{project.summary[lang]}</p>
          </div>
        </article>
      </Link>
    </li>
  );
}

/** Small card of the home page: logo and name. */
export function ProjectChip({ project, lang }: { project: Project; lang: Locale }) {
  return (
    <li className="flex">
      <Link href={`/${lang}/projects/${project.slug}`} className="group relative z-0 flex w-full">
        <span aria-hidden className={glow} />
        <span className="lift relative block w-full rounded-lg border border-line/80 p-3">
          <span className="fade-down flex size-12 items-center justify-center overflow-hidden rounded bg-white p-1">
            <Image src={`/work/${project.slug}/logo.webp`} alt="" width={40} height={40} className="size-full object-contain" />
          </span>
          <h3 className="relative -mt-4 line-clamp-1 font-slab text-lg font-medium lg:text-xl">{project.name}</h3>
        </span>
      </Link>
    </li>
  );
}
