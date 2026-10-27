import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/content/dictionaries";
import { isLocale, languageAlternates, localePath, locales, ogLocales, siteUrl } from "@/content/i18n";
import { person } from "@/content/shared";
import { plex, plexMono } from "../fonts";
import "../globals.css";

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getDictionary(lang);

  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
    authors: [{ name: person.name, url: siteUrl }],
    alternates: { canonical: localePath(lang), languages: languageAlternates() },
    openGraph: {
      type: "profile",
      title: meta.title,
      description: meta.description,
      url: localePath(lang),
      siteName: person.name,
      locale: ogLocales[lang],
      images: [{ url: "/me.png", width: 800, height: 800, alt: person.name }],
    },
    twitter: { card: "summary", title: meta.title, description: meta.description, images: ["/me.png"] },
  };
}

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f1efe9" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0d0c" },
  ],
};

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={lang} className={`${plex.variable} ${plexMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
