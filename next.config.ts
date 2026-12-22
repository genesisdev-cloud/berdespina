import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Solo para las fotos de muestra; quitar al cargar las propias. Las sombras del
  // perchero usan máscaras CSS, que exigen que las fotos salgan del mismo dominio.
  async rewrites() {
    return [{ source: "/muestra/:ruta*", destination: "https://cdn.21st.dev/assets/mirror/:ruta*" }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
