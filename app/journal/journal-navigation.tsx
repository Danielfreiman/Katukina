import Link from "next/link";
import { ArrowLeft, ArrowRight, LayoutGrid } from "lucide-react";
import { getJournalStories } from "./stories";
import styles from "./journal-navigation.module.css";

export async function JournalNavigation({ slug }: { slug: string }) {
  const stories = (await getJournalStories()).filter(story => story.href.startsWith("/journal/"));
  const index = stories.findIndex(story => story.href === `/journal/${slug}`);
  const previous = stories[index - 1];
  const next = index >= 0 ? stories[index + 1] : undefined;

  return <nav className={styles.navigation} aria-label="Journal articles">
    {previous && <Link className={styles.previous} rel="prev" href={previous.href}>
      <span><ArrowLeft size={16} aria-hidden="true" /> Previous article</span>
      <strong>{previous.title}</strong>
    </Link>}
    <Link className={styles.all} href="/journal"><LayoutGrid size={16} aria-hidden="true" /> All articles</Link>
    {next && <Link className={styles.next} rel="next" href={next.href}>
      <span>Next article <ArrowRight size={16} aria-hidden="true" /></span>
      <strong>{next.title}</strong>
    </Link>}
  </nav>;
}
