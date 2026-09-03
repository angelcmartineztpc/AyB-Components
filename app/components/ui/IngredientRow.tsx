/**
 * IngredientRow
 * Fila atómica de tabla para mostrar la información técnica de un ingrediente.
 * Se utiliza dentro de CustomTable u otros desgloses de recetas para listar insumos, cortes y procesos.
 */

import Image from "next/image";

interface IngredientRowProps {
  quantity: string | number;
  name: string;
  imageSrc?: string;
  process?: string;
  cutType?: string;
  isSubrecipe?: boolean;
  onNameClick?: () => void;
}

export function IngredientRow({
  quantity,
  name,
  imageSrc,
  process,
  cutType,
  isSubrecipe = false,
  onNameClick,
}: IngredientRowProps) {
  // text-[#254d6e]: Azul enlace que otorga asequibilidad visual (affordance) de elemento navegable cuando es subreceta
  const nameVariants = {
    subrecipe: "text-[#254d6e] hover:underline cursor-pointer",
    normal: "text-[#0a0a0a]",
  };

  const containerStyles = "flex items-center border-b border-black/10 px-4 py-3 text-sm";

  // text-[#bfbfbf]: Baja opacidad para valores vacíos ("—") para reducir ruido visual y priorizar ingredientes con procesos especiales
  const emptyValueStyles = "text-[#bfbfbf]";
  const filledValueStyles = "text-[#0a0a0a]";

  const nameVariant = isSubrecipe ? "subrecipe" : "normal";

  return (
    <div className={containerStyles}>
      {/* w-28: Ancho fijo sincronizado con TableHeader para evitar desalineación de columnas sin requerir un <table> nativo */}
      <div className="w-28">{quantity}</div>

      {/* w-64: Espacio reservado para foto y texto de ingrediente */}
      <div className="flex w-64 items-center gap-2">
        {imageSrc && (
          // size-12 (48px) y rounded-[10px]: Medida exacta de Figma para miniaturas de insumos
          <Image
            src={imageSrc}
            alt={name}
            width={48}
            height={48}
            className="size-12 rounded-[10px] object-cover shrink-0"
          />
        )}
        <button
          type="button"
          className={`text-left font-medium ${nameVariants[nameVariant]} ${
            !onNameClick ? "cursor-default" : ""
          }`}
          onClick={onNameClick}
          disabled={!onNameClick}
        >
          {name}
        </button>
      </div>

      {/* Columnas auxiliares con ancho estandarizado (w-28) */}
      <div className={`w-28 ${process ? filledValueStyles : emptyValueStyles}`}>
        {process || "—"}
      </div>

      <div className={`w-28 ${cutType ? filledValueStyles : emptyValueStyles}`}>
        {cutType || "—"}
      </div>
    </div>
  );
}