/**
 * RecipeCompact
 * Tarjeta horizontal compacta para mostrar recetas en listas de resultados, paneles laterales o sugerencias.
 * Optimizada para explorar múltiples recetas en poco espacio vertical sin perder información clave.
 */

import Image from "next/image";
import { IconClock, IconUser } from "@tabler/icons-react";
import { Tag } from "./ui/Tag";

/**
 * Props para RecipeCompact
 * 
 * Configuración de tarjeta horizontal para listados de alta densidad y vistas divididas.
 */
interface RecipeCompactProps {
  /** Ruta o URL de la fotografía miniatura del platillo (ej. "/images/wagyu-thumb.webp") */
  imageSrc: string;

  /** Nombre del platillo o preparación */
  title: string;

  /** Resumen descriptivo de la receta */
  description: string;

  /** Tiempo estimado de preparación o cocción (ej. "35 min"). Opcional: el chip solo se pinta si la receta lo declara */
  time?: string;

  /** Nombre del chef autor. Opcional: el chip solo se pinta si la receta lo declara */
  chef?: string;

  /**
   * Variante de estado visual para microinteracciones.
   * @defaultValue "default"
   */
  variant?: "default" | "hover";

  /** Callback opcional al hacer clic para abrir el detalle de la receta */
  onClick?: () => void;
}

/**
 * Decisiones clave:
 * - Patrón: tarjeta horizontal de alta densidad para listados, cajones y vistas divididas.
 * - Tokens y medidas de Figma: `w-full h-[130px]` adapta fluidamente la tarjeta al ancho de su contenedor padre (como `BuffetDrawer`) manteniendo la altura compacta estandarizada.
 * - Lógica defensiva: `w-32 h-24 shrink-0` protege la proporción 4:3 de la miniatura; `truncate` y `line-clamp-1` previenen desbordamientos.
 * - Lógica condicional: `time` y `chef` son opcionales y se renderizan con `{exp && ...}` para evitar etiquetas Tag vacías en recetas sin esos metadatos.
 * - Composición: reutiliza el átomo `Tag` en variante `ghost` para sincronizar metadatos de tiempo y autoría.
 */
export function RecipeCompact({
  imageSrc,
  title,
  description,
  time,
  chef,
  variant = "default",
  onClick,
}: RecipeCompactProps) {
  const variantStyles = {
    default: "bg-white",
    hover: "bg-zinc-100",
  };

  // w-full y h-[130px]: Altura compacta fija de Figma con ancho 100% fluido para adaptarse a paneles laterales y cuadrículas
  const baseCardStyles =
    "flex w-full h-[130px] p-4 items-start gap-4 rounded-2xl border border-black/10 cursor-pointer transition-colors duration-200 hover:bg-zinc-100";

  const cardStyles = `${baseCardStyles} ${variantStyles[variant]}`;

  return (
    <div onClick={onClick} className={cardStyles} role="button" tabIndex={0}>
      {/* Miniatura / Contenedor de imagen 4:3 */}
      {/* w-32 h-24 (4:3) y shrink-0 aseguran que la miniatura mantenga su aspecto sin ser comprimida por textos largos */}
      <div className="w-32 h-24 shrink-0">
        <Image
          src={imageSrc}
          alt={title}
          width={128}
          height={96}
          className="w-full h-full object-cover rounded-[10px]"
        />
      </div>

      {/* Contenedor de textos y metadatos */}
      <div className="flex-1 flex flex-col justify-start gap-1 min-w-0">
        {/* Título de la receta */}
        <h3 className="text-lg font-semibold text-neutral-950 leading-7 truncate">
          {title}
        </h3>

        {/* Descripción resumida */}
        {/* line-clamp-1 previene que descripciones largas desborden o rompan la altura fija de 130px */}
        <p className="text-sm text-gray-500 line-clamp-1">
          {description}
        </p>

        {/* Metadatos: chips de tiempo y autor (renderizado condicional) */}
        {/* Reutiliza el átomo Tag (modo ghost) para estandarizar los metadatos de tiempo y chef */}
        <div className="flex gap-2 pt-0.5">
          {time && (
            <Tag
              text={time}
              variant="ghost"
              icon={<IconClock size={14} className="text-gray-500" />}
            />
          )}

          {chef && (
            <Tag
              text={chef}
              variant="ghost"
              icon={<IconUser size={14} className="text-gray-500" />}
            />
          )}
        </div>
      </div>
    </div>
  );
}