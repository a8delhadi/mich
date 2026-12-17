import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { Poppins, Roboto_Slab } from "next/font/google";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/content/i18n";
import { getUi, profile, siteUrl } from "@/content/site";
import BottomNav from "../components/BottomNav";
import Header from "../components/Header";
import Snow from "../components/Snow";
import "../globals.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-poppins", display: "swap" });
const robotoSlab = Roboto_Slab({ subsets: ["latin"], variable: "--font-roboto-slab", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: profile.name, template: `%s - ${profile.name}` },
  icons: { icon: [{ url: "/icon_light.svg" }, { url: "/icon_dark.svg", media: "(prefers-color-scheme: dark)" }] },
};

export const viewport: Viewport = { themeColor: "#141e38" };

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export default function RootLayout({ children, params: { lang } }: { children: React.ReactNode; params: { lang: string } }) {
  if (!isLocale(lang)) notFound();

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteUrl,
    image: `${siteUrl}/avatar.png`,
    jobTitle: getUi(lang).role,
    sameAs: [profile.github, profile.linkedin],
  };

  return (
    <html lang={lang} className={`${poppins.variable} ${robotoSlab.variable}`}>
      <body className="relative flex min-h-screen flex-col gap-12">
        <div aria-hidden className="pointer-events-none fixed left-0 top-0 -z-20 h-dvh w-full bg-gradient-to-b from-dusk to-transparent" />
        <Header lang={lang} />
        <main className="flex flex-1 flex-col gap-12 pb-32">{children}</main>
        <BottomNav lang={lang} />
        <Snow />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        {/* These scripts only exist on Vercel. */}
        {process.env.VERCEL && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
