type AboutHeaderProps = {
  eyebrow: string;
  title: string;
};

export default function AboutHeader({
  eyebrow,
  title,
}: AboutHeaderProps) {
  return (
    <div className="lg:col-span-full">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ocean">
        {eyebrow}
      </p>

      <h2 className="mt-3 v2-section-title v2-wide-title v2-about-title">
        {title}
      </h2>
    </div>
  );
}