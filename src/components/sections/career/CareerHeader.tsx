type CareerHeaderProps = {
  eyebrow: string;
  title: string;
};

export default function CareerHeader({
  eyebrow,
  title,
}: CareerHeaderProps) {
  return (
    <div className="max-w-3xl">
      <p className="v2-eyebrow">
        {eyebrow}
      </p>

      <h2 className="mt-4 v2-section-title">
        {title}
      </h2>
    </div>
  );
}