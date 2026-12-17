import Image from "next/image";

import Arrow from "@/components/ui/Arrow";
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
  showDemo?: boolean;
  showGallery?: boolean;
};

export default function ProjectHero({
  project,
  label,
  durationLabel,
  roleLabel,
  statusLabel,
  stackLabel,
  showDemo,
  showGallery,
}: ProjectHeroProps) {
  const cover = showGallery ? project.gallery?.find((image) => image.aspect !== "portrait") : undefined;
  const mobileCover = showGallery ? project.gallery?.find((image) => image.aspect === "portrait") : undefined;

  return (
    <section className="v2-dark">
      <div className={`v2-container grid items-center gap-8 py-12 md:py-18 ${cover ? "lg:grid-cols-[1fr_0.95fr]" : ""}`}>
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
            {showDemo && project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v2-button v2-button-acid col-start-2 row-start-2 text-center sm:col-start-1 sm:col-end-4 sm:row-start-auto sm:justify-self-start"
              >
                {project.demoLabel}<Arrow />
              </a>
            )}
          </div>
        </div>
        {cover && (
          <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-lavender via-[#b8c5ff] to-[#627cef] p-5 sm:p-8 lg:p-7 xl:p-10">
            <div className={`relative overflow-hidden rounded-xl border border-white/60 shadow-xl ${mobileCover ? "mb-4 mr-[13%]" : ""}`}>
              <Image
                src={cover.src}
                alt={cover.alt}
                width={960}
                height={640}
                sizes="(max-width: 1023px) 85vw, 42vw"
                className="h-auto w-full"
              />
            </div>
            {mobileCover && (
              <Image
                src={mobileCover.src}
                alt={mobileCover.alt}
                width={250}
                height={500}
                sizes="(max-width: 600px) 75px, 125px"
                className="absolute right-[5%] bottom-[5%] h-auto w-[21%] max-w-31 rounded-lg border-2 border-white/85 shadow-xl"
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
}
