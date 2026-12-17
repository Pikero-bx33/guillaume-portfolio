import ExperienceSkills from "@/components/experience/ExperienceSkills";
import { experienceUi } from "@/data/experiences/ui";
import type { ExperienceDetails } from "@/types/experienceDetails";
import type { Locale } from "@/types/locale";
import { DetailBand, DetailCard, DetailCopy, DetailFacts, DetailHeading } from "./DetailLayout";
import styles from "./detail.module.css";

const copy = {
  fr: {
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

export default function CdiscountDetail({
  experience,
  locale,
}: {
  experience: ExperienceDetails;
  locale: Locale;
}) {
  const ui = experienceUi[locale];
  const text = copy[locale];
  const prominent = text.prominentSkills.filter((skill) => experience.skills.includes(skill));
  const skills = [...prominent, ...experience.skills.filter((skill) => !prominent.includes(skill))];

  return (
    <>
      <DetailBand className={styles.hero} tone="dark">
        <div className={`${styles.heroColumns} ${styles.experienceHero}`}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{ui.experience}</p>
            <h1 className={styles.heroTitle}>{experience.company}</h1>
            <p className={styles.heroRole}>{experience.title}</p>
            <p className={styles.heroSubtitle}>{experience.subtitle}</p>
          </div>
          <div className={styles.experienceFacts}>
            <DetailFacts items={[[text.period, experience.period], [text.location, experience.location]]} />
          </div>
        </div>
      </DetailBand>

      <DetailBand>
        <DetailHeading eyebrow={ui.overview} title={text.introduction} />
        <div className={styles.experienceIntro}><DetailCopy entries={experience.overview} /></div>
      </DetailBand>

      <DetailBand className={styles.skillsBand} tone="pale">
        <ExperienceSkills
          title={text.skills}
          skills={skills}
          moreLabel={text.more}
          lessLabel={text.less}
          presentation="detail"
        />
      </DetailBand>

      {!!experience.careerSteps?.length && (
        <DetailBand tone="dark">
          <DetailHeading eyebrow={ui.careerPath} title={text.timeline} />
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
        <DetailHeading eyebrow={text.summary} title={text.summaryTitle} />
        <div className={styles.columns}>
          <DetailCard title={ui.responsibilities} entries={experience.responsibilities} bullets />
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
