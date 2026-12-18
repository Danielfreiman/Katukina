import styles from "./conexao-ancestral.module.css";
import { projectGroups } from "@/lib/conexao-projects";

export function ConexaoProjects() {
  return (
    <div className={styles.projects}>
      {projectGroups.map(group => (
        <section key={group.title}>
          <h3>{group.title}</h3>
          {group.projects.map(project => (
            <div key={project.slug}>
              <a href={project.href}>{project.title}</a>
              <p>{project.description}</p>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
