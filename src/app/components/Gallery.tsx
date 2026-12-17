"use client";

import Image from "next/image";
import { useState } from "react";
import { TbChevronLeft, TbChevronRight } from "react-icons/tb";

type Props = { slug: string; name: string; count: number; labels: { previous: string; next: string; show: string } };

/** The current screen in front, its neighbours faded on each side. */
export default function Gallery({ slug, name, count, labels }: Props) {
  const [current, setCurrent] = useState(0);
  const move = (step: number) => setCurrent((i) => (i + step + count) % count);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative aspect-[20/9] w-full overflow-hidden sm:aspect-[8/3]">
        {Array.from({ length: count }, (_, i) => {
          // -1 left, 0 front, 1 right; anything else waits out of sight.
          let offset = (i - current + count) % count;
          if (offset > count / 2) offset -= count;
          const front = offset === 0;
          return (
            <button
              key={i}
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={`${labels.show} ${i + 1}`}
              aria-pressed={front}
              className={`absolute left-1/2 top-0 w-[72%] overflow-hidden rounded-lg border border-line transition-all duration-500 sm:w-[60%] ${
                front ? "z-10 shadow-[0_0_60px_rgba(179,206,255,0.25)]" : "opacity-40"
              } ${Math.abs(offset) > 1 ? "invisible" : ""}`}
              style={{ transform: `translateX(${-50 + offset * 62}%) scale(${front ? 1 : 0.84})` }}
            >
              <Image
                src={`/work/${slug}/${i + 1}.webp`}
                alt={`${name} ${i + 1}`}
                width={1440}
                height={900}
                sizes="(max-width: 640px) 72vw, 620px"
                className="h-auto w-full"
              />
            </button>
          );
        })}
      </div>
      <div className="flex gap-2">
        <button type="button" onClick={() => move(-1)} aria-label={labels.previous} className="btn">
          <TbChevronLeft aria-hidden className="size-5" />
        </button>
        <button type="button" onClick={() => move(1)} aria-label={labels.next} className="btn">
          <TbChevronRight aria-hidden className="size-5" />
        </button>
      </div>
    </div>
  );
}
