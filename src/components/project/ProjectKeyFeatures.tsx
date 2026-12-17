type ProjectKeyFeaturesProps = {
  title: string;
  features: string[];
};

export default function ProjectKeyFeatures({
  title,
  features,
}: ProjectKeyFeaturesProps) {
  return (
    <section>
      <h2 className="text-3xl font-bold tracking-tight">
        {title}
      </h2>

      <div className="mt-6 grid auto-rows-fr gap-4 md:grid-cols-2">
        {features.map((feature) => (
          <div
            key={feature}
            className="flex gap-3 rounded-2xl border border-[#6e8bb1] bg-night-card px-5 py-5 leading-7 text-night-muted"
          >
            <span className="font-semibold text-aqua">✓</span>
            {feature}
          </div>
        ))}
      </div>
    </section>
  );
}