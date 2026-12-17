type ProjectNextStepsProps = {
  title: string;
  nextSteps: string[];
};

export default function ProjectNextSteps({
  title,
  nextSteps,
}: ProjectNextStepsProps) {
  return (
    <section className="v2-panel">
      <h2 className="text-2xl font-bold text-deep-blue">
        {title}
      </h2>

      <ul className="mt-6 space-y-3">
        {nextSteps.map((step) => (
          <li
            key={step}
            className="rounded-xl border border-sand bg-lavender px-5 py-4 leading-7 text-muted"
          >
            {step}
          </li>
        ))}
      </ul>
    </section>
  );
}