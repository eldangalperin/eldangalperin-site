"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useInView, useReducedMotion } from "motion/react";
import { sizeAttrs } from "@/lib/media-size";

type Shot = { src: string; alt: string };

/** A floating phone that slides through a few app screens — the mobile-app
 *  answer to the wide card (a single phone would crop; this fits the phone whole
 *  and shows several screens, mirroring the platform card's dashboard slide).
 *  Goes round once while in view and rests on the first screen; under
 *  reduced-motion it never moves. `dir="ltr"` pins the slide maths regardless of page direction. */
export function PhoneCarousel({ shots, className }: { shots: Shot[]; className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const [step, setStep] = useState(0);
  const n = shots.length;
  const i = step % n;

  useEffect(() => {
    if (reduce || !inView || n < 2 || step === n) return;
    const id = setTimeout(() => setStep(step + 1), 2600);
    return () => clearTimeout(id);
  }, [reduce, inView, n, step]);

  return (
    <div ref={ref} dir="ltr" className={className}>
      {/* phone frame: hairline dark bezel so the light app screens read as a device on the card */}
      <div className="mx-auto h-full aspect-[1170/1992] rounded-[16px] bg-neutral-900 p-[4px] dark:bg-zinc-600 shadow-sm ring-1 ring-black/5">
        <div className="relative h-full w-full overflow-hidden rounded-[12px] bg-white">
          <div
            className="flex h-full motion-safe:transition-transform motion-safe:duration-[650ms] motion-safe:ease-out"
            style={{ width: `${n * 100}%`, transform: `translateX(-${(100 / n) * i}%)` }}
          >
            {shots.map((s, idx) => (
              <Image
                key={s.src}
                src={s.src}
                {...sizeAttrs(s.src)}
                sizes="102px"
                alt={idx === 0 ? s.alt : ""}
                aria-hidden={idx !== 0}
                className="h-full shrink-0 object-cover object-top"
                style={{ width: `${100 / n}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
