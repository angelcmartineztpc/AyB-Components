/**
 * ViewProductionButton
 * Botón píldora que abre el modal de pasos de producción (ModalRecipe).
 * Combina texto + flecha direccional para comunicar claramente la acción de "avanzar".
 */

import { IconArrowRight } from "@tabler/icons-react";

/**
 * Props para ViewProductionButton
 * 
 * Configuración del botón disparador del flujo de producción.
 */
interface ViewProductionButtonProps {
  /**
   * Texto de la llamada a la acción.
   * @defaultValue "Ver producción"
   */
  text?: string;

  /** Callback ejecutado al pulsar el botón para abrir el modal de producción */
  onClick: () => void;
}

/**
 * Decisiones clave:
 * - Patrón: botón de acción contextual tipo píldora que combina texto con icono direccional (`IconArrowRight`).
 * - Tokens y medidas de Figma: `px-3 py-2 rounded-full bg-zinc-100` genera un botón secundario no invasivo pero con affordance claro.
 * - Composición: se utiliza en la cabecera o pie de recetas para desplegar el modal `ModalRecipe`.
 */
export function ViewProductionButton({
  text = "Ver producción",
  onClick,
}: ViewProductionButtonProps) {
  const baseStyles =
    "flex items-center gap-2 px-3 py-2 rounded-full bg-zinc-100 hover:bg-zinc-200 transition-colors";

  return (
    <button type="button" onClick={onClick} className={baseStyles}>
      {/* Texto de llamada a la acción */}
      <span className="text-sm font-normal leading-5 text-slate-900">
        {text}
      </span>

      {/* Flecha direccional indicadora de avance */}
      <IconArrowRight size={20} className="text-slate-900" strokeWidth={1.2} />
    </button>
  );
}
