/**
 * GallerySection
 * Sección de galería en cuadrícula para previsualizar colecciones fotográficas de una receta (pasos, emplatados o producción).
 * Muestra un conjunto de miniaturas interactivas conectadas a un visor modal Lightbox y un contador para expandir el resto de fotos.
 */

import Image from "next/image";
import { useState } from "react";
import { Lightbox, type LightboxImage } from "./Lightbox";

/**
 * Props para GallerySection
 *
 * Diseñado como un componente de contenido reutilizable, no como variantes.
 * El consumidor decide cuántas imágenes pasar y si mostrar contador.
 */
interface GallerySectionProps {
  /** Título de la galería (ej. "Gallery", "Producción", "Montaje") */
  title: string;

  /** URLs de las imágenes a mostrar en la cuadrícula */
  images: string[];

  /**
   * Cantidad total de imágenes disponibles (real, no visualizadas).
   * Si es mayor que images.length, se muestra un tile contador "+N".
   * Opcional: si no se proporciona o es igual a images.length, no hay contador.
   */
  totalCount?: number;

  /**
   * Callback ejecutado al pulsar el tile contador "+N".
   * Opcional: permite disparar acciones externas como carga diferida o registro de eventos.
   */
  onShowMore?: () => void;
}

/**
 * Decisiones clave:
 * - Props (no variantes): cada sección puede tener distinto título e imágenes sin duplicar componentes (ej. Gallery, Producción, Montaje).
 * - Integración con Lightbox: cada miniatura es un `<button>` que fija `lightboxIndex` para abrir el visor en pantalla completa en esa imagen exacta.
 * - Sincronización del contador: al pulsar el tile "+N", abre el `Lightbox` a partir de la primera imagen adicional (`images.length`) y dispara `onShowMore`.
 * - Tokens y medidas de Figma: `w-36 h-28` (144x112px, ratio 4:3) con `rounded-[10px]` para miniaturas; `outline outline-1 -outline-offset-1 outline-black/10` para borde nítido sin alterar el box model.
 * - bg-black/50 en contador: proporciona contraste sobre la imagen subyacente manteniendo legibilidad del "+N".
 * - Contador condicional: se evalúa solo si `totalCount > images.length` para evitar mostrar "+0".
 */
export function GallerySection({
  title,
  images,
  totalCount,
  onShowMore,
}: GallerySectionProps) {
  // Controla el estado del visor modal Lightbox (índice numérico = abierto, null = cerrado)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Transforma las URLs de imágenes al formato LightboxImage con etiquetas descriptivas para el visor
  const lightboxImages: LightboxImage[] = images.map((src, index) => ({
    src,
    alt: `${title} image ${index + 1}`,
    label: `${title} ${index + 1}`,
  }));

  // Calcular si debe mostrarse el tile contador (+N)
  const showCounter = totalCount !== undefined && totalCount > images.length;

  // Número a mostrar en el contador (total real - imágenes mostradas)
  const remainingCount = totalCount ? totalCount - images.length : 0;

  // Cierra el visor modal restaurando el índice a null
  const closeLightbox = () => setLightboxIndex(null);

  return (
    <>
      {/* Tarjeta contenedora de la galería */}
      <div className="w-full flex flex-col items-start gap-0 p-4 bg-white rounded-2xl outline-1 -outline-offset-1 outline-black/10">
        {/* Título de la sección */}
        <div className="flex flex-col items-start">
          <h3 className="text-lg font-semibold leading-7 text-neutral-950">
            {title}
          </h3>
        </div>

        {/* Grilla de imágenes */}
        <div className="pt-3 flex flex-col items-start">
          <div className="flex flex-wrap items-start gap-2 content-start">
            {/* Miniaturas interactivas (abren Lightbox en el índice seleccionado) */}
            {images.map((src, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="relative w-36 h-28 rounded-[10px] overflow-hidden shrink-0 hover:opacity-80 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                aria-label={`Open ${title} image ${index + 1} in viewer`}
              >
                <Image
                  src={src}
                  alt={`${title} image ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </button>
            ))}

            {/* Tile contador "+N" (solo si hay más imágenes disponibles) */}
            {showCounter && (
              <button
                type="button"
                onClick={() => {
                  setLightboxIndex(images.length);
                  onShowMore?.();
                }}
                className="relative w-36 h-28 rounded-[10px] bg-black/50 flex items-center justify-center overflow-hidden shrink-0 hover:bg-black/60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                aria-label={`Show ${remainingCount} more images`}
              >
                <span className="text-white text-lg font-semibold leading-7">
                  +{remainingCount}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Visor modal Lightbox (renderizado condicional) */}
      {lightboxIndex !== null && (
        <Lightbox
          images={lightboxImages}
          initialIndex={lightboxIndex}
          onClose={closeLightbox}
        />
      )}
    </>
  );
}

