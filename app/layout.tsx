import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Jost, Montserrat } from "next/font/google";
import type { ReactNode } from "react";

import "./globals.css";

const jost = Jost({ variable: "--fuente-texto", subsets: ["latin"] });
const bodoni = Bodoni_Moda({ variable: "--fuente-titulos", subsets: ["latin"] });
// Solo para el logotipo; "cyrillic" trae la letra Э de las E del logo.
const montserrat = Montserrat({ variable: "--fuente-logo", weight: "300", subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "Berdespina | Tienda de ropa",
  description: "Mirá las prendas de Berdespina, elegí tu talle y hacé tu pedido por WhatsApp.",
};

export const viewport: Viewport = { themeColor: "#f5ece3" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-PY" className={`${jost.variable} ${bodoni.variable} ${montserrat.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
