"use client";

import Image from "next/image";
import { useState } from "react";

import { CATEGORIAS, PRODUCTOS, imagenesDe, type Categoria, type Producto } from "@/data/productos";
import { guaranies } from "@/lib/formato";
import { cn } from "@/lib/utils";

const PRESENTES = CATEGORIAS.filter((c) => PRODUCTOS.some((p) => p.categoria === c));

export function Catalogo({ onElegir }: { onElegir: (p: Producto) => void }) {
  const [filtro, setFiltro] = useState<Categoria | null>(null);
  const visibles = filtro ? PRODUCTOS.filter((p) => p.categoria === filtro) : PRODUCTOS;

  return (
    <section id="catalogo" aria-labelledby="titulo-catalogo" className="scroll-mt-16 border-t border-border px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="titulo-catalogo" className="font-heading text-4xl tracking-tight sm:text-5xl">Catálogo</h2>
          <div role="group" aria-label="Filtrar por categoría" className="flex flex-wrap gap-x-6">
            {[null, ...PRESENTES].map((c) => (
              <button
                key={c ?? "todo"}
                type="button"
                aria-pressed={filtro === c}
                onClick={() => setFiltro(c)}
                className={cn(
                  "min-h-11 cursor-pointer border-b text-base outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  filtro === c ? "border-brand text-foreground" : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                {c ?? "Todo"}
              </button>
            ))}
          </div>
        </div>
        <p role="status" className="sr-only">{visibles.length} {visibles.length === 1 ? "prenda" : "prendas"}</p>

        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
          {visibles.map((p) => {
            const [portada, segunda] = imagenesDe(p);
            // al pasar el mouse: la espalda, o si no hay, el segundo color
            const reverso = segunda ?? (p.colores?.[1] ? imagenesDe(p, p.colores[1].id)[0] : undefined);
            return (
              <li key={p.id}>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => onElegir(p)}
                  className="group block w-full cursor-pointer text-left outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
                >
                  <span className="relative block aspect-4/5 overflow-hidden bg-secondary">
                    {portada && (
                      <Image
                        src={portada.src}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 45vw"
                        className={cn(
                          "transition-opacity duration-300 motion-reduce:transition-none",
                          portada.recorte ? "object-contain p-[9%]" : "object-cover",
                          reverso && "group-hover:opacity-0",
                        )}
                      />
                    )}
                    {reverso && (
                      <Image
                        src={reverso.src}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 45vw"
                        className={cn(
                          "opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none",
                          reverso.recorte ? "object-contain p-[9%]" : "object-cover",
                        )}
                      />
                    )}
                  </span>
                  <span className="mt-3 block text-base leading-snug wrap-anywhere">{p.nombre}</span>
                  <span className="mt-1 block text-base tabular-nums text-muted-foreground">{guaranies(p.precio)}</span>
                  {p.colores && p.colores.length > 1 && (
                    <span className="mt-2 flex items-center gap-1.5">
                      {p.colores.map((c) => (
                        <span key={c.id} aria-hidden="true" className="size-4 rounded-full border border-foreground/20" style={{ background: c.muestra }} />
                      ))}
                      <span className="sr-only">{p.colores.length} colores</span>
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
