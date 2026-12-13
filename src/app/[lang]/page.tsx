import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/lib/i18n";
import { siteUrl } from "@/lib/paths";
import { Motion } from "@/components/Motion";
import { Interactions } from "@/components/Interactions";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Route } from "@/components/Route";
import { Manifesto } from "@/components/Manifesto";
import { Work } from "@/components/Work";
import { Contact } from "@/components/Contact";
import { About, Footer, LeadMagnet, Process, Services, Testimonials } from "@/components/Sections";
import { Proof } from "@/components/Proof";
import { Faq } from "@/components/Faq";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Matt Hosseini",
    jobTitle: "Senior Full-Stack Engineer",
    email: `mailto:${t.contact.email}`,
    url: `${siteUrl}/${lang}/`,
    image: `${siteUrl}/img/matt.jpg`,
    sameAs: ["https://www.linkedin.com/in/matt--dev/", "https://github.com/matt-hosseini-dev"],
    knowsLanguage: ["en"],
    address: { "@type": "PostalAddress", addressCountry: "DE" },
  };

  return (
    <Motion>
      <Interactions />
      <a className="skip" href="#main">
        {t.nav.skip}
      </a>
      <Header t={t} lang={lang} />
      <main id="main" className="page">
        <Route />
        <Hero t={t} />
        <Proof t={t} />
        <Manifesto t={t} />
        <Work t={t} />
        <Services t={t} />
        <Process t={t} />
        <LeadMagnet t={t} />
        <Testimonials t={t} lang={lang} />
        <About t={t} />
        <Faq t={t} />
        <Contact t={t} lang={lang} />
      </main>
      <Footer t={t} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
    </Motion>
  );
}
