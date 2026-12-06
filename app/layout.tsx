import type { Metadata } from "next";
import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { THEME_KEY, isTheme } from "@/lib/theme";
import { Syne, Space_Grotesk, JetBrains_Mono, VT323, Courier_Prime, Space_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Ticker from "@/components/Ticker";
import Footer from "@/components/Footer";
import PlayerBar from "@/components/PlayerBar";

const syne = Syne({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-syne", display: "swap" });
const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-grotesk",
  display: "swap",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});
const vt323 = VT323({ subsets: ["latin"], weight: "400", variable: "--font-vt323", display: "swap", preload: false });
const courier = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-courier",
  display: "swap",
  preload: false,
});
const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-spacemono",
  display: "swap",
  preload: false,
});

const fontVars = [syne.variable, grotesk.variable, jetbrains.variable, vt323.variable, courier.variable, spaceMono.variable].join(" ");

const themeScript = `(function(){try{var ok=["acid","phosphor"];var q=new URLSearchParams(location.search).get("theme");var t=q&&ok.indexOf(q)>-1?q:localStorage.getItem("sonar-theme");if(ok.indexOf(t)>-1){localStorage.setItem("sonar-theme",t);document.cookie="sonar-theme="+t+";path=/;max-age=31536000;samesite=lax";}document.documentElement.dataset.theme=ok.indexOf(t)>-1?t:"acid";}catch(e){document.documentElement.dataset.theme="acid";}})();`;

export const metadata: Metadata = {
  title: {
    default: "SONAR — Digital Music Label & Festival",
    template: "%s // SONAR",
  },
  description:
    "SONAR is an experimental sound architecture laboratory, record imprint and festival ecosystem. Sub-harmonic frequencies, generative synthesis and tactile brutalist sound objects from Berlin, Tokyo and London.",
  applicationName: "SONAR AUDIO ARCHIVE",
  keywords: ["SONAR", "record label", "techno", "experimental music", "Berlin", "festival", "catalogue"],
  openGraph: {
    type: "website",
    siteName: "SONAR AUDIO ARCHIVE",
    title: "SONAR — Digital Music Label & Festival",
    description:
      "Experimental sound architecture laboratory, record imprint and festival ecosystem. Catalogue, artist dossiers, global radar.",
  },
  twitter: {
    card: "summary",
    title: "SONAR — Digital Music Label & Festival",
    description:
      "Experimental sound architecture laboratory, record imprint and festival ecosystem. Catalogue, artist dossiers, global radar.",
  },
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const cookieTheme = (await cookies()).get(THEME_KEY)?.value;
  const theme = isTheme(cookieTheme) ? cookieTheme : "acid";

  return (
    <html lang="en" data-theme={theme} className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skipLink" href="#main">
          SKIP TO MAIN SIGNAL
        </a>
        <Providers initialTheme={theme}>
          <div className="site">
            <Header />
            <Ticker />
            <main id="main">{children}</main>
            <Footer />
            <PlayerBar />
          </div>
        </Providers>
      </body>
    </html>
  );
}
