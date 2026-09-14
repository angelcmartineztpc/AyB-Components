/**
 * Tag
 * Etiqueta o insignia compacta para metadatos (tiempo de cocción, alérgenos, categorías o estado).
 * Puede usarse de forma flotante sobre fotografías o inline dentro de tarjetas.
 */

import React from "react";

/**
 * Props para Tag
 * 
 * Configuración de la insignia de metadatos o categoría.
 */
export interface TagProps {
  /** Texto visible de la etiqueta (ej. "30 min", "Gordon Ramsay", "Carne") */
  text: string;

  /** Icono complementario opcional */
  icon?: React.ReactNode;

  /**
   * Variante visual de fondo y contraste.
   * @defaultValue "default"
   */
  variant?: "default" | "fillDefault" | "fill" | "onBackground" | "ghost";
}

/**
 * Decisiones clave:
 * - Patrón: átomo polimórfico de metadatos con 5 variantes especializadas (`default` para fotos, `fill` para alertas, `ghost` para pies de tarjeta).
 * - Tokens y medidas de Figma: `h-6 px-2 rounded-full` (24px de alto) estandariza el chip; `font-gotham text-sm` mantiene la identidad tipográfica de la marca.
 * - Composición: acepta `icon?: React.ReactNode` para acoplamiento cero con librerías específicas de iconos.
 */
export function Tag({ text, icon, variant = "default" }: TagProps) {
  const variantStyles = {
    // default: Fondo oscuro translúcido con desenfoque para garantizar contraste al flotar sobre fotos de platillos
    default:
      "h-6 px-2 rounded-full bg-black/70 text-white backdrop-blur-[2px] justify-center",
    // fillDefault: Neutro claro para fondos blancos limpios
    fillDefault:
      "h-6 px-2 rounded-full bg-[#F4F3F3] text-[#0A0A0A] justify-center",
    // fill: #E32831 (Rojo acento) para alertas críticas o etiquetas promocionales
    fill: "h-6 px-2 rounded-full bg-[#E32831] text-white justify-center",
    // onBackground: Translúcido blanco para tarjetas con fondos oscuros
    onBackground: "h-6 px-2 rounded-full bg-white/20 text-white justify-center",
    // ghost: Sin fondo para integrarse fluidamente como texto con icono sin parecer un botón
    ghost: "p-0 text-[#717182] bg-transparent justify-start",
  };

  // h-6 (24px) y gap-1.5: Altura compacta estandarizada en Figma para no alterar el ritmo vertical de las tarjetas
  const baseStyles = "inline-flex items-center gap-1.5 transition-colors";
  const variantClass = variantStyles[variant];

  return (
    <div className={`${baseStyles} ${variantClass}`}>
      {/* Icono complementario opcional */}
      {icon && <span className="shrink-0 flex items-center">{icon}</span>}

      {/* Etiqueta de texto tipográfica */}
      {/* font-gotham: Aplica la tipografía de identidad del proyecto */}
      <span className="font-gotham text-sm font-normal leading-none">
        {text}
      </span>
    </div>
  );
}

