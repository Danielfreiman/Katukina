import { getEditorial } from "@/lib/wordpress/content";
import { EditorialPage } from "@/components/site/editorial";
export const metadata = {
  title: "Projects Supported by Katukina.com",
  alternates: { canonical: "/projects" },
};
export default async function Projects() {
  if (await getEditorial("pages", "projects-supported-by-katukina"))
    return <EditorialPage type="pages" slug="projects-supported-by-katukina" />;
  return (
    <main id="content" className="shell page-content">
      <h1>Projects Supported by Katukina.com</h1>
      <p>
        Some of you have been with us since we first offered Rapé from Brazil in
        2015. Here are the projects Katukina.com has supported over the years
        and those we still support through Conexão Ancestral.
      </p>
      {["Ongoing Projects", "Completed Projects"].map((title) => (
        <section key={title}>
          <h2>{title}</h2>
          <p>Project details are being confirmed.</p>
        </section>
      ))}
      <a href="https://www.conexaoancestral.org/projects">
        Explore All Projects
      </a>
    </main>
  );
}
