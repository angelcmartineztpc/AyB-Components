/**
 * ImageLabel
 * Átomo visual vertical que combina una miniatura cuadrada con su etiqueta inferior de texto.
 * Se utiliza para ilustrar ingredientes, utensilios, técnicas o alérgenos en cuadrículas o listas.
 */

import Image from "next/image";

/**
 * Props para ImageLabel
 * 
 * Interfaz orientada a contenido para renderizar un insumo o herramienta
 * con imagen representativa y texto descriptivo.
 */
interface ImageLabelProps {
  /** Ruta o URL de la imagen del ingrediente o utensilio (ej. "/images/wagyu.webp") */
  imageSrc: string;

  /** Texto descriptivo o nombre del ingrediente/técnica (ej. "Wagyu Ribeye", "Cuchillo Chef") */
  text: string;

  /**
   * Texto alternativo para accesibilidad.
   * Opcional: si se omite, se usa el valor de `text` como fallback.
   */
  alt?: string;
}

/**
 * Decisiones clave:
 * - Patrón: componente atómico puro basado en props de datos para máxima reusabilidad en listas y fichas.
 * - Tokens y medidas de Figma: `size-14` (56px) con `rounded-[10px]` define la proporción cuadrada del recetario.
 * - Lógica condicional: `alt ?? text` asegura que lectores de pantalla siempre tengan descripción accesible.
 * - Composición: utiliza `next/image` con dimensiones fijas para evitar layout shift durante la carga.
 */
export function ImageLabel({ imageSrc, text, alt }: ImageLabelProps) {
  // Fallback de accesibilidad: si no se proporciona un alt explícito, utiliza el nombre visible del elemento
  const imageAlt = alt ?? text;

  const containerStyles =
    "inline-flex flex-col justify-center items-center gap-2 p-2";

  // size-14 (56px) y rounded-[10px]: Medida exacta de Figma para miniaturas de insumos y utensilios
  const imageStyles = "size-14 rounded-[10px] object-cover";

  const labelStyles =
    "text-base font-medium text-neutral-950 text-center leading-6";

  return (
    <div className={containerStyles}>
      {/* Miniatura de imagen */}
      <Image
        src={imageSrc}
        alt={imageAlt}
        priority
        width={56}
        height={56}
        className={imageStyles}
      />
      {/* Etiqueta de texto */}
      <div className={labelStyles}>{text}</div>
    </div>
  );
}


