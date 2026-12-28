import Image from "next/image";
import Link from "next/link";

import { faChevronLeft, faCirclePlay } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { projectUi } from "@/data/projects/ui";
import type { Locale } from "@/types/locale";
import type { ProjectDetails, ProjectImage } from "@/types/projectDetails";
import { DetailBand, DetailCard, DetailFacts, DetailHeading } from "./DetailLayout";
import styles from "./detail.module.css";

const copy = {
  fr: {
    back: "Retour aux projets",
    hero: "Projet",
    year: "Année",
    context: "Contexte",
    contextTitle: "Le projet et ses objectifs",
    features: "Fonctionnalités",
    featuresTitle: "Comment l’application fonctionne",
    design: "Conception",
    designTitle: "Architecture et enseignements",
    nextSteps: "Prochaines étapes",
    gallery: "Galerie",
  },
  en: {
    back: "Go back to projects",
    hero: "Project",
    year: "Year",
    context: "Context",
    contextTitle: "The project and its objectives",
    features: "Features",
    featuresTitle: "How the application works",
    design: "Design",
    designTitle: "Architecture and lessons",
    nextSteps: "Next steps",
    gallery: "Gallery",
  },
};

function DemoLink({ href, label }: { href: string; label: string }) {
  return (
    <a className="v2-button v2-button-acid" href={href} target="_blank" rel="noopener noreferrer">
      {label}
      <FontAwesomeIcon icon={faCirclePlay} aria-hidden="true" className="v2-arrow size-4 shrink-0" />
    </a>
  );
}

const marketPilotCopy = {
  fr: {
    contextTitle: "De la recherche à la qualification",
    featureCards: [
      "Comparer les marchés",
      "Trouver des prospects",
      "Qualifier un marchand",
      "Tester la démo guidée",
      "Retrouver les rapports",
    ],
    galleryTitle: "MarketPilot AI en images",
    demoTitle: "Essayer MarketPilot AI",
  },
  en: {
    contextTitle: "From research to qualification",
    featureCards: [
      "Compare markets",
      "Find prospects",
      "Qualify a merchant",
      "Try the guided demo",
      "Reopen saved reports",
    ],
    galleryTitle: "MarketPilot AI in screenshots",
    demoTitle: "Try MarketPilot AI",
  },
};

const marketGalleryOrder = ["market-comparison.png", "merchant-report.png", "mobile.png", "saved-reports.png"];

function marketGalleryRank(image: ProjectImage) {
  const index = marketGalleryOrder.indexOf(image.src.split("/").at(-1) ?? "");
  return index === -1 ? marketGalleryOrder.length : index;
}

function ProductVisual({
  cover,
  phone,
  market,
}: {
  cover: ProjectImage;
  phone?: ProjectImage;
  market: boolean;
}) {
  if (market) {
    return (
      <div className={styles.productVisual}>
        <Image
          src={cover.src}
          alt={cover.alt}
          width={1142}
          height={621}
          sizes="(max-width: 767px) 85vw, 40vw"
          className={styles.productDesktop}
        />
        {phone && (
          <Image
            src={phone.src}
            alt={phone.alt}
            width={416}
            height={829}
            sizes="(max-width: 767px) 69px, 119px"
            className={styles.productPhone}
          />
        )}
      </div>
    );
  }

  return (
    <div className={`${styles.productVisual} ${styles.productShowcase}`}
      data-portrait={cover.aspect === "portrait"}
      data-pair={!!phone}
    >
      <div className={styles.primaryShot}>
        <Image src={cover.src} alt={cover.alt} fill sizes="(max-width: 767px) 82vw, 41vw" />
      </div>
      {phone && (
        <div className={styles.secondaryShot}>
          <Image src={phone.src} alt={phone.alt} fill sizes="(max-width: 767px) 28vw, 16vw" />
        </div>
      )}
    </div>
  );
}

