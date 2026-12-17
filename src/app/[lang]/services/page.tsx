import type { Metadata } from "next";
import { toLocale } from "@/content/i18n";
import { getUi, services, siteScores } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import Contact from "../../components/Contact";
import Scores from "../../components/Scores";

type Props = { params: { lang: string } };

export function generateMetadata({ params }: Props): Metadata {
  const lang = toLocale(params.lang);
  const ui = getUi(lang).services;
  return pageMetadata({ lang, path: "/services", title: ui.title, description: ui.metaDescription });
}

export default function Services({ params }: Props) {
  const lang = toLocale(params.lang);
  const ui = getUi(lang).services;

  return (
    <>
      <section className="wide rise flex flex-col gap-4">
        <h1 className="title">{ui.title}</h1>
        <p className="lead">{ui.intro}</p>
      </section>

      <ul className="wide grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {services.map(({ icon: Icon, label }) => (
          <li
            key={label.en}
            className="flex aspect-square flex-col items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-steel/25 to-night/10 p-3 text-center text-mist transition-all hover:-translate-y-1 hover:rotate-1"
          >
            <Icon aria-hidden className="size-16" />
            <h2 className="font-slab font-medium">{label[lang]}</h2>
          </li>
        ))}
      </ul>

      <section className="wide flex flex-col gap-10 py-4">
        <Scores values={siteScores} lang={lang} />
        <p className="lead text-center text-white/90">{ui.scoresNote}</p>
      </section>

      <Contact lang={lang} />
    </>
  );
}
