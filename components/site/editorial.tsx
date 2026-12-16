import { journalTitle } from "@/lib/wordpress/journal-copy";
import { archiveStories } from "@/app/journal/archive";
import { sharedJournalPhoto } from "@/app/journal/shared-photo";
import { fulniPhoto, PhotoCaption } from "@/app/journal/photo-credit";
import { JournalNavigation } from "@/app/journal/journal-navigation";
import { notFound } from "next/navigation";
import { wordpressGet } from "@/lib/wordpress/client";
import { getEditorial } from "@/lib/wordpress/content";
import { plainText } from "@/lib/wordpress/text";
import Link from "next/link";
import {
  firstReadingImage,
  readingContent,
} from "@/lib/wordpress/reading-content";
import { ReadingPage } from "./reading-page";
export async function EditorialPage({
  type,
  slug,
}: {
  type: "posts" | "pages";
  slug: string;
}) {
  const article = await getEditorial(type, slug);
  if (!article) notFound();
  const title =
    type === "posts"
      ? journalTitle(slug, plainText(article.title.rendered))
      : plainText(article.title.rendered);
  const skus =
    type === "posts"
      ? [
          ...new Set(
            Array.from(
              article.content.rendered.matchAll(
                /https:\/\/katukina\.com\/i\/(\d+)\/?["']/g,
              ),
              (match) => match[1],
            ),
          ),
        ]
      : [];
  const products = new Map<string, string>();
  for (let offset = 0; offset < skus.length; offset += 100) {
    const { data } = await wordpressGet<{ sku: string; slug: string }[]>(
      "/wp-json/wc/store/v1/products",
      {
        sku: skus.slice(offset, offset + 100).join(","),
        per_page: 100,
      },
    ).catch(() => ({ data: [] }));
    for (const product of data) products.set(product.sku, product.slug);
  }
  const cover =
    type === "posts" && !firstReadingImage(article.content.rendered)
      ? sharedJournalPhoto(slug) ||
        article._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
        archiveStories.find((story) => story.href === `/journal/${slug}`)
          ?.image ||
        "/images/forest.jpg"
      : undefined;
  const coverFigure = cover && (
    <figure key="cover">
      <img src={cover} alt={cover === fulniPhoto ? "Grupo Walê Fulni-ô" : ""} />
      {cover === "/images/forest.jpg" ? (
        <figcaption>Illustrative forest photograph.</figcaption>
      ) : (
        <PhotoCaption photo={cover} />
      )}
    </figure>
  );
  const { introduction, chapters, subtitle } = readingContent(
    article.content.rendered,
    type === "posts" ? slug : undefined,
    products,
    coverFigure,
  );
  return (
    <ReadingPage
      afterArticle={type === "posts" && <JournalNavigation slug={slug} />}
      journal={type === "posts"}
      meta={subtitle && subtitle !== title ? subtitle : undefined}
      title={title}
      chapters={chapters}
      breadcrumb={
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> /
          {type === "posts" && (
            <>
              <Link href="/journal">The journal</Link> /
            </>
          )}
          <span aria-current="page">{title}</span>
        </nav>
      }
    >
      {introduction}
    </ReadingPage>
  );
}
