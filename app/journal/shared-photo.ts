import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";

export function sharedJournalPhoto(slug: string) {
  if (!/^[a-z0-9_-]+$/i.test(slug)) return;
  const filename = `${slug}-materia.webp`;
  const directory = "images/home/journal";
  if (existsSync(path.join(process.cwd(), "public", directory, filename))) {
    return `/${directory}/${filename}`;
  }
}
