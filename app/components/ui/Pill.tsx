/**
 * Pill
 * Chip o píldora interactiva para filtros de búsqueda, categorías o selección múltiple.
 * Diseñada para listas horizontales de filtrado rápido.
 */

import { IconCheck } from "@tabler/icons-react";

/**
 * Props para Pill
 * 
 * Configuración de chip selector para filtrado y categorización.
 */
interface PillProps {
  /** Texto visible de la categoría o filtro (ej. "Entradas", "Sin Gluten") */
  text: string;

  /**
   * Variante visual de selección y estado.
   * @defaultValue "default"
   */
  variant?: "default" | "selected" | "selectedWithIcon";

  /**
   * Indica si se muestra el icono de verificación en modo selectedWithIcon.
   * @defaultValue false
   */
  showIcon?: boolean;

  /** Callback opcional al hacer clic sobre la píldora */
  onClick?: () => void;
}

/**
 * Decisiones clave:
 * - Patrón: chip selector con variantes de estado (`default`, `selected`, `selectedWithIcon`).
 * - Tokens y medidas de Figma: `outline-1` en lugar de `border` previene layout shift al activarse; `gap-1` vs `gap-4` adapta el espaciado dinámicamente cuando hay icono.
 * - Lógica condicional: el icono de check solo se evalúa si `variant === "selectedWithIcon" && showIcon`.
 */
export function Pill({
  text,
  variant = "default",
  showIcon = false,
  onClick,
}: PillProps) {
  // outline-1 en lugar de border previene el "layout shift" (salto de píxeles) al alternar entre seleccionado e inactivo
  const variantStyles = {
    default: "bg-zinc-100",
    selected: "bg-slate-900/10 outline outline-1 outline-slate-900",
    selectedWithIcon: "bg-slate-900/10 outline outline-1 outline-slate-900",
  };

  // gap-1 compensa el espacio visual cuando el check está presente para mantener la píldora compacta
  const gapStyles = {
    default: "gap-4",
    selected: "gap-4",
    selectedWithIcon: "gap-1",
  };

  const baseStyles =
    "inline-flex items-center px-3 py-2 rounded-full text-neutral-950 text-sm font-medium leading-5 transition-all";

  const finalStyles = `${baseStyles} ${variantStyles[variant]} ${gapStyles[variant]}`;

  return (
    <button 
      type="button" 
      onClick={onClick} 
      className={finalStyles}
    >
      {/* El icono de check solo se renderiza si la variante lo solicita explícitamente */}
      {variant === "selectedWithIcon" && showIcon && (
        <IconCheck size={20} className="shrink-0" />
      )}
      <span>{text}</span>
    </button>
  );
}
