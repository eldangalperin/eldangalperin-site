"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { publishedProjects, type Project } from "@/lib/projects";
import { DICT, MORE_ROWS } from "@/lib/i18n/content";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { localePath } from "@/lib/i18n/paths";
import { projectCopy } from "@/lib/i18n/project-copy";
import { site } from "@/lib/site";
import { Arrow } from "@/components/Arrow";
import { ProjectCard } from "@/components/home/ProjectCard";
import { EmailReveal } from "@/components/home/EmailReveal";

const inGroup = (g: Project["group"]) => publishedProjects.filter((p) => p.group === g);
const CARD_GROUPS = (["client", "own"] as const).filter((g) => inGroup(g).length > 0);
const ROW = "flex flex-col gap-0.5 border-b border-border py-3 last:border-b-0 sm:flex-row sm:gap-4";
const ROW_NAME = "text-sm sm:w-36 sm:shrink-0";
const ROW_DESC = "text-[13px] leading-relaxed text-muted";

export function HomeContent() {
  const { locale } = useLocale();
  const t = DICT[locale].home;
  const shouldReduce = useReducedMotion();

  return (
    <div className="mx-auto w-full max-w-[600px] px-4 pb-24">
      {/* Intro — the "who I am + what I can do", in plain prose. */}
      <motion.section
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduce ? 0 : 0.5, ease: "easeOut" }}
        className="mt-8 flex flex-col gap-2 text-[15px] leading-relaxed text-foreground"
      >
        <h1 className="font-normal">{t.greeting}</h1>
        <p>
          {t.intro2pre}
          <Link href={localePath(locale, "/work/stayyoung")} dir="ltr" className="link-sweep">{t.intro2sy}</Link>
          {t.intro2mid}
          <Link href={localePath(locale, "/work/stayyoung-platform")} className="link-sweep">{t.intro2platform}</Link>
          {t.intro2post}
        </p>
        <p>
          {t.ctaLead}
          <a href="#contact" className="link-sweep">{t.ctaEmail}</a>
          {t.ctaMid}
          <a dir="ltr" href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="link-sweep">{t.ctaLinkedin}</a>
          {t.ctaPost}
        </p>
      </motion.section>

      {/* Client work, then own agents, as cards. The first group is #work. */}
      {CARD_GROUPS.map((group, g) => (
        <section key={group} id={g === 0 ? "work" : group} className="mt-10 scroll-mt-20">
          <h2 className="text-[15px] font-normal text-muted">{t.groups[group]}</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {inGroup(group).map((p, i) => (
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: shouldReduce ? 0 : 0.45,
                  delay: shouldReduce ? 0 : i * 0.06,
                  ease: "easeOut",
                }}
              >
                <ProjectCard project={p} />
              </motion.div>
            ))}
          </div>
        </section>
      ))}

      {/* More: small tools as plain rows, then projects with a page as links. */}
      <section id="more" className="mt-10 scroll-mt-20">
        <h2 className="text-[15px] font-normal text-muted">{t.groups.more}</h2>
        <ul className="mt-1">
          {MORE_ROWS[locale].map((r) => (
            <li key={r.name} className={ROW}>
              <span className={ROW_NAME}><bdi>{r.name}</bdi></span>
              <span className={ROW_DESC}>{r.desc}</span>
            </li>
          ))}
          {inGroup("more").map((p) => {
            const { title, kicker } = projectCopy(p, locale);
            return (
              <li key={p.slug} className="border-b border-border last:border-b-0">
                <Link href={localePath(locale, `/work/${p.slug}`)} className={`group ${ROW}`}>
                  <span className={`${ROW_NAME} transition-colors group-hover:text-accent`}>
                    <bdi>{title}</bdi> <Arrow>→</Arrow>
                  </span>
                  <span className={ROW_DESC}>{kicker}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Elsewhere — contact + links. */}
      <section id="contact" className="mt-16 scroll-mt-20">
        <h2 className="text-[15px] font-normal text-muted">{t.elsewhereLabel}</h2>
        <p className="mt-1 text-[15px] text-foreground">{t.elsewhereSub}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
          <EmailReveal />
          <span className="text-dim">·</span>
          <a dir="ltr" href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-text-mid underline decoration-dotted decoration-faint underline-offset-[3px] hover:text-accent hover:decoration-accent">LinkedIn</a>
        </div>
      </section>
    </div>
  );
}
