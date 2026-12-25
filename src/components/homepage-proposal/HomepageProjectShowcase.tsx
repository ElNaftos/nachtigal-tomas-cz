import Link from "next/link";
import { projects, type Project } from "@/data/projects";
import styles from "@/app/navrh-homepage/page.module.css";
import { ProposalProjectImage } from "./ProposalProjectImage";

const projectRoutes: Record<string, string> = {
  "Bladers.cz": "/projekty/bladers-cz",
  "MapaSaun.cz": "/projekty/mapasaun-cz",
  "HRS Sanitky": "/projekty/hrs-sanitky-cz",
};

const selectedNames = [
  "ChytreSazeni.cz",
  "Bladers.cz",
  "MapaSaun.cz",
  "HRS Sanitky",
] as const;

const selectedProjects = selectedNames
  .map((name) => projects.find((project) => project.name === name))
  .filter((project): project is Project => Boolean(project));

export function HomepageProjectShowcase() {
  return (
    <div className={styles.projectList}>
      {selectedProjects.map((project, index) => {
        const caseStudy = projectRoutes[project.name];

        return (
          <article
            className={`${styles.projectRow} ${index % 2 === 1 ? styles.projectRowReverse : ""}`}
            key={project.name}
          >
            <div className={styles.projectVisual}>
              <ProposalProjectImage project={project} />
            </div>

            <div className={styles.projectCopy}>
              <div className={styles.projectMeta}>
                <span>{project.number.replace("b", "")}</span>
                <span>{project.meta}</span>
              </div>
              <h3><span>{project.name}</span></h3>
              <p className={styles.projectTagline}>{project.tagline}</p>
              <p className={styles.projectDescription}>{project.description}</p>

              {project.stats.length > 0 ? (
                <div className={styles.projectStats} aria-label={`Výsledky projektu ${project.name}`}>
                  {project.stats.map((stat) => (
                    <div key={stat.label}>
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </div>
                  ))}
                </div>
              ) : null}

              <div className={styles.projectTags}>
                {project.tags.slice(0, 4).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className={styles.projectLinks}>
                {caseStudy ? (
                  <Link href={caseStudy}>Případová studie</Link>
                ) : null}
                <a href={project.href} target="_blank" rel="noopener noreferrer">
                  Navštívit web
                </a>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
