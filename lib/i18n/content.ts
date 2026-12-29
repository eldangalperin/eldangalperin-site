import { site } from "@/lib/site";

/**
 * Bilingual content for the homepage + chrome (EN at /, HE at /he). Project copy is keyed by the real project slug; English project
 * copy is read from lib/projects.ts directly, so only Hebrew lives here.
 */

export type Locale = "en" | "he";

export const DIR: Record<Locale, "ltr" | "rtl"> = { en: "ltr", he: "rtl" };
export const OTHER: Record<Locale, Locale> = { en: "he", he: "en" };

/** Who the site is about: header, footer, <title> and share previews. */
export const SITE_COPY: Record<Locale, { name: string; role: string; description: string }> = {
  en: { name: site.name, role: site.role, description: site.description },
  he: {
    name: "אלדן גלפרין",
    role: "מהנדס מוצר Full-Stack",
    description: "אלדן גלפרין בונה מוצרים וכלי AI, מהרעיון ועד שאנשים משתמשים בהם.",
  },
};

export type ProjectCopy = {
  /** Only when the Hebrew name differs from the English one. */
  title?: string;
  kicker: string;
  tagline: string;
  role: string;
};

/** Hebrew project copy, by slug. English equivalents come from lib/projects.ts. */
export const HE_PROJECT: Record<string, ProjectCopy> = {
  stayyoung: {
    kicker: "אפליקציית רווחה מבוססת AI",
    role: "מהנדס פולסטאק מייסד ומוביל",
    tagline:
      "אפליקציית רווחה חיה מבוססת AI — בנייה מקצה לקצה: מחוויית המשתמש, דרך טובי (מאמן ה‑AI שבתוך האפליקציה), ועד הפלטפורמה שמאחורי הקלעים.",
  },
  "stayyoung-platform": {
    kicker: "מרכז עסקי וצמיחה",
    role: "בנייה עצמאית",
    tagline:
      "הפלטפורמה הפנימית שמריצה את העסק — משפכי מכירה, מנויים וחיובים, סוכני AI, פיננסים והזמנות, באפליקציית Next.js אחת.",
  },
  "spaceship-simulator-jarvis": {
    kicker: "סימולציה מרובת‑סוכנים",
    role: "בנייה עצמאית",
    tagline:
      "סימולטור תפעול חללית מרובה‑סוכנים: אורקסטרטור וסוכני ship‑AI שמתאמים ביניהם דרך פרוטוקול אדפטרים נקי.",
  },
};

/** Hebrew image descriptions, by `src` (a video is keyed by its `poster`).
 *  The English ones sit next to the image in lib/projects.ts. */
export const HE_ALT: Record<string, string> = {
  "/work/stayyoung/home-v2.png": "מסך הבית של StayYoung: התקדמות באתגר ומשימות היום",
  "/work/stayyoung/library-v2.png": "ספריית הקורסים והתכנים של StayYoung",
  "/work/stayyoung/challenges-v2.png": "אתגרי הכושר של StayYoung, עם התקדמות יומית",
  "/work/stayyoung/recipes-v2.png": "ספריית המתכונים של StayYoung, עם סינון לפי תזונה וזמן",
  "/work/stayyoung/tovi-v2.png": "טובי, מאמן ה-AI, עונה בעברית",
  "/work/stayyoung/tovi-loop-poster.png": "טובי, מאמן ה-AI, חושב ועונה בעברית על שאלת רווחה",
  "/work/stayyoung-platform/ai-funnel-editor.png": "עורך המשפכים: מתארים שינוי בצ'אט ורואים אותו בדף המכירה",
  "/work/stayyoung-platform/card-automation.png": "בונה האוטומציות: ביטול מנוי מפעיל webhook",
  "/work/stayyoung-platform/automation-builder.png": "בונה האוטומציות: תרשים של טריגר ופעולה",
  "/work/stayyoung-platform/fleet.png": "מסך הסוכנים: תרשים של הסוכנים והתפקידים",
  "/work/stayyoung-platform/launcher.png": "מסך האפליקציות של הפלטפורמה: משפכים, AI, פיננסים והזמנות",
  "/work/stayyoung-platform/platform-tour-v2-poster.png": "סיור בפלטפורמה: עורך המשפכים, האוטומציות, הסוכנים והאפליקציות",
};

