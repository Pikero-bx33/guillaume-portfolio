import Link from "next/link";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleRight } from "@fortawesome/free-solid-svg-icons";
import type { Experience } from "@/types/experience";
import type { Locale } from "@/types/locale";

type CareerItemProps = {
  experience: Experience;
  isLast: boolean;
  locale: Locale;
};

export default function CareerItem({ experience, isLast, locale }: CareerItemProps) {
  return (
    <li className="relative flex min-w-0 flex-col pb-5 pl-6 last:pb-0 lg:pb-0 lg:pl-0">
      {!isLast && (
        <div aria-hidden="true" className="absolute left-[6px] top-3 h-full w-px bg-[#a2b3ff] lg:hidden" />
      )}

      <div className="mb-3 flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className={`absolute top-[5px] left-0 z-10 size-3.5 shrink-0 rounded-full border-2 border-aqua lg:static ${isLast ? "bg-aqua shadow-[0_0_0_4px_#d4fc5830]" : "bg-deep-blue"}`}
        />
        <time dateTime={String(experience.year)} className="font-mono text-lg leading-6 font-bold text-aqua lg:text-xl">
          {experience.year}
        </time>
        {!isLast && (
          <span aria-hidden="true" className="-mr-6 hidden h-px flex-1 bg-[#a2b3ff] lg:block" />
        )}
      </div>

      <Link
        href={`/${locale}/experience/${experience.slug}`}
        className="group v2-card-link flex flex-1 flex-col rounded-2xl border border-[#6e8bb1] bg-night-card p-5"
      >
        <h3 className="text-xl font-bold">{experience.company}</h3>
        <p className="mt-1 font-semibold text-night-muted">{experience.role}</p>
        <p className="mt-3 text-sm leading-6 text-night-muted">{experience.description}</p>
        <div className="mt-auto flex justify-end pt-4"><FontAwesomeIcon icon={faCircleRight} aria-hidden="true" style={{ width: 40, height: 40 }} className="text-aqua transition-transform duration-200 motion-safe:group-hover:translate-x-1" /></div>
      </Link>
    </li>
  );
}
