"use client";

import { useState } from "react";
import { DICT } from "@/lib/i18n/content";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { FLATS, LAYERS, LEVELS, MAP, SOURCES, heardAt, layerOf, levelOf, scoreOf, type Flat, type Layer } from "@/lib/noise-map";
import "./noise.css";

const FADE = "transition-opacity duration-200 ease-out motion-reduce:transition-none";
const BAR_END = 6;
/** Two noises around it, so the picture explains itself before any press. */
const FIRST = FLATS.find((f) => f.name.en === "HaSavyon 36")!;
const percent = (part: number, whole: number) => `${(part / whole) * 100}%`;
const color = (layer: Layer) => `var(--${layer})`;

/** The apartment tool's map, to try out: press an apartment to see what is
 *  noisy around it, or stop counting a kind of noise. */
export function NoiseMap() {
  const { locale } = useLocale();
  const t = DICT[locale].noiseMap;
  const [flat, setFlat] = useState(FIRST);
  const [on, setOn] = useState<readonly Layer[]>(LAYERS);

  const heard = heardAt(flat, on);
  const quiet = FLATS.filter((f) => levelOf(scoreOf(f, on)) === "quiet").length;
  const toggle = (layer: Layer) => setOn(on.includes(layer) ? on.filter((l) => l !== layer) : [...on, layer]);

  return (
    <figure className="noise-map mt-6">
      <div className="frame overflow-hidden p-1.5">
        {/* Left to right in both languages: it is a map. */}
        <div dir="ltr" role="group" aria-label={t.alt} className="relative overflow-hidden rounded-md" style={{ aspectRatio: `${MAP.width} / ${MAP.height}` }}>
          <Streets />
          <svg viewBox={`0 0 ${MAP.width} ${MAP.height}`} className="absolute inset-0 size-full" aria-hidden>
            {LAYERS.map((layer) => (
              <g key={layer} className={`${FADE} ${on.includes(layer) ? "" : "opacity-0"}`} style={{ color: color(layer) }}>
                <Zones layer={layer} heard={heard.map((n) => n.source)} />
              </g>
            ))}
            {heard.map((n) => (
              <line key={n.source} x1={flat.at[0]} y1={flat.at[1]} x2={n.to[0]} y2={n.to[1]} className="stroke-foreground" strokeWidth={2} strokeDasharray="1 5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
          {FLATS.map((f) => <Pin key={f.name.en} flat={f} score={scoreOf(f, on)} picked={f === flat} onPick={() => setFlat(f)} />)}
        </div>
      </div>

      <figcaption>
        <p className="mt-3 text-center text-sm text-muted text-balance">{t.hint}</p>
        <div role="group" aria-label={t.layersLabel} className="mt-3 flex flex-wrap justify-center gap-2">
          {LAYERS.map((layer) => (
            <button
              key={layer}
              type="button"
              aria-pressed={on.includes(layer)}
              onClick={() => toggle(layer)}
              className="group flex min-h-11 items-center gap-2 rounded-full border border-dashed border-border px-3 text-sm text-muted select-none touch-manipulation transition-[color,border-color,scale] duration-150 ease-out active:scale-[0.96] motion-reduce:transition-none hover:text-accent aria-pressed:border-solid aria-pressed:text-foreground"
            >
              <span aria-hidden className="size-3 rounded-full border-2 group-aria-pressed:bg-current" style={{ color: color(layer), borderColor: "currentColor" }} />
              {t.layers[layer]}
            </button>
          ))}
        </div>

        <div aria-live="polite" className="mt-4 border-t border-border pt-4">
          <Reading flat={flat} on={on} />
          <p className="mt-3 text-sm text-muted">{t.quietCount(quiet, FLATS.length)}</p>
        </div>
      </figcaption>
    </figure>
  );
}

function Streets() {
  const size = { width: MAP.width, height: MAP.height };
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" {...size} src="/work/apartment-finder/streets-light.svg" className="absolute inset-0 size-full dark:hidden" loading="lazy" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" {...size} src="/work/apartment-finder/streets-dark.svg" className="absolute inset-0 hidden size-full dark:block" loading="lazy" />
    </>
  );
}

/** How far each source is heard. The ones heard at the picked apartment stand out. */
function Zones({ layer, heard }: { layer: Layer; heard: string[] }) {
  return SOURCES.filter((s) => s.layer === layer).map((s) => {
    const strength = heard.includes(s.id) ? 0.38 : 0.16;
    return s.at ? (
      <g key={s.id} fill="currentColor" stroke="currentColor">
        <circle cx={s.at[0]} cy={s.at[1]} r={s.reach} fillOpacity={strength} strokeOpacity={0.6} vectorEffect="non-scaling-stroke" className="transition-[fill-opacity] duration-200 ease-out motion-reduce:transition-none" />
        <circle cx={s.at[0]} cy={s.at[1]} r={7} />
      </g>
    ) : (
      <g key={s.id} fill="none" stroke="currentColor">
        <path d={s.d} strokeWidth={s.reach * 2} strokeOpacity={strength} className="transition-[stroke-opacity] duration-200 ease-out motion-reduce:transition-none" />
        <path d={s.d} strokeWidth={2} vectorEffect="non-scaling-stroke" />
      </g>
    );
  });
}

function Pin({ flat, score, picked, onPick }: { flat: Flat; score: number; picked: boolean; onPick: () => void }) {
  const { locale } = useLocale();
  const t = DICT[locale].noiseMap;
  const level = levelOf(score);
  const tone = level === "quiet" ? "border-accent bg-accent text-background" : "border-dim bg-card text-foreground";
  return (
    <button
      type="button"
      aria-label={t.pin(flat.name[locale], score, t.levels[level])}
      aria-pressed={picked}
      onClick={onPick}
      style={{ left: percent(flat.at[0], MAP.width), top: percent(flat.at[1], MAP.height) }}
      className="group absolute grid size-[44px] -translate-1/2 place-items-center rounded-full select-none touch-manipulation aria-pressed:z-10"
    >
      <span className={`grid h-[2em] min-w-[2.6em] place-items-center rounded-full border px-[0.4em] text-[length:min(0.875rem,5vw)] leading-none font-medium tabular-nums transition-[scale] duration-150 ease-out group-active:scale-[0.96] motion-reduce:transition-none group-aria-pressed:outline-2 group-aria-pressed:outline-offset-1 group-aria-pressed:outline-foreground ${tone}`}>
        {score}
      </span>
    </button>
  );
}

/** The picked apartment: what it is, its score on the scale, and what makes it. */
function Reading({ flat, on }: { flat: Flat; on: readonly Layer[] }) {
  const { locale } = useLocale();
  const t = DICT[locale].noiseMap;
  const heard = heardAt(flat, on);
  const score = scoreOf(flat, on);
  const level = levelOf(score);
  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 max-[359px]:flex-col">
        <p className="text-base font-medium text-foreground">{flat.name[locale]}</p>
        <p className="text-base font-medium tabular-nums text-foreground">{t.score(score, t.levels[level])}</p>
      </div>
      <p className="text-sm text-text-mid"><bdi>₪{flat.price.toLocaleString("en-US")}</bdi> · {t.facts(flat)}</p>

      <div aria-hidden className="mt-3">
        <div className="flex h-3 gap-px overflow-hidden rounded-full bg-border">
          {heard.map((n) => <span key={n.source} style={{ width: percent(n.adds, BAR_END), background: color(layerOf(n.source)) }} />)}
        </div>
        <div className="mt-1 flex text-[length:min(0.875rem,5vw)]">
          {LEVELS.map(({ id, below }, i) => {
            const from = i ? LEVELS[i - 1].below : 0;
            return <span key={id} style={{ width: percent(Math.min(below, BAR_END) - from, BAR_END) }} className={`border-s border-dim ps-1 ${id === level ? "text-foreground" : "text-muted"}`}>{t.levels[id]}</span>;
          })}
        </div>
      </div>

      {/* Room for two sources, so the page below stays put. */}
      <ul className="mt-3 min-h-[3.25rem] text-base leading-relaxed text-text-mid">
        {heard.map((n) => (
          <li key={n.source} className="flex items-baseline gap-2">
            <span aria-hidden className="size-3 shrink-0 rounded-full" style={{ background: color(layerOf(n.source)) }} />
            <span>{SOURCES.find((s) => s.id === n.source)!.name[locale]}</span>
            <span className="ms-auto shrink-0 tabular-nums text-muted">{t.metres(n.metres)}</span>
          </li>
        ))}
        {heard.length === 0 && <li>{flat.noise.length ? t.allOff : t.nothingNear}</li>}
      </ul>
    </>
  );
}
