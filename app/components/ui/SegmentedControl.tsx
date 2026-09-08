/**
 * SegmentedControl
 * Control segmentado flotante para alternar entre modos de visualización sobre la fotografía principal (Hero).
 * Utilizado para alternar entre "Pictogram" (presentación final) y "Mise in Place" (preparación previa).
 */

/**
 * Modos de visualización válidos para la fotografía hero de la receta.
 */
export type SegmentOption = "pictogram" | "miseInPlace";

/**
 * Props para SegmentedControl
 * 
 * Configuración del control flotante de modos de fotografía.
 */
interface SegmentedControlProps {
  /** Opción activa actual */
  value: SegmentOption;

  /** Callback al seleccionar un modo de vista */
  onChange: (value: SegmentOption) => void;

  /**
   * Deshabilita la interacción (ej. cuando la receta no dispone de foto de Mise en Place).
   * @defaultValue false
   */
  disabled?: boolean;
}

/**
 * Decisiones clave:
 * - Patrón: componente flotante controlado para alternar mutuamente entre modos de vista fotográfica.
 * - Tokens y medidas de Figma: `bg-white/20 backdrop-blur-sm rounded-full` crea efecto glassmorphism legible sobre cualquier fondo fotográfico.
 * - Accesibilidad y estados: la opción activa recibe fondo blanco sólido con `shadow-sm`; utiliza `role="group"` y `aria-pressed`.
 */
export function SegmentedControl({
  value,
  onChange,
  disabled = false,
}: SegmentedControlProps) {
  const options: { id: SegmentOption; label: string }[] = [
    { id: "pictogram", label: "Pictogram" },
    { id: "miseInPlace", label: "Mise in Place" },
  ];

  // bg-white/20 y backdrop-blur-sm crean un efecto glassmorphism legible sobre fotografías claras u oscuras
  const baseContainerStyles =
    "inline-flex items-center px-3 py-2 bg-white/20 rounded-full gap-2 backdrop-blur-sm";

  // Deshabilita la interacción visual y funcional cuando la receta no dispone de fotografía técnica de Mise en Place
  const disabledContainerStyles = disabled ? "opacity-50 cursor-not-allowed" : "";
  const containerStyles = `${baseContainerStyles} ${disabledContainerStyles}`;

  return (
    <div className={containerStyles} role="group" aria-label="Image view options">
      {options.map((option) => {
        const isActive = value === option.id;

        const buttonStyles = isActive
          ? "bg-white text-neutral-950 shadow-sm"
          : "bg-transparent text-white/60 hover:text-white/80";

        const baseButtonStyles =
          "px-4 py-2 rounded-full text-base font-medium transition-all duration-200";

        const finalButtonStyles = `${baseButtonStyles} ${buttonStyles}`;

        return (
          <button
            key={option.id}
            type="button"
            onClick={() => !disabled && onChange(option.id)}
            disabled={disabled}
            aria-pressed={isActive}
            className={finalButtonStyles}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

