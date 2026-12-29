import journalPhotos from "./journal-photos.json";
import { createElement, Fragment, type ReactNode } from "react";
import { parseFragment, type DefaultTreeAdapterTypes } from "parse5";
import type { ReadingChapter } from "@/components/site/reading-page";

type Node = DefaultTreeAdapterTypes.ChildNode;
const ignored = new Set(["script", "style", "template", "iframe", "noscript"]);
const containers = new Set([
  "div",
  "section",
  "article",
  "main",
  "header",
  "footer",
]);
const textElements = new Set([
  "p",
  "strong",
  "b",
  "em",
  "i",
  "ul",
  "ol",
  "li",
  "blockquote",
  "code",
  "pre",
  "sup",
  "sub",
  "del",
  "figure",
  "figcaption",
]);

function readingImage(node: DefaultTreeAdapterTypes.Element) {
  const src = node.attrs.find((attr) => attr.name === "src")?.value;
  // The original Caboclo illustration is unavailable from the archive (HTTP 403).
  if (
    src ===
    "https://katukina.com/upload/images/ChatGPT%20Image%208%20okt%202025%2C%2013_09_23%281%29.jpg"
  )
    return;
  if (src && Object.hasOwn(journalPhotos, src))
    return journalPhotos[src as keyof typeof journalPhotos];
  if (
    src?.startsWith("https://katukina.com/upload/images/") ||
    src?.startsWith("/images/")
  )
    return src;
}

export function productDescription(html: string) {
  const nodes = Array.from(blocks(parseFragment(html).childNodes));
  return nodes.map((node, index) => {
    if ("tagName" in node && node.tagName === "p") {
      const children = node.childNodes.filter(
        (c) => !("value" in c) || c.value.trim(),
      );
      if (
        children.length === 1 &&
        "tagName" in children[0] &&
        ["b", "strong"].includes(children[0].tagName)
      ) {
        return <h3 key={index}>{headingText(children[0])}</h3>;
      }
    }
    if ("tagName" in node && /^h[1-6]$/.test(node.tagName))
      return createElement(
        node.tagName === "h4" ? "h4" : "h3",
        { key: index },
        headingText(node),
      );
    return renderText(node, index);
  });
}

export function firstReadingImage(html: string) {
  function find(nodes: Node[]): string | undefined {
    for (const node of nodes) {
      if (!("tagName" in node) || ignored.has(node.tagName)) continue;
      const src =
        node.tagName === "img" ? readingImage(node) : find(node.childNodes);
      if (src) return src;
    }
  }
  return find(parseFragment(html).childNodes);
}

function renderText(node: Node, key: number): ReactNode {
  if ("value" in node) return node.value;
  if (!("tagName" in node) || ignored.has(node.tagName)) return null;
  if (node.tagName === "br") return <br key={key} />;
  const children = node.childNodes.map(renderText);
  if (node.tagName === "img") {
    const src = readingImage(node);
    if (!src) return null;
    const alt = node.attrs.find((attr) => attr.name === "alt")?.value ?? "";
    return (
      <img
        key={key}
        src={src}
        alt={alt}
        loading="lazy"
        style={{ maxWidth: "100%", height: "auto" }}
      />
    );
  }
  if (node.tagName === "a") {
    const href = node.attrs.find((attr) => attr.name === "href")?.value;
    if (href && /^(?:https?:\/\/|\/(?![\/\\]))/i.test(href))
      return (
        <a key={key} href={href}>
          {children}
        </a>
      );
  }
  const tag = textElements.has(node.tagName) ? node.tagName : Fragment;
  return createElement(tag, { key }, children);
}

function headingText(node: Node): string {
  if ("value" in node) return node.value;
  if (!("tagName" in node) || ignored.has(node.tagName)) return "";
  return node.tagName === "br"
    ? " "
    : node.childNodes.map(headingText).join("");
}

function* blocks(nodes: Node[]): Generator<Node> {
  for (const node of nodes) {
    if ("tagName" in node && containers.has(node.tagName))
      yield* blocks(node.childNodes);
    else yield node;
  }
}

