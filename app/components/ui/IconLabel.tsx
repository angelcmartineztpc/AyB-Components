/**
 * IconLabel
 * Pestaña o etiqueta interactiva para filtrar recetas por categoría o sección.
 * Se utiliza en barras de navegación horizontal y listas de filtros.
 */

import { Icon } from "@tabler/icons-react";

/**
 * Props para IconLabel
 * 
 * Configuración de pestaña selectora para navegación y filtrado.
 */
interface IconLabelProps {
  /** Nombre visible de la categoría o pestaña (ej. "Entradas", "Platos Fuertes") */
  text: string;

  /**
   * Controla la visualización del icono complementario.
   * @defaultValue true
   */
  showIcon?: boolean;

  /**
   * Estado visual de la pestaña.
   * @defaultValue "default"
   */
  variant?: "default" | "hover" | "active";
}

/**
 * Decisiones clave:
 * - Patrón: máquina de estados mutuamente excluyentes (`variant`) para evitar solapamiento entre hover y active.
 * - Tokens y medidas de Figma: `border-b-2 border-[#102137]` destaca la pestaña activa con el color de acento principal.
 * - Flexibilidad: padding compacto `px-3 py-2` diseñado para listas desplazables horizontalmente en tablets y móviles.
 */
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
      {/* Texto visible de la categoría o pestaña */}
      <span>{text}</span>
    </button>
  );
}


