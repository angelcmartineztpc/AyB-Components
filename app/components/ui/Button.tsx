/**
 * Button
 * Botón interactivo base reutilizable con soporte para variantes primaria y fantasma.
 * Se utiliza en modales, barras de acciones y controles de flujo operativo.
 */

import { Icon } from "@tabler/icons-react";

/**
 * Props para Button
 * 
 * Configuración de estilos y eventos del botón de acción.
 */
interface ButtonProps {
  /** Texto legible de la acción (ej. "Siguiente", "Cerrar", "Completar") */
  text: string;

  /** Callback opcional ejecutado al pulsar el botón */
  onClick?: () => void;

  /**
   * Variante visual de estilo y jerarquía.
   * @defaultValue "primary"
   */
  variant?: "ghost" | "primary";

  /** Icono opcional de Tabler a renderizar antes del texto */
  startIcon?: Icon;

  /**
   * Deshabilita la interacción y atenúa la opacidad al 50%.
   * @defaultValue false
   */
  disabled?: boolean;
}

/**
 * Decisiones clave:
 * - Patrón: átomo de acción con variantes discretas (`primary` con fondo corporativo `#102137` vs `ghost` para acciones secundarias).
 * - Tokens y medidas de Figma: `rounded-[10px]` unifica el radio con inputs y miniaturas; `w-32 min-w-20` garantiza target táctil estándar.
 * - Lógica condicional: `disabledStyles` combina `opacity-50` con `pointer-events-none` para evitar clicks accidentales durante procesamiento.
 */
export function Button({
  text,
  onClick,
  variant = "primary",
  startIcon: StartIcon,
  disabled = false,
}: ButtonProps) {
  const variantStyles = {
    ghost: "px-6 py-3 text-zinc-600 font-medium hover:bg-neutral-100",
    primary:
      "min-w-20 w-32 p-3 bg-[#102137] text-white font-normal leading-5 hover:bg-[#1a3550]",
  };

  const baseStyles =
    "flex items-center justify-center gap-1 rounded-[10px] text-sm transition-colors";
  const disabledStyles = disabled
    ? "opacity-50 cursor-not-allowed pointer-events-none"
    : "";

  const finalStyles = `${baseStyles} ${variantStyles[variant]} ${disabledStyles}`;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={finalStyles}
    >
      {/* Icono complementario opcional */}
      {StartIcon && <StartIcon size={16} />}

      {/* Etiqueta de texto de la acción */}
      {text}
    </button>
  );
}
