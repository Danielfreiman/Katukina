import Link from "next/link";
import { photoCaptionContent } from "./photo-credit";
import { ArrowRight } from "lucide-react";
import styles from "./photo-credit.module.css";

const products: Record<string, { href: string; label: string }[]> = {
  "affirmation": [
    { href: "/collections/mapacho", label: "All Mapacho" },
  ],
  "alfavaca-da-mata": [
    { href: "/products/rape/kuntanawa-alfavaca", label: "Kuntanawa Alfavaca Rapé" },
  ],
  "bashawa-niure": [
    { href: "/products/ashes/ashes-bashawa-niure", label: "Bashawa Niure Ashes" },
  ],
  "blue-lotus": [
    { href: "/products/herbal-teas/blue-lotus-whole-flowers", label: "Blue Lotus Flowers" },
  ],
  "bobinsana": [
    { href: "/products/rape/katukina-bobinsana", label: "Katukina Bobinsana Rapé" },
  ],
  "cacao": [
    { href: "/products/ashes/ashes-cacao", label: "Cacao Ashes" },
    { href: "/products/rape/kaxinawa-cacau", label: "Kaxinawa Cacau Rapé" },
  ],
  "canela": [
    { href: "/products/ashes/ashes-canela-do-velho", label: "Canela do Velho Ashes" },
    { href: "/products/rape/kaxinawa-canela-de-velho", label: "Kaxinawa Canela de Velho Rapé" },
  ],
  "caneleiro": [
    { href: "/products/rape/shanenawa-caneleiro", label: "Shanenawa Caneleiro Rapé" },
    { href: "/products/rape/kaxinawa-caneleiro", label: "Kaxinawa Caneleiro Rapé" },
  ],
  "chilcuague": [
    { href: "/products/aromatics/chilcuague-root", label: "Chilcuague Root" },
  ],
  "cumaru": [
    { href: "/products/ashes/ashes-cumaru", label: "Cumaru Ashes" },
    { href: "/products/rape/yawanawa-cumaru", label: "Yawanawa Cumaru Rapé" },
  ],
  "dragonsblood": [
    { href: "/products/kambo/dragons-blood-latex", label: "Dragon’s Blood Latex" },
  ],
  "empath": [
    { href: "/products/rape/kuntanawa-flor-de-jarina", label: "Kuntanawa Flor de Jarina Rapé" },
  ],
  "flor-de-jarina": [
    { href: "/products/rape/kuntanawa-flor-de-jarina", label: "Kuntanawa Flor de Jarina Rapé" },
  ],
  "jabra-udu": [
    { href: "/products/ashes/ashes-jabra-udu", label: "Jabra Udu Ashes" },
  ],
  "jagube": [
    { href: "/products/ashes/ashes-jagube", label: "Jagube Ashes" },
  ],
  "kulina-murici": [
    { href: "/products/ashes/ashes-kulina-murici", label: "Kulina Murici Ashes" },
  ],
  "mulateiro": [
    { href: "/products/ashes/ashes-mulateiro", label: "Mulateiro Ashes" },
    { href: "/products/rape/yawanawa-mulateiro", label: "Yawanawa Mulateiro Rapé" },
  ],
  "mumijo": [
    { href: "/products/life-tonics/life-tonics-mumijo", label: "Mumijo" },
  ],
  "murici": [
    { href: "/products/ashes/ashes-murici", label: "Murici Ashes" },
    { href: "/products/rape/shawadawa-murici", label: "Shawadawa Murici Rapé" },
  ],
  "oak": [
    { href: "/products/ashes/ashes-oak", label: "Oak Ashes" },
  ],
  "palosanto": [
    { href: "/products/incense-herbs/palo-santo-sticks", label: "Palo Santo Sticks" },
  ],
  "parika": [
    { href: "/products/ashes/ashes-parika", label: "Parika Ashes" },
    { href: "/products/rape/yawanawa-parika", label: "Yawanawa Parika Rapé" },
  ],
  "pau-pereira": [
    { href: "/products/ashes/ashes-pau-pereira", label: "Pau Pereira Ashes" },
    { href: "/products/rape/yawanawa-pau-pereira", label: "Yawanawa Pau Pereira Rapé" },
  ],
  "perique": [
    { href: "/products/tabaco-powders/perique-powder", label: "Perique Powder" },
  ],
  "rustica": [
    { href: "/products/tabaco-powders/rustica-powder", label: "Rustica Powder" },
  ],
  "samauma": [
    { href: "/products/ashes/ashes-samauma", label: "Samauma Ashes" },
    { href: "/products/rape/kuntanawa-samauma", label: "Kuntanawa Samauma Rapé" },
  ],
  "sapota": [
    { href: "/products/ashes/ashes-sapota", label: "Sapota Ashes" },
  ],
  "how-to-cut-tabaco": [
    { href: "/products/raw-tabaco/", label: "Tobacco Rolls" },
  ],
  "clearing": [
    { href: "/products/rape/kuntanawa-flor-de-jarina", label: "Kuntanawa Flor de Jarina Rapé" },
  ],
  "focus": [
    { href: "/products/rape/", label: "Rapé" },
  ],
  "mind-liberation": [
    { href: "/products/rape/", label: "Rapé" },
  ],
  "habit": [
    { href: "/products/raw-tabaco/raw-moi", label: "Raw Moi" },
  ],
  "safety": [
    { href: "/products/rape/", label: "All Rapé" },
  ],
  "sieve": [
    { href: "/products/tools/metal-sieve", label: "Metal Sieve" },
  ],
  "sweetgrass": [
    { href: "/products/giftshop/sweetgrass-braid", label: "Sweetgrass Braid" },
  ],
  "tabacojuice": [
    { href: "/collections/mapacho-juices", label: "Mapacho Juices" },
  ],
  "tonka": [
    { href: "/products/rape/yawanawa-tonka", label: "Yawanawa Tonka Rapé" },
    { href: "/products/aromatics/tonka-beans", label: "Tonka Beans" },
  ],
  "trauma": [
    { href: "/products/rape/katukina-cumaru", label: "Katukina Cumaru Rapé" },
    { href: "/products/rape/", label: "All Rapé" },
  ],
  "tsunu": [
    { href: "/products/ashes/ashes-tsunu", label: "Tsunu Ashes" },
    { href: "/products/rape/yawanawa-tsunu", label: "Yawanawa Tsunu Rapé" },
  ],
};

export function PhotoCaption({ slug, photo }: { slug: string; photo: string }) {
  const credit = photoCaptionContent(photo);
  const links = products[slug];
  if (!links?.length) return credit && <figcaption>{credit}</figcaption>;
  return (
    <figcaption className={styles.caption}>
      {credit && <span>{credit}</span>}
      <span className={styles.products}>
        {links.map(({ href, label }) => (
          <Link key={href} href={href} className={styles.shop}>
            Shop {label}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        ))}
      </span>
    </figcaption>
  );
}
