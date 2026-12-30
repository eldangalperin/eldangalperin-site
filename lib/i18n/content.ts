import type { Project } from "@/lib/projects";
import type { Layer, Level } from "@/lib/noise-map";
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
  /** Needed wherever the English project has one. */
  cardLine?: string;
  role: string;
};

/** Hebrew project copy, by slug. English equivalents come from lib/projects.ts. */
export const HE_PROJECT: Record<string, ProjectCopy> = {
  stayyoung: {
    kicker: "אפליקציית רווחה מבוססת AI",
    role: "הובלת פיתוח",
    tagline:
      "אפליקציית רווחה חיה עם מאמן AI. הובלתי את הפיתוח, מחוויית המשתמש ועד המערכת שמאחוריה.",
    cardLine: "אפליקציית רווחה עם מאמן AI, ב‑App Store וב‑Google Play.",
  },
  "stayyoung-platform": {
    kicker: "מרכז עסקי וצמיחה",
    role: "הובלת פיתוח",
    tagline:
      "הפלטפורמה הפנימית שמריצה את העסק — משפכי מכירה, מנויים וחיובים, סוכני AI, פיננסים והזמנות, באפליקציית Next.js אחת.",
    cardLine: "המערכת שמפעילה את העסק: מכירות, מנויים, חיובים וסוכני AI במקום אחד.",
  },
  dani: {
    title: "דני",
    kicker: "מנהל לשכה מבוסס AI",
    role: "בנייה עצמאית",
    tagline:
      "סוכן שמרכז את ההחלטות, הלידים והתוכן של העסק שלי, ומבקש אישור לפני שהוא כותב או מפרסם.",
  },
  brain: {
    title: "המוח",
    kicker: "הזיכרון של העסק שלי, ב-Obsidian",
    role: "בנייה עצמאית",
    tagline:
      "שיחות, החלטות ופרויקטים במקום אחד, שגם אני וגם הסוכנים שלי קוראים ממנו.",
  },
  "bookkeeping-agent": {
    title: "סוכן הנהלת חשבונות",
    kicker: "מקבלה בטלגרם לחבילה לרואה החשבון",
    role: "בנייה עצמאית",
    tagline:
      "מצלמים קבלה או מקבלים אותה במייל, ובסוף החודש יש חבילה מסודרת לרואה החשבון.",
  },
  "shopping-agent": {
    title: "סוכן קניות",
    kicker: "מוצא בגדים במידה ובסגנון שלי",
    role: "בנייה עצמאית",
    tagline:
      "מספרים לו מה מחפשים, והוא חוזר עם עגלה מוצעת: מחיר, מידה, קישור, ולמה כל פריט מתאים.",
  },
  "apartment-finder": {
    title: "מחפש הדירות",
    kicker: "דירות להשכרה, עם הרעש שמסביב",
    role: "בנייה עצמאית",
    tagline:
      "מראה כל דירה על מפה, עם הרעש והבנייה שסביבה, ושולח הודעה כשעולה דירה שמתאימה.",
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
  "/work/stayyoung-platform/recovery.png": "מסך התשלומים שנכשלו: את מי מחייבים שוב, מי קיבל תזכורת וכמה תשלומים ניצלו",
  "/work/stayyoung-platform/card-recovery.png": "הצלת תשלומים: מנויים בסיכון, מנויים שניצלו ושיעור ההצלחה",
  "/work/stayyoung-platform/automation-builder.png": "בונה האוטומציות: תרשים של טריגר ופעולה",
  "/work/stayyoung-platform/fleet.png": "מסך הסוכנים: תרשים של הסוכנים והתפקידים",
  "/work/stayyoung-platform/launcher.png": "מסך האפליקציות של הפלטפורמה: משפכים, AI, פיננסים והזמנות",
  "/work/stayyoung-platform/platform-tour-v2-poster.png": "סיור בפלטפורמה: עורך המשפכים, האוטומציות, הסוכנים והאפליקציות",
  "/work/dani/home.png": "מסך הבית של דני: מה מחכה היום",
  "/work/dani/decision.png": "מסך אישור: הפוסט המלא, לפני שמאשרים לפרסם",
  "/work/dani/tasks.png": "המשימות המתוזמנות של דני, עם הפעלה וכיבוי לכל אחת",
  "/work/brain/graph.png": "מפת הפתקים ב-Obsidian: מאות נקודות בצבע לפי תיקייה, והקישורים ביניהן",
  "/work/brain/proposal.png": "הצעה אחרי שיחה: שני שינויים בפתקים, לכל אחד מה סוכם ותיבה לאישור",
  "/work/brain/note.png": "פתק של לקוח: מה סוכם, מה פתוח וקישורים לפתקים קשורים",
  "/work/brain/card.png": "חלק ממפת הפתקים: נקודות צבעוניות והקישורים ביניהן",
  "/work/bookkeeping-agent/overview.png": "סקירה חודשית: מצב המע״מ, הכנסות מול הוצאות ומה חסר לסגירת החודש",
  "/work/bookkeeping-agent/documents.png": "רשימת המסמכים, עם ספק, סכום וקטגוריה",
  "/work/bookkeeping-agent/packages.png": "החבילות החודשיות לרואה החשבון",
  "/work/shopping-agent/cart.png": "בקשה לבגדי קיץ, והעגלה המוצעת עם מחירים, מידות ונימוקים",
  "/work/shopping-agent/label.png": "צילום של תווית ג'ינס, והסוכן שומר את המידה והגזרה",
  "/work/shopping-agent/price.png": "התראה על ירידת מחיר, ואחריה שאלה איך הפריט עלה",
  "/work/apartment-finder/map.png": "המפה: דירות לפי מחיר, ואזורי הרעש שסביבן",
  "/work/apartment-finder/alert.png": "התראות על שתי דירות: מחיר, רעש, התאמה ומה טוב בהן",
  "/work/apartment-finder/summary.png": "הסיכום של הערב: חמש דירות, שורה לכל אחת",
  "/work/apartment-finder/card.png": "דירה על המפה, מסומנת כשקטה",
  "/work/bookkeeping-agent/card.png": "סקירה חודשית של הכנסות, הוצאות ומע״מ",
};

/** The image description in the page's language; English when Hebrew is missing. */
export function altFor(locale: Locale, src: string, en: string): string {
  return locale === "he" ? (HE_ALT[src] ?? en) : en;
}

/** Small tools with no page of their own: plain rows in the "more" group. */
export const MORE_ROWS: Record<Locale, { name: string; desc: string }[]> = {
  en: [
    { name: "Meeting pipeline", desc: "Turns a meeting into a Hebrew brief that waits for my review." },
    { name: "mind", desc: "Memory for Claude Code: logs each session and brings the relevant notes into the next." },
  ],
  he: [
    { name: "צינור פגישות", desc: "הופך פגישה לסיכום בעברית שמחכה לבדיקה שלי." },
    { name: "mind", desc: "זיכרון ל-Claude Code: שומר כל שיחה, ומביא את מה שרלוונטי לשיחה הבאה." },
  ],
};

export type Dict = {
  toggleLabel: string; // label on the toggle = the OTHER language
  home: {
    greeting: string;
    intro2pre: string; intro2sy: string; intro2mid: string;
    intro2platform: string; intro2post: string;
    ctaAsk: string; ctaLead: string; ctaEmail: string; ctaMid: string;
    ctaLinkedin: string; ctaPost: string;
    groups: Record<Project["group"], string>;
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
  /** The drawing on the brain's page: what each source is, and how it gets in. */
  brainFigure: {
    alt: string;
    hint: string;
    sources: Record<"calls" | "meetings" | "agents" | "files" | "repos", { label: string; text: string }>;
  };
  noiseMap: {
    alt: string;
    hint: string;
    layersLabel: string;
    layers: Record<Layer, string>;
    levels: Record<Level, string>;
    /** "4 of 11", next to the green the quiet ones are drawn in. */
    quietCount: (quiet: number, all: number) => string;
    pin: (name: string, score: number, level: string) => string;
    facts: (flat: { rooms: number; sqm: number; floor: number }) => string;
    score: (score: number, level: string) => string;
    metres: (n: number) => string;
    nothingNear: string;
    allOff: string;
  };
  caseStudy: {
    back: string;
    problem: string;
    built: string;
    impact: string;
    /** Replaces `impact` on personal tools, which have a state, not results. */
    status: string;
    /** Caption under screenshots that show invented data. */
    demoData: string;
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
      greeting: "Hi, I’m Eldan. I build products and AI tools, from the first idea to people using them.",
      intro2pre: "My biggest work so far is ",
      intro2sy: "StayYoung",
      intro2mid: ", a wellness app with an AI coach, and ",
      intro2platform: "the platform",
      intro2post: " that runs the business behind it. For myself, I build agents that save me time, from bookkeeping to apartment hunting.",
      ctaAsk: "Want to talk about a project?",
      ctaLead: "",
      ctaEmail: "Email me",
      ctaMid: " or message me on ",
      ctaLinkedin: "LinkedIn",
      ctaPost: ".",
      groups: { client: "Client products", own: "Agents I built for myself", more: "More" },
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
    brainFigure: {
      alt: "Five sources on a desk: a laptop on a call, a phone, a terminal, a tray of papers and a stack of disks. Cards from four of them pass under a stamp on their way to a filing cabinet. The disks have a track of their own, with no stamp.",
      hint: "Press a source to see how it gets in.",
      sources: {
        calls: { label: "Computer calls", text: "Minutes after I hang up there’s a summary, and a proposal of what to update. Nothing is saved until I approve it." },
        meetings: { label: "Phone and meetings", text: "A phone call or a meeting in person leaves a summary too, and the same proposal to approve." },
        agents: { label: "Claude and Codex", text: "What we learned or decided while working is saved when I ask for it." },
        files: { label: "Files and messages", text: "Documents and messages I pass on, and ones Dani finds on WhatsApp and in email. Only with my approval." },
        repos: { label: "Code", text: "The status of my projects updates by itself, from the code. The only source that doesn’t wait for approval." },
      },
    },
    noiseMap: {
      alt: "Map of an invented neighbourhood: main roads, building sites, a school and shops, each with the area its noise reaches, and a noise score on every apartment.",
      hint: "Press an apartment to see what’s noisy around it. Switch a kind of noise off, and the scores change.",
      layersLabel: "What counts as noise",
      layers: { roads: "Main roads", building: "Building sites", schools: "Schools", shops: "Shops" },
      levels: { quiet: "quiet", low: "low", medium: "medium", high: "high" },
      quietCount: (quiet, all) => `In green: ${quiet} quiet apartments out of ${all}`,
      pin: (name, score, level) => `${name}, noise ${score}, ${level}`,
      facts: (f) => `${f.rooms} rooms · ${f.sqm} m² · floor ${f.floor}`,
      score: (score, level) => `Noise ${score}, ${level}`,
      metres: (n) => `${n} m away`,
      nothingNear: "No source of noise close enough to count.",
      allOff: "The noise near this apartment is switched off.",
    },
    caseStudy: {
      back: "back to work",
      problem: "The problem",
      built: "What I built",
      impact: "Impact",
      status: "Where it stands",
      demoData: "Demo data",
      stack: "Stack",
      nextProject: "next project",
    },
    chat: {
      greeting: "Hi! I’m Eldan’s AI assistant. Ask me about his work, skills, or availability.",
      suggestions: [
        "Can Eldan help with my AI product?",
        "What’s he like to work with?",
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
      errorSend: "Couldn’t send — try the contact section on the site.",
      offline: "Reach Eldan directly via the contact section on the site.",
      sent: "Got it — Eldan will be in touch.",
      openAria: "Open AI assistant",
      sendAria: "Send",
    },
  },
  he: {
    toggleLabel: "EN",
    home: {
      greeting: "היי, אני אלדן. אני בונה מוצרים וכלי AI, מהרעיון ועד שאנשים משתמשים בהם.",
      intro2pre: "העבודה הגדולה שלי עד היום היא ",
      intro2sy: "StayYoung",
      intro2mid: ", אפליקציית רווחה עם מאמן AI, ו",
      intro2platform: "הפלטפורמה",
      intro2post: " שמפעילה את העסק שמאחוריה. לעצמי אני בונה סוכנים שחוסכים לי זמן, מהנהלת חשבונות ועד חיפוש דירה.",
      ctaAsk: "רוצים לדבר על פרויקט?",
      ctaLead: "כתבו לי ",
      ctaEmail: "במייל",
      ctaMid: " או ב‑",
      ctaLinkedin: "LinkedIn",
      ctaPost: ".",
      groups: { client: "מוצרים ללקוחות", own: "סוכנים שבניתי לעצמי", more: "עוד" },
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
    brainFigure: {
      alt: "חמישה מקורות על שולחן: מחשב נייד בשיחה, טלפון, מסוף, מגש ניירות וערימת דיסקים. כרטיסים מארבעה מהם עוברים מתחת לחותמת בדרך לארון מגירות. לדיסקים יש מסלול משלהם, בלי חותמת.",
      hint: "לחצו על מקור כדי לראות איך הוא נכנס.",
      sources: {
        calls: { label: "שיחות במחשב", text: "כמה דקות אחרי שניתקתי יש סיכום, והצעה מה לעדכן. שום דבר לא נשמר לפני שאישרתי." },
        meetings: { label: "טלפון ופגישות", text: "גם שיחת טלפון או פגישה פנים אל פנים משאירה סיכום, ואותה הצעה שמחכה לאישור." },
        agents: { label: "Claude ו-Codex", text: "מה שלמדנו או החלטנו תוך כדי עבודה נשמר כשאני מבקש." },
        files: { label: "קבצים והודעות", text: "מסמכים והודעות שאני מעביר, ומה שדני מוצא בוואטסאפ ובמייל. רק באישור שלי." },
        repos: { label: "קוד", text: "מצב הפרויקטים מתעדכן לבד, מתוך הקוד. המקור היחיד שלא מחכה לאישור." },
      },
    },
    noiseMap: {
      alt: "מפה של שכונה מומצאת: כבישים ראשיים, אתרי בנייה, בית ספר וחנויות, לכל אחד האזור שהרעש שלו מגיע אליו, ועל כל דירה ציון רעש.",
      hint: "לחצו על דירה כדי לראות מה מרעיש סביבה. כבו סוג של רעש, והציונים ישתנו.",
      layersLabel: "מה נחשב רעש",
      layers: { roads: "כבישים ראשיים", building: "אתרי בנייה", schools: "בתי ספר וגנים", shops: "מסחר" },
      levels: { quiet: "שקט", low: "נמוך", medium: "בינוני", high: "גבוה" },
      quietCount: (quiet, all) => `בירוק: ${quiet} דירות שקטות מתוך ${all}`,
      pin: (name, score, level) => `${name}, רעש ${score}, ${level}`,
      facts: (f) => `${f.rooms} חדרים · ${f.sqm} מ״ר · קומה ${f.floor}`,
      score: (score, level) => `רעש ${score}, ${level}`,
      metres: (n) => `${n} מטר`,
      nothingNear: "אין מקור רעש קרוב מספיק כדי להיספר.",
      allOff: "מקורות הרעש שליד הדירה הזו כבויים.",
    },
    caseStudy: {
      back: "חזרה לעבודות",
      problem: "האתגר",
      built: "מה בניתי",
      impact: "תוצאות",
      status: "מצב היום",
      demoData: "נתוני הדגמה",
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
      "הובלת הפיתוח של אפליקציית המשתמש, של טובי ושל מערכת המנויים.",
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
      "בניית מערכת החיובים על PayPlus: חיוב חודשי, ניסיונות נוספים כשתשלום נכשל, תזכורות במייל, ב‑SMS ובוואטסאפ, והתאמות מתוזמנות. גם המעבר מ‑WooCommerce.",
      "בניית הדשבורד הפיננסי: תזרים, רווח והפסד, מע״מ ותחזיות.",
      "פיתוח מנוע המשפכים עם הצוות: בונה שלבים ויזואלי, מדף ההרשמה ועד דף התודה, עם עריכה בעזרת AI.",
    ],
    impact: [
      "מפעילה עסק מנויים חי, מדף המכירה ועד החיוב החודשי.",
      "שומרת על המסלול הקריטי לכסף פועל ללא התערבות — חיובים חוזרים, גבייה, ניסיונות חוזרים והתאמות.",
      "משפכים, פרסום, פיננסים והזמנות חיים במקום אחד, בנויים סביב האופן שבו העסק באמת עובד.",
    ],
  },
  dani: {
    problem:
      "כשמנהלים עסק לבד, ההחלטות מתפזרות בין וואטסאפ, פתקים וזיכרון. רציתי מקום אחד שאומר מה מחכה לי היום, ולא עושה כלום מאחורי הגב.",
    build: [
      "שיחה בעברית בטלגרם ובאפליקציה לנייד, על אותו מידע.",
      "משימות מתוזמנות, שאפשר להפעיל ולכבות כל אחת בנפרד.",
      "מסך אישור שמראה בדיוק מה יפורסם, לפני שמאשרים.",
      "בדיקת בידוד לפני התקנה, שמוודאת שהסוכן לא ניגש לקבצים שלא הוגדרו לו.",
    ],
    impact: [
      "בפיתוח פעיל. חלק ממשימות הלשכה והתוכן כבר מופעלות, כמו הכנה לשיחות, מעקב וכתיבת פוסטים. המכירות והפרסום הממומן בנויים, אבל עוד לא הופעלו.",
    ],
  },
  brain: {
    problem:
      "מה שסוכם בשיחה נשאר בראש, ומה שהחלטתי עם סוכן אחד לא מגיע לסוכן הבא. כל שיחה חדשה עם AI מתחילה מאפס.",
    build: [
      "שיחה הופכת לסיכום, ואז להצעה: מה לשנות, באיזה פתק ולמה.",
      "שום דבר משיחה לא נכתב בלי אישור שלי. רק מצב הפרויקטים מתעדכן לבד, מתוך הקוד.",
      "יותר מ-400 פתקים מקושרים ב-Obsidian. המפה שלמטה היא המבנה האמיתי שלהם, בלי השמות.",
      "Claude Code, Codex ודני קוראים מאותם פתקים, אז לא צריך להסביר הכול מחדש.",
    ],
    impact: ["בשימוש כל יום. כלי אישי, לא שירות פתוח לקהל."],
  },
  "bookkeeping-agent": {
    problem:
      "קבלות מגיעות בנייר, במייל ומאתרים. בסוף החודש צריך למצוא את כולן, לסווג ולשלוח.",
    build: [
      "קליטה מצילום בטלגרם, מסריקת Gmail או מהעלאה ידנית.",
      "קריאת המסמך עם Claude: ספק, סכום, מע״מ וקטגוריה. מה שדורש בדיקה מחכה לאישור.",
      "דשבורד בעברית: מצב המע״מ, הכנסות מול הוצאות, ומה חסר לסגירת החודש.",
      "חבילה חודשית עם המסמכים וקובץ אקסל.",
    ],
    impact: ["פעיל אצלי מאז יולי 2026. לא מפיק חשבוניות."],
  },
  "shopping-agent": {
    problem:
      "קניית בגדים באינטרנט היא בעיקר חיפוש: באיזו חנות, באיזו מידה, והאם זה הולך עם מה שכבר יש בארון.",
    build: [
      "שיחת היכרות על סגנון, צבעים ומידות, וקריאה של תוויות בגדים מצילום.",
      "עגלה מוצעת עם נימוק לכל פריט. המחירים נלקחים רק מדף המוצר, ומה שלא אומת מסומן.",
      "בחירה שבועית של עד שלושה פריטים, והתראה כשיורד המחיר של משהו שאהבתי.",
      "הסוכן לא קונה. הוא פותח דפים וקורא אותם, ואת הקנייה אני עושה בעצמי.",
    ],
    impact: ["פעיל אצלי מאז דצמבר 2026. כלי אישי, לא שירות פתוח לקהל."],
  },
  "apartment-finder": {
    problem:
      "מודעה לא מספרת שיש אתר בנייה ממול או כביש ראשי מתחת לחלון. ודירות טובות נעלמות מהר.",
    build: [
      "מפה של כבישים, בתי ספר, אתרי בנייה והיתרים, עם ציון רעש לכל דירה. הציון הוא הערכה לפי מרחק, לא מדידה.",
      "השוואה של המחיר המבוקש לדירות דומות באזור.",
      "הודעה מיידית על התאמה גבוהה, וסיכום אחד בערב לכל השאר.",
      "לימוד של מה שאני אוהב, מהדירוגים שלי וממה שאני כותב לבוט.",
    ],
    impact: ["נבנה לחיפוש הדירה שלי בסתיו 2026. כלי אישי, לא שירות פתוח לקהל."],
  },
};
