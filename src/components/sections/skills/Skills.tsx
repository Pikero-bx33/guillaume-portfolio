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

        <p className="mt-10 max-w-4xl text-pretty text-2xl font-extrabold leading-tight tracking-tight text-ocean sm:text-4xl">
          {content.closing}
        </p>
      </div>
    </section>
  );
}