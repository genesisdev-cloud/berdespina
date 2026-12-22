export const CATEGORIAS = ["Remeras", "Camisas", "Tejidos", "Buzos"] as const;
export type Categoria = (typeof CATEGORIAS)[number];

export interface FotosPerchero {
  frente: string;
  espalda?: string;
  lateral?: string;
}

export interface Color {
  id: string;
  nombre: string;
  /** Fondo CSS de la muestra redonda: un color o un degradado (por ejemplo, las rayas). */
  muestra: string;
  /** Talles agotados solo en este color. */
  agotados?: string[];
  fotos?: string[];
  perchero?: FotosPerchero;
}

export interface Producto {
  id: string;
  nombre: string;
  /** En guaraníes, sin puntos. */
  precio: number;
  categoria: Categoria;
  talles: string[];
  /** Talles que se muestran tachados y no se pueden pedir. */
  agotados?: string[];
  descripcion: string;
  detalles: string[];
  /** Fotos comunes (con modelo o ambiente) para el catálogo. La primera es la portada. */
  fotos?: string[];
  /**
   * Fotos para el perchero: prenda sola, sin fondo, en un lienzo vertical de 200 × 310
   * (idealmente 800 × 1240). Las tres deben compartir lienzo y escala, y mostrar la
   * percha con el gancho arriba. Sin este dato la prenda aparece solo en el catálogo.
   */
  perchero?: FotosPerchero;
  /**
   * Si la prenda viene en varios colores, cada uno lleva sus fotos (y, si va al perchero,
   * sus fotos de perchero). En el perchero se cuelga el primer color.
   */
  colores?: Color[];
}

const muestra = (ruta: string) => `/muestra/${ruta}.webp`;

/**
 * PRENDAS Y PRECIOS DE MUESTRA. Reemplazar por los reales.
 * Las fotos propias van en /public/productos y se escriben como "/productos/archivo.webp".
 */
