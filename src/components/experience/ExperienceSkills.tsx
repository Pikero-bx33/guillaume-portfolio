"use client";

import { useId, useState } from "react";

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
    <section className="v2-panel">
      <h2 className="text-2xl font-bold">{title}</h2>

      <ul id={skillsId} className="mt-5 flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <li
            key={skill}
            className={`rounded-full bg-lavender px-3 py-2 text-sm font-semibold text-deep-blue ${index >= visibleOnMobile && !expanded ? "hidden sm:block" : ""}`}
          >
            {skill}
          </li>
        ))}
      </ul>
      {skills.length > visibleOnMobile && (
        <button
          type="button"
          className="v2-button v2-button-outline mt-4 sm:hidden!"
          aria-controls={skillsId}
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? lessLabel : moreLabel}
        </button>
      )}
    </section>
  );
}
