import Image from "next/image";

import type { Highlight } from "@/types/about";

type AboutHighlightsProps = {
  highlights: Highlight[];
};

export default function AboutHighlights({
  highlights,
}: AboutHighlightsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 lg:self-start">
      {highlights.map((highlight) => (
        <div
          key={highlight.label}
          className="rounded-2xl border border-sand bg-surface p-4 first:bg-aqua sm:p-5"
        >
          <p className="text-lg font-bold text-deep-blue">
            {highlight.value}
          </p>

          <div className={highlight.logo ? "mt-2 flex items-center gap-2.5" : "mt-1"}>
            {highlight.logo && (
              <Image
                src={highlight.logo.src}
                alt={highlight.logo.alt}
                width={48}
                height={48}
                sizes="(max-width: 639px) 44px, 48px"
                className="size-11 shrink-0 rounded-full object-contain sm:size-12"
              />
            )}
            <p className="text-sm text-muted">{highlight.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}