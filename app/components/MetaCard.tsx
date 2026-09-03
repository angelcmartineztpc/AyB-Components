/**
 * MetaCard
 * Bloque para destacar un metadato clave de la receta (ej. Rendimiento: 8 piezas, Tiempo: 45 min).
 * Reutiliza el átomo Tag en modo ghost para presentar la categoría y resalta el valor numérico/descriptivo.
 */

import React from "react";
import { Tag } from "./ui/Tag";

interface MetaCardProps {
  // Texto de la categoría o unidad (ej. "Yield", "Prep Time")
  tagText: string;
  // Valor destacado principal (ej. "8 pieces", "45 min")
  text: string;
  tagIcon?: React.ReactNode;
  // Permite al contenedor padre ajustar espaciados o anchos dentro de un grid o flexbox
  className?: string;
}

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
      <Tag text={tagText} icon={tagIcon} variant="ghost" />

      {/* font-gotham y font-semibold maximizan la legibilidad rápida de los valores operativos en la cocina */}
      <div className="font-gotham text-base font-semibold leading-6 text-start text-neutral-950">
        {text}
      </div>
    </div>
  );
}