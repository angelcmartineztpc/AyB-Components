/**
 * MetaCard
 * Bloque para destacar un metadato clave de la receta (ej. Rendimiento: 8 piezas, Tiempo: 45 min).
 * Reutiliza el átomo Tag en modo ghost para presentar la categoría y resalta el valor numérico/descriptivo.
 */

import React from "react";
import { Tag } from "./ui/Tag";

/**
 * Props para MetaCard
 * 
 * Configuración de tarjeta de indicador operativo para la barra de metadatos de recetas.
 */
interface MetaCardProps {
  /** Etiqueta de la categoría o concepto operativo (ej. "Yield", "Prep Time", "Portion") */
  tagText: string;

  /** Valor principal o cifra técnica destacada (ej. "8 pieces", "45 min", "180 g") */
  text: string;

  /** Icono complementario representativo del metadato (ej. icono de reloj o báscula) */
  tagIcon?: React.ReactNode;

  /** Clases CSS adicionales para alinear en grilla o panel padre */
  className?: string;
}

/**
 * Decisiones clave:
 * - Patrón: tarjeta informativa vertical compuesta que reutiliza el átomo `Tag` en variante `ghost`.
 * - Jerarquía visual: `Tag` ghost proporciona contexto suave arriba mientras `font-gotham font-semibold` destaca el valor numérico abajo.
 * - Composición: delega el renderizado de iconos y badges a `ui/Tag` para mantener consistencia tipográfica.
 */
export function MetaCard({
  tagText,
  text,
  tagIcon,
  className = "",
}: MetaCardProps) {
  // gap-1 mantiene estrechamente vinculada la etiqueta con su valor numérico sin parecer botones aislados
  const baseStyles = "flex flex-col items-start gap-1 p-0 text-white";
  const cardClasses = `${baseStyles} ${className}`.trim();

  return (
    <div className={cardClasses}>
      {/* variant="ghost" reutiliza la alineación de Tag sin añadir fondos que saturen visualmente la tarjeta */}
      {/* Insignia superior / Categoría operativa (Tag en modo ghost) */}
      <Tag text={tagText} icon={tagIcon} variant="ghost" />

      {/* font-gotham y font-semibold maximizan la legibilidad rápida de los valores operativos en la cocina */}
      {/* Valor principal / Cifra técnica destacada */}
      <div className="font-gotham text-base font-semibold leading-6 text-start text-neutral-950">
        {text}
      </div>
    </div>
  );
}