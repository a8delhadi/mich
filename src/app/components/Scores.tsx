import type { Locale } from "@/content/i18n";
import { getUi } from "@/content/site";

type Values = { performance: number; accessibility: number; bestPractices: number; seo: number };

const RADIUS = 62;
const LENGTH = 2 * Math.PI * RADIUS;
const KEYS = ["performance", "accessibility", "bestPractices", "seo"] as const;

/** Four Lighthouse rings. */
export default function Scores({ values, lang }: { values: Values; lang: Locale }) {
  const labels = getUi(lang).scores;

  return (
    <ul className="grid grid-cols-2 gap-8 md:grid-cols-4">
      {KEYS.map((key) => (
        <li key={key} className="flex flex-col items-center gap-4">
          <span className="relative block size-[136px] drop-shadow-[0_0_22px_rgba(179,206,255,0.25)]">
            <svg aria-hidden viewBox="0 0 136 136" className="size-full -rotate-90">
              <circle cx="68" cy="68" r={RADIUS} fill="none" stroke="#2a354f" strokeWidth="11" />
              <circle
                cx="68"
                cy="68"
                r={RADIUS}
                fill="none"
                stroke="#b3ceff"
                strokeWidth="11"
                strokeLinecap="round"
                strokeDasharray={LENGTH}
                strokeDashoffset={LENGTH * (1 - values[key] / 100)}
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-5xl font-bold text-mist">{values[key]}</span>
          </span>
          <span className="font-slab font-medium text-mist">{labels[key]}</span>
        </li>
      ))}
    </ul>
  );
}
