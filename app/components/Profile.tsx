/**
 * Profile
 * Tarjeta compacta de autoría o perfil de usuario (chef, sous chef, creador).
 * Se utiliza en tarjetas de recetas, manuales o encabezados de autoría.
 */

import Image from "next/image";

interface ProfileProps {
  avatarSrc: string;
  name: string;
  role: string;

  variant?: "default" | "hover";
}

export function Profile({
  avatarSrc,
  name,
  role,
  variant = "default",
}: ProfileProps) {
  const variantStyles = {
    default: "",
    hover: "bg-zinc-100",
  };

  // w-[156.984px]: Ancho exacto definido en el diseño de Figma para encajar en barras laterales y layouts compactos
  const baseStyles =
    "flex w-[156.984px] p-2 items-center gap-3 rounded-xl";

  const finalStyles = `${baseStyles} ${variantStyles[variant]}`;

  return (
    <div className={finalStyles}>
      {/* size-8 (32px) y rounded-full: Proporción balanceada para alinearse con la altura total de las 2 líneas de texto */}
      <Image
        src={avatarSrc}
        alt={name}
        width={32}
        height={32}
        className="size-8 rounded-full"
      />

      {/* w-24: Limita el contenedor de texto según la cuadrícula de Figma */}
      <div className="w-24 inline-flex flex-col justify-start items-start">
        {/* Jerarquía visual: mayor contraste y tamaño para el nombre principal */}
        <div className="text-neutral-950 text-sm font-medium leading-5">
          {name}
        </div>

        {/* Color neutro secundario (gray-500) y menor tamaño (xs) para no competir con el nombre */}
        <div className="text-gray-500 text-xs font-medium leading-4">
          {role}
        </div>
      </div>
    </div>
  );
}


