"use client";

import { useId, useState } from "react";
import styles from "./detail.module.css";

type ExperienceSkillsProps = {
  title: string;
  skills: string[];
  moreLabel: string;
  lessLabel: string;
};

const visibleOnMobile = 5;

export default function ExperienceSkills({
  title,
  skills,
  moreLabel,
  lessLabel,
}: ExperienceSkillsProps) {
  const [expanded, setExpanded] = useState(false);
  const skillsId = useId();

  return (
    <section>
      <h2 className={styles.skillsTitle}>{title}</h2>

      <ul id={skillsId} className={`mt-4 ${styles.chips}`}>
        {skills.map((skill, index) => (
          <li
            key={skill}
            className={index >= visibleOnMobile && !expanded ? "hidden md:block" : undefined}
          >
            {skill}
          </li>
        ))}
      </ul>
      {skills.length > visibleOnMobile && (
        <button
          type="button"
          className={`v2-button v2-button-outline mt-4 md:hidden! ${styles.skillToggle}`}
          aria-controls={skillsId}
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? lessLabel : moreLabel}
          <span aria-hidden="true">{expanded ? "−" : "+"}</span>
        </button>
      )}
    </section>
  );
}
