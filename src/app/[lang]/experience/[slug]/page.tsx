import { notFound } from "next/navigation";
import type { Metadata } from "next";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import CdiscountDetail from "@/components/detail/CdiscountDetail";
import ExperienceHero from "@/components/experience/ExperienceHero";
import ExperienceOverview from "@/components/experience/ExperienceOverview";
import ExperienceResponsibilities from "@/components/experience/ExperienceResponsibilities";
import ExperienceAchievements from "@/components/experience/ExperienceAchievements";
import ExperienceSkills from "@/components/experience/ExperienceSkills";
import ExperienceCareerPath from "@/components/experience/ExperienceCareerPath";
import ExperienceLessons from "@/components/experience/ExperienceLessons";
import ExperienceActions from "@/components/experience/ExperienceActions";

import ScrollToTop from "@/components/navigation/ScrollToTop";

import { experiences } from "@/data/experiences";
import { experienceUi } from "@/data/experiences/ui";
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
  const labels = experienceUi[locale];
  const experience = experiences[slug]?.[locale];

  if (!experience || !labels) {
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
        {slug === "cdiscount-pro" ? (
          <CdiscountDetail experience={experience} locale={locale} />
        ) : (
          <>
            <ExperienceHero
              label={experience.category === "training" ? labels.training : labels.experience}
              periodLabel={locale === "fr" ? "Période" : "Period"}
              locationLabel={locale === "fr" ? "Lieu" : "Location"}
              experience={experience}
            />

            <div className="v2-container grid items-start gap-5 py-12 lg:grid-cols-[1.3fr_0.7fr]">
              <ExperienceOverview title={labels.overview} overview={experience.overview} />
              <ExperienceSkills
                title={labels.skills}
                skills={experience.skills}
                moreLabel={locale === "fr" ? "Voir plus" : "Show more"}
                lessLabel={locale === "fr" ? "Voir moins" : "Show less"}
              />
            </div>

            {!!experience.careerSteps?.length && (
              <ExperienceCareerPath title={labels.careerPath} steps={experience.careerSteps} />
            )}

            <div className="v2-container grid gap-5 py-12">
              <div className={`grid gap-5 ${experience.achievements?.length ? "lg:grid-cols-2" : ""}`}>
                <ExperienceResponsibilities title={labels.responsibilities} responsibilities={experience.responsibilities} />
                {!!experience.achievements?.length && (
                  <ExperienceAchievements title={labels.achievements} achievements={experience.achievements} />
                )}
              </div>

              {!!experience.lessons?.length && (
                <ExperienceLessons title={labels.lessons} lessons={experience.lessons} />
              )}

              <ExperienceActions backLabel={labels.back} backHref={`/${locale}#experience`} />
            </div>
          </>
        )}
      </main>

      <Footer
        tagline={footerContent[locale].tagline}
        backToTop={footerContent[locale].backToTop}
      />
    </>
  );
}