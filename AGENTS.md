<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Estándar de Documentación de Componentes — Proyecto "ayb"

Siempre que se solicite documentar componentes en este proyecto, se debe seguir estrictamente este estándar:

## 1. Regla de Oro
**NUNCA MODIFICAR EL CÓDIGO**: Mantén intactas todas las clases de Tailwind, interfaces, props, hooks, lógica y estructura JSX. Solo agrega y actualiza comentarios.

## 2. Estructura Obligatoria por Componente

### A. Cabecera al inicio del archivo (Línea 1, antes de los imports)
Bloque de 2-3 líneas explicando qué es y qué hace en el contexto culinario/operativo de la aplicación:
```tsx
/**
 * NombreComponente
 * [Descripción concisa de qué hace en el contexto de la aplicación].
 * [Qué elementos visuales muestra o qué interacción principal permite al usuario].
 */
```

### B. TSDoc en Props e Interfaz
- Explicar la intención arquitectónica de la interfaz (ej. configurable por props vs. variantes de estado).
- Documentar cada propiedad individual con TSDoc (`/** ... */`) indicando qué dato recibe, ejemplos de datos reales del recetario y si es opcional/condicional.

### C. Bloque "Decisiones clave:" (Justo sobre la función del componente)
Docblock con viñetas explicando el **PORQUÉ**:
```tsx
/**
 * Decisiones clave:
 * - Patrón: por qué se usan props o variantes (evitar duplicidad, modelo de estados, etc.).
 * - Tokens y medidas de Figma: por qué valores específicos (dimensiones fijas, radios, sombras, opacidades).
 * - Lógica condicional: por qué existe cada condición y qué escenario o error previene.
 * - Composición: por qué reutiliza átomos de ui/ o librerías externas.
 */
```

### D. Títulos de referencia arquitectónica en el JSX y lógica
Etiquetas semánticas claras en bloques JSX para que el desarrollador/diseñador identifique rápidamente la estructura:
```tsx
{/* Título */}
{/* Grilla de imágenes / Contenedor principal */}
{/* Miniaturas / Elementos iterados */}
{/* Acciones / Contadores / Botones condicionales */}
```

