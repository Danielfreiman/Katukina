import { journalTitle } from "@/lib/wordpress/journal-copy";
import { archiveStories } from "@/app/journal/archive";
import { sharedJournalPhoto } from "@/app/journal/shared-photo";
import { alfavacaPhoto, amburanaPhoto, blueLotusPhoto, bobinsanaPhoto, dragonsBloodPhoto, empathPhoto, fulniPhoto, mumijoPhoto, paloSantoPhoto, PhotoCaption, sapotaPhoto, sweetgrassPhoto, tonkaPhoto, tsunuPhoto } from "@/app/journal/photo-credit";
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
      <img
        src={cover}
        alt={
          cover === "/images/home/journal/jagube-materia.webp" ? "Thick, woody stems of the jagube vine twisting around one another" :
          cover === "/images/home/journal/kulina-murici-materia.webp" ? "Broad green murici leaves along a reddish branch" :
          cover === "/images/home/journal/mulateiro-materia.webp" ? "Looking up the smooth, pale trunk of a mulateiro tree into the leafy canopy" :
          cover === "/images/home/journal/murici-materia.webp" ? "A cluster of small yellow murici flowers among broad green leaves" :
          cover === "/images/home/journal/oak-materia.webp" ? "Low, twisting oak branches stretching over a grassy clearing" :
          cover === "/images/home/journal/parika-materia.webp" ? "Branches of Sterculia striata with broad leaves and red fruit against a blue sky" :
          cover === "/images/home/journal/pau-pereira-materia.webp" ? "Looking up a sunlit pau-pereira trunk into the green canopy" :
          cover === "/images/home/journal/samauma-materia.webp" ? "Aerial view of a tree with a coral-pink crown surrounded by dense green vegetation" :
          cover === "/images/home/journal/chilcuague-materia.webp" ? "Two yellow chilcuague flowers on a bundle of roots surrounded by green leaves" :
          cover === sapotaPhoto ? "Round brown fruits growing among glossy green leaves" :
          cover === tsunuPhoto ? "A branching pau-pereira tree surrounded by tall palms" :
          cover === paloSantoPhoto ? "Pale, branching trunks of a palo santo tree beside tall cacti" :
          cover === mumijoPhoto ? "Dark, glossy shilajit deposits in a rock crevice at Mohave Lava Tube" :
          cover === dragonsBloodPhoto ? "Drops of red sap along a cut in the bark of Croton lechleri" :
          cover === blueLotusPhoto ? "Blue lotus (Nymphaea caerulea) at the National Botanical Garden of Bangladesh" :
          cover === sweetgrassPhoto ? "Sweetgrass (Hierochloe odorata) at the United States National Arboretum" :
          cover === alfavacaPhoto ? "Potted sweet basil plants (Ocimum basilicum)" :
          cover === bobinsanaPhoto ? "Flowers and leaves of bobinsana (Calliandra angustifolia)" :
          cover === empathPhoto ? "A person wearing beaded bracelets mixing fine powder by hand in a large bowl" :
          cover === amburanaPhoto ? "Amburana cearensis tree in Argentina" :
          cover === tonkaPhoto ? "Close-up of tonka beans (Dipteryx odorata)" :
          cover === fulniPhoto ? "Grupo Walê Fulni-ô" : ""
        }
      />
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
