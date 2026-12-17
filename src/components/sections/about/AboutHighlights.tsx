import type { Highlight } from "@/types/about";

type AboutHighlightsProps = {
  highlights: Highlight[];
};

export default function AboutHighlights({
  highlights,
}: AboutHighlightsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-center">
      {highlights.map((highlight) => (
        <div
          key={highlight.label}
          className="rounded-2xl border border-sand bg-surface p-4 first:bg-aqua sm:p-5"
        >
          <p className="text-lg font-bold text-deep-blue">
            {highlight.value}
          </p>

          <p className="mt-1 text-sm text-muted">
            {highlight.label}
          </p>
        </div>
      ))}
    </div>
  );
}