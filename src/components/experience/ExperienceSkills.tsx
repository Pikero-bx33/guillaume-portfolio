"use client";

import { useId, useState } from "react";
import styles from "@/components/detail/detail.module.css";

type ExperienceSkillsProps = {
  title: string;
  skills: string[];
  moreLabel: string;
  lessLabel: string;
  presentation?: "detail";
};

const visibleOnMobile = 5;

export default function ExperienceSkills({
  title,
  skills,
  moreLabel,
  lessLabel,
  presentation,
}: ExperienceSkillsProps) {
  const [expanded, setExpanded] = useState(false);
  const skillsId = useId();
  const detail = presentation === "detail";

  return (
    <section className={detail ? undefined : "v2-panel"}>
      <h2 className={detail ? styles.skillsTitle : "text-2xl font-bold"}>{title}</h2>

      <ul id={skillsId} className={detail ? `mt-4 ${styles.chips}` : "mt-5 flex flex-wrap gap-2"}>
        {skills.map((skill, index) => (
          <li
            key={skill}
            className={`${detail ? "" : "rounded-full bg-lavender px-3 py-2 text-sm font-semibold text-deep-blue"} ${index >= visibleOnMobile && !expanded ? (detail ? "hidden md:block" : "hidden sm:block") : ""}`}
          >
            {skill}
          </li>
        ))}
      </ul>
      {skills.length > visibleOnMobile && (
        <button
          type="button"
          className={`v2-button v2-button-outline mt-4 ${detail ? `${styles.skillToggle} md:hidden!` : "sm:hidden!"}`}
          aria-controls={skillsId}
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? lessLabel : moreLabel}
          {detail && <span aria-hidden="true">{expanded ? "−" : "+"}</span>}
        </button>
      )}
    </section>
  );
}
