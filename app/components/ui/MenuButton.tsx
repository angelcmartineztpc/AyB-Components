/**
 * MenuButton
 * Botón vertical de navegación con icono y texto para la barra lateral (Sidebar).
 * Gestiona el estado de activación visual con fondo corporativo e inversión de contraste.
 */

import React from "react";

/**
 * Props para MenuButton
 * 
 * Configuración de botón de elemento de navegación lateral.
 */
interface MenuButtonProps {
  /** Etiqueta de texto de la sección o ruta (ej. "Manuals", "Manager") */
  text: string;

  /** Elemento o icono representativo de la opción */
  icon?: React.ReactNode;

  /**
   * Indica si la ruta correspondiente se encuentra activa.
   * @defaultValue false
   */
  isActive?: boolean;

  /** Callback ejecutado al pulsar el botón de navegación */
  onClick?: () => void;
}

/**
 * Decisiones clave:
 * - Patrón: botón vertical de navegación táctil optimizado para dashboards y paneles laterales.
 * - Tokens y medidas de Figma: `w-31.25` (125px) con radio `rounded-[14px]` y padding `p-3` crea un target táctil ergonómico.
 * - Inversión de contraste: en estado activo conmuta a fondo `#102137` con texto e icono en blanco puro para máxima notoriedad visual.
 */
export function MenuButton({
  text,
  icon,
  isActive = false,
  onClick,
}: MenuButtonProps) {
  const backgroundColor = isActive
    ? "bg-[#102137]"
    : "bg-transparent hover:bg-neutral-100";
  const textColor = isActive ? "text-white" : "text-[#102137]";
  const iconColor = isActive ? "text-white" : "text-[#102137]";

  return (
    <button
      type="button"
      onClick={onClick}
      // w-31.25 (125px) y rounded-[14px]: Dimensiones exactas de Figma para crear una cuadrícula táctil homogénea
      className={`flex flex-col items-center justify-center gap-2 rounded-[14px] p-3 transition-colors w-31.25 min-w-20 ${backgroundColor} ${textColor}`}
    >
      {/* Icono de navegación contextual */}
      {icon && (
        <div className={`relative size-5 shrink-0 ${iconColor}`}>{icon}</div>
      )}

      {/* Texto de la sección */}
      <span className="text-[14px] font-normal leading-5">{text}</span>
    </button>
  );
}
