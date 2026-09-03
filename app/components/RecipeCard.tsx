/**
 * RecipeCard
 * Tarjeta vertical principal para la presentación destacada de recetas en catálogos y cuadrículas de exploración.
 * Combina fotografía de platillo con etiquetas flotantes, título, descripción y metadatos de autoría/tiempo.
 */

import Image from "next/image";
import { IconClock, IconChefHat } from "@tabler/icons-react";
import { Tag } from "./ui/Tag";

interface RecipeCardProps {
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  time: string;
  chef: string;
  variant?: "default" | "hover";
}

export function RecipeCard({
  title,
  description,
  imageUrl,
  tags,
  time,
  chef,
  variant = "default",
}: RecipeCardProps) {
  // Sombra de elevación suave definida en los tokens de Figma para dar feedback de interactividad al pasar el cursor
  const variantStyles = {
    default: "",
    hover: "shadow-[0px_4px_15px_2px_rgba(197,197,197,0.25)]",
  };

  // w-72 min-w-72 (288px) y rounded-3xl: Proporción vertical fija de Figma para mantener consistencia en cuadrículas
  // outline-1 outline-black/10 delimita la tarjeta en fondos blancos sin alterar el tamaño del contenedor (evita saltos en grid)
  const containerStyles = `
    w-72 min-w-72 bg-white rounded-3xl outline outline-1 outline-black/10
    inline-flex flex-col justify-start items-start overflow-hidden
    ${variantStyles[variant]}
  `;

  return (
    <div className={containerStyles.trim()}>
      {/* h-52 (208px): Altura fija de cabecera que estandariza la proporción fotográfica de todas las recetas */}
      <div className="relative w-full h-52">
        <Image
          src={imageUrl}
          alt={title}
          fill
          priority
          sizes="(max-width: 768px) 280px, 280px"
          className="object-cover"
        />
        {/* Chips flotantes sobre la foto: variant="default" (fondo translúcido oscuro) asegura legibilidad sobre cualquier imagen */}
        <div className="left-2 bottom-2 absolute inline-flex justify-start items-start gap-2">
          {tags.map((tag, idx) => (
            <Tag key={idx} text={tag} variant="default" />
          ))}
        </div>
      </div>

      <div className="self-stretch p-4 flex flex-col justify-start items-start gap-1">
        <h3 className="text-neutral-950 text-lg font-semibold leading-7">
          {title}
        </h3>

        {/* line-clamp-2 equilibra la cantidad de texto visible y preserva una altura uniforme entre tarjetas contiguas */}
        <p className="text-gray-500 text-sm font-normal leading-5 line-clamp-2">
          {description}
        </p>

        {/* Reutiliza el átomo Tag en modo ghost para metadatos secundarios de tiempo y chef sin recargar la tarjeta de bordes */}
        <div className="inline-flex justify-start items-center gap-4 pt-2">
          <Tag
            text={time}
            variant="ghost"
            icon={<IconClock size={14} />}
          />
          <Tag
            text={chef}
            variant="ghost"
            icon={<IconChefHat size={14} />}
          />
        </div>
      </div>
    </div>
  );
}