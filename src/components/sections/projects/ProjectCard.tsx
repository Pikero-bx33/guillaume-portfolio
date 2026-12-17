import Image from "next/image";
import Link from "next/link";

import Arrow from "@/components/ui/Arrow";
import { projects } from "@/data/projects";
import type { Locale } from "@/types/locale";
import type { Project } from "@/types/project";

type ProjectCardProps = {
  project: Project;
  locale: Locale;
  featured?: boolean;
};

export default function ProjectCard({ project, locale, featured = false }: ProjectCardProps) {
  const gallery = projects[project.slug]?.[locale].gallery;
  const cover = gallery?.find((image) => image.aspect !== "portrait") ?? gallery?.[0];
  const card = (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface">
      {cover && (
        <div className={`relative overflow-hidden bg-lavender ${featured ? "aspect-[16/8]" : "aspect-[16/9]"}`}>
          <Image
            src={cover.src}
            fill
            alt=""
            sizes={featured ? "(max-width: 767px) 90vw, 45vw" : "(max-width: 767px) 90vw, 30vw"}
            className="object-cover object-top"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-sm font-bold text-ocean">{project.year}</p>
        <h3 className={`mt-2 font-bold ${featured ? "text-2xl" : "text-xl"}`}>{project.title}</h3>
        <p className="mt-3 leading-7 text-muted">{project.description}</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((technology) => (
              <li key={technology} className="rounded-full bg-lavender px-3 py-1 text-xs font-medium text-deep-blue">
                {technology}
              </li>
            ))}
          </ul>
          {project.hasCaseStudy && <Arrow badge />}
        </div>
      </div>
    </article>
  );

  return project.hasCaseStudy ? (
    <Link href={`/${locale}/projects/${project.slug}`} className="v2-card-link block h-full rounded-2xl">
      {card}
    </Link>
  ) : card;
}
