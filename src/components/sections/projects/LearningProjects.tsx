import type { Locale } from "@/types/locale";
import type { Project } from "@/types/project";
import LearningCarousel from "./LearningCarousel";
import ProjectCard from "./ProjectCard";

type LearningProjectsProps = {
  projects: Project[];
  title: string;
  locale: Locale;
};

export default function LearningProjects({ projects, title, locale }: LearningProjectsProps) {
  if (projects.length === 0) return null;

  return (
    <LearningCarousel
      title={title}
      previousLabel={locale === "fr" ? "Projet précédent" : "Previous project"}
      nextLabel={locale === "fr" ? "Projet suivant" : "Next project"}
    >
      {projects.map((project) => (
        <li key={project.slug} className="min-w-0 snap-start">
          <ProjectCard project={project} locale={locale} />
        </li>
      ))}
    </LearningCarousel>
  );
}
