import Link from "next/link";

import Arrow from "@/components/ui/Arrow";

type GithubLink = {
  label: string;
  url: string;
};

type ProjectActionsProps = {
  backLabel: string;
  githubLabel: string;
  demoLabel: string;
  demoNote?: string;
  backHref?: string;
  githubUrl?: string;
  githubUrls?: GithubLink[];
  liveUrl?: string;
};

export default function ProjectActions({
  backLabel,
  githubLabel,
  demoLabel,
  demoNote,
  backHref,
  githubUrl,
  githubUrls,
  liveUrl,
}: ProjectActionsProps) {
  return (
    <section className="v2-dark rounded-3xl p-6 sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {backHref && (
          <Link href={backHref} className="v2-button v2-button-light">← {backLabel}</Link>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {/* Single GitHub repository */}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="v2-button v2-button-light"
            >
              {githubLabel}
            </a>
          )}

          {/* Multiple GitHub repositories */}
          {githubUrls?.map((github) => (
            <a
              key={github.url}
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="v2-button v2-button-light"
            >
              {github.label}
            </a>
          ))}

          {/* Live demo */}
          {liveUrl && (
            <div className="flex flex-col gap-2 sm:items-end">
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-describedby={demoNote ? "project-demo-note" : undefined}
                className="v2-button v2-button-acid"
              >
                {demoLabel}<Arrow />
              </a>
              {demoNote && (
                <p id="project-demo-note" className="text-sm text-night-muted">
                  {demoNote}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
