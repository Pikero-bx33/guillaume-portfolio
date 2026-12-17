type ProjectsHeaderProps = {
  eyebrow: string;
  title: [firstLine: string, secondLine: string];
  description: string;
};

export default function ProjectsHeader({
  eyebrow,
  title,
  description,
}: ProjectsHeaderProps) {
  return (
    <div className="v2-project-heading">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ocean">
        {eyebrow}
      </p>

      <h2 className="mt-4 v2-section-title v2-wide-title v2-fit-title v2-project-title">
        <span className="block md:inline">{title[0]}</span>{" "}
        <span className="block md:inline">{title[1]}</span>
      </h2>

      <p className="mt-5 text-base leading-7 text-muted sm:text-lg sm:leading-8">
        {description}
      </p>
    </div>
  );
}