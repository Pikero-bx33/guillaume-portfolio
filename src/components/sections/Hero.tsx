import Link from "next/link";
import Image from "next/image";

import Arrow from "@/components/ui/Arrow";
import type { HeroContent } from "@/data/home/hero";
import type { Locale } from "@/types/locale";

export default function Hero({ content, locale }: { content: HeroContent; locale: Locale }) {
  const title = content.title.replace(/\.$/, "");
  const titleBreak = title.lastIndexOf(locale === "fr" ? " au " : " code");
  const firstLine = titleBreak < 0 ? "" : title.slice(0, titleBreak);
  const accent = title.slice(titleBreak + 1);

  return (
    <section id="home-hero" className="v2-dark overflow-hidden">
      <div className="v2-container grid items-center gap-3 py-12 md:grid-cols-[1.05fr_0.95fr] md:gap-8 md:py-18">
        <div className="min-w-0">
          <p className="v2-eyebrow">{content.eyebrow}</p>
          <h1 className="mt-5 text-[clamp(3.1rem,7.3vw,7.5rem)] font-black leading-[0.94] tracking-[-0.075em]">
            {firstLine && <>{firstLine}<br /> </>}
            <span className="text-aqua">{accent}</span><span className="text-lavender">.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-night-muted md:text-lg">
            {content.description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="#projects" className="v2-button v2-button-acid">
              {content.primaryCta}<Arrow />
            </Link>
            <Link href="#about" className="v2-button v2-button-light">
              {content.secondaryCta}
            </Link>
            <a href={content.cvUrl} download className="v2-button text-white hover:bg-night-card">
              {content.cvLabel} <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <Image
          src="/images/profile/guillaume-portrait.png"
          alt={locale === "fr" ? "Portrait de Guillaume Legros" : "Portrait of Guillaume Legros"}
          width={1200}
          height={1200}
          sizes="(max-width: 767px) 360px, 45vw"
          preload
          className="mx-auto -mb-9 block h-auto w-full max-w-[360px] object-contain md:mb-0 md:max-w-[590px]"
        />
      </div>
    </section>
  );
}
