/**
 * RecipeCompact
 * Tarjeta horizontal compacta para mostrar recetas en listas de resultados, paneles laterales o sugerencias.
 * Optimizada para explorar múltiples recetas en poco espacio vertical sin perder información clave.
 */

import Image from "next/image";
import { IconClock, IconUser } from "@tabler/icons-react";
import { Tag } from "./ui/Tag";

interface RecipeCompactProps {
  imageSrc: string;
  title: string;
  description: string;
  time: string;
  chef: string;
  variant?: "default" | "hover";
  onClick?: () => void;
}

export function RecipeCompact({
  imageSrc,
  title,
  description,
  time,
  chef,
  variant = "default",
  onClick,
}: RecipeCompactProps) {
  const variantStyles = {
    default: "bg-white",
    hover: "bg-zinc-100",
  };

  // w-[579px] y h-[130px]: Proporción horizontal exacta de Figma para listas de 2 columnas o vistas divididas
  const baseCardStyles =
    "flex w-[579px] h-[130px] p-4 items-start gap-4 rounded-2xl border border-black/10 cursor-pointer transition-colors duration-200 hover:bg-zinc-100";

  const cardStyles = `${baseCardStyles} ${variantStyles[variant]}`;

  return (
    <div onClick={onClick} className={cardStyles} role="button" tabIndex={0}>
      {/* w-32 h-24 (4:3) y shrink-0 aseguran que la miniatura mantenga su aspecto sin ser comprimida por textos largos */}
      <div className="w-32 h-24 shrink-0">
        <Image
          src={imageSrc}
          alt={title}
          width={128}
          height={96}
          className="w-full h-full object-cover rounded-[10px]"
        />
      </div>

      <div className="flex-1 flex flex-col justify-start gap-1 min-w-0">
        <h3 className="text-lg font-semibold text-neutral-950 leading-7 truncate">
          {title}
        </h3>

        {/* line-clamp-1 previene que descripciones largas desborden o rompan la altura fija de 130px */}
        <p className="text-sm text-gray-500 line-clamp-1">
          {description}
        </p>

        {/* Reutiliza el átomo Tag (modo ghost) para estandarizar los metadatos de tiempo y chef */}
        <div className="flex gap-2 pt-0.5">
          <Tag
            text={time}
            variant="ghost"
            icon={<IconClock size={14} className="text-gray-500" />}
          />

          <Tag
            text={chef}
            variant="ghost"
            icon={<IconUser size={14} className="text-gray-500" />}
          />
        </div>
      </div>
    </div>
  );
}