export const PRODUCTOS: Producto[] = [
  {
    id: "remera-hueso",
    nombre: "Remera hueso",
    precio: 95000,
    categoria: "Remeras",
    talles: ["P", "M", "G", "GG"],
    descripcion: "Remera de algodón grueso en tono hueso, con cuello redondo.",
    detalles: ["Algodón", "Corte recto"],
    perchero: {
      frente: muestra("14/1485bf44725b18fcdba71bfae54d67d648ab3bff4b24215a042c0cc4c895a2e6"),
      espalda: muestra("69/69937e656430ae33d950303e0d53051273e5b02189750ef1e7429ec4bbf95e20"),
      lateral: muestra("83/838468c32f16b4acba62e4601276737411156052444712ff2534fefe994a7bed"),
    },
  },
  {
    id: "camisa-celeste",
    nombre: "Camisa oxford celeste",
    precio: 165000,
    categoria: "Camisas",
    talles: ["P", "M", "G"],
    descripcion: "Camisa oxford celeste claro, con cuello abotonado y bolsillo.",
    detalles: ["Algodón oxford", "Bolsillo al pecho"],
    perchero: {
      frente: muestra("47/470a7723cef068f81e8a4c09d1ab3f8630c61b734c2168b10f3858e45efbf31f"),
      espalda: muestra("9b/9be14e5dce879756775677e2d82dadc2ad9a1690b7df2f82de360cb3600d0ee5"),
      lateral: muestra("59/5984d5ca60fd1aeee7e688ec33c2219a1c537fcde90d2accab813c13985f8632"),
    },
  },
  {
    id: "cardigan-oliva",
    nombre: "Cárdigan oliva",
    precio: 245000,
    categoria: "Tejidos",
    talles: ["P", "M", "G"],
    agotados: ["P"],
    descripcion: "Cárdigan de punto grueso con botones de madera y escote en V.",
    detalles: ["Punto grueso", "Botones de madera"],
    perchero: {
      frente: muestra("58/581b13c5ca241c653dc94d2c8048c92a60f022cfbaaf153261076d3a6655827e"),
      espalda: muestra("d9/d9178d906d37268565cf10af3431aee543aacfc73610f7fa7b0fa4758c498cb3"),
      lateral: muestra("de/dee1c529600e0460413f1a9b07a29bedb7ea7dc96181fce5d9d6501231e6e45d"),
    },
  },
  {
    id: "buzo-lila",
    nombre: "Buzo lila",
    precio: 185000,
    categoria: "Buzos",
    talles: ["P", "M", "G", "GG"],
    descripcion: "Buzo de frisa lila, con cuello redondo y puños acanalados.",
    detalles: ["Frisa", "Puños acanalados"],
    perchero: {
      frente: muestra("8e/8e38660e2add9637c27846d9b8d620f2abb228a5a153ccfd7b1c808b6845e1f8"),
      espalda: muestra("b9/b9214a6e009ce4b3044595a51ea010c299135bab5b26775c43d7175c86e77898"),
      lateral: muestra("59/591872e42b483c43c1cd08a3ac4d7d40c0b5fa2bc585a36096faded2e696e84e"),
    },
  },
  {
    id: "polo-rayado",
    nombre: "Polo rayado manga larga",
    precio: 145000,
    categoria: "Remeras",
    talles: ["P", "M", "G"],
    descripcion: "Polo de manga larga a rayas, con cuello y puños de punto.",
    detalles: ["Manga larga", "Cuello polo"],
    colores: [
      {
        id: "bordo-celeste",
        nombre: "Bordó y celeste",
        muestra: "repeating-linear-gradient(180deg, #48161d 0 5px, #96b6cd 5px 7px, #f2e2d2 7px 9px)",
        perchero: { frente: "/productos/polo-rayado-bordo-celeste.webp" },
      },
      {
        id: "crema-caramelo",
        nombre: "Crema y caramelo",
        muestra: "repeating-linear-gradient(180deg, #f3e9d9 0 4px, #9a5f25 4px 6px, #f3e9d9 6px 7px, #2a160d 7px 9px)",
        perchero: { frente: "/productos/polo-rayado-crema-caramelo.webp" },
      },
      {
        id: "crema-verde",
        nombre: "Crema y verde",
        muestra: "repeating-linear-gradient(180deg, #eae3d4 0 4px, #1d4532 4px 6px, #eae3d4 6px 7px, #141c2b 7px 9px)",
        perchero: { frente: "/productos/polo-rayado-crema-verde.webp" },
      },
    ],
  },
  {
    id: "henley-ladrillo",
    nombre: "Remera henley ladrillo",
    precio: 120000,
    categoria: "Remeras",
    talles: ["P", "M", "G"],
    descripcion: "Remera de manga larga color ladrillo, con tres botones al cuello.",
    detalles: ["Manga larga", "Tres botones"],
    perchero: {
      frente: muestra("84/84aa4b0e21ed11fcbc083647a607b94ee3a6c21cb66c114cfb1dad0792c15499"),
      espalda: muestra("01/01c299df56a29afca8dad4a64858bd506667338bfbd0435118e6c3698c7881b3"),
      lateral: muestra("9c/9ca38eeb156aae7d199d3c1ffb7947e395f77d1f094eea006c1b5fbb22352b4e"),
    },
  },
  {
    id: "marinera",
    nombre: "Marinera a rayas",
    precio: 125000,
    categoria: "Remeras",
    talles: ["P", "M", "G", "GG"],
    descripcion: "Remera marinera de manga larga, a rayas y con cuello bote.",
    detalles: ["Manga larga", "Cuello bote"],
    perchero: {
      frente: muestra("09/096002a95aba7de9c197de4cb5c78cbbe17c1677b19c547cc20c6dbef47a899c"),
      espalda: muestra("74/74408a7dbb4f4fc6761ebb8d6ed93187248cddf75e1c2e70d38d04dfdd328776"),
      lateral: muestra("ed/eda3afca537071a80d7d82b3f0d1055b56f1f3263c20772224bae6660bf4072c"),
    },
  },
  {
    id: "canguro-gris",
    nombre: "Canguro gris",
    precio: 215000,
    categoria: "Buzos",
    talles: ["M", "G", "GG"],
    descripcion: "Canguro gris jaspeado con capucha y bolsillo delantero.",
    detalles: ["Frisa", "Con capucha"],
    perchero: {
      frente: muestra("51/51750ba098dd622df46695bca781b3f0ec336a36b93b070e638cc04455def6d6"),
      espalda: muestra("e7/e75c4ac8fb7f14caae756338a31f81f1437bb312b78e0d7d906e9f956e7968fa"),
      lateral: muestra("a2/a2eb2463d52146c341ede6bb9f6067e917a23eb29b7b1d1d4c40ac084a01c7ce"),
    },
  },
];

const POR_ID = new Map(PRODUCTOS.map((p) => [p.id, p]));
export const buscarProducto = (id: string) => POR_ID.get(id);

export const colorDe = (p: Producto, id?: string) => p.colores?.find((c) => c.id === id) ?? p.colores?.[0];

/** Fotos de perchero de la prenda: las propias o las de su primer color. */
export const percheroDe = (p: Producto) => p.perchero ?? p.colores?.[0]?.perchero;

/** Imágenes para el catálogo y la ficha, del color elegido; `recorte` indica que no tienen fondo. */
export function imagenesDe(p: Producto, colorId?: string): { src: string; recorte: boolean }[] {
  const fuente = colorDe(p, colorId) ?? p;
  if (fuente.fotos?.length) return fuente.fotos.map((src) => ({ src, recorte: false }));
  return [fuente.perchero?.frente, fuente.perchero?.espalda]
    .filter((src): src is string => Boolean(src))
    .map((src) => ({ src, recorte: true }));
}

export const hayTalle = (p: Producto, talle: string, colorId?: string) =>
  p.talles.includes(talle) && !p.agotados?.includes(talle) && !colorDe(p, colorId)?.agotados?.includes(talle);

/** Un color válido para la prenda: el pedido, o ninguno si la prenda no tiene colores. */
export const colorValido = (p: Producto, colorId?: string) =>
  p.colores ? p.colores.some((c) => c.id === colorId) : colorId === undefined;
