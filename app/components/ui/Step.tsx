/**
 * Step
 * Átomo de indicador circular numerado para listas secuenciales y pasos de recetas.
 * Sirve como base visual para componentes compuestos como DirectionItem y StepItem.
 */

import { Icon } from "@tabler/icons-react";

interface StepProps {
  text: string;
  variant?: "default" | "filled";
}

export function Step({ text, variant = "default" }: StepProps) {
  // w-8 h-8 (32px) y rounded-full: Dimensión estándar de Figma para nodos numéricos en recetas
  const variantStyles = {
    // #F4F3F3: Fondo neutro claro para pasos completados o secundarios
    default:
      "flex w-8 h-8 justify-center items-center rounded-full bg-[#F4F3F3]",
    // #102137: Azul marino corporativo para resaltar el paso actual o seleccionado
    filled:
      "flex w-8 h-8 justify-center items-center rounded-full bg-[#102137]",
  };

  const textStyles = {
    default: "text-gray-900",
    filled: "text-white",
  };

  const finalStyles = `${variantStyles[variant]} ${textStyles[variant]}`;

  return (
    <button className={variantStyles[variant]}>
      <span className={`${textStyles[variant]} text-[14px] font-semibold`}>
        {text}
      </span>
    </button>
  );
}


