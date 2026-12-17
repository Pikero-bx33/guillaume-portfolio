import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import { navigation } from "@/lib/navigation";
import { footerContent } from "@/data/home/footer";

import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { projects } from "@/data/projects";

import type { Locale } from "@/types/locale";

import ProjectDetail from "@/components/detail/ProjectDetail";
import ScrollToTop from "@/components/navigation/ScrollToTop";

type ProjectPageProps = {
  params: Promise<{
    lang: string;
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { lang, slug } = await params;

  const locale = lang as Locale;
  const project = projects[slug]?.[locale];

  if (!project) {
    return {
      title: "Project",
    };
  }

  const isFrench = locale === "fr";

  const canonicalUrl = `/${locale}/projects/${slug}`;

  const alternateLanguageUrl =
    locale === "fr"
      ? `/en/projects/${slug}`
      : `/fr/projects/${slug}`;

  return {
    title: project.title,
    description: project.subtitle,

    alternates: {
      canonical: canonicalUrl,
      languages: {
        "fr-FR":
          locale === "fr"
            ? canonicalUrl
            : alternateLanguageUrl,

        "en":
          locale === "en"
            ? canonicalUrl
            : alternateLanguageUrl,
      },
    },

    openGraph: {
      title: `${project.title} | Guillaume Legros`,
      description: project.subtitle,
      url: canonicalUrl,
      type: "article",
      locale: isFrench ? "fr_FR" : "en_US",
    },

    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Guillaume Legros`,
      description: project.subtitle,
    },
  };
}

export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  const { lang, slug } = await params;

  const locale = lang as Locale;

  const project = projects[slug]?.[locale];

  if (!project || (locale !== "fr" && locale !== "en")) {
    notFound();
  }

  return (
    <>
      <ScrollToTop trigger={slug} behavior="instant" />
      <Header
        navigation={navigation[locale]}
        locale={locale}
        navigationBasePath={`/${locale}`}
        alternateLocaleHref={`/${locale === "en" ? "fr" : "en"}/projects/${slug}`}
      />
      <main>
        <ProjectDetail project={project} locale={locale} />
      </main>
      <Footer
        tagline={footerContent[locale].tagline}
        backToTop={footerContent[locale].backToTop}
      />
    </>
  );
}
