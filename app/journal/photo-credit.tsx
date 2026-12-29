import styles from "./photo-credit.module.css";

export const fulniPhoto = "/images/home/journal/fulni-o-materia.webp";

export const shanenawaPhoto = "/images/home/journal/shanenawa-materia.webp";
export const tonkaPhoto = "/images/home/journal/tonka-materia.webp";
export const amburanaPhoto = "/images/home/journal/amburana-materia.webp";
export const empathPhoto = "/images/home/journal/empath-materia.webp";
export const bobinsanaPhoto = "/images/home/journal/bobinsana-materia.webp";
export const alfavacaPhoto = "/images/home/journal/alfavaca-da-mata-materia.webp";
export const sweetgrassPhoto = "/images/home/journal/sweetgrass-materia.webp";
export const blueLotusPhoto = "/images/home/journal/blue-lotus-materia.webp";
export const dragonsBloodPhoto = "/images/home/journal/dragonsblood-materia.webp";
export const mumijoPhoto = "/images/home/journal/mumijo-materia.webp";
export const paloSantoPhoto = "/images/home/journal/palosanto-materia.webp";
export const tsunuPhoto = "/images/home/journal/tsunu-materia.webp";
export const sapotaPhoto = "/images/home/journal/sapota-materia.webp";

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

