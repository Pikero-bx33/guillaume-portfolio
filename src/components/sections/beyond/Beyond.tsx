import type { BeyondContent } from "@/types/hobby";

import BeyondHeader from "./BeyondHeader";
import BeyondGrid from "./BeyondGrid";

type BeyondProps = {
  content: BeyondContent;
};

export default function Beyond({ content }: BeyondProps) {
  return (
    <section
      id="beyond"
      className="bg-paper py-16 md:py-22"
    >
      <div className="v2-container">
        <BeyondHeader
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
        />

        <BeyondGrid hobbies={content.hobbies} />
      </div>
    </section>
  );
}