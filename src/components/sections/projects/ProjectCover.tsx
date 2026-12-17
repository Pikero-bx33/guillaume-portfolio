import Image from "next/image";

import { projects } from "@/data/projects";
import type { Locale } from "@/types/locale";

type ProjectCoverProps = {
  slug: string;
  locale: Locale;
  featured: boolean;
};

const artwork: Record<string, readonly [primary: string, secondary?: string]> = {
  "marketpilot-ai": ["market-comparison.png", "mobile.png"],
  mynews: ["home.png", "mynews-mark.png"],
  ecoprofs: ["search.png", "publish.png"],
  portfolio: ["hero-desktop.png"],
  printforge: ["home.png"],
  "assembly-endgame": ["gameplay.png"],
  tenzies: ["gameplay-en.png"],
};

export default function ProjectCover({ slug, locale, featured }: ProjectCoverProps) {
  const localisedArtwork = slug === "dishcovery"
    ? [`home-${locale}.png`]
    : slug === "curio-lab"
      ? [`quiz-${locale}.png`]
      : artwork[slug];

  const gallery = projects[slug]?.[locale].gallery;
  const fallback = gallery?.find((image) => image.aspect !== "portrait") ?? gallery?.[0];
  const primary = localisedArtwork?.[0]
    ? `/images/projects/${slug}/${localisedArtwork[0]}`
    : fallback?.src;
  const secondary = localisedArtwork?.[1];

  if (!primary) return null;

  return (
    <div className="v2-project-cover" data-project={slug}>
      <div className="v2-project-shot v2-project-shot-main">
        <Image
          src={primary}
          fill
          alt=""
          sizes={featured ? "(max-width: 767px) 85vw, 39vw" : "(max-width: 767px) 85vw, (max-width: 1023px) 42vw, 25vw"}
          className="object-cover object-top"
        />
      </div>
      {secondary && (
        <div className="v2-project-shot v2-project-shot-secondary">
          <Image
            src={`/images/projects/${slug}/${secondary}`}
            fill
            alt=""
            sizes="(max-width: 767px) 25vw, 14vw"
            className="object-cover object-top"
          />
        </div>
      )}
    </div>
  );
}
