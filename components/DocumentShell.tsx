import { Geist, Geist_Mono, IBM_Plex_Sans_Hebrew } from "next/font/google";
import "@/app/globals.css";
import { VercelAnalytics } from "@/components/VercelAnalytics";
import { DIR, type Locale } from "@/lib/i18n/content";
import { THEME_COLOR } from "@/lib/theme";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });
const plexHe = IBM_Plex_Sans_Hebrew({
  variable: "--font-plex-he",
  subsets: ["hebrew", "latin"],
  weight: ["400", "500"],
  display: "swap",
});

// Sets the theme attribute before first paint so there is no light->dark
// flash on load. Reads localStorage; falls back to the OS preference.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.setAttribute('data-theme',t);var m=document.createElement('meta');m.name='theme-color';m.content=${JSON.stringify(THEME_COLOR)}[t];document.head.appendChild(m);}catch(e){}})();`;

/** The bare <html>: fonts, theme and analytics. Shared by the root layouts and
 *  the global 404, which renders outside any layout. */
export function DocumentShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html
      lang={locale}
      dir={DIR[locale]}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${plexHe.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
        <VercelAnalytics />
      </body>
    </html>
  );
}
