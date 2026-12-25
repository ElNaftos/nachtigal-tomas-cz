import { BrowserFrame } from "@/components/BrowserFrame";
import type { Project } from "@/data/projects";
import styles from "@/app/navrh-homepage/page.module.css";

export function ProposalProjectImage({ project }: { project: Project }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Otevřít projekt ${project.name}`}
      className={styles.projectImageLink}
    >
      <div className={styles.projectImageReveal}>
        <div className={styles.projectImageScale}>
          <BrowserFrame
            url={project.url}
            imageSrc={project.image}
            imageAlt={`${project.name} — screenshot`}
          />
        </div>
      </div>
    </a>
  );
}