// Legacy articles without section markup. Match prose so photos can move freely.
const journalSections: Record<string, [string, string][]> = {
  sieve: [
    ["When preparing powders", "Preparing the powder"],
    ["To support this level", "Choosing a mesh size"],
    ["When sieving,", "Sieving technique"],
    ["For more guidance", "Related guides"],
  ],
  "how-to-cut-tabaco": [
    ["Start with a fresh roll", "Cutting the roll"],
    ["Finding the ideal moisture", "Moisture and consistency"],
  ],
  fernandoproject: [
    ["First of all this house", "The house in the forest"],
    ["My motivation to construct", "Fernando’s motivation"],
    ["Autonomy is", "Autonomy for the Katukina"],
  ],
};

function journalBlocks(nodes: Node[], slug: string) {
  const sections = journalSections[slug];
  if (!sections && slug !== "rape") return nodes;
  return nodes.flatMap((node): Node[] => {
    if (!("tagName" in node) || node.tagName !== "p") return [node];
    const [lead, separator, ...body] = node.childNodes;
    // The Rapé article places its headings inside the first paragraph.
    if (
      slug === "rape" &&
      lead && "tagName" in lead && ["b", "strong"].includes(lead.tagName) &&
      separator && "tagName" in separator && separator.tagName === "br" &&
      body.length
    ) {
      return [{ ...lead, tagName: "h2", nodeName: "h2" }, { ...node, childNodes: body }];
    }
    const text = headingText(node).trim();
    const match = sections?.find(([start]) => text.startsWith(start));
    if (!match) return [node];
    return [...parseFragment(`<h2>${match[1]}</h2>`).childNodes, node];
  });
}

const pataxoHeadings = new Set([
  "Cultural and Spiritual Identity",
  "Land and Environmental Stewardship",
  "Use of Medicinal Plants and Sacred Practices",
  "Challenges and Cultural Revival",
  "Conclusion",
]);

// These legacy product links were verified to redirect to the old storefront home.
const unavailableProducts = new Set([
  "1584",
  "1743",
  "1862",
  "1733",
  "1696",
  "1749",
  "1917",
  "1873",
  "1915",
  "1854",
]);

