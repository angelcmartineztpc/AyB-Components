/**
 * ImageLabel
 * Átomo visual vertical que combina una miniatura cuadrada con su etiqueta inferior de texto.
 * Se utiliza para ilustrar ingredientes, utensilios, técnicas o alérgenos en cuadrículas o listas.
 */

import Image from "next/image";

/**
 * Props para ImageLabel
 * 
 * Configuración de la etiqueta ilustrada para ingredientes y utensilios.
 */
interface ImageLabelProps {
  /** Ruta o URL de la imagen del ingrediente o utensilio (ej. "/images/cuchillo.webp") */
  imageSrc: string;

  /** Texto descriptivo del elemento */
  text: string;

  /** Texto alternativo para accesibilidad (opcional, usa text por defecto) */
  alt?: string;
}

/**
 * Decisiones clave:
 * - Patrón: átomo de datos que asocia imagen cuadrada con texto alineado al centro.
 * - Tokens y medidas de Figma: `size-14` (56px) con `rounded-[10px]` fija la dimensión estándar del recetario.
 * - Accesibilidad: fallback automático `alt ?? text` garantiza compatibilidad con lectores de pantalla.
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
      <Image
        src={imageSrc}
        alt={imageAlt}
        width={56}
        height={56}
        className={imageStyles}
      />
      <div className={labelStyles}>{text}</div>
    </div>
  );
}

