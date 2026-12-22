import { cn } from "@/lib/utils";

/**
 * Logotipo de Berdespina: Montserrat Light, como el logo de Instagram.
 * Las "E" del logo son la letra cirílica Э, que la fuente ya trae dibujada.
 */
export function Marca({ className }: { className?: string }) {
  return (
    <span translate="no" className={cn("inline-block font-logo font-light leading-none tracking-[-0.01em]", className)}>
      <span className="sr-only">Berdespina</span>
      <span aria-hidden="true">BЭRDЭSPINA</span>
    </span>
  );
}
