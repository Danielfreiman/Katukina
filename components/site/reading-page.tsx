import { EditorialHeader } from "./editorial-header";
import { Fragment, type ReactNode } from "react";
import { Info, TriangleAlert } from "lucide-react";
import { ChapterIndex } from "./chapter-index";
import styles from "./reading-page.module.css";

export type ReadingChapter = { id: string; title: string; content: ReactNode; before?: ReactNode[] };

type Props = {
  title: string;
  chapters: ReadingChapter[];
  journal?: boolean;
  guidance?: boolean;
  meta?: ReactNode;
  afterArticle?: ReactNode;
  breadcrumb?: ReactNode;
  children?: ReactNode;
};

export function ReadingPage({
  title,
  chapters,
  journal,
  guidance,
  meta,
  breadcrumb,
  afterArticle,
  children,
}: Props) {
  const indexed = chapters.length > 1;
  const Container = guidance ? "div" : "main";
  const reading = (
    <Container
      id={guidance ? undefined : "content"}
      className={`shell ${styles.page} ${journal ? styles.journal : ""} ${indexed ? "" : styles.single}`}
    >
      {breadcrumb}
      {!guidance && (
        <header className={styles.masthead}>
          <h1>{title}</h1>
          {meta && <p>{meta}</p>}
        </header>
      )}
      <div className={styles.layout}>
        {indexed && (
          <ChapterIndex
            label={journal ? "In This Article" : undefined}
            chapters={chapters.map(({ id, title }) => ({ id, title }))}
          />
        )}
        <article className={styles.article} aria-label={title}>
          {children}
          {chapters.map(({ id, title, content, before }) => {
            const warning = journal && /\b(precautions?|warnings?|cautions?|contraindications?|safety|risks?|side effects?|adverse effects?)\b/i.test(title);
            return (
              <Fragment key={id}>
              {before}
              <section aria-labelledby={id} className={warning ? styles.warning : undefined}>
                <h2 id={id} tabIndex={-1}>
                  {warning ? (
                    <TriangleAlert className={styles.noticeIcon} aria-hidden="true" />
                  ) : id.includes("disclaimer") && (
                    <Info className={styles.noticeIcon} aria-hidden="true" />
                  )}
                  {title}
                </h2>
                {content}
              </section>
              </Fragment>
            );
          })}
        </article>
      </div>
      {afterArticle}
    </Container>
  );
  if (!guidance) return reading;
  return (
    <main id="content">
      <EditorialHeader title={title}>{meta && <p>{meta}</p>}</EditorialHeader>
      {reading}
    </main>
  );
}
