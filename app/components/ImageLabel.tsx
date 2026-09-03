/**
 * ImageLabel
 * Átomo visual vertical que combina una miniatura cuadrada con su etiqueta inferior de texto.
 * Se utiliza para ilustrar ingredientes, utensilios, técnicas o alérgenos en cuadrículas o listas.
 */

import Image from "next/image";

interface ImageLabelProps {
  imageSrc: string;
  text: string;
  alt?: string;
}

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
        priority
        width={56}
        height={56}
        className={imageStyles}
      />
      <div className={labelStyles}>{text}</div>
    </div>
  );
}

