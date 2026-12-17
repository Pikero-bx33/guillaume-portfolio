import Link from "next/link";

import Arrow from "@/components/ui/Arrow";
import type { Experience } from "@/types/experience";
import type { Locale } from "@/types/locale";

type CareerItemProps = {
  experience: Experience;
  isLast: boolean;
  locale: Locale;
};

export default function CareerItem({ experience, isLast, locale }: CareerItemProps) {
  return (
    <article className="relative pb-5 pl-7 last:pb-0 lg:pb-0 lg:pl-0 lg:pt-8">
      {!isLast && (
        <>
          <div aria-hidden="true" className="absolute left-[6px] top-2 h-full w-px bg-[#6e8bb1] lg:hidden" />
          <div aria-hidden="true" className="absolute left-2 top-[6px] hidden h-px w-[calc(100%+1.5rem)] bg-[#6e8bb1] lg:block" />
        </>
      )}
      <div aria-hidden="true" className="absolute left-0 top-2 size-3.5 rounded-full border-2 border-deep-blue bg-aqua lg:top-0" />
      <Link
        href={`/${locale}/experience/${experience.slug}`}
        className="v2-card-link flex h-full flex-col rounded-2xl border border-[#6e8bb1] bg-night-card p-5"
      >
        <p className="text-sm font-bold text-aqua">{experience.year}</p>
        <h3 className="mt-2 text-xl font-bold">{experience.company}</h3>
        <p className="mt-1 font-semibold text-night-muted">{experience.role}</p>
        <p className="mt-3 text-sm leading-6 text-night-muted">{experience.description}</p>
        <div className="mt-auto flex justify-end pt-4"><Arrow badge /></div>
      </Link>
    </article>
  );
}
