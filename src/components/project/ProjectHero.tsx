import Image from "next/image";

import type { ProjectDetails } from "@/types/projectDetails";
import ProjectMeta from "./ProjectMeta";
import ProjectTechStack from "./ProjectTechStack";

type ProjectHeroProps = {
  project: ProjectDetails;
  label: string;
  durationLabel: string;
  roleLabel: string;
  statusLabel: string;
  stackLabel: string;
};

export default function ProjectHero({
  project,
  label,
  durationLabel,
  roleLabel,
  statusLabel,
  stackLabel,
}: ProjectHeroProps) {
  return (
    <section className="v2-dark">
      <div className="v2-container grid items-center gap-8 py-12 md:py-18">
        <div className="min-w-0">
          <p className="v2-eyebrow">{label}</p>
          <div className="mt-4 flex items-center gap-3">
            {project.logo && (
              <Image src={project.logo} alt="" width={50} height={50} className="size-12 shrink-0 rounded-lg bg-paper object-contain p-1" />
            )}
            <h1 className="break-words text-5xl font-black leading-[0.98] tracking-[-0.06em] md:text-7xl">
              {project.title}
            </h1>
          </div>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-night-muted">{project.subtitle}</p>
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <ProjectMeta
              durationLabel={durationLabel}
              roleLabel={roleLabel}
              statusLabel={statusLabel}
              duration={project.duration}
              role={project.role}
              status={project.status}
            />
            <ProjectTechStack title={stackLabel} techStack={project.techStack} />
          </div>
        </div>
      </div>
    </section>
  );
}
