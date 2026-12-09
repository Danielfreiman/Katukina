import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";

const articlesWithoutPhotos = new Set([
  "arara", "fulni-o", "katukina", "kulina", "matses",
  "pataxo", "puyanawa", "shanenawa", "shawadawa",
]);

export function sharedJournalPhoto(slug: string) {
  if (!articlesWithoutPhotos.has(slug)) return;
  const filename = `${slug}-materia.webp`;
  const directory = "images/home/journal";
  if (existsSync(path.join(process.cwd(), "public", directory, filename))) {
    return `/${directory}/${filename}`;
  }
}
