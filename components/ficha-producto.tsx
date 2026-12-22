"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { colorDe, hayTalle, imagenesDe, type Producto } from "@/data/productos";
import { agregar } from "@/lib/carrito";
import { guaranies } from "@/lib/formato";
import { cn } from "@/lib/utils";

interface Props {
  producto: Producto | null;
  abierta: boolean;
  onCerrar: () => void;
  onAgregado: () => void;
}

export function FichaProducto({ producto, abierta, onCerrar, onAgregado }: Props) {
  return (
    <Sheet open={abierta} onOpenChange={(abrir) => { if (!abrir) onCerrar(); }}>
      <SheetContent className="gap-0 overflow-y-auto overscroll-contain data-[side=right]:w-full data-[side=right]:sm:max-w-md">
        {producto && <Contenido key={producto.id} producto={producto} onAgregado={onAgregado} />}
      </SheetContent>
    </Sheet>
  );
}

function Contenido({ producto, onAgregado }: { producto: Producto; onAgregado: () => void }) {
  const [color, setColor] = useState(producto.colores?.[0]?.id);
  const [talle, setTalle] = useState<string | null>(null);
  const [falta, setFalta] = useState(false);
  const grupo = useRef<HTMLFieldSetElement>(null);
  const imagenes = imagenesDe(producto, color);
  const elegido = color ? colorDe(producto, color) : undefined;
  const agotada = !producto.talles.some((t) => hayTalle(producto, t, color));

  return (
    <form
      className="flex flex-1 flex-col"
      onSubmit={(e) => {
        e.preventDefault();
        if (!talle) {
          setFalta(true);
          grupo.current?.querySelector<HTMLInputElement>("input:not(:disabled)")?.focus();
          return;
        }
        agregar({ id: producto.id, talle, color });
        onAgregado();
      }}
    >
      <div role="group" aria-label={`Fotos de ${producto.nombre}`} tabIndex={imagenes.length > 1 ? 0 : undefined} className="flex shrink-0 snap-x snap-mandatory overflow-x-auto bg-secondary outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
        {imagenes.map((img, i) => (
          <div key={`${color}-${img.src}`} className={cn("relative aspect-square shrink-0 snap-start", imagenes.length > 1 ? "w-[72%]" : "w-full")}>
            <Image src={img.src} alt={`${producto.nombre}, foto ${i + 1} de ${imagenes.length}`} fill sizes={imagenes.length > 1 ? "(min-width: 640px) 330px, 72vw" : "(min-width: 640px) 448px, 100vw"} className={img.recorte ? "object-contain p-6" : "object-cover"} />
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-5 p-6">
        <div>
          <SheetTitle className="font-heading text-3xl font-normal leading-tight tracking-tight wrap-anywhere">{producto.nombre}</SheetTitle>
          <p className="mt-2 text-lg tabular-nums">{guaranies(producto.precio)}</p>
        </div>
        <SheetDescription className="text-base leading-relaxed">{producto.descripcion}</SheetDescription>
        {producto.detalles.length > 0 && <p className="text-base text-muted-foreground">{producto.detalles.join(" · ")}</p>}

        {producto.colores && producto.colores.length > 0 && (
          <fieldset>
            <legend className="text-base">
              <span className="font-medium">Color</span>
              <span className="text-muted-foreground">: {elegido?.nombre}</span>
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {producto.colores.map((c) => (
                <label key={c.id} title={c.nombre} className="relative flex size-11 cursor-pointer items-center justify-center rounded-full border border-transparent transition-colors hover:border-foreground/40 has-checked:border-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-popover">
                  <input
                    type="radio"
                    name="color"
                    value={c.id}
                    checked={color === c.id}
                    onChange={() => {
                      setColor(c.id);
                      // si el talle elegido no existe en este color, hay que volver a elegirlo
                      if (talle && !hayTalle(producto, talle, c.id)) setTalle(null);
                    }}
                    className="absolute inset-0 size-full cursor-pointer opacity-0"
                  />
                  <span aria-hidden="true" className="size-8 rounded-full border border-foreground/20" style={{ background: c.muestra }} />
                  <span className="sr-only">{c.nombre}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        <fieldset ref={grupo} aria-describedby={falta ? "falta-talle" : undefined}>
          <legend className="text-base font-medium">Talle</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {producto.talles.map((t) => {
              const disponible = hayTalle(producto, t, color);
              return (
                <label
                  key={t}
                  className={cn(
                    "relative flex h-12 min-w-12 items-center justify-center border px-3 text-base transition-colors has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-popover",
                    disponible ? "cursor-pointer border-input hover:border-foreground has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground" : "border-border text-muted-foreground line-through",
                  )}
                >
                  <input type="radio" name="talle" value={t} disabled={!disponible} checked={talle === t} onChange={() => { setTalle(t); setFalta(false); }} className="absolute inset-0 size-full cursor-[inherit] opacity-0" />
                  {t}
                  {!disponible && <span className="sr-only"> (agotado)</span>}
                </label>
              );
            })}
          </div>
          {falta && <p id="falta-talle" role="alert" className="mt-3 text-base text-destructive">Elegí un talle para agregar la prenda.</p>}
        </fieldset>
      </div>

      <div className="sticky bottom-0 mt-auto border-t border-border bg-popover p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <Button type="submit" disabled={agotada} className="h-12 w-full cursor-pointer text-base">
          {agotada ? "Sin stock" : "Agregar al carrito"}
        </Button>
      </div>
    </form>
  );
}
