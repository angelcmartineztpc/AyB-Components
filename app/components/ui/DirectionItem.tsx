/**
 * DirectionItem
 * Átomo para renderizar una instrucción individual dentro de los pasos de una receta.
 * Reutiliza el componente Step para mantener consistencia visual en los números.
 */

import { Step } from "./Step";

/**
 * Props para DirectionItem
 * 
 * Configuración de fila de instrucción culinaria individual.
 */
interface DirectionItemProps {
  /** Número ordinal o identificador del paso técnico (ej. 1, "2a") */
  stepNumber: number | string;

  /** Texto explicativo detallado de la técnica o preparación */
  description: string;

  /**
   * Variante de estilo visual del indicador de paso.
   * @defaultValue "default"
   */
  variant?: "default" | "filled";
}

/**
 * Decisiones clave:
 * - Patrón: composición atómica que delega el círculo numérico al átomo `Step`.
 * - Alineación óptica: `items-start` con `pt-1` en el texto compensa la altura de línea de 24px con el centro geométrico del círculo de 32px.
 * - Composición: asegura coherencia visual sin duplicar estilos de radio o tokens de color del indicador.
 */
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
      {/* Indicador circular numérico de paso (átomo Step) */}
      {/* Reutiliza el átomo Step para garantizar el mismo radio, tamaño y color del indicador */}
      <Step text={String(stepNumber)} variant={variant} />

      {/* Texto explicativo de la instrucción culinaria */}
      <div className={descriptionStyles}>{description}</div>
    </div>
  );
}

