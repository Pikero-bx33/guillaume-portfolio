import Image from "next/image";

import Arrow from "@/components/ui/Arrow";
import { projectUi } from "@/data/projects/ui";
import type { Locale } from "@/types/locale";
import type { ProjectDetails, ProjectImage } from "@/types/projectDetails";
import { DetailBand, DetailCard, DetailFacts, DetailHeading } from "./DetailLayout";
import styles from "./detail.module.css";

const copy = {
  fr: {
    hero: "Étude de cas",
    year: "Année",
    context: "Contexte",
    contextTitle: "De la recherche à la qualification",
    features: "Fonctionnalités",
    featuresTitle: "Comment l’application fonctionne",
    featureCards: [
      "Comparer les marchés",
      "Trouver des prospects",
      "Qualifier un marchand",
      "Tester la démo guidée",
      "Retrouver les rapports",
    ],
    design: "Conception",
    designTitle: "Architecture et enseignements",
    nextSteps: "Prochaines étapes",
    gallery: "Galerie",
    galleryTitle: "MarketPilot AI en images",
    demoTitle: "Essayer MarketPilot AI",
  },
  en: {
    hero: "Case study",
    year: "Year",
    context: "Context",
    contextTitle: "From research to qualification",
    features: "Features",
    featuresTitle: "How the application works",
    featureCards: [
      "Compare markets",
      "Find prospects",
      "Qualify a merchant",
      "Try the guided demo",
      "Reopen saved reports",
    ],
    design: "Design",
    designTitle: "Architecture and lessons",
    nextSteps: "Next steps",
    gallery: "Gallery",
    galleryTitle: "MarketPilot AI in screenshots",
    demoTitle: "Try MarketPilot AI",
  },
};

function DemoLink({ href, label }: { href: string; label: string }) {
  return (
    <a className="v2-button v2-button-acid" href={href} target="_blank" rel="noopener noreferrer">
      {label}<Arrow />
    </a>
  );
}

function ProductVisual({ desktop, phone }: { desktop: ProjectImage; phone?: ProjectImage }) {
  return (
    <div className={styles.productVisual}>
      <Image
        src={desktop.src}
        alt={desktop.alt}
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

export default function MarketPilotDetail({
  project,
  locale,
}: {
  project: ProjectDetails;
  locale: Locale;
}) {
  const ui = projectUi[locale];
  const text = copy[locale];
  const demo = project.liveUrl
    ? <DemoLink href={project.liveUrl} label={project.demoLabel ?? ui.demo} />
    : null;
  const gallery = project.gallery ?? [];
  const desktop = gallery.find((image) => image.src.endsWith("/market-comparison.png"));
  const phone = gallery.find((image) => image.aspect === "portrait");
  const galleryOrder = ["market-comparison.png", "merchant-report.png", "mobile.png", "saved-reports.png"];
  function galleryRank(image: ProjectImage) {
    const index = galleryOrder.indexOf(image.src.split("/").at(-1) ?? "");
    return index === -1 ? galleryOrder.length : index;
  }

  const orderedGallery = gallery.toSorted((first, second) => galleryRank(first) - galleryRank(second));

  return (
    <>
      <DetailBand className={styles.hero} tone="dark">
        <div className={`${styles.heroColumns} ${styles.projectHero}`}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{text.hero}</p>
            <h1 className={styles.heroTitle}>{project.title}</h1>
            <p className={styles.heroSubtitle}>{project.subtitle}</p>
            <div className={styles.projectFacts}>
              <DetailFacts items={[
                [text.year, project.duration],
                [ui.role, project.role],
                [ui.status, project.status],
              ]} />
              {demo && <div className={styles.mobileDemo}>{demo}</div>}
            </div>
          </div>
          {desktop && <ProductVisual desktop={desktop} phone={phone} />}
        </div>

        <div className={styles.stack}>
          <h2 className={styles.eyebrow}>{ui.techStack}</h2>
          <ul className={styles.chips}>
            {project.techStack.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
          {demo && <div className={styles.desktopDemo}>{demo}</div>}
        </div>
      </DetailBand>

      <DetailBand>
        <DetailHeading eyebrow={text.context} title={text.contextTitle} />
        <div className={styles.columns}>
          <DetailCard title={ui.overview} entries={project.overview} />
          <DetailCard title={ui.objectives} entries={project.objectives} tone="lavender" />
        </div>
      </DetailBand>

      <DetailBand tone="dark">
        <DetailHeading eyebrow={text.features} title={text.featuresTitle} />
        <div className={`${styles.columns} ${styles.features}`}>
          {project.keyFeatures.map((feature, index) => (
            <DetailCard key={feature} title={text.featureCards[index]} entries={[feature]} tone="slate" />
          ))}
        </div>
      </DetailBand>

      <DetailBand tone="pale">
        <DetailHeading eyebrow={text.design} title={text.designTitle} />
        <div className={styles.columns}>
          <DetailCard title={ui.architecture} entries={project.architecture} bullets />
          <div className={styles.cardStack}>
            <DetailCard title={ui.challenges} entries={project.challenges} tone="lavender" />
            <DetailCard title={ui.lessons} entries={project.lessons} tone="green" />
          </div>
        </div>
        <DetailCard title={text.nextSteps} entries={project.nextSteps} bullets />
      </DetailBand>

      {orderedGallery.length > 0 && (
        <DetailBand>
          <DetailHeading eyebrow={text.gallery} title={text.galleryTitle} />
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
        </DetailBand>
      )}

      {demo && (
        <DetailBand className={styles.actions} tone="dark">
          <h2>{text.demoTitle}</h2>
          <div>{demo}</div>
        </DetailBand>
      )}
    </>
  );
}
