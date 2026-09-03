/**
 * DirectionItem
 * Átomo para renderizar una instrucción individual dentro de los pasos de una receta.
 * Reutiliza el componente Step para mantener consistencia visual en los números.
 */

import { Step } from "./Step";

interface DirectionItemProps {
  stepNumber: number | string;
  description: string;
  variant?: "default" | "filled";
}

export function DirectionItem({
  stepNumber,
  description,
  variant = "default",
}: DirectionItemProps) {
  // items-start alinea el círculo numérico con la primera línea de texto en descripciones largas
  const baseStyles = "inline-flex items-start gap-4 w-full";

  // pt-1 compensa ópticamente la alineación vertical entre el centro del círculo numérico y el texto
  const descriptionStyles =
    "flex-1 pt-1 text-sm font-normal text-neutral-950 leading-6";

  return (
    <div className={baseStyles}>
      {/* Reutiliza el átomo Step para garantizar el mismo radio, tamaño y color del indicador */}
      <Step text={String(stepNumber)} variant={variant} />
      <div className={descriptionStyles}>{description}</div>
    </div>
  );
}

