import type { ContactContent } from "@/types/contact";
import ContactLinks from "./ContactLinks";


type ContactProps = {
  content: ContactContent;
};

export default function Contact({
  content,
}: ContactProps) {
  return (
    <section id="contact" className="v2-dark py-16 md:py-22">
      <div className="v2-container">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-aqua">
            {content.eyebrow}
          </p>

          <h2 className="mt-3 max-w-2xl v2-section-title">
            {content.title}
          </h2>

          <p className="mt-6 text-lg leading-8 text-white/70">
            {content.description}
          </p>

          <ContactLinks links={content.links} />
        </div>
      </div>
    </section>
  );
}