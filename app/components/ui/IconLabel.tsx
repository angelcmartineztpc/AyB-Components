/**
 * IconLabel
 * Pestaña o etiqueta interactiva para filtrar recetas por categoría o sección.
 * Se utiliza en barras de navegación horizontal y listas de filtros.
 */

import { Icon } from "@tabler/icons-react";

interface IconLabelProps {
  text: string;
  showIcon?: boolean;
  variant?: "default" | "hover" | "active";
}

export function IconLabel({
  text,
  showIcon = true,
  variant = "default",
}: IconLabelProps) {
  // Modelar estados con variant previene colisiones de estilos entre hover y active
  const variantStyles = {
    default:
      "inline-flex px-3 py-2 flex-col justify-center items-center gap-2.5 rounded-full",
    hover:
      "inline-flex px-3 py-2 flex-col justify-center items-center gap-2.5 rounded-full",
    // border-[#102137]: Línea inferior de 2px con el azul corporativo de Figma para denotar la categoría activa
    active:
      "inline-flex px-3 py-2 flex-col justify-center items-center gap-2 border-b-2 border-[#102137]",
  };

  const finalStyles = `${variantStyles[variant]}`;

  return (
    <button type="button" className={finalStyles}>
      <span>{text}</span>
    </button>
  );
}


