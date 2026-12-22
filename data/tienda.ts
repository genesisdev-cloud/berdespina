/** Datos de la tienda, tomados del perfil de Instagram @berdespina. */
export const TIENDA = {
  nombre: "Berdespina",
  whatsapp: "595982501395",
  telefono: "0982 501 395",
  direccion: "Trifón Benítez Vera 699, esquina Sucre",
  instagram: "https://www.instagram.com/berdespina",
  horario: [
    { dias: "Lunes a viernes", horas: "9 a 20 h" },
    { dias: "Sábados", horas: "9 a 19 h" },
  ],
} as const;

/** Muestra el aviso "prendas y precios de muestra". Pasar a `false` al cargar los productos reales. */
export const ES_MUESTRA = true;
