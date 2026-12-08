import { JournalNavigation } from "@/app/journal/journal-navigation";
import { notFound } from "next/navigation";
import { wordpressGet } from "@/lib/wordpress/client";
import { getEditorial } from "@/lib/wordpress/content";
import { plainText } from "@/lib/wordpress/text";
import Link from "next/link";
import { readingContent } from "@/lib/wordpress/reading-content";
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
  const title = plainText(article.title.rendered);
  const skus = type === "posts" ? [...new Set(Array.from(
    article.content.rendered.matchAll(/https:\/\/katukina\.com\/i\/(\d+)\/?["']/g),
    match => match[1],
  ))] : [];
  const products = new Map<string, string>();
  for (let offset = 0; offset < skus.length; offset += 100) {
    const { data } = await wordpressGet<{ sku: string; slug: string }[]>("/wp-json/wc/store/v1/products", {
      sku: skus.slice(offset, offset + 100).join(","), per_page: 100,
    }).catch(() => ({ data: [] }));
    for (const product of data) products.set(product.sku, product.slug);
  }
  const { introduction, chapters, subtitle } = readingContent(article.content.rendered, type === "posts" ? slug : undefined, products);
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
