import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import { navigation } from "@/lib/navigation";
import { footerContent } from "@/data/home/footer";

import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { projects } from "@/data/projects";
import { projectUi } from "@/data/projects/ui";

import type { Locale } from "@/types/locale";

import MarketPilotDetail from "@/components/detail/MarketPilotDetail";
import ProjectHero from "@/components/project/ProjectHero";
import ProjectOverview from "@/components/project/ProjectOverview";
import ProjectObjectives from "@/components/project/ProjectObjectives";
import ProjectArchitecture from "@/components/project/ProjectArchitecture";
import ProjectChallenges from "@/components/project/ProjectChallenges";
import ProjectLessons from "@/components/project/ProjectLessons";
import ProjectNextSteps from "@/components/project/ProjectNextSteps";
import ProjectKeyFeatures from "@/components/project/ProjectKeyFeatures";
import ProjectActions from "@/components/project/ProjectActions";
import ProjectGallery from "@/components/project/ProjectGallery";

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

  const labels = projectUi[locale];
  const project = projects[slug]?.[locale];

  if (!project || !labels) {
    notFound();
  }

  return (
    <>
      <Header
        navigation={navigation[locale]}
        locale={locale}
        navigationBasePath={`/${locale}`}
        alternateLocaleHref={`/${locale === "en" ? "fr" : "en"}/projects/${slug}`}
      />
      <main>
        {slug === "marketpilot-ai" ? (
          <MarketPilotDetail project={project} locale={locale} />
        ) : (
          <>
            <ProjectHero
              project={project}
              label={labels.caseStudy}
              durationLabel={labels.duration}
              roleLabel={labels.role}
              statusLabel={labels.status}
              stackLabel={labels.techStack}
            />

            <div className="v2-container grid gap-5 py-12 lg:grid-cols-2">
              <ProjectOverview title={labels.overview} overview={project.overview} />
              <ProjectObjectives title={labels.objectives} objectives={project.objectives} />
            </div>

            <div className="v2-dark">
              <div className="v2-container py-12">
                <ProjectKeyFeatures title={labels.keyFeatures} features={project.keyFeatures} />
              </div>
            </div>

            <div className="v2-container grid gap-5 py-12 lg:grid-cols-2">
              <ProjectArchitecture title={labels.architecture} architecture={project.architecture} />
              <div className="grid gap-5">
                <ProjectChallenges title={labels.challenges} challenges={project.challenges} />
                <ProjectLessons title={labels.lessons} lessons={project.lessons} />
              </div>
              <div className="col-span-full"><ProjectNextSteps title={labels.nextSteps} nextSteps={project.nextSteps} /></div>

              {!!project.gallery?.length && (
                <div className="col-span-full"><ProjectGallery title={labels.gallery} images={project.gallery} /></div>
              )}

              <div className="col-span-full">
                <ProjectActions
                  backLabel={labels.back}
                  githubLabel={labels.github}
                  demoLabel={project.demoLabel ?? labels.demo}
                  demoNote={project.demoNote}
                  backHref={`/${locale}#projects`}
                  githubUrl={project.githubUrl}
                  githubUrls={project.githubUrls}
                  liveUrl={project.liveUrl}
                />
              </div>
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
