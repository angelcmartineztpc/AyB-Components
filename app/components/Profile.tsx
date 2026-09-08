/**
 * Profile
 * Tarjeta compacta de autoría o perfil de usuario (chef, sous chef, creador).
 * Se utiliza en tarjetas de recetas, manuales o encabezados de autoría.
 */

import Image from "next/image";

/**
 * Props para Profile
 * 
 * Configuración del componente de perfil de usuario o autor de receta.
 */
interface ProfileProps {
  /** Ruta o URL del avatar fotográfico del chef/usuario (ej. "/avatars/chef-ramsay.webp") */
  avatarSrc: string;

  /** Nombre completo del usuario o chef (ej. "Gordon Ramsay") */
  name: string;

  /** Rol, cargo culinario o rango en cocina (ej. "Executive Chef", "Sous Chef") */
  role: string;

  /**
   * Variante visual de interacción.
   * @defaultValue "default"
   */
  variant?: "default" | "hover";
}

/**
 * Decisiones clave:
 * - Patrón: átomo informativo de autoría con variante para microinteracciones (`default` vs `hover`).
 * - Tokens y medidas de Figma: `w-[156.984px]` con `w-24` en el contenedor de texto asegura ajuste exacto en la barra lateral.
 * - Jerarquía visual: `size-8 rounded-full` alinea el avatar con las 2 líneas de texto (`name` en `text-sm font-medium`, `role` en `text-xs text-gray-500`).
 */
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