export function readingContent(
  html: string,
  postSlug?: string,
  products?: Map<string, string>,
  cover?: ReactNode,
) {
  const blocksList = Array.from(blocks(parseFragment(html).childNodes));
  const nodes = postSlug ? journalBlocks(blocksList, postSlug) : blocksList;
  if (postSlug) {
    function resolveLinks(nodes: Node[]) {
      for (const node of nodes) {
        if (!("tagName" in node) || ignored.has(node.tagName)) continue;
        const href =
          node.tagName === "a" &&
          node.attrs.find((attr) => attr.name === "href");
        const sku =
          href &&
          /^https:\/\/katukina\.com\/i\/(\d+)\/?$/.exec(href.value)?.[1];
        if (sku && href) {
          const slug = products?.get(sku);
          if (
            slug === "caboclo-daime" &&
            /^Yawanawa Daime$/i.test(headingText(node).trim())
          )
            node.childNodes = [
              {
                nodeName: "#text",
                value: "Caboclo Daime (formerly Yawanawa Daime)",
                parentNode: node,
              },
            ];
          if (slug) href.value = `/products/${encodeURIComponent(slug)}`;
          else if (unavailableProducts.has(sku))
            node.attrs = node.attrs.filter((attr) => attr !== href);
        }
        resolveLinks(node.childNodes);
      }
    }
    resolveLinks(nodes);
  }
  const headings = new Map<Node, { level: number; title: string }>();
  const first = nodes.find((node) => "tagName" in node);
  let subtitle: string | undefined;
  for (const node of nodes) {
    if (!("tagName" in node)) continue;
    if (postSlug && node.tagName === "p") {
      const text = headingText(node).trim();
      const parts = node.childNodes.filter(
        (child) => !("value" in child) || child.value.trim(),
      );
      const bold =
        parts.length === 1 &&
        "tagName" in parts[0] &&
        ["b", "strong"].includes(parts[0].tagName) &&
        parts[0].childNodes.every((child) => "value" in child);
      if (node === first && (bold || postSlug === "pataxo")) subtitle = text;
      else if (
        text &&
        (bold || (postSlug === "pataxo" && pataxoHeadings.has(text)))
      ) {
        headings.set(node, { level: 2, title: text });
      }
      continue;
    }
    if (!/^h[1-6]$/.test(node.tagName)) continue;
    const title = headingText(node).replace(/\s+/g, " ").trim();
    if (title) headings.set(node, { level: Number(node.tagName[1]), title });
  }

  const chapterLevel = Math.min(
    ...Array.from(headings.values(), (h) => h.level),
  );
  const chapters: ReadingChapter[] = [];
  const used = new Set<string>();
  const introduction: ReactNode[] = [];
  let content = introduction;

  const captions = new Set<Node>();
  const figures: ReactNode[] = cover ? [cover] : [];
  const paragraphs: { group: ReactNode[]; after: number }[] = [];
  let editorialSection = true;
  nodes.forEach((node, index) => {
    if ((subtitle && node === first) || captions.has(node)) return;
    if (postSlug && "tagName" in node && node.tagName === "figure") {
      figures.push(
        <Fragment key={`figure-${index}`}>{renderText(node, index)}</Fragment>,
      );
      return;
    }
    if (postSlug && "tagName" in node && node.tagName === "p") {
      const photos = node.childNodes.filter(
        (child) =>
          "tagName" in child && child.tagName === "img" && readingImage(child),
      );
      if (photos.length) {
        const rest = node.childNodes.filter((child) => !photos.includes(child));
        const next = nodes.slice(index + 1).find((child) => "tagName" in child);
        let caption: ReactNode;
        const accompanyingText = rest.map(headingText).join("").trim();
        const firstPhoto = node.childNodes.indexOf(photos[0]);
        const beforePhoto = node.childNodes.slice(0, firstPhoto);
        if (
          beforePhoto.some((child) => headingText(child).trim()) &&
          !/^(?:Fig\.|Image:|Copyright:)/i.test(accompanyingText)
        ) {
          // Keep prose that introduces a photograph in its original chapter.
          content.push(
            <p key={`text-${index}`}>{beforePhoto.map(renderText)}</p>,
          );
          const following = node.childNodes
            .slice(firstPhoto + 1)
            .filter((child) => !photos.includes(child));
          content.push(
            <figure key={index}>
              {photos.map(renderText)}
              {following.some((child) => headingText(child).trim()) && (
                <figcaption>{following.map(renderText)}</figcaption>
              )}
            </figure>,
          );
          return;
        }
        if (accompanyingText) caption = rest.map(renderText);
        else if (
          next &&
          "tagName" in next &&
          next.tagName === "p" &&
          /^(?:Fig\.|Image:|Kuntanawa gathering$)|Copyright:/i.test(
            headingText(next).trim(),
          )
        ) {
          captions.add(next);
          caption = next.childNodes.map(renderText);
        }
        figures.push(
          <figure key={`photo-${index}`}>
            {photos.map(renderText)}
            {caption && <figcaption>{caption}</figcaption>}
          </figure>,
        );
        return;
      }
    }
    const heading = headings.get(node);
    if (!heading) {
      content.push(renderText(node, index));
      if (
        postSlug &&
        editorialSection &&
        "tagName" in node &&
        node.tagName === "p" &&
        headingText(node).trim()
      ) {
        paragraphs.push({ group: content, after: content.length });
      }
      return;
    }
    if (heading.level > chapterLevel) {
      content.push(
        createElement(
          `h${Math.min(6, 2 + heading.level - chapterLevel)}`,
          { key: index },
          heading.title,
        ),
      );
      return;
    }
    const slug = heading.title
      .toLowerCase()
      .normalize("NFKD")
      .replace(/\p{M}/gu, "")
      .replace(/[^\p{L}\p{N}]+/gu, "-")
      .replace(/^-|-$/g, "");
    const base = `chapter-${slug || chapters.length + 1}`;
    let id = base;
    for (let suffix = 2; used.has(id); suffix++) id = `${base}-${suffix}`;
    used.add(id);
    content = [];
    editorialSection = !/disclaimer|copyright|references|bibliography/i.test(
      heading.title,
    );
    chapters.push({ id, title: heading.title, content });
  });
  // Space unanchored photos through the prose, leaving text after the last one.
  const rusticaWarning = postSlug === "rustica"
    ? chapters.find(({ id }) => id === "chapter-warnings-and-considerations")
    : undefined;
  for (let i = figures.length - 1; i >= 0; i--) {
    if (rusticaWarning && figures[i] === cover) {
      rusticaWarning.before = [cover];
      continue;
    }
    const position = Math.max(
      0,
      Math.round(((i + 1) * paragraphs.length) / (figures.length + 1)) - 1,
    );
    const target = paragraphs[position];
    if (target) target.group.splice(target.after, 0, figures[i]);
    else introduction.unshift(figures[i]);
  }
  return { introduction, chapters, subtitle };
}
