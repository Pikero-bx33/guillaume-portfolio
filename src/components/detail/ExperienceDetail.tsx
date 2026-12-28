import Image from "next/image";
import Link from "next/link";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import ExperienceSkills from "./ExperienceSkills";
import { experienceUi } from "@/data/experiences/ui";
import type { ExperienceDetails } from "@/types/experienceDetails";
import type { Locale } from "@/types/locale";
import { DetailBand, DetailCard, DetailCopy, DetailFacts, DetailHeading } from "./DetailLayout";
import styles from "./detail.module.css";

const copy = {
  fr: {
    back: "Retour au parcours",
    period: "Période",
    location: "Lieu",
    introduction: "Les bases de mon parcours B2B",
    skills: "Compétences mobilisées",
    prominentSkills: ["Vente B2B", "E-commerce", "Grands Comptes", "Marketing Digital", "Email Marketing"],
    more: "Voir plus",
    less: "Voir moins",
    timeline: "Cinq étapes chez Cdiscount Pro",
    summary: "Bilan",
    summaryTitle: "Responsabilités et réalisations",
    lessonsTitle: "Ce que j’en retiens",
    lessons: "Enseignements",
  },
  en: {
    back: "Go back to experience",
    period: "Period",
    location: "Location",
    introduction: "The foundations of my B2B career",
    skills: "Skills I used",
    prominentSkills: ["B2B Sales", "E-commerce", "Key Account Management", "Digital Marketing", "Email Marketing"],
    more: "Show more",
    less: "Show less",
    timeline: "Five stages at Cdiscount Pro",
    summary: "Outcomes",
    summaryTitle: "Responsibilities and achievements",
    lessonsTitle: "What I took away",
    lessons: "Lessons learned",
  },
};

export default function ExperienceDetail({
  experience,
  locale,
}: {
  experience: ExperienceDetails;
  locale: Locale;
}) {
  const ui = experienceUi[locale];
  const text = copy[locale];
  const isCdiscount = experience.slug === "cdiscount-pro";
  const isTraining = experience.category === "training";
  const prominent = isCdiscount ? text.prominentSkills.filter((skill) => experience.skills.includes(skill)) : [];
  const introduction = isCdiscount ? text.introduction : (
    locale === "fr"
      ? `${isTraining ? "Ma formation chez" : "Mon expérience chez"} ${experience.company}`
      : `${isTraining ? "My training at" : "My experience at"} ${experience.company}`
  );
  const summaryTitle = isTraining
    ? (locale === "fr" ? "Pratique et réalisations" : "Practical work and achievements")
    : text.summaryTitle;
  const skills = [...prominent, ...experience.skills.filter((skill) => !prominent.includes(skill))];

  return (
    <>
      <DetailBand className={styles.hero} tone="dark">
        <Link href={`/${locale}#experience`} className={`${styles.backLink} mb-4`}>
          <FontAwesomeIcon icon={faChevronLeft} aria-hidden="true" className={styles.backIcon} style={{ width: 16, height: 16 }} />
          {text.back}
        </Link>
        <div className={`${styles.heroColumns} ${styles.experienceHero}`}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{isTraining ? ui.training : ui.experience}</p>
            <div className={styles.projectTitle}>
              {!isCdiscount && experience.logo && (
                <Image src={experience.logo} alt="" width={100} height={100} />
              )}
              <h1 className={styles.heroTitle}>{experience.company}</h1>
            </div>
            <p className={styles.heroRole}>{experience.title}</p>
            <p className={styles.heroSubtitle}>{experience.subtitle}</p>
          </div>
          <div className={styles.experienceFacts}>
            <DetailFacts items={[[text.period, experience.period], [text.location, experience.location]]} />
          </div>
        </div>
      </DetailBand>

      <DetailBand>
        <DetailHeading eyebrow={ui.overview} title={introduction} />
        <div className={styles.experienceIntro}><DetailCopy entries={experience.overview} /></div>
      </DetailBand>

      {skills.length > 0 && (
        <DetailBand className={styles.skillsBand} tone="pale">
          <ExperienceSkills title={text.skills} skills={skills} moreLabel={text.more} lessLabel={text.less} />
        </DetailBand>
      )}

      {!!experience.careerSteps?.length && (
        <DetailBand tone="dark">
          <DetailHeading eyebrow={ui.careerPath} title={isCdiscount ? text.timeline : experience.title} />
          <ol className={styles.timeline}>
            {experience.careerSteps.map((step) => (
              <li key={step.period}>
                <article className={styles.timelineCard}>
                  <p className={styles.timelineDate}>{step.period}</p>
                  <h3>{step.role}</h3>
                  <DetailCopy entries={[step.description]} />
                  {!!step.highlights?.length && <DetailCopy entries={step.highlights} bullets />}
                </article>
              </li>
            ))}
          </ol>
        </DetailBand>
      )}

      <DetailBand tone="pale">
        <DetailHeading eyebrow={text.summary} title={summaryTitle} />
        <div className={experience.achievements?.length ? styles.columns : styles.cardStack}>
          <DetailCard title={isTraining ? (locale === "fr" ? "Mise en pratique" : "Hands-on work") : ui.responsibilities} entries={experience.responsibilities} bullets />
          {!!experience.achievements?.length && (
            <DetailCard title={ui.achievements} entries={experience.achievements} tone="green" bullets />
          )}
        </div>
      </DetailBand>

      {!!experience.lessons?.length && (
        <DetailBand>
          <DetailHeading title={text.lessonsTitle} />
          <DetailCard title={text.lessons} entries={experience.lessons} tone="lavender" bullets />
        </DetailBand>
      )}
    </>
  );
}
