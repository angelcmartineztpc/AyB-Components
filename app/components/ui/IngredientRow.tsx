/**
 * IngredientRow
 * Fila atómica de tabla para mostrar la información técnica de un ingrediente.
 * Se utiliza dentro de CustomTable u otros desgloses de recetas para listar insumos, cortes y procesos.
 */

import Image from "next/image";

/**
 * Props para IngredientRow
 * 
 * Configuración de fila de desglose de materia prima en la tabla de ingredientes.
 */
interface IngredientRowProps {
  /** Cantidad o gramaje con unidad (ej. "200 g", "2 uds", 150) */
  quantity: string | number;

  /** Nombre de la materia prima o ingrediente */
  name: string;

  /** Ruta o URL de la fotografía miniatura del ingrediente */
  imageSrc?: string;

  /** Técnica o proceso aplicado al ingrediente (ej. "Blanqueado", "Salteado") */
  process?: string;

  /** Tipo o técnica de corte requerido (ej. "Brunoise", "Juliana") */
  cutType?: string;

  /**
   * Indica si el ingrediente es una subreceta navegable con ficha propia.
   * @defaultValue false
   */
  isSubrecipe?: boolean;

  /** Callback ejecutado al pulsar sobre el nombre cuando es una subreceta */
  onNameClick?: () => void;
}

/**
 * Decisiones clave:
 * - Patrón: fila de tabla desacoplada basada en flexbox con anchos fijos sincronizados con `TableHeader`.
 * - Tokens y medidas de Figma: `size-12` (48px) con `rounded-[10px]` para miniaturas; anchos `w-28` y `w-64` mantienen alineación de columnas.
 * - Jerarquía y enlaces: si `isSubrecipe` es true, aplica `text-[#254d6e]` y `hover:underline` para indicar affordance de navegación.
 * - Valores vacíos: muestra guion `—` con `text-[#bfbfbf]` para evitar huecos en blanco sin saturar visualmente.
 */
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