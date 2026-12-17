import Image from "next/image";

import type { ExperienceDetails } from "@/types/experienceDetails";

type ExperienceHeroProps = {
  label: string;
  periodLabel: string;
  locationLabel: string;
  experience: ExperienceDetails;
};

export default function ExperienceHero({
  label,
  periodLabel,
  locationLabel,
  experience,
}: ExperienceHeroProps) {
  return (
    <section className="v2-dark">
      <div className="v2-container grid items-center gap-8 py-12 md:grid-cols-[1.3fr_auto] md:gap-10 md:py-18">
        <div className="min-w-0">
          <p className="v2-eyebrow">{label}</p>
          <div className="mt-4 flex items-center gap-3">
            <Image
              src={experience.logo}
              alt=""
              width={56}
              height={56}
              className="size-12 shrink-0 rounded-lg bg-paper object-contain p-1 sm:size-14"
            />
            <h1 className="min-w-0 break-words text-[clamp(2.5rem,5.5vw,5rem)] font-black leading-[0.98] tracking-[-0.06em]">
              {experience.company}
            </h1>
          </div>
          <p className="mt-5 text-lg font-bold text-white">{experience.title}</p>
          <p className="mt-3 max-w-3xl text-lg leading-8 text-night-muted">{experience.subtitle}</p>
        </div>

        <dl className="grid w-fit max-w-full grid-cols-2 gap-3 md:min-w-64">
          <div className="v2-meta-tile">
            <dt>{periodLabel}</dt>
            <dd>{experience.period}</dd>
          </div>
          <div className="v2-meta-tile">
            <dt>{locationLabel}</dt>
            <dd>{experience.location}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
