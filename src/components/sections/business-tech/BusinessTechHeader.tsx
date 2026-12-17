type BusinessTechHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function BusinessTechHeader({
  eyebrow,
  title,
  description,
}: BusinessTechHeaderProps) {
  return (
    <div className="max-w-3xl lg:max-w-5xl xl:max-w-none">
      <p className="v2-eyebrow">
        {eyebrow}
      </p>

      <h2 className="mt-4 v2-section-title">
        {title}
      </h2>

      <p className="mt-5 text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
        {description}
      </p>
    </div>
  );
}