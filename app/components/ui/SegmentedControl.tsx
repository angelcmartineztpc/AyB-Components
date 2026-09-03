/**
 * SegmentedControl
 * Control segmentado flotante para alternar entre modos de visualización sobre la fotografía principal (Hero).
 * Utilizado para alternar entre "Pictogram" (presentación final) y "Mise in Place" (preparación previa).
 */

// Tipo de unión exportado para sincronizar las opciones válidas con RecipeHero y vistas padre
export type SegmentOption = "pictogram" | "miseInPlace";

interface SegmentedControlProps {
  value: SegmentOption;
  onChange: (value: SegmentOption) => void;
  disabled?: boolean;
}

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

