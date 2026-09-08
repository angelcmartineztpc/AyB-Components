/**
 * ManualCard
 * Tarjeta visual para representar un manual culinario, recetario por sede o libro operativo.
 * Se utiliza en cuadrículas de exploración, selectores de restaurante y carruseles de navegación.
 */

import { IconFileDescription, IconMapPin } from "@tabler/icons-react";
import Image from "next/image";

/**
 * Props para ManualCard
 * 
 * Configuración visual de la tarjeta de manual o recetario de sede.
 */
interface ManualCardProps {
  /** URL o ruta de la fotografía de portada del restaurante/manual (ej. "/images/TGB.webp") */
  imageUrl: string;

  /** Fecha formateada de la última revisión del manual (ej. "15, Sep, 2026") */
  lastUpdate: string;

  /** Texto con la cantidad de recetas incluidas (ej. "50 recipes") */
  recipeCount: string;

  /** Nombre del restaurante o sede culinaria (ej. "Grand Palace") */
  restaurantName: string;

  /** Callback opcional al hacer clic sobre la tarjeta para abrir el recetario */
  onClick?: () => void;
}

/**
 * Decisiones clave:
 * - Patrón: tarjeta interactiva como disparador de navegación (link/button affordance).
 * - Tokens y medidas de Figma: `h-[214px] min-w-[280px]` con radio `rounded-[24px]` fijan el aspecto de portada.
 * - UX visual: combina degradado al 55% con máscara de desenfoque progresivo (`backdropFilter: blur(14px)` + `maskImage`) para legibilidad sin cortes duros.
 * - Lógica defensiva: `min-w-0` y `truncate` evitan que nombres extensos de sedes rompan la alineación de metadatos.
 */
export function ManualCard({
  imageUrl,
  lastUpdate,
  recipeCount,
  restaurantName,
  onClick,
}: ManualCardProps) {
  // h-[214px], min-w-[280px] y rounded-[24px]: Proporción de tarjeta y radio amplio especificados en Figma
  const baseStyles =
    "relative h-[214px] min-w-[280px] rounded-[24px] overflow-hidden bg-white cursor-pointer transition-all duration-200";

  // Microinteracción de elevación física (sombra suave + escala sutil) para comunicar interactividad al usuario
  const interactiveStyles =
    "hover:shadow-[0px_12px_32px_rgba(0,0,0,0.16)] hover:scale-[1.015] active:scale-[1.005]";

  return (
    <div className={`${baseStyles} ${interactiveStyles}`} onClick={onClick}>
      <Image
        src={imageUrl}
        alt={restaurantName}
        fill
        className="object-cover"
        sizes="280px"
      />

      {/* Degradado en la mitad inferior (55%) para dar contraste al texto sin oscurecer toda la portada */}
      <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to from-[rgba(0,0,0,0.65)] via-[rgba(0,0,0,0.08)] to-transparent" />

      {/* Progressive blur: combina desenfoque con máscara lineal para desvanecer el fondo suavemente hacia arriba */}
      <div
        className="absolute bottom-0 left-0 right-0 flex flex-col gap-1 p-4"
        style={{
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          maskImage: "linear-gradient(to top, black 65%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to top, black 65%, transparent 100%)",
        }}
      >
        {/* tracking-[-0.44px]: Ajuste óptico de interletraje de Figma para tipografía compacta */}
        <p className="font-sans text-xs text-white tracking-[-0.44px]">
          Last update: {lastUpdate}
        </p>

        <div className="flex gap-4 items-center pt-0.5">
          {/* text-[#d5d5d5]: Tono neutro claro para diferenciar metadatos secundarios sin restar contraste */}
          <div className="flex gap-1 items-center">
            <IconFileDescription
              size={14}
              className="text-[#d5d5d5] shrink-0"
              strokeWidth={1.2}
            />
            <p className="font-sans text-xs text-[#d5d5d5] whitespace-nowrap">
              {recipeCount}
            </p>
          </div>

          {/* min-w-0 y truncate previenen que nombres largos de sede o restaurante rompan la fila de metadatos */}
          <div className="flex gap-1 items-center min-w-0">
            <IconMapPin
              size={14}
              className="text-[#d5d5d5] shrink-0"
              strokeWidth={1.2}
            />
            <p className="font-sans text-xs text-[#d5d5d5] truncate">
              {restaurantName}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

