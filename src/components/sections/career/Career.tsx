import CareerHeader from "./CareerHeader";
import CareerTimeline from "./CareerTimeline";

import type { CareerContent } from "@/types/experience";
import type { Locale } from "@/types/locale";

type CareerProps = {
  content: CareerContent;
  locale: Locale;
};

export default function Career({ content, locale }: CareerProps) {
  return (
    <section
      id="experience"
      className="v2-dark bg-linear-to-br! from-[#172748] to-deep-blue py-16 md:py-22"
    >
      <div className="v2-container">
        <CareerHeader
          eyebrow={content.eyebrow}
          title={content.title}
        />

        <CareerTimeline experiences={content.experiences} locale={locale} />
      </div>
    </section>
  );
}