/** The image description in the page's language; English when Hebrew is missing. */
export function altFor(locale: Locale, src: string, en: string): string {
  return locale === "he" ? (HE_ALT[src] ?? en) : en;
}

export type Dict = {
  toggleLabel: string; // label on the toggle = the OTHER language
  home: {
    greeting: string;
    intro2pre: string; intro2sy: string; intro2mid: string;
    intro2platform: string; intro2post: string;
    ctaLead: string; ctaBook: string; ctaMid: string;
    ctaLinkedin: string; ctaPost: string;
    projectsLabel: string; moreLabel: string;
    elsewhereLabel: string; elsewhereSub: string; emailLabel: string;
  };
  /** Labels only a screen reader says. */
  aria: {
    switchLang: string;
    toDark: string;
    toLight: string;
    appStore: string;
    googlePlay: string;
    systemOverview: string;
  };
  notFound: { title: string; body: string; back: string };
  caseStudy: {
    back: string;
    problem: string;
    built: string;
    impact: string;
    stack: string;
    nextProject: string;
  };
  chat: {
    greeting: string;
    suggestions: string[];
    headerTitle: string;
    headerSub: string;
    placeholder: string;
    shareEmail: string;
    notePlaceholder: string;
    send: string;
    sending: string;
    cancel: string;
    errorSend: string;
    offline: string;
    sent: string;
    openAria: string;
    sendAria: string;
  };
};

