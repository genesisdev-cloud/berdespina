"use client";

import { PauseIcon, PlayIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Marca } from "@/components/marca";

/**
 * Portada: el video de inicio a pantalla completa con el logo en el centro.
 * Se reproduce sin sonido y en bucle. Con "reducir movimiento" activado queda la foto fija.
 */
export function Portada() {
  const video = useRef<HTMLVideoElement>(null);
  const [enPausa, setEnPausa] = useState(true);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const menosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");
    const aplicar = () => {
      if (menosMovimiento.matches) v.pause();
      // Si el navegador bloquea la reproducción automática, queda la foto fija.
      else v.play().catch(() => {});
    };
    aplicar();
    menosMovimiento.addEventListener("change", aplicar);
    return () => menosMovimiento.removeEventListener("change", aplicar);
  }, []);

  const alternar = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <section aria-labelledby="titulo-portada" className="relative isolate flex h-[calc(100svh-4rem)] min-h-[26rem] items-center justify-center overflow-hidden bg-primary">
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="auto"
        poster="/video/inicio-poster.webp"
        aria-hidden="true"
        onPlay={() => setEnPausa(false)}
        onPause={() => setEnPausa(true)}
        className="absolute inset-0 -z-10 size-full object-cover"
      >
        <source src="/video/inicio.webm" type="video/webm" />
        <source src="/video/inicio.mp4" type="video/mp4" />
      </video>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(27_20_18/0.45),rgb(27_20_18/0.15)_70%)]" />

      <h1 id="titulo-portada" className="px-5 text-center text-card drop-shadow-[0_2px_24px_rgb(27_20_18/0.45)]">
        <Marca className="text-[clamp(2.75rem,11vw,8.5rem)]" />
        <span className="sr-only">, tienda de ropa</span>
      </h1>

      {/* Pausa del video: obligatoria para quien se marea con el movimiento (WCAG 2.2.2). */}
      <button
        type="button"
        onClick={alternar}
        aria-label={enPausa ? "Reproducir el video de fondo" : "Pausar el video de fondo"}
        className="absolute right-3 bottom-3 flex size-11 cursor-pointer items-center justify-center rounded-full text-card/70 outline-none transition-colors hover:bg-card/15 hover:text-card focus-visible:ring-2 focus-visible:ring-card"
      >
        {enPausa ? <PlayIcon aria-hidden="true" className="size-4" /> : <PauseIcon aria-hidden="true" className="size-4" />}
      </button>
    </section>
  );
}