export function photoCaptionContent(photo: string) {
  if (photo === "/images/home/journal/safety-materia.webp") {
    return <>Rudson and Xiti Nukini during a rapé application in a Nukini village.</>;
  }
  if (photo === "/images/home/journal/how-to-cut-tabaco-materia.webp") {
    return <>Three forms of rolled tobacco: long rolls, shorter sections and thick round slices.</>;
  }
  if (photo === "/images/home/journal/sieve-materia.webp") {
    return (
      <>
        Jesse preparing rapé. An Amazonian Caboclo, Jesse is a renowned rapé maker and the creator of Paricá rapé.
      </>
    );
  }
  if (photo === "/images/home/journal/perique-materia.webp") return (
    <>
      <small>
        <a href="https://commons.wikimedia.org/wiki/File:Perique_Tabaco_en_barricas.jpg">Perique Tabaco en barricas</a> by TomaInfo, via Wikimedia Commons.{" "}
        Cropped, resized and converted to WebP. Original and web version licensed under{" "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.
      </small>
    </>
  );
  if (photo === "/images/home/journal/bashawa-niure-materia.webp") return (
    <>
      <small>
        <a href="https://commons.wikimedia.org/wiki/File:Calophyllum_brasiliense_DSC_0221.jpg">Guanandi (<i>Calophyllum brasiliense</i>)</a>.{" "}
        Photo by Jóse Ribeiro (Mauroguanandi), via Wikimedia Commons. Public domain.
      </small>
    </>
  );
  if (photo === "/images/home/journal/cacao-materia.webp") return (
    <>
      <small>
        <a href="https://commons.wikimedia.org/wiki/File:Theobroma_cacao_Fruits_1.jpg"><i>Theobroma cacao</i> Fruits 1</a> by Hiobson, via Wikimedia Commons.{" "}
        Cropped, resized and converted to WebP. Original and web version licensed under{" "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.
      </small>
    </>
  );
  if (photo === "/images/home/journal/canela-materia.webp") return (
    <>
      <small>
        <a href="https://commons.wikimedia.org/wiki/File:Miconia_albicans_-_Flickr_-_Tarciso_Le%C3%A3o_(5).jpg"><i>Miconia albicans</i></a> by{" "}
        <a href="https://www.flickr.com/photos/43541109@N02/6897714963/">Tarciso Leão</a>, via Wikimedia Commons.{" "}
        <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Cropped, resized and converted to WebP.
      </small>
    </>
  );
  if (photo === "/images/home/journal/caneleiro-materia.webp") return (
    <>
      <small>
        <a href="https://commons.wikimedia.org/wiki/File:Destaque_da_esp%C3%A9cie_Caneleiro_-_Cenostigma_macrophyllum_Tul.,_em_per%C3%ADodo_de_flora%C3%A7%C3%A3o..jpg">Caneleiro (<i>Cenostigma macrophyllum</i>) in bloom</a> by Izamoi Nam, via Wikimedia Commons.{" "}
        Cropped, resized and converted to WebP. Original and web version licensed under{" "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.
      </small>
    </>
  );
  if (photo === "/images/home/journal/cumaru-materia.webp") return (
    <>
      <small>
        <a href="https://commons.wikimedia.org/wiki/File:Flowering_Tonka_Bean_tree_(Dipteryx_odorata)_-_49829374411.jpg">Flowering Tonka Bean tree (<i>Dipteryx odorata</i>)</a> by{" "}
        <a href="https://www.flickr.com/photos/tgerus/49829374411/">Tatters ✾</a>, via Wikimedia Commons.{" "}
        Resized and converted to WebP. Original and web version licensed under{" "}
        <a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a>.
      </small>
    </>
  );
  if (photo === "/images/home/journal/jabra-udu-materia.webp") {
    return <>Illustrative photo of wood ash used in rapé preparation. The wood shown has not been identified as Jabra Udu.</>;
  }
  if (photo === "/images/home/journal/jagube-materia.webp") return (
    <>
      <small>
        <a href="https://commons.wikimedia.org/wiki/File:Tronco_de_Ayahuasca_(banisteriopsis_caapi).jpg">Tronco de Ayahuasca (<i>Banisteriopsis caapi</i>)</a> by Jaime Torres/Archivo Centro Takiwasi, via Wikimedia Commons.{" "}
        Resized and converted to WebP. Original and web version licensed under{" "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.
      </small>
    </>
  );
  if (photo === "/images/home/journal/kulina-murici-materia.webp") return (
    <>
      <small>
        <a href="https://commons.wikimedia.org/wiki/File:Byrsonima_crassifolia_1c.JPG"><i>Byrsonima crassifolia</i></a> by Consultaplantas, via Wikimedia Commons.{" "}
        Cropped, resized and converted to WebP. Original and web version licensed under{" "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.
      </small>
    </>
  );
  if (photo === "/images/home/journal/mulateiro-materia.webp") return (
    <>
      <small>
        <a href="https://commons.wikimedia.org/wiki/File:Calycophyllum_spruceanum_(pau_mulato).jpg"><i>Calycophyllum spruceanum</i> (pau mulato)</a> by Cecília Pinto-Maglio, via Wikimedia Commons.{" "}
        Adapted for landscape display, resized and converted to WebP. Original and web version licensed under{" "}
        <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.
      </small>
    </>
  );
  if (photo === "/images/home/journal/murici-materia.webp") return (
    <>
      <small>
        <a href="https://commons.wikimedia.org/wiki/File:Byrsonima_crassifolia_1.jpg"><i>Byrsonima crassifolia</i></a> by Franz Xaver, via Wikimedia Commons.{" "}
        Cropped and converted to WebP. Original and web version licensed under{" "}
        <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.
      </small>
    </>
  );
  if (photo === "/images/home/journal/oak-materia.webp") return (
    <>
      <small>
        <a href="https://commons.wikimedia.org/wiki/File:Hondsrug,_De_Strubben-Kniphorstbosch_004.jpg">Hondsrug, De Strubben-Kniphorstbosch 004</a> by Agnes Monkelbaan, via Wikimedia Commons.{" "}
        Cropped, resized and converted to WebP. Original and web version licensed under{" "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.
      </small>
    </>
  );
  if (photo === "/images/home/journal/parika-materia.webp") return (
    <>
      <small>
        <a href="https://commons.wikimedia.org/wiki/File:Sterculia_striata_409506933.jpg"><i>Sterculia striata</i></a> by{" "}
        <a href="https://www.inaturalist.org/photos/409506933">Thomaz Ricardo Favreto Sinani</a>, via Wikimedia Commons.{" "}
        <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Resized and converted to WebP.
      </small>
    </>
  );
  if (photo === "/images/home/journal/pau-pereira-materia.webp") return (
    <>
      <small>
        <a href="https://commons.wikimedia.org/wiki/File:Paupereiraquatro.jpg">Pau-pereira</a> by Mauroguanandi, via Wikimedia Commons.{" "}
        Original photograph in the public domain. Image enhanced with ChatGPT.
      </small>
    </>
  );
  if (photo === sapotaPhoto) return (
    <>
      <small>
        Illustrative photo: <a href="https://commons.wikimedia.org/wiki/File:Sapota_round.jpg">Sapota round</a> by Microrao, via Wikimedia Commons.{" "}
        Cropped, resized and converted to WebP. Original and web version licensed under{" "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.
      </small>
    </>
  );
  if (photo === tsunuPhoto) return (
    <>
      <small>
        Pau-pereira (<i>Platycyamus regnellii</i>) at the São Paulo Botanical Garden, Brazil.{" "}
        <a href="https://commons.wikimedia.org/wiki/File:PauPereirabotanico.jpg">Photo by Mauroguanandi</a>, 2008, via Wikimedia Commons. Public domain.
      </small>
    </>
  );
  if (photo === paloSantoPhoto) return (
    <>
      <small>
        <a href="https://commons.wikimedia.org/wiki/File:Bursera_graveolens.jpg"><i>Bursera graveolens</i></a> by Haplochromis, via Wikimedia Commons.{" "}
        Enhanced with ChatGPT, reformatted for landscape display and converted to WebP. Original and adapted image licensed under{" "}
        <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.
      </small>
    </>
  );
  if (photo === mumijoPhoto) return (
    <>
      <small>
        <a href="https://commons.wikimedia.org/wiki/File:Shilajit,_Mohave_Lava_Tube,_2018.04.01_(35).jpg">Shilajit, Mohave Lava Tube, 2018.04.01 (35)</a> by{" "}
        <a href="https://www.flickr.com/photos/vahemart/27694221438/">Vahe Martirosyan</a>, via Wikimedia Commons.{" "}
        Cropped, resized and converted to WebP. Original and web version licensed under{" "}
        <a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a>.
      </small>
    </>
  );
  if (photo === dragonsBloodPhoto) return (
    <>
      <small>
        <a href="https://commons.wikimedia.org/wiki/File:Sangre_de_Grado.jpg">Sangre de Grado</a> (<i>Croton lechleri</i>) by natikka, via Wikimedia Commons.{" "}
        <a href="https://creativecommons.org/licenses/by/2.5/">CC BY 2.5</a>. Enhanced with ChatGPT, resized and converted to WebP.
      </small>
    </>
  );
  if (photo === blueLotusPhoto) return (
    <>
      <small>
        <a href="https://commons.wikimedia.org/wiki/File:Blue-Lotus.jpg">Abdulmominbd</a>,{" "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, via Wikimedia Commons.{" "}
        Cropped, resized and converted to WebP under the same license.
      </small>
    </>
  );
  if (photo === sweetgrassPhoto) return (
    <>
      <small>
        <a href="https://commons.wikimedia.org/wiki/File:Hierochloe_odorata_4zz.jpg"><i>Hierochloe odorata</i> 4zz</a> by David J. Stang, via Wikimedia Commons.{" "}
        Resized and converted to WebP. Original and web version licensed under{" "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.
      </small>
    </>
  );
  if (photo === "/images/home/journal/flor-de-jarina-materia.webp") {
    return <>Cidoca Kuntanawa</>;
  }
  if (photo === alfavacaPhoto) return (
    <>
      <small>
        Illustrative photograph of sweet basil (<i>Ocimum basilicum</i>).{" "}
        <a href="https://commons.wikimedia.org/wiki/File:Basilikos.JPG">Basilikos.JPG</a> by FocalPoint, via Wikimedia Commons.{" "}
        Cropped, resized and converted to WebP. Original and web version licensed under{" "}
        <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.
      </small>
    </>
  );
  if (photo === bobinsanaPhoto) return (
    <>
      <small>
        <a href="https://commons.wikimedia.org/wiki/File:Flores_y_hojas_de_la_Bobinsana_(Calliandra_angustifolia).jpg">
          Flores y hojas de la Bobinsana (<i>Calliandra angustifolia</i>)
        </a> by François Delonnay, Centro Takiwasi, Peru (2007), via Wikimedia Commons.{" "}
        Resized and converted to WebP. Original and web version licensed under{" "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.
      </small>
    </>
  );
  if (photo === amburanaPhoto) return (
    <>
      <small>
        <a href="https://commons.wikimedia.org/wiki/File:Amburana_cearensis.jpg"><i>Amburana cearensis</i></a> in Argentina.
        {" "}Photo by Jorge Vallmitjana, published in <cite>Libro del Árbol</cite>, vol. II (1975), via Wikimedia Commons.
        {" "}Public domain in Argentina. Cropped and converted to WebP.
      </small>
    </>
  );
  if (photo === tonkaPhoto) return (
    <>
      <small>
        <a href="https://commons.wikimedia.org/wiki/File:Tonka_Beans.jpg">Tonka Beans</a> by Fred Benenson (Mecredis), via Wikimedia Commons.
        {" "}Resized and converted to WebP. Original and web version licensed under{" "}
        <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.
      </small>
    </>
  );
  const credit = JournalPhotoCredit({ photo });
  return credit;
}