export default function ProjectDetail({
  project,
  locale,
}: {
  project: ProjectDetails;
  locale: Locale;
}) {
  const ui = projectUi[locale];
  const text = copy[locale];
  const market = project.slug === "marketpilot-ai" ? marketPilotCopy[locale] : undefined;
  const demo = project.liveUrl
    ? <DemoLink href={project.liveUrl} label={project.demoLabel ?? ui.demo} />
    : null;
  const repositories = [
    ...(project.githubUrl ? [{ label: ui.github, url: project.githubUrl }] : []),
    ...(project.githubUrls ?? []),
  ];
  const gallery = project.gallery ?? [];
  const cover = gallery.find((image) => image.aspect !== "portrait")
    ?? gallery.find((image) => image.src.endsWith("/home.png"))
    ?? gallery[0];
  const phone = gallery.find((image) => image.aspect === "portrait" && image.src !== cover?.src);
  const orderedGallery = market ? gallery.toSorted((first, second) => marketGalleryRank(first) - marketGalleryRank(second)) : gallery;
  const hasContext = project.overview.length > 0;
  const hasObjectives = project.objectives.length > 0;
  const hasArchitecture = project.architecture.length > 0;
  const hasReview = project.challenges.length > 0 || project.lessons.length > 0;
  const demoNote = project.liveUrl ? project.demoNote : undefined;

  return (
    <>
      <DetailBand className={styles.hero} tone="dark">
        <Link href={`/${locale}#projects`} className={styles.backLink}>
          <FontAwesomeIcon icon={faChevronLeft} aria-hidden="true" className={styles.backIcon} style={{ width: 16, height: 16 }} />
          {text.back}
        </Link>
        <div className={`${styles.heroColumns} ${cover ? styles.projectHero : ""}`}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{text.hero}</p>
            <div className={styles.projectTitle}>
              {project.logo && <Image src={project.logo} alt="" width={100} height={100} />}
              <h1 className={styles.heroTitle}>{project.title}</h1>
            </div>
            <p className={styles.heroSubtitle}>{project.subtitle}</p>
            <div className={styles.projectFacts}>
              <DetailFacts items={[
                [market ? text.year : ui.duration, project.duration],
                [ui.role, project.role],
                [ui.status, project.status],
              ]} />
              {demo && <div className={styles.mobileDemo}>{demo}</div>}
            </div>
          </div>
          {cover && <ProductVisual cover={cover} phone={phone} market={!!market} />}
        </div>

        {(project.techStack.length > 0 || demo) && (
          <div className={styles.stack}>
            {project.techStack.length > 0 && (
              <>
                <h2 className={styles.eyebrow}>{ui.techStack}</h2>
                <ul className={styles.chips}>
                  {project.techStack.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
              </>
            )}
            {demo && <div className={styles.desktopDemo}>{demo}</div>}
          </div>
        )}
      </DetailBand>

      {(hasContext || hasObjectives) && (
        <DetailBand>
          <DetailHeading eyebrow={text.context} title={market?.contextTitle ?? text.contextTitle} />
          <div className={hasContext && hasObjectives ? styles.columns : styles.cardStack}>
            {hasContext && <DetailCard title={ui.overview} entries={project.overview} />}
            {hasObjectives && <DetailCard title={ui.objectives} entries={project.objectives} tone="lavender" />}
          </div>
        </DetailBand>
      )}

      {project.keyFeatures.length > 0 && (
        <DetailBand tone="dark">
          <DetailHeading eyebrow={text.features} title={text.featuresTitle} />
          <div className={styles.columns}>
            {project.keyFeatures.map((feature, index) => (
              <DetailCard key={feature} title={market?.featureCards[index]} entries={[feature]} tone="slate" />
            ))}
          </div>
        </DetailBand>
      )}

      {(hasArchitecture || hasReview || project.nextSteps.length > 0) && (
        <DetailBand tone="pale">
          <DetailHeading eyebrow={text.design} title={text.designTitle} />
          {(hasArchitecture || hasReview) && (
            <div className={hasArchitecture && hasReview ? styles.columns : styles.cardStack}>
              {hasArchitecture && <DetailCard title={ui.architecture} entries={project.architecture} bullets />}
              {hasReview && (
                <div className={styles.cardStack}>
                  {project.challenges.length > 0 && (
                    <DetailCard title={ui.challenges} entries={project.challenges} tone="lavender" />
                  )}
                  {project.lessons.length > 0 && (
                    <DetailCard title={ui.lessons} entries={project.lessons} tone="green" />
                  )}
                </div>
              )}
            </div>
          )}
          {project.nextSteps.length > 0 && <DetailCard title={text.nextSteps} entries={project.nextSteps} bullets />}
        </DetailBand>
      )}

      {orderedGallery.length > 0 && (
        <DetailBand>
          <DetailHeading eyebrow={text.gallery} title={market?.galleryTitle ?? ui.gallery} />
          <div className={`${styles.columns} ${styles.gallery}`}>
            {orderedGallery.map((image) => (
              <figure key={image.src}>
                <div className={styles.galleryPane} data-format={image.aspect ?? "landscape"} data-report={image.src.endsWith("/merchant-report.png")}>
                  <Image src={image.src} alt={image.alt} fill sizes="(max-width: 767px) 90vw, 44vw" />
                </div>
                {image.caption && <figcaption>{image.caption}</figcaption>}
              </figure>
            ))}
          </div>
          {project.galleryCreditsUrl && (
            <p className="text-sm text-muted">
              <a className="underline underline-offset-2" href={project.galleryCreditsUrl}>
                {locale === "fr" ? "Crédits des illustrations du catalogue" : "Catalog illustration credits"}
              </a>
            </p>
          )}
        </DetailBand>
      )}

      {(demo || repositories.length > 0) && (
        <DetailBand className={styles.actions} tone="dark">
          <h2>{market?.demoTitle ?? (locale === "fr" ? "Liens du projet" : "Project links")}</h2>
          <div className={styles.actionLinks}>
            {demo}
            {repositories.map(({ label, url }) => (
              <a key={url} className="v2-button v2-button-light" href={url} target="_blank" rel="noopener noreferrer">
                {label}
              </a>
            ))}
          </div>
          {demoNote && <p className={styles.heroSubtitle}>{demoNote}</p>}
        </DetailBand>
      )}
    </>
  );
}
