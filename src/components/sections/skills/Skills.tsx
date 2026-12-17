import SkillsHeader from "./SkillsHeader";
import SkillsGrid from "./SkillsGrid";

import type { SkillsContent } from "@/types/skills";

type SkillsProps = {
  content: SkillsContent;
};

export default function Skills({ content }: SkillsProps) {
  return (
    <section
      id="skills"
      className="bg-paper py-16 md:py-22"
    >
      <div className="v2-container">
        <SkillsHeader
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
        />

        <SkillsGrid groups={content.groups} />

        <p className="v2-skill-statement mt-8 text-deep-blue">
          {content.closing.lead}{" "}
          <strong className="font-bold text-ocean">{content.closing.emphasis}</strong>
        </p>
      </div>
    </section>
  );
}