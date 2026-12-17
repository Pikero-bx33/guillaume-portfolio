import BusinessTechHeader from "./BusinessTechHeader";
import BusinessTechSteps from "./BusinessTechSteps";

import type { BusinessTechContent } from "@/types/businessTech";

type BusinessTechProps = {
  content: BusinessTechContent;
};

export default function BusinessTech({
  content,
}: BusinessTechProps) {
  return (
    <section
      id="business-tech"
      className="bg-paper pb-16 md:pb-22"
    >
      <div className="v2-container rounded-3xl bg-ocean p-6 text-white md:p-12">
        <BusinessTechHeader
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
        />

        <BusinessTechSteps steps={content.steps} />
      </div>
    </section>
  );
}