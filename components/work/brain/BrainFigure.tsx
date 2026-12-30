"use client";

import { useRef, useState } from "react";
import { DICT, DIR } from "@/lib/i18n/content";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { HITS, MOTION, SIZE } from "./art";
import "./figure.css";

/** In the order they stand in the picture, left to right. */
export const SOURCES = ["calls", "meetings", "agents", "files", "repos"] as const;
type Source = (typeof SOURCES)[number];

const [W, H] = SIZE;
const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";
const move = ([x, y]: number[]) => `translate(${x}px, ${y}px)`;

/** When a card from this source is where, in ms. Everything but the code repos
 *  waits under the stamp; each step stays within 300ms. */
export function timeline(id: Source) {
  const path = MOTION.path[id];
  if (id === "repos") {
    return { card: [{ at: path[0], ms: 0 }, { at: path[1], ms: 300 }], stamp: null, drawer: "b", filed: 300 } as const;
  }
  const [start, lane, turn, , slot] = path;
  return {
    card: [
      { at: start, ms: 0 },
      { at: lane, ms: 130 },
      { at: turn, ms: 330 },
      { at: MOTION.rest, ms: 450 },
      { at: MOTION.rest, ms: 680 },
      { at: slot, ms: 820 },
    ],
    stamp: { down: 450, hit: 540, up: 680 },
    drawer: "a",
    filed: 800,
  } as const;
}

function play(svg: SVGSVGElement, id: Source): Animation[] {
  const t = timeline(id);
  const total = t.card[t.card.length - 1].ms;
  const part = (selector: string) => svg.querySelector(selector)!;
  const once = { duration: total, fill: "forwards" } as const;
  const running = [
    part('[data-part="card"]').animate(
      t.card.map((k) => ({ transform: move(k.at), offset: k.ms / total })),
      once,
    ),
    // The card goes under the hood, so it fades just before the cabinet.
    part('[data-part="card"]').animate([{ opacity: 1 }, { opacity: 1, offset: 0.93 }, { opacity: 0 }], once),
    part(".bf-mark").animate(
      t.stamp ? [{ opacity: 0 }, { opacity: 0, offset: t.stamp.hit / total }, { opacity: 1, offset: t.stamp.hit / total }, { opacity: 1 }] : [{ opacity: 0 }, { opacity: 0 }],
      once,
    ),
    part(`[data-part="filed-${t.drawer}"]`).animate(
      [{ transform: move([0, MOTION.filedDown]) }, { transform: "none" }],
      { duration: 220, delay: t.filed, easing: EASE_OUT, fill: "backwards" },
    ),
  ];
  if (t.stamp) {
    const { down, hit, up } = t.stamp;
    for (const el of svg.querySelectorAll('[data-part="stamp"]')) {
      running.push(
        el.animate(
          [{ transform: move([0, MOTION.stampUp]) }, { transform: "none", offset: (hit - down) / (up - down) }, { transform: move([0, MOTION.stampUp]) }],
          { duration: up - down, delay: down, easing: "ease-out" },
        ),
      );
    }
  }
  return running;
}

/** How notes get into the vault: five sources, a stamp, a cabinet. Still until
 *  a source is pressed; under reduced motion only the text and highlight change. */
export function BrainFigure({ moving }: { moving: string }) {
  const { locale } = useLocale();
  const t = DICT[locale].brainFigure;
  // One object for good: React writes the markup again whenever the object is
  // new, which would replace the parts while they move.
  const [markup] = useState({ __html: moving });
  const [picked, setPicked] = useState<Source | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const text = useRef<HTMLParagraphElement>(null);
  const running = useRef<Animation[]>([]);

  function pick(id: Source) {
    setPicked(id);
    running.current.forEach((a) => a.cancel());
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    running.current = still || !svg.current ? [] : play(svg.current, id);
    // On a phone the answer can sit under the browser's bar.
    text.current?.scrollIntoView({ block: "nearest" });
  }

  return (
    <figure className="mt-6">
      <div className="frame overflow-hidden p-1.5">
        <div role="img" aria-label={t.alt} data-picked={picked ?? undefined} className="brain-figure relative" style={{ aspectRatio: `${W} / ${H}` }}>
          <Layer name="back" />
          <svg ref={svg} viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" aria-hidden dangerouslySetInnerHTML={markup} />
          <Layer name="front" />
          {/* The objects can be pressed too; the buttons below are the accessible way. */}
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" aria-hidden>
            {SOURCES.map((id) => <path key={id} d={HITS[id]} className="cursor-pointer fill-transparent" onClick={() => pick(id)} />)}
          </svg>
        </div>
      </div>
      <figcaption>
        {/* Left to right in both languages, like the objects above. */}
        <div dir="ltr" className="mt-3 flex flex-wrap justify-center gap-2">
          {SOURCES.map((id) => (
            <button
              key={id}
              dir={DIR[locale]}
              type="button"
              aria-pressed={picked === id}
              onClick={() => pick(id)}
              className="min-h-11 rounded-full border border-border px-3 text-sm text-text-mid select-none touch-manipulation transition-[color,border-color,scale] duration-150 ease-out active:scale-[0.96] motion-reduce:transition-none hover:text-accent aria-pressed:border-accent aria-pressed:text-accent"
            >{t.sources[id].label}</button>
          ))}
        </div>
        {/* Room for the longest text, so the page below stays put. */}
        <p ref={text} aria-live="polite" className="mt-3 scroll-mb-4 min-h-[4.875rem] max-[359px]:min-h-[6.5rem] sm:min-h-[3.25rem] text-center text-base leading-relaxed text-text-mid text-balance">
          {picked ? t.sources[picked].text : t.hint}
        </p>
      </figcaption>
    </figure>
  );
}

function Layer({ name }: { name: "back" | "front" }) {
  const size = { width: W, height: H };
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" {...size} src={`/work/brain/figure-${name}-light.svg`} loading="lazy" className="absolute inset-0 size-full dark:hidden" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" {...size} src={`/work/brain/figure-${name}-dark.svg`} loading="lazy" className="absolute inset-0 hidden size-full dark:block" />
    </>
  );
}
