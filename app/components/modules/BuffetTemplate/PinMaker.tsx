/**
 * PinMaker
 * Marcador gráfico interactivo en forma de pin para geoposicionar estaciones sobre el plano del buffet.
 * Presenta una cápsula con el nombre de la estación y una flecha indicadora con color corporativo #B88F69.
 */

"use client";

/**
 * Props para PinMaker
 * 
 * Configuración visual y eventos de interacción del pin sobre el plano arquitectónico.
 */
interface PinMakeProps {
  /** Nombre o etiqueta visible de la estación (ej. "Cold Station", "Postres") */
  label: string;

  /**
   * Estado de selección del pin en el lienzo.
   * Si es true, añade resplandor exterior (`ring-2`) y mayor grosor de borde.
   * @defaultValue false
   */
  active?: boolean;

  /** Callback ejecutado al pulsar el pin para seleccionar la estación */
  onClick?: () => void;
}

/**
 * Decisiones clave:
 * - Patrón: átomo visual compuesto (cápsula + triángulo SVG) diseñado para posicionarse absolutamente mediante `x, y` porcentuales en `BuffetCanvas`.
 * - Tokens y medidas de Figma: color dorado/bronce `#B88F69` define la identidad de las estaciones; `outline-offset-[-3px]` garantiza borde interior nítido sin agrandar la píldora.
 * - Feedback de estado: cuando `active` es true, aplica `outline-4` y `ring-2 ring-[#B88F69]/40` para enfocar la estación seleccionada sobre el mapa.
 * - Accesibilidad: `<button type="button">` con `aria-pressed={active}` para control por teclado y lectores de pantalla.
 */
export function PinMaker({ label, active = false, onClick }: PinMakeProps) {
  const pillStyles = active
    ? "outline-4 outline-offset-[-4px] ring-2 ring-[#B88F69]/40"
    : "outline-[3px] outline-offset-[-3px]";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className="group inline-flex flex-col items-center"
    >
      {/* Cápsula superior con la etiqueta de la estación */}
      <span
        className={`h-7 px-3 bg-white rounded-full outline outline-[#B88F69] flex items-center justify-center whitespace-nowrap transition-shadow group-hover:shadow-md ${pillStyles}`}
      >
        <span className="text-xs font-medium text-neutral-900">{label}</span>
      </span>

      {/* Flecha indicadora apuntando hacia la coordenada del mapa */}
      <svg width="16" height="12" viewBox="0 0 16 12" className="-mt-px">
        <path d="M0 0H16L8 12L0 0Z" fill="#B88F69" />
      </svg>
    </button>
  );
}
