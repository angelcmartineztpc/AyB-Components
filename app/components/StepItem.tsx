/**
 * StepItem
 * Fila interactiva para el seguimiento paso a paso en el asistente de preparación de recetas.
 * Comunica el progreso culinario a través de tres estados: pendiente, en curso y completado.
 */

import { IconCheck } from "@tabler/icons-react";

/**
 * Props para StepItem
 * 
 * Configuración de fila de paso operativo en el asistente de preparación culinaria.
 */
interface StepItemProps {
  /** Instrucción técnica o descripción de la acción (ej. "Sellar la carne a fuego alto 3 min por lado") */
  text: string;

  /**
   * Número ordinal o identificador del paso en la secuencia.
   * @defaultValue 1
   */
  stepNumber?: number | string;

  /**
   * Estado del ciclo de vida del paso en la preparación.
   * @defaultValue "default"
   */
  variant?: "default" | "active" | "finished";
}

/**
 * Decisiones clave:
 * - Patrón: máquina de estados mutuamente excluyentes (`variant`) para evitar colisiones booleanas (ej. estar activo y finalizado a la vez).
 * - Tokens y medidas de Figma: `w-[354px]` fija el ancho exacto del panel lateral; `size-8 rounded-full flex-shrink-0` protege el círculo indicador contra deformaciones.
 * - Jerarquía y feedback: en estado `active`, el fondo `bg-slate-500` con texto blanco enfoca al cocinero; en `finished`, el número se reemplaza por `IconCheck` blanco sobre fondo oscuro.
 */
export function StepItem({
  text,
  stepNumber = 1,
  variant = "default",
}: StepItemProps) {
  // active usa bg-slate-500 para enfocar la atención del cocinero en el paso actual del flujo
  const variantStyles = {
    default: "",
    active: "bg-slate-500",
    finished: "bg-slate-200",
  };

  // finished cambia a fondo oscuro para crear contraste con el icono blanco de check
  const circleStyles = {
    default: "bg-zinc-100",
    active: "bg-zinc-100",
    finished: "bg-slate-900",
  };

  // active pasa a texto blanco para garantizar contraste sobre el fondo oscuro de la fila
  const textStyles = {
    default: "text-neutral-950",
    active: "text-white",
    finished: "text-neutral-950",
  };

  // finished oculta el número numérico porque la prioridad visual pasa a ser la confirmación de completado
  const numberStyles = {
    default: "text-slate-900",
    active: "text-slate-900",
    finished: "hidden",
  };

  // w-[354px]: Medida exacta de Figma para encajar en el panel lateral del asistente de cocina
  const baseStyles =
    "w-[354px] p-2 rounded-xl inline-flex justify-start items-center gap-4 transition-colors";
  
  // flex-shrink-0 previene que descripciones de texto largas compriman o deformen el círculo
  const circleBaseStyles =
    "size-8 rounded-full flex justify-center items-center flex-shrink-0";
  const textBaseStyles = "flex-1 text-sm font-normal leading-6";

  const finalRowStyles = `${baseStyles} ${variantStyles[variant]}`;
  const finalCircleStyles = `${circleBaseStyles} ${circleStyles[variant]}`;
  const finalTextStyles = `${textBaseStyles} ${textStyles[variant]}`;

  return (
    <div className={finalRowStyles}>
      <div className={finalCircleStyles}>
        {/* En finished se sustituye el número por un check (strokeWidth=3) para dar feedback claro de tarea lograda */}
        {variant === "finished" ? (
          <IconCheck size={16} className="text-white" strokeWidth={3} />
        ) : (
          <div className={`text-sm font-semibold leading-5 ${numberStyles[variant]}`}>
            {stepNumber}
          </div>
        )}
      </div>

      <div className={finalTextStyles}>{text}</div>
    </div>
  );
}

