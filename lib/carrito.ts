"use client";

import { useSyncExternalStore } from "react";

import { buscarProducto, colorDe, colorValido, hayTalle, type Color, type Producto } from "@/data/productos";
import { TIENDA } from "@/data/tienda";
import { guaranies } from "@/lib/formato";

export interface Linea {
  id: string;
  talle: string;
  /** Solo en prendas con colores. */
  color?: string;
  cantidad: number;
}

export const MAXIMO = 20;
const CLAVE = "berdespina:carrito";
const VACIO: Linea[] = [];

let lineas = VACIO;
let cargado = false;
const oyentes = new Set<() => void>();

/** Descarta lo que ya no existe o quedó sin stock desde la última visita. */
function validar(dato: unknown): Linea[] {
  if (!Array.isArray(dato)) return VACIO;
  return dato.filter((l): l is Linea => {
    const producto = typeof l?.id === "string" ? buscarProducto(l.id) : undefined;
    return Boolean(producto && colorValido(producto, l.color) && hayTalle(producto, l.talle, l.color) && Number.isInteger(l.cantidad) && l.cantidad > 0 && l.cantidad <= MAXIMO);
  });
}

function desdeDisco() {
  try {
    return validar(JSON.parse(localStorage.getItem(CLAVE) ?? "[]"));
  } catch {
    return VACIO;
  }
}

function leer() {
  if (!cargado) {
    cargado = true;
    lineas = desdeDisco();
  }
  return lineas;
}

export function guardar(nuevas: Linea[]) {
  lineas = nuevas;
  try {
    localStorage.setItem(CLAVE, JSON.stringify(nuevas));
  } catch {
    // Sin almacenamiento (modo privado): el carrito dura lo que dure la pestaña.
  }
  oyentes.forEach((avisar) => avisar());
}

function suscribir(avisar: () => void) {
  const otraPestana = (e: StorageEvent) => {
    if (e.key !== CLAVE && e.key !== null) return;
    lineas = desdeDisco();
    avisar();
  };
  oyentes.add(avisar);
  window.addEventListener("storage", otraPestana);
  return () => {
    oyentes.delete(avisar);
    window.removeEventListener("storage", otraPestana);
  };
}

export const useCarrito = () => useSyncExternalStore(suscribir, leer, () => VACIO);

/** Qué identifica una línea: prenda, color y talle. */
export type Clave = Pick<Linea, "id" | "talle" | "color">;
const misma = (a: Linea, b: Clave) => a.id === b.id && a.talle === b.talle && a.color === b.color;
export const claveDe = (l: Clave) => [l.id, l.color ?? "", l.talle].join("|");

export function agregar(clave: Clave) {
  const actuales = leer();
  const existe = actuales.some((l) => misma(l, clave));
  guardar(
    existe
      ? actuales.map((l) => (misma(l, clave) ? { ...l, cantidad: Math.min(MAXIMO, l.cantidad + 1) } : l))
      : [...actuales, { ...clave, cantidad: 1 }],
  );
}

export function cambiarCantidad(clave: Clave, cantidad: number) {
  guardar(leer().map((l) => (misma(l, clave) ? { ...l, cantidad: Math.max(1, Math.min(MAXIMO, cantidad)) } : l)));
}

export function quitar(clave: Clave) {
  guardar(leer().filter((l) => !misma(l, clave)));
}

export interface Detalle extends Linea {
  producto: Producto;
  colorElegido?: Color;
  subtotal: number;
}

export function detallar(actuales: Linea[]): Detalle[] {
  return actuales.flatMap((l) => {
    const producto = buscarProducto(l.id);
    if (!producto) return [];
    const colorElegido = l.color ? colorDe(producto, l.color) : undefined;
    return [{ ...l, producto, colorElegido, subtotal: producto.precio * l.cantidad }];
  });
}

/** "Polo rayado, Bordó y celeste, talle M" */
export const descripcionLinea = (l: Detalle) =>
  [l.producto.nombre, l.colorElegido?.nombre, `talle ${l.talle}`].filter(Boolean).join(", ");

export function enlaceWhatsApp(texto: string) {
  return `https://wa.me/${TIENDA.whatsapp}?text=${encodeURIComponent(texto)}`;
}

export function textoPedido(detalle: Detalle[], nombre: string) {
  const total = detalle.reduce((suma, l) => suma + l.subtotal, 0);
  return [
    `Hola ${TIENDA.nombre}, quiero hacer este pedido:`,
    "",
    ...detalle.map((l) => `• ${l.cantidad} × ${descripcionLinea(l)}: ${guaranies(l.subtotal)}`),
    "",
    `Total: ${guaranies(total)}`,
    ...(nombre.trim() ? [`Nombre: ${nombre.trim()}`] : []),
  ].join("\n");
}
