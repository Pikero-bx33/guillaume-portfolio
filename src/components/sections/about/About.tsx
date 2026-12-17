import AboutHeader from "./AboutHeader";
import AboutHighlights from "./AboutHighlights";
import AboutStory from "./AboutStory";

import type { AboutContent } from "@/types/about";

type AboutProps = {
  content: AboutContent;
};

export default function About({ content }: AboutProps) {
  return (
    <section
      id="about"
      className="bg-paper py-16 md:py-22"
    >
      <div className="v2-container grid gap-x-12 gap-y-7 lg:grid-cols-[1.1fr_0.9fr]">
        <AboutHeader
          eyebrow={content.eyebrow}
          title={content.title}
        />

        <AboutStory
          paragraphs={content.paragraphs}
        />

        <AboutHighlights highlights={content.highlights} />
      </div>
    </section>
  );
}