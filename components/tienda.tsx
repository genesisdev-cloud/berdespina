"use client";

import { ShoppingBagIcon } from "lucide-react";
import { useCallback, useState, type ReactNode } from "react";

import { Carrito } from "@/components/carrito";
import { Catalogo } from "@/components/catalogo";
import { FichaProducto } from "@/components/ficha-producto";
import { Marca } from "@/components/marca";
import { Portada } from "@/components/portada";
import { Button, buttonVariants } from "@/components/ui/button";
import ClothingRailHero, { type RailGarment } from "@/components/ui/product-rail-gallery";
import { PRODUCTOS, percheroDe, type Producto } from "@/data/productos";
import { ES_MUESTRA } from "@/data/tienda";
import { useCarrito } from "@/lib/carrito";
import { guaranies } from "@/lib/formato";
import { cn } from "@/lib/utils";

const EN_PERCHERO = PRODUCTOS.filter((p) => percheroDe(p));
const PRENDAS: RailGarment[] = EN_PERCHERO.map((p) => {
  const fotos = percheroDe(p);
  const colores = p.colores?.length ?? 0;
  return {
    id: p.id,
    name: p.nombre,
    description: p.descripcion,
    tag: guaranies(p.precio),
    details: [guaranies(p.precio), ...(colores > 1 ? [`${colores} colores`] : []), ...p.detalles],
    image: fotos?.frente,
    backImage: fotos?.espalda,
    sideImage: fotos?.lateral,
  };
});
const ETIQUETAS = { front: "Frente", back: "Espalda", close: "Cerrar", show: "Mostrar" };

export function Tienda({ children }: { children: ReactNode }) {
  const [producto, setProducto] = useState<Producto | null>(null);
  const [fichaAbierta, setFichaAbierta] = useState(false);
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [vista, setVista] = useState<Producto | null>(null);
  const unidades = useCarrito().reduce((suma, l) => suma + l.cantidad, 0);

  const elegir = useCallback((p: Producto) => {
    setProducto(p);
    setFichaAbierta(true);
  }, []);
  // Al abrir una prenda del perchero, el botón de abajo pasa a ofrecer esa prenda.
  const alAbrirPrenda = useCallback((i: number | null) => {
    if (i !== null) setVista(EN_PERCHERO[i] ?? null);
  }, []);

  return (
    <>
      <a href="#contenido" className="sr-only z-50 bg-primary px-4 py-3 text-primary-foreground focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Ir al contenido</a>
      {ES_MUESTRA && <p className="bg-primary px-5 py-2 text-center text-sm text-primary-foreground">Vista previa: las prendas y los precios son de muestra.</p>}

      <header className="sticky top-0 z-40 border-b border-border bg-background px-5 sm:px-8">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4">
          <a href="#contenido" className="flex min-h-11 items-center outline-none focus-visible:ring-2 focus-visible:ring-ring"><Marca className="text-lg sm:text-xl" /></a>
          <nav aria-label="Principal" className="flex items-center gap-2 text-base sm:gap-6">
            <a href="#catalogo" className="hidden min-h-11 items-center outline-none hover:underline hover:underline-offset-8 focus-visible:ring-2 focus-visible:ring-ring sm:flex">Catálogo</a>
            <a href="#visitanos" className="hidden min-h-11 items-center outline-none hover:underline hover:underline-offset-8 focus-visible:ring-2 focus-visible:ring-ring sm:flex">Visitanos</a>
            <Button variant="ghost" aria-haspopup="dialog" aria-label={`Carrito, ${unidades} ${unidades === 1 ? "prenda" : "prendas"}`} onClick={() => setCarritoAbierto(true)} className="-mr-2.5 h-11 cursor-pointer gap-2 text-base">
              <ShoppingBagIcon aria-hidden="true" className="size-5" />
              <span className="min-w-[1ch] tabular-nums">{unidades}</span>
            </Button>
          </nav>
        </div>
      </header>

      <main id="contenido" tabIndex={-1} className="outline-none">
        <Portada />
        <ClothingRailHero
          items={PRENDAS}
          hanger="none"
          autoplay
          heading="Pasá la mano por el perchero"
          caption="Deslizá una percha o abrí una prenda para verla de los dos lados."
          labels={ETIQUETAS}
          onOpenChange={alAbrirPrenda}
          className="perchero"
          action={
            vista ? (
              <Button onClick={() => elegir(vista)} aria-haspopup="dialog" className="h-12 cursor-pointer px-6 text-base">{vista.colores ? "Elegir color y talle" : "Elegir talle"}: {vista.nombre}</Button>
            ) : (
              <a href="#catalogo" className={cn(buttonVariants(), "h-12 px-6 text-base")}>Ver el catálogo</a>
            )
          }
        />
        <Catalogo onElegir={elegir} />
        {children}
      </main>

      <FichaProducto
        producto={producto}
        abierta={fichaAbierta}
        onCerrar={() => setFichaAbierta(false)}
        onAgregado={() => { setFichaAbierta(false); setCarritoAbierto(true); }}
      />
      <Carrito abierto={carritoAbierto} onCambio={setCarritoAbierto} />
    </>
  );
}
