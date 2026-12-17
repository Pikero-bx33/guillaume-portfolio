import { notFound } from "next/navigation";
import type { Metadata } from "next";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import ExperienceDetail from "@/components/detail/ExperienceDetail";

import ScrollToTop from "@/components/navigation/ScrollToTop";

import { experiences } from "@/data/experiences";
import { footerContent } from "@/data/home/footer";
import { navigation } from "@/lib/navigation";


import type { Locale } from "@/types/locale";

type ExperiencePageProps = {
  params: Promise<{
    lang: string;
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: ExperiencePageProps): Promise<Metadata> {
  const { lang, slug } = await params;

  const locale = lang as Locale;
  const experience = experiences[slug]?.[locale];

  if (!experience) {
    return {
      title: "Experience",
    };
  }

  const canonicalUrl = `/${locale}/experience/${slug}`;

  const frUrl = `/fr/experience/${slug}`;
  const enUrl = `/en/experience/${slug}`;

  const isFrench = locale === "fr";

  return {
    title: `${experience.company} — ${experience.title}`,
    description: experience.subtitle,

    alternates: {
      canonical: canonicalUrl,
      languages: {
        "fr-FR": frUrl,
        en: enUrl,
      },
    },

    openGraph: {
      title: `${experience.company} — ${experience.title} | Guillaume Legros`,
      description: experience.subtitle,
      url: canonicalUrl,
      type: "article",
      locale: isFrench ? "fr_FR" : "en_US",
    },

    twitter: {
      card: "summary_large_image",
      title: `${experience.company} — ${experience.title} | Guillaume Legros`,
      description: experience.subtitle,
    },
  };
}

export default async function ExperiencePage({
  params,
}: ExperiencePageProps) {
  const { lang, slug } = await params;

  const locale = lang as Locale;
  const experience = experiences[slug]?.[locale];

  if (!experience || (locale !== "fr" && locale !== "en")) {
    notFound();
  }

  const alternateLocale = locale === "en" ? "fr" : "en";

  return (
    <>
      <ScrollToTop trigger={slug} />

      <Header
        navigation={navigation[locale]}
        locale={locale}
        navigationBasePath={`/${locale}`}
        alternateLocaleHref={`/${alternateLocale}/experience/${slug}`}
      />

      <main>
        <ExperienceDetail experience={experience} locale={locale} />
      </main>

      <Footer
        tagline={footerContent[locale].tagline}
        backToTop={footerContent[locale].backToTop}
      />
    </>
  );
}