"use client";

import { MinusIcon, PlusIcon } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { imagenesDe } from "@/data/productos";
import { MAXIMO, cambiarCantidad, claveDe, descripcionLinea, detallar, enlaceWhatsApp, guardar, quitar, textoPedido, useCarrito, type Linea } from "@/lib/carrito";
import { guaranies } from "@/lib/formato";
import { cn } from "@/lib/utils";

export function Carrito({ abierto, onCambio }: { abierto: boolean; onCambio: (abrir: boolean) => void }) {
  const lineas = useCarrito();
  const detalle = detallar(lineas);
  const total = detalle.reduce((suma, l) => suma + l.subtotal, 0);
  const [nombre, setNombre] = useState("");
  const [deshacer, setDeshacer] = useState<{ texto: string; antes: Linea[] } | null>(null);
  const botonDeshacer = useRef<HTMLButtonElement>(null);

  // El botón enfocado desaparece con la línea: el foco pasa a "Deshacer".
  const retirar = (texto: string, accion: () => void) => {
    setDeshacer({ texto, antes: lineas });
    accion();
    requestAnimationFrame(() => botonDeshacer.current?.focus());
  };

  return (
    <Sheet open={abierto} onOpenChange={(abrir) => { if (!abrir) setDeshacer(null); onCambio(abrir); }}>
      <SheetContent className="gap-0 data-[side=right]:w-full data-[side=right]:sm:max-w-md">
        <div className="border-b border-border p-6 pr-14">
          <SheetTitle className="font-heading text-3xl font-normal tracking-tight">Tu carrito</SheetTitle>
          <SheetDescription className={detalle.length ? "mt-1 text-base" : "sr-only"}>El pedido se envía por WhatsApp y ahí coordinás pago y entrega.</SheetDescription>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-6">
          <div role="status">
            {deshacer && (
              <p className="flex items-center justify-between gap-4 border-b border-border py-3 text-base">
                <span className="min-w-0 wrap-anywhere">{deshacer.texto}</span>
                <button ref={botonDeshacer} type="button" onClick={() => { guardar(deshacer.antes); setDeshacer(null); }} className="min-h-11 shrink-0 cursor-pointer underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  Deshacer
                </button>
              </p>
            )}
          </div>

          {detalle.length === 0 ? (
            <div className="flex flex-col items-start gap-5 py-10">
              <p className="text-base text-muted-foreground">Todavía no agregaste prendas. Elegí una del catálogo y marcá tu talle.</p>
              <Button variant="outline" onClick={() => onCambio(false)} className="h-11 cursor-pointer px-5 text-base">Seguir mirando</Button>
            </div>
          ) : (
            <ul>
              {detalle.map((l) => {
                const img = imagenesDe(l.producto, l.color)[0];
                const cual = descripcionLinea(l);
                return (
                  <li key={claveDe(l)} className="flex gap-4 border-b border-border py-5 last:border-0">
                    <div className="relative aspect-4/5 w-20 shrink-0 bg-secondary">
                      {img && <Image src={img.src} alt="" fill sizes="80px" className={img.recorte ? "object-contain p-1.5" : "object-cover"} />}
                    </div>
                    <div className="min-w-0 flex-1 text-base">
                      <p className="leading-snug wrap-anywhere">{l.producto.nombre}</p>
                      <p className="text-muted-foreground wrap-anywhere">{l.colorElegido ? `${l.colorElegido.nombre} · ` : ""}Talle {l.talle}</p>
                      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3">
                        <div className="flex items-center">
                          <Button type="button" variant="ghost" aria-label={`Restar uno: ${cual}`} disabled={l.cantidad <= 1} onClick={() => cambiarCantidad(l, l.cantidad - 1)} className="-ml-3 size-11 cursor-pointer"><MinusIcon aria-hidden="true" /></Button>
                          <span aria-live="polite" className="min-w-6 text-center tabular-nums"><span className="sr-only">Cantidad: </span>{l.cantidad}</span>
                          <Button type="button" variant="ghost" aria-label={`Sumar uno: ${cual}`} disabled={l.cantidad >= MAXIMO} onClick={() => cambiarCantidad(l, l.cantidad + 1)} className="size-11 cursor-pointer"><PlusIcon aria-hidden="true" /></Button>
                        </div>
                        <span className="tabular-nums">{guaranies(l.subtotal)}</span>
                      </div>
                      <button type="button" aria-label={`Quitar ${cual}`} onClick={() => retirar(`Quitaste ${l.producto.nombre}.`, () => quitar(l))} className="min-h-8 cursor-pointer text-muted-foreground underline underline-offset-4 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
                        Quitar
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {detalle.length > 0 && (
          <div className="flex flex-col gap-4 border-t border-border p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            <div>
              <label htmlFor="nombre" className="text-base">Tu nombre (opcional)</label>
              <input id="nombre" name="nombre" type="text" autoComplete="name" maxLength={80} value={nombre} onChange={(e) => setNombre(e.target.value)} className="mt-1.5 h-11 w-full border border-input bg-background px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40" />
            </div>
            <p className="flex items-baseline justify-between text-lg"><span>Total</span><span className="tabular-nums">{guaranies(total)}</span></p>
            <a href={enlaceWhatsApp(textoPedido(detalle, nombre))} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants(), "h-12 w-full text-base")}>
              Enviar pedido por WhatsApp
            </a>
            <button type="button" onClick={() => retirar("Vaciaste el carrito.", () => guardar([]))} className="min-h-8 cursor-pointer self-center text-base text-muted-foreground underline underline-offset-4 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
              Vaciar carrito
            </button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
