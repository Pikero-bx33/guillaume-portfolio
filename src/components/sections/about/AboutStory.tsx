type AboutStoryProps = {
  paragraphs: string[];
};

export default function AboutStory({
  paragraphs,
}: AboutStoryProps) {
  return (
    <div className="max-w-3xl space-y-5 lg:col-start-1">
      {paragraphs.map((paragraph) => (
        <p
          key={paragraph}
          className="text-base leading-7 text-muted sm:text-lg sm:leading-8"
        >
          {paragraph}
        </p>
      ))}
    </div>
  );
}