export const DICT: Record<Locale, Dict> = {
  en: {
    toggleLabel: "עברית",
    home: {
      greeting: "Hi, I'm Eldan — a full-stack product engineer based in Israel.",
      intro2pre: "I design, build, and ship products end to end. Recently: ",
      intro2sy: "StayYoung",
      intro2mid: ", an AI wellness app, and its ",
      intro2platform: "growth platform",
      intro2post: ".",
      ctaLead: "Want to work together? ",
      ctaBook: "Book a call",
      ctaMid: " or reach out on ",
      ctaLinkedin: "LinkedIn",
      ctaPost: ".",
      projectsLabel: "Projects",
      moreLabel: "More",
      elsewhereLabel: "Elsewhere",
      elsewhereSub: "Where to find me online",
      emailLabel: "Email",
    },
    aria: {
      switchLang: "Switch to Hebrew (עברית)",
      toDark: "Switch to dark theme",
      toLight: "Switch to light theme",
      appStore: "Download on the App Store",
      googlePlay: "Get it on Google Play",
      systemOverview: "system overview",
    },
    notFound: {
      title: "Page not found",
      body: "That page doesn’t exist (or moved). Let’s get you back.",
      back: "Back home",
    },
    caseStudy: {
      back: "back to work",
      problem: "The problem",
      built: "What I built",
      impact: "Impact",
      stack: "Stack",
      nextProject: "next project",
    },
    chat: {
      greeting: "Hi! I'm Eldan's AI assistant. Ask me about his work, skills, or availability.",
      suggestions: [
        "Can Eldan help with my AI product?",
        "What's he like to work with?",
        "Is he available for freelance?",
      ],
      headerTitle: "Ask about Eldan",
      headerSub: "AI assistant · scoped to his work",
      placeholder: "Ask a question…",
      shareEmail: "Share your email for Eldan",
      notePlaceholder: "One line about your project (optional)",
      send: "Send to Eldan",
      sending: "Sending…",
      cancel: "Cancel",
      errorSend: "Couldn't send — try the contact section on the site.",
      offline: "Reach Eldan directly via the contact section on the site.",
      sent: "Got it — Eldan will be in touch.",
      openAria: "Open AI assistant",
      sendAria: "Send",
    },
  },
  he: {
    toggleLabel: "EN",
    home: {
      greeting: "היי, אני אלדן — מהנדס מוצר Full-Stack מישראל.",
      intro2pre: "אני מעצב, בונה ומשיק מוצרים מקצה לקצה. לאחרונה: ",
      intro2sy: "StayYoung",
      intro2mid: ", אפליקציית רווחה מבוססת AI, ו",
      intro2platform: "פלטפורמת הצמיחה",
      intro2post: " שלה.",
      ctaLead: "רוצים לעבוד יחד? ",
      ctaBook: "קבעו שיחה",
      ctaMid: " או פנו אליי ב",
      ctaLinkedin: "LinkedIn",
      ctaPost: ".",
      projectsLabel: "פרויקטים",
      moreLabel: "עוד",
      elsewhereLabel: "איפה למצוא אותי",
      elsewhereSub: "קישורים ורשתות",
      emailLabel: "אימייל",
    },
    aria: {
      switchLang: "מעבר לאנגלית (EN)",
      toDark: "מעבר למצב כהה",
      toLight: "מעבר למצב בהיר",
      appStore: "הורדה מ-App Store",
      googlePlay: "הורדה מ-Google Play",
      systemOverview: "מבט על המערכת",
    },
    notFound: {
      title: "הדף לא נמצא",
      body: "הדף הזה לא קיים (או שעבר למקום אחר). בואו נחזיר אתכם הביתה.",
      back: "חזרה לדף הבית",
    },
    caseStudy: {
      back: "חזרה לעבודות",
      problem: "האתגר",
      built: "מה בניתי",
      impact: "תוצאות",
      stack: "סטאק",
      nextProject: "הפרויקט הבא",
    },
    chat: {
      greeting: "היי! אני העוזר ה‑AI של אלדן. שאלו אותי על העבודה, היכולות או הזמינות שלו.",
      suggestions: [
        "אלדן יכול לעזור עם מוצר ה‑AI שלי?",
        "איך זה לעבוד איתו?",
        "הוא פנוי לעבודה עצמאית?",
      ],
      headerTitle: "שאלו על אלדן",
      headerSub: "עוזר AI · ממוקד בעבודה שלו",
      placeholder: "שאלו שאלה…",
      shareEmail: "השאירו אימייל לאלדן",
      notePlaceholder: "שורה אחת על הפרויקט (אופציונלי)",
      send: "שליחה לאלדן",
      sending: "שולח…",
      cancel: "ביטול",
      errorSend: "השליחה נכשלה — נסו את אזור יצירת הקשר באתר.",
      offline: "אפשר ליצור קשר עם אלדן ישירות דרך אזור יצירת הקשר באתר.",
      sent: "קיבלתי — אלדן יחזור אליכם.",
      openAria: "פתיחת העוזר החכם",
      sendAria: "שליחה",
    },
  },
};

/** Hebrew case-study body copy, by slug. English equivalents come from lib/projects.ts. */
export const HE_CASE: Record<
  string,
  { problem: string; build: string[]; impact: string[] }
