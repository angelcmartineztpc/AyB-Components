/**
 * RecipeHero
 * Cabecera visual principal para la vista detallada de receta.
 * Ofrece alternancia fluida (crossfade) entre la presentación final (Pictogram) y la preparación técnica (Mise en Place), con botón de zoom.
 */

"use client";

import Image from "next/image";
import { useState } from "react";
import { IconZoomIn } from "@tabler/icons-react";
import { SegmentedControl, type SegmentOption } from "./ui/SegmentedControl";

interface Recipe {
  title: string;
  miseEnPlaceImage?: string;
}

interface RecipeHeroProps {
  recipe: Recipe;
  heroTab: SegmentOption;
  onHeroTabChange: (value: SegmentOption) => void;
  hasMise: boolean;
  heroImage: string;
  onZoom?: () => void;
}

export function RecipeHero({
  recipe,
  heroTab,
  onHeroTabChange,
  hasMise,
  heroImage,
  onZoom,
}: RecipeHeroProps) {
  // Manejo de fallbacks visuales para evitar espacios en blanco si una imagen remota o local falla al cargar
  const [pictogramError, setPictogramError] = useState(false);
  const [miseError, setMiseError] = useState(false);

  const finalHeroImage = pictogramError ? "/placeholder-recipe.jpg" : heroImage;
  const finalMiseImage = miseError
    ? "/placeholder-recipe.jpg"
    : recipe.miseEnPlaceImage;

  // absolute inset-0 y transition-opacity permiten una transición cruzada (crossfade) sin saltos de layout
  const baseImageStyles =
    "absolute inset-0 size-full object-cover transition-opacity duration-500 ease-in-out";

  return (
    // w-134 h-125 (536x500px) y rounded-[40px]: Proporción visual fija y curvatura amplia de Figma para el visor principal
    <div className="relative w-134 h-125 bg-black overflow-hidden rounded-[40px]">
      {/* priority optimiza el LCP (Largest Contentful Paint) cargando la imagen principal de inmediato */}
      <Image
        alt={recipe.title}
        className={`${baseImageStyles} ${
          hasMise && heroTab === "miseInPlace" ? "opacity-0" : "opacity-100"
        }`}
        src={finalHeroImage}
        fill
        sizes = "536px"
        priority
        onError={() => setPictogramError(true)}
      />

      {/* Solo se monta la imagen técnica si la receta contiene Mise en Place registrado */}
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

      {/* bg-white/40 y rounded-3xl: Botón translúcido flotante que asegura visibilidad en fotos oscuras o claras */}
      <button
        type="button"
        onClick={onZoom}
        className="absolute right-4 top-4 h-11 px-3 py-2 bg-white/40 rounded-3xl inline-flex justify-center items-center hover:bg-white/50 transition-colors"
        aria-label="Zoom image"
      >
        <IconZoomIn size={24} className="text-neutral-950" stroke={2} />
      </button>

      {/* pointer-events-none en el contenedor evita bloquear interacción con la foto fuera del control segmentado */}
      {hasMise && (
        <div className="absolute bottom-6 left-0 right-0 flex justify-center pointer-events-none">
          <div className="pointer-events-auto">
            {/* Reutiliza el átomo SegmentedControl para alternar entre los modos de vista */}
            <SegmentedControl
              value={heroTab}
              onChange={onHeroTabChange}
              disabled={false}
            />
          </div>
        </div>
      )}
    </div>
  );
}

