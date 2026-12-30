"use client";

import { useState } from "react";
import { DICT } from "@/lib/i18n/content";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { emailAddress, site } from "@/lib/site";

/** The page's last words: the invitation from the intro. The address isn't in
 *  the HTML until it is asked for (spam robots). Then the mail app opens, and
 *  the address also stays on the page for anyone without one. */
export function Contact() {
  const { locale } = useLocale();
  const t = DICT[locale].home;
  const [shown, setShown] = useState(false);
  const mailto = `mailto:${emailAddress}`;

  return (
    <section id="contact" className="mt-16 scroll-mt-20">
      <h2 className="text-base font-normal text-muted">{t.ctaAsk}</h2>
      <p className="mt-1 text-base leading-relaxed text-foreground">
        {t.ctaLead}
        <button type="button" onClick={() => { setShown(true); window.location.assign(mailto); }} className="hit inline-link">{t.ctaEmail}</button>
        {t.ctaMid}
        <a dir="ltr" href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hit inline-link">{t.ctaLinkedin}</a>
        {t.ctaPost}
      </p>
      {/* On its own line, far enough that the tap areas don't overlap. */}
      <p aria-live="polite" className="text-base">
        {shown && <a dir="ltr" href={mailto} className="hit inline-link mt-5 inline-block">{emailAddress}</a>}
      </p>
    </section>
  );
}
