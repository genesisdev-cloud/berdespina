# Berdespina

Tienda web con perchero interactivo, catálogo y pedidos por WhatsApp. Next.js, TypeScript, Tailwind y shadcn/ui.

```bash
npm run dev
```

Abre en http://localhost:3000.

## Cargar las prendas reales

1. Guardar las fotos en `public/productos`.
2. Reemplazar la lista de `data/productos.ts` (nombre, precio, talles, descripción y fotos).
3. En `data/tienda.ts`, pasar `ES_MUESTRA` a `false` y revisar teléfono, dirección y horario.
4. En `next.config.ts`, quitar `rewrites`, que solo sirve las fotos de muestra.

### Fotos para el perchero

- La prenda sola, colgada en su percha y con el gancho visible arriba.
- De frente y de espalda. La foto de costado es opcional.
- Siempre desde la misma distancia, con luz pareja y fondo liso.
- El archivo final va sin fondo, en vertical (800 × 1240), con la misma escala en las tres vistas.

Las fotos con modelo van en `fotos` y se ven en el catálogo, no en el perchero.

### Prendas en varios colores

En `colores` va un color por entrada, con su nombre, su muestra (un color o un degradado CSS) y sus fotos. En el perchero se cuelga el primer color, y en la ficha el cliente elige el color y después el talle. Si un talle se agota solo en un color, se indica en `agotados` dentro de ese color. Ejemplo: `polo-rayado` en `data/productos.ts`.
