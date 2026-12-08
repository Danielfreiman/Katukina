import { getJournalStories } from "./stories";
import { JournalGrid } from "./journal-grid";
import "./journal.css";

export const metadata = { title: "Journal", alternates: { canonical: "/journal" } };
export default async function Journal() {
  const stories = await getJournalStories();
  return <main id="content" className="journal-index"><JournalGrid stories={stories} /></main>;
}
