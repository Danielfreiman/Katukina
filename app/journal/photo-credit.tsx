import styles from "./photo-credit.module.css";

export const fulniPhoto = "/images/home/journal/fulni-o-materia.webp";

export const shanenawaPhoto = "/images/home/journal/shanenawa-materia.webp";

function JournalPhotoCredit({ photo }: { photo: string }) {
  if (photo === "/images/home/journal/kulina-materia.webp") return <small>
    Kulina people at the Rio Gregório Indigenous Post, 1928.<br />
    Photo: <a href="https://img.socioambiental.org/d/216837-1/kulina_6.jpg">Museu do Índio collection</a>, via <a href="https://pib.socioambiental.org/pt/Povo:Kulina">Instituto Socioambiental</a>.
  </small>;
  if (photo === "/images/home/journal/matses-materia.webp") return <small>
    Matsés people read <i>Povos Indígenas no Brasil</i> in the village of Lameirão, in the Vale do Javari Indigenous Territory, Amazonas, Brazil.<br />
    Image source: <a href="https://img.socioambiental.org/d/293060-3/matse_4.jpg">Instituto Socioambiental</a>.
  </small>;
  if (photo === "/images/home/journal/pataxo-materia.webp") return <small>
    Two Pataxó people in traditional attire take part in the Abril Indígena demonstration on the Esplanada dos Ministérios in Brasília, 4 April 2006.<br />
    <a href="https://commons.wikimedia.org/wiki/File:Two_Pataxo_indians_(Bras%C3%ADlia,_04_April_2006).jpeg">Valter Campanato/ABr</a>,{" "}
    <a href="https://creativecommons.org/licenses/by/3.0/br/deed.en">CC BY 3.0 BR</a>, via Wikimedia Commons.
  </small>;
  if (photo === "/images/home/journal/puyanawa-materia.webp") return <small>
    Puyanawa children in Aldeia Barão, 18 February 2016. The photographer shared this image to highlight the Puyanawa people’s efforts to revive their culture after years of enslavement.<br />
    <a href="https://commons.wikimedia.org/wiki/File:Crian%C3%A7as_Puyanawa.jpg">Jósimo da Costa Constant</a>,{" "}
    <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, via Wikimedia Commons.
  </small>;
  if (photo === shanenawaPhoto) return <small>
    Indigenous Women’s March in Brasília, Federal District, Brazil, on 14 September 2019. © Douglas Freitas.<br />
    <a href="https://commons.wikimedia.org/wiki/File:MarchaDasMulheresIndigenas_MarchaDasMulheresIndigenas_Marcha_das_Mulheres_Ind%C3%ADgenas_-_14_09_2019_-_Bras%C3%ADlia_(DF)_%C2%A9_Douglas_Freitas_@alassderivas_(48554373861).jpg">Apib Comunicação</a>,{" "}
    <a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a>, via Wikimedia Commons.
  </small>;
  if (photo !== fulniPhoto) return null;
  return <small>
    <a href="https://commons.wikimedia.org/wiki/File:Grupo_Wal%C3%AA_Fulni-%C3%B4_far%C3%A1_parte_da_programa%C3%A7%C3%A3o_de_anivers%C3%A1rio_de_Bras%C3%ADlia_(16964022527).jpg">Agência Brasília from Brasília, Brasil</a>,{" "}
    <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>, via Wikimedia Commons.
  </small>;
}

export function PhotoCreditControl({ photo }: { photo: string }) {
  const credit = JournalPhotoCredit({ photo });
  if (!credit) return null;
  return <details className={styles.credit}><summary>Photo credit</summary><div>{credit}</div></details>;
}

export function PhotoCaption({ photo }: { photo: string }) {
  const credit = JournalPhotoCredit({ photo });
  return credit && <figcaption>{credit}</figcaption>;
}
