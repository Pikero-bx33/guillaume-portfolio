import Link from "next/link";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleRight } from "@fortawesome/free-solid-svg-icons";
import ProjectCover from "./ProjectCover";
import type { Locale } from "@/types/locale";
import type { Project } from "@/types/project";

type ProjectCardProps = {
  project: Project;
  locale: Locale;
  featured?: boolean;
};

export default function ProjectCard({ project, locale, featured = false }: ProjectCardProps) {
  const card = (
    <article className={`v2-project-card flex h-full flex-col overflow-hidden rounded-2xl border ${featured ? "v2-project-featured" : "v2-project-learning"}`}>
      <ProjectCover slug={project.slug} locale={locale} featured={featured} />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-sm font-bold text-ocean">{project.year}</p>
        <h3 className={`mt-2 font-bold ${featured ? "text-2xl" : "text-xl"}`}>{project.title}</h3>
        <p className="mt-3 leading-7 text-muted">{project.description}</p>
        <div className="mt-auto flex flex-col items-start gap-4 pt-5">
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((technology) => (
              <li key={technology} className="rounded-full bg-deep-blue/7 px-3 py-1 text-xs font-medium text-deep-blue">
                {technology}
              </li>
            ))}
          </ul>
          {project.hasCaseStudy && (
            <FontAwesomeIcon icon={faCircleRight} aria-hidden="true" style={{ width: 40, height: 40 }} className="shrink-0 self-end text-royal transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
          )}
        </div>
      </div>
    </article>
  );

  return project.hasCaseStudy ? (
    <Link href={`/${locale}/projects/${project.slug}`} className="group v2-card-link block h-full rounded-2xl">
      {card}
    </Link>
  ) : card;
}
