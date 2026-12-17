import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { body, display } from "@/lib/fonts";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { asset, siteUrl } from "@/lib/paths";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    metadataBase: new URL(siteUrl.endsWith("/") ? siteUrl : `${siteUrl}/`),
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: `${siteUrl}/${lang}/`,
      languages: { en: `${siteUrl}/en/`, de: `${siteUrl}/de/`, "x-default": `${siteUrl}/en/` },
    },
    openGraph: {
      title: t.meta.ogTitle,
      description: t.meta.description,
      url: `${siteUrl}/${lang}/`,
      siteName: "Matt Hosseini",
      locale: lang === "de" ? "de_DE" : "en_US",
      type: "profile",
      images: [{ url: `${siteUrl}/img/matt.jpg`, width: 900, height: 900 }],
    },
    icons: { icon: asset("/favicon.svg") },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} suppressHydrationWarning className={`${display.variable} ${body.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {children}
        <script
          type="module"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon={JSON.stringify({ token: "4c8941f32bb84cecb89005306d421fdd" })}
        />
      </body>
    </html>
  );
}
