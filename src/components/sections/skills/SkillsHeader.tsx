type SkillsHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function SkillsHeader({
  eyebrow,
  title,
  description,
}: SkillsHeaderProps) {
  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ocean">
        {eyebrow}
      </p>

      <h2 className="mt-4 v2-section-title v2-wide-title">
        {title}
      </h2>

      <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
        {description}
      </p>
    </div>
  );
}