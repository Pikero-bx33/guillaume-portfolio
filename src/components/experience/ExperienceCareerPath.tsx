import type { CareerStep } from "@/types/experienceDetails";

type ExperienceCareerPathProps = {
  title: string;
  steps: CareerStep[];
};

export default function ExperienceCareerPath({ title, steps }: ExperienceCareerPathProps) {
  return (
    <section className="v2-dark">
      <div className="v2-container py-12">
        <h2 className="text-3xl font-bold tracking-tight">{title}</h2>

        <ol className="mt-7 grid gap-4 border-l border-[#829fc0] pl-5 md:ml-0 md:grid-cols-2 md:border-0 md:pl-0">
          {steps.map((step) => (
            <li
              key={`${step.period}-${step.role}`}
              className="relative rounded-2xl border border-[#829fc0] bg-[#365479] p-5 md:p-6"
            >
              <span aria-hidden="true" className="absolute -left-7 top-6 size-3.5 rounded-full border-2 border-deep-blue bg-aqua md:hidden" />
              <p className="text-sm font-bold text-aqua">{step.period}</p>
              <h3 className="mt-2 text-xl font-bold">{step.role}</h3>
              <p className="mt-3 leading-7 text-night-muted">{step.description}</p>

              {!!step.highlights?.length && (
                <ul className="mt-4 list-disc space-y-2 pl-4 text-sm leading-6 text-night-muted marker:text-aqua">
                  {step.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
