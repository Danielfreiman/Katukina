import Image from "next/image";
import Link from "next/link";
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
  return (
    <main id="content" className={`shell ${styles.page}`}>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{title}</span>
      </nav>
      <header className={styles.cover}>
        <div className={styles.intro}>
          <h1>{title}</h1>
          {introduction}
        </div>
        <Image className={styles.photo} src="/images/forest.jpg" width={1800} height={1199}
          sizes="(max-width: 700px) 100vw, 55vw" loading="eager" alt="" />
      </header>
      {chapters.map((chapter) => (
        <section className={styles.chapter} key={chapter.id} id={chapter.id}>
          <h2>{chapter.title}</h2>
          <div>{chapter.content}</div>
        </section>
      ))}
    </main>
  );
}
