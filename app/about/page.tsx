import Link from "next/link";
import { ChapterIndex } from "@/components/site/chapter-index";
import { getEditorial } from "@/lib/wordpress/content";
import { readingContent } from "@/lib/wordpress/reading-content";
import { plainText } from "@/lib/wordpress/text";
import original from "@/wordpress/tools/fixtures/about.json";
import styles from "./story.module.css";

export const metadata = {
  title: original.title,
  alternates: { canonical: "/about" },
};

export default async function About() {
  const page = await getEditorial("pages", "about");
  const title = page ? plainText(page.title.rendered) : original.title;
  const { introduction, chapters } = readingContent(page?.content.rendered ?? original.content);
  const [opening, ...sections] = chapters;
  return (
    <main id="content" className={styles.page}>
      <div className={`shell ${styles.inner}`}>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{title}</span>
      </nav>
      </div>
      <header className={styles.band}>
        <div className={`shell ${styles.inner} ${styles.intro}`}>
        <h1>{title}</h1>
        <div>
          {introduction}
          {opening && <section id={opening.id}>
            <h2>{opening.title}</h2>
            {opening.content}
          </section>}
        </div>
        </div>
      </header>
      {sections.length > 0 && <div className={`shell ${styles.inner} ${styles.layout}`}>
        <ChapterIndex chapters={sections.map(({ id, title }) => ({ id, title }))} />
        <div>{sections.map((chapter) => (
          <section className={styles.chapter} key={chapter.id} aria-labelledby={chapter.id}>
            <h2 id={chapter.id} tabIndex={-1}>{chapter.title}</h2>
            {chapter.content}
          </section>
        ))}</div>
      </div>}
    </main>
  );
}