> = {
  stayyoung: {
    problem:
      "ייעוץ רווחה הוא לרוב גנרי וקל לנטוש. ב‑StayYoung יצאנו לבנות חוויה אישית ושיחתית שפוגשת אנשים בעברית, על המובייל, ומשתפרת לאורך זמן — שעונה על השאלות שלהם ברגע, לא אחרי חיפוש. זה אומר לבנות מוצר אמיתי, לא דף נחיתה.",
    build: [
      "אחריות מלאה על כל הסטאק מקצה לקצה — אפליקציית המשתמש, טובי (מאמן ה‑AI שבתוך האפליקציה), ופלטפורמת המנויים, החיובים והמשפכים שמריצה את הצד העסקי.",
      "בניית טובי, מאמן ה‑AI: עיצוב פרומפטים ממוקדים, תשובות בעברית בסטרימינג, הקשר אישי לכל משתמש שנשמר על פני MongoDB ו‑MySQL, ומעקות בטיחות ששומרים על תשובות בטוחות ונאמנות למותג.",
      "עיצוב מערכת UI עברית‑first, נכונה ל‑RTL, על React + Tailwind + shadcn — שנשארת מהירה גם על טלפון בינוני.",
      "מידול הנתונים ב‑PostgreSQL עם row‑level security ו‑RPCs מסוג SECURITY DEFINER; תהליכי ההרשאות, ה‑OTP וההתראות רצים דרך Supabase Edge Functions.",
    ],
    impact: [
      "חי ב‑App Store וב‑Google Play, עם משתמשים אמיתיים שמשתמשים בו מדי יום בעברית.",
      "טובי עונה בכל שעה, עם מגבלות עלות וקצב.",
      "מערכת עיצוב עברית‑first שומרת על חוויית מובייל מהירה ועקבית.",
    ],
  },
  "stayyoung-platform": {
    problem:
      "להריץ עסק מבוסס מנויים אומר לתמרן בין משפכים, תשלומים, גבייה חוזרת, פרסום, פיננסים ותמיכה — בדרך כלל על פני עשרות כלי SaaS מנותקים. הפלטפורמה הזו מאחדת את כל זה למקום אחד, בנויה בהתאמה אישית לאופן שבו העסק באמת עובד.",
    build: [
      "מנוע משפכים רב‑שלבי (optin → מכירה → upsell → downsell → תודה) עם בונה שלבים ויזואלי ועריכה בעזרת AI.",
      "חיובי מנויים על PayPlus עם גבייה חוזרת אוטומטית, ניסיונות חיוב חוזרים והתאמות מבוססות cron — לצד מסלול הגירה מ‑WooCommerce.",
      "עוזרי AI ייעודיים לכל סוכן (בסיס ידע, sandbox ואנליטיקס משלהם), דשבורד פיננסי (תזרים, רווח והפסד, מע\"מ, תחזיות), קביעת פגישות מובנית, ואינטגרציית Meta Ads.",
    ],
    impact: [
      "מפעילה עסק מנויים חי, מדף המכירה ועד החיוב החודשי.",
      "שומרת על המסלול הקריטי לכסף פועל ללא התערבות — חיובים חוזרים, גבייה, ניסיונות חוזרים והתאמות.",
      "משפכים, פרסום, פיננסים והזמנות חיים במקום אחד, בנויים סביב האופן שבו העסק באמת עובד.",
    ],
  },
  "spaceship-simulator-jarvis": {
    problem:
      "איך כמה סוכנים אוטונומיים מתאמים ביניהם כדי להריץ מערכת מורכבת — בלי לכבול אותם לחומרה אמיתית? הסימולטור הזה הוא שדה הניסוי.",
    build: [
      "שלושה תהליכי סוכן ארוכי‑ריצה — אורקסטרטור Merlin ושני סוכני ship‑AI — שמתקשרים דרך פרוטוקולי אדפטרים.",
      "שכבת mock‑adapter מלאה עם contract tests משותפים, כך שאדפטרים אמיתיים יוכלו להיכנס בהמשך בלי לגעת בלוגיקת הסוכנים.",
      "דשבורד אופרטור מבוסס FastAPI ו‑runner מסוג bot‑bench להרצת המערכת כולה.",
    ],
    impact: [
      "ארכיטקטורה נקייה, test‑first, לתיאום בין סוכנים מרובים.",
      "עיצוב מבוסס adapter ו‑contract‑test שומר על הסוכנים ניתנים להחלפה ולאימות.",
    ],
  },
};
