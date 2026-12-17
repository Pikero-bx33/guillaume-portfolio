type ProjectTechStackProps = {
  title: string;
  techStack: string[];
};

export default function ProjectTechStack({ title, techStack }: ProjectTechStackProps) {
  if (techStack.length === 0) return null;

  return (
    <section className="col-span-full py-3">
      <h2 className="text-sm font-bold text-white">{title}</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {techStack.map((technology) => (
          <li key={technology} className="rounded-full bg-[#dbe7ff] px-3 py-1.5 text-xs font-semibold text-deep-blue">
            {technology}
          </li>
        ))}
      </ul>
    </section>
  );
}
