import { Marca } from "@/components/marca";
import { Tienda } from "@/components/tienda";
import { TIENDA } from "@/data/tienda";

const enlace = "underline decoration-brand underline-offset-4 outline-none hover:decoration-2 focus-visible:ring-2 focus-visible:ring-ring";

export default function Inicio() {
  return (
    <>
      <Tienda>
        <section id="visitanos" aria-labelledby="titulo-visitanos" className="scroll-mt-16 border-t border-border px-5 py-20 text-center sm:py-28">
          <h2 id="titulo-visitanos" className="text-xl tracking-wide">Visitanos en la tienda</h2>
          <div aria-hidden="true" className="mx-auto mt-6 h-px w-36 bg-brand" />
          <dl className="mt-8 flex flex-col items-center gap-8 sm:flex-row sm:justify-center sm:gap-16">
            {TIENDA.horario.map((h) => (
              <div key={h.dias}>
                <dt className="text-xl text-muted-foreground">{h.dias}</dt>
                <dd className="mt-2 font-heading text-[clamp(3.5rem,13vw,7.5rem)] leading-none tracking-tight">{h.horas}</dd>
              </div>
            ))}
          </dl>
          <address className="mt-10 text-lg not-italic leading-relaxed">
            {TIENDA.direccion}
            <br />
            <a href={`https://wa.me/${TIENDA.whatsapp}`} target="_blank" rel="noopener noreferrer" className={enlace}>WhatsApp {TIENDA.telefono}</a>
          </address>
        </section>
      </Tienda>
      <footer className="border-t border-border px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
          <Marca className="text-base" />
          <a href={TIENDA.instagram} target="_blank" rel="noopener noreferrer" className={enlace}>Instagram @berdespina</a>
        </div>
      </footer>
    </>
  );
}
