import { getEditorial } from "@/lib/wordpress/content";
import { EditorialPage } from "@/components/site/editorial";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import { projectGroups, projectDirectory } from "@/lib/conexao-projects";
import { publicImageUrl } from "@/lib/public-image";
import styles from "./projects.module.css";
export const metadata = {
  title: "Projects Supported by Katukina.com",
  alternates: { canonical: "/projects" },
};
export default async function Projects() {
  if (await getEditorial("pages", "projects-supported-by-katukina"))
    return <EditorialPage type="pages" slug="projects-supported-by-katukina" />;
  const [desktopBanner, mobileBanner] = await Promise.all([
    publicImageUrl("/images/projects/banner/projects-banner.webp"),
    publicImageUrl("/images/projects/banner/projects-banner-mobile.webp"),
  ]);
  return (
    <main id="content" className={`shell ${styles.page}`}>
      <header className={`page-banner ${styles.intro}`} style={{
        "--desktop-photo": desktopBanner && `url("${desktopBanner}")`,
        "--mobile-photo": mobileBanner && `url("${mobileBanner}")`,
      } as CSSProperties}>
      <h1>Projects Supported by Katukina.com</h1>
      <p>
        Some of you have been with us since we first offered Rapé from Brazil in
        2015. Here are the projects Katukina.com has supported over the years
        and those we still support through Conexão Ancestral.
      </p>
        <a href={projectDirectory}>Explore All Projects <ArrowUpRight size={16} aria-hidden="true" /></a>
      </header>
      <div className={styles.groups}>
        {projectGroups.map(group => (
          <section key={group.status} data-status={group.status}>
            <h2>{group.title}</h2>
            <div className={styles.cards}>
              {group.projects.map(project => (
                <a className={styles.card} key={project.slug} href={project.href} target="_blank" rel="noopener">
                  <img src={`/images/projects/${project.slug}.webp`} width="800" height="450" alt="" />
                  <div className={styles.copy}>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <span className={styles.cardCta}>View project</span>
                  </div>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
