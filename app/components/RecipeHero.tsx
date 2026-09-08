/**
 * RecipeHero
 * Cabecera visual principal para la vista detallada de receta.
 * Ofrece alternancia fluida (crossfade) entre la presentación final (Pictogram) y la preparación técnica (Mise en Place), con visor inmersivo Lightbox integrado.
 */

"use client";

import Image from "next/image";
import { useState } from "react";
import { IconZoomIn } from "@tabler/icons-react";
import { SegmentedControl, type SegmentOption } from "./ui/SegmentedControl";
import { Lightbox, type LightboxImage } from "./Lightbox";

/**
 * Datos mínimos de la receta requeridos por la cabecera hero.
 */
interface Recipe {
  /** Título del platillo o preparación */
  title: string;

  /** Ruta o URL de la fotografía técnica de preparación (Mise en Place) */
  miseEnPlaceImage?: string;
}

/**
 * Props para RecipeHero
 * 
 * Configuración del visor visual principal de la receta.
 */
interface RecipeHeroProps {
  /** Receta con su información básica de imágenes */
  recipe: Recipe;

  /** Pestaña activa actual ("pictogram" o "miseInPlace") */
  heroTab: SegmentOption;

  /** Callback al cambiar de pestaña en el control segmentado */
  onHeroTabChange: (value: SegmentOption) => void;

  /** Bandera booleana que indica si la receta dispone de imagen de Mise en Place */
  hasMise: boolean;

  /** Ruta o URL de la fotografía principal del platillo terminado */
  heroImage: string;

  /** Callback opcional ejecutado al abrir el visor de zoom */
  onZoom?: () => void;
}

/**
 * Decisiones clave:
 * - Patrón: visor interactivo compuesto que orquesta cambio de vista (Pictogram vs Mise) y modal inmersivo `Lightbox`.
 * - Tokens y medidas de Figma: `w-134 h-125` (536px × 500px) con radio `rounded-[40px]` define el estándar visual hero.
 * - Transición: técnica de crossfade con `transition-opacity duration-500` manteniendo ambas fotos montadas para evitar saltos.
 * - Lógica condicional: si `hasMise` es false, el `SegmentedControl` no se renderiza y la galería modal solo ofrece 1 imagen.
 * - Sincronización: `lightboxInitialIndex` abre el visor en la imagen que el usuario estaba observando en la cabecera.
 */
export function RecipeHero({
  recipe,
  heroTab,
  onHeroTabChange,
  hasMise,
  heroImage,
  onZoom,
}: RecipeHeroProps) {
  const [pictogramError, setPictogramError] = useState(false);
  const [miseError, setMiseError] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const finalHeroImage = pictogramError ? "/images/image-4.webp" : heroImage;
  const finalMiseImage = miseError
    ? "/images/image-4.webp"
    : recipe.miseEnPlaceImage;

  const baseImageStyles =
    "absolute inset-0 size-full object-cover transition-opacity duration-500 ease-in-out";

  // PORQUÉ labels obligatorios:
  // El Lightbox muestra estos como títulos en grande.
  // Cada imagen necesita identificarse claramente ("Pictogram" o "Mise en Place")
  const lightboxImages: LightboxImage[] = hasMise
    ? [
        {
          src: finalHeroImage,
          alt: recipe.title,
          label: "Pictogram",
        },
        {
          src: finalMiseImage || "/Overlay.webp",
          alt: "Mise en Place",
          label: "Mise en Place",
        },
      ]
    : [
        {
          src: finalHeroImage,
          alt: recipe.title,
          label: "Pictogram",
        },
      ];

  // PORQUÉ initialIndex dinámico:
  // El usuario estaba viendo Mise → el lightbox abre en Mise (índice 1)
  // El usuario estaba viendo Pictogram → el lightbox abre en Pictogram (índice 0)
  // Mantiene coherencia visual
  const lightboxInitialIndex = hasMise && heroTab === "miseInPlace" ? 1 : 0;

  // PORQUÉ handleZoom:
  // Abre el lightbox y llama onZoom para compatibilidad con page.tsx
  const handleZoom = () => {
    setIsLightboxOpen(true);
    onZoom?.();
  };

  return (
    <>
      <div className="relative w-134 h-125 bg-black overflow-hidden rounded-[40px]">
        {/* Imagen Pictogram (crossfade con Mise en Place) */}
        <Image
          alt={recipe.title}
          className={`${baseImageStyles} ${
            hasMise && heroTab === "miseInPlace" ? "opacity-0" : "opacity-100"
          }`}
          src={finalHeroImage}
          fill
          sizes="536px"
          priority
          onError={() => setPictogramError(true)}
        />

        {/* Imagen Mise en Place (opcional, con crossfade) */}
        {hasMise && finalMiseImage && (
          <Image
            alt="Mise en Place"
            className={`${baseImageStyles} ${
              heroTab === "miseInPlace" ? "opacity-100" : "opacity-0"
            }`}
            src={finalMiseImage}
            fill
            sizes="536px"
            priority={heroTab === "miseInPlace"}
            onError={() => setMiseError(true)}
          />
        )}

        {/* Botón Zoom - abre el lightbox */}
        <button
          type="button"
          onClick={handleZoom}
          className="absolute right-4 top-4 h-11 px-3 py-2 bg-white/40 rounded-3xl inline-flex justify-center items-center hover:bg-white/50 transition-colors"
          aria-label="Zoom image"
        >
          <IconZoomIn size={24} className="text-neutral-950" stroke={2} />
        </button>

        {/* SegmentedControl para cambiar entre Pictogram y Mise en Place */}
        {hasMise && (
          <div className="absolute bottom-6 left-0 right-0 flex justify-center pointer-events-none">
            <div className="pointer-events-auto">
              <SegmentedControl
                value={heroTab}
                onChange={onHeroTabChange}
                disabled={false}
              />
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal - renderizado condicional */}
      {isLightboxOpen && (
        <Lightbox
          images={lightboxImages}
          initialIndex={lightboxInitialIndex}
          onClose={() => setIsLightboxOpen(false)}
        />
      )}
    </>
  );
}
