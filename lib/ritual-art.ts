import { publicImageUrl } from "./public-image";

export async function getRitualArt() {
  const folder = "/images/home/ritual-banner";
  const resolve = async (size: string) =>
    (await publicImageUrl(`${folder}/ritual-${size}.webp`)) ??
    publicImageUrl(`${folder}/ritual-incense-${size}.webp`);
  const [desktop, mobile] = await Promise.all([resolve("desktop"), resolve("mobile")]);
  return { desktop, mobile };
}
