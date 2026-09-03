/**
 * Pill
 * Chip o píldora interactiva para filtros de búsqueda, categorías o selección múltiple.
 * Diseñada para listas horizontales de filtrado rápido.
 */

import { IconCheck } from "@tabler/icons-react";

interface PillProps {
  text: string;
  variant?: "default" | "selected" | "selectedWithIcon";
  showIcon?: boolean;
  onClick?: () => void;
}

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
