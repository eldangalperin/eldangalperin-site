"use client";

import { useState } from "react";
import { emailAddress } from "@/lib/site";
import { DICT } from "@/lib/i18n/content";
import { useLocale } from "@/lib/i18n/LocaleProvider";

// The link replaces the focused button; without this the keyboard loses its place.
const takeFocus = (link: HTMLAnchorElement | null) => link?.focus();

/** Anti-scrape email: renders the reveal label until clicked, then a mailto. */
export function EmailReveal() {
  const { locale } = useLocale();
  const [revealed, setRevealed] = useState(false);
  const linkClassName =
    "hit text-text-mid underline decoration-dotted decoration-faint underline-offset-[3px] hover:text-accent hover:decoration-accent active:text-accent";

  if (revealed) {
    return (
      <a ref={takeFocus} dir="ltr" href={`mailto:${emailAddress}`} className={linkClassName}>
        {emailAddress}
      </a>
    );
  }
  return (
    <button type="button" onClick={() => setRevealed(true)} className={linkClassName}>
      {DICT[locale].home.emailLabel}
    </button>
  );
}
