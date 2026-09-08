  /**
   * Lightbox
   * Visor inmersivo a pantalla completa para inspeccionar fotografías de recetas y preparaciones técnicas en alta resolución.
   * Se utiliza al activar el modo zoom desde fichas de detalle como RecipeHero.
   */

  "use client";

  import Image from "next/image";
  import { useState, useEffect } from "react";
  import { IconX, IconChevronLeft, IconChevronRight } from "@tabler/icons-react";

  /**
   * Representa una imagen con metadatos dentro del visor Lightbox.
   */
  export interface LightboxImage {
    /** Ruta o URL de la fotografía en alta resolución (ej. "/images/wagyu-pictogram.webp") */
    src: string;

    /** Texto alternativo para accesibilidad y lectores de pantalla */
    alt: string;

    /** Etiqueta visible del modo o fase de preparación (ej. "Pictogram", "Mise en Place") */
    label: string;
  }

  /**
   * Props para Lightbox
   * 
   * Configuración del visor modal inmersivo con soporte para galería múltiple y teclado.
   */
  interface LightboxProps {
    /** Arreglo de fotografías disponibles para visualización y navegación */
    images: LightboxImage[];

    /**
     * Índice de la imagen que se mostrará inicialmente al abrir el visor.
     * @defaultValue 0
     */
    initialIndex?: number;

    /** Callback ejecutado para cerrar el visor modal */
    onClose: () => void;
  }

  /**
   * Decisiones clave:
   * - Patrón: componente modal compuesto que encapsula estado de índice activo, navegación por teclado y bloqueo de scroll global.
   * - Tokens y medidas de Figma: `h-140 w-140` (560px × 560px) con `rounded-[40px]` emula el marco visual amplio de RecipeHero.
   * - Responsive: `max-w-[80vw] aspect-square` previene desbordamiento en pantallas medianas o tablets.
   * - Lógica condicional: `hasMultipleImages` oculta flechas y puntos si solo existe una foto, eliminando controles innecesarios.
   * - Accesibilidad: bloquea scroll del body en `useEffect`, captura tecla `Escape` y flechas direccionales.
   */
  export function Lightbox({
    images,
    initialIndex = 0,
    onClose,
  }: LightboxProps) {
    const [currentIndex, setCurrentIndex] = useState(initialIndex);

    // Bloquea el scroll del body para evitar desplazamiento de fondo y habilita atajos de teclado estándar para accesibilidad modal
    useEffect(() => {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
        if (e.key === "ArrowLeft" && currentIndex > 0) {
          setCurrentIndex((i) => i - 1);
        }
        if (e.key === "ArrowRight" && currentIndex < images.length - 1) {
          setCurrentIndex((i) => i + 1);
        }
      };

      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);

      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    }, [currentIndex, images.length, onClose]);

    const currentImage = images[currentIndex];
    // Si la receta cuenta con una sola imagen, se omiten controles de navegación para no generar ruido visual innecesario
    const hasMultipleImages = images.length > 1;

    if (!currentImage) return null;

    const goToPrevious = () => {
      if (currentIndex > 0) setCurrentIndex((i) => i - 1);
    };

    const goToNext = () => {
      if (currentIndex < images.length - 1) setCurrentIndex((i) => i + 1);
    };

    return (
      // bg-black/80 y backdrop-blur-sm aíslan el contenido subyacente para enfocar la atención en el análisis del platillo
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label="Visor de imagen"
      >
        {/* stopPropagation evita que los clics de interacción dentro del visor cierren involuntariamente el modal */}
        <div
          className="flex flex-col items-center justify-center gap-14"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Título dinámico sincronizado con la fase de preparación actual (ej. "Pictogram" vs "Mise en Place") */}
          <div className="text-2xl font-semibold text-white">
            {currentImage.label}
          </div>

          {/* h-140 (560px): Altura fija de Figma que define la escala del visor en escritorios y tablets */}
          <div className="flex h-140 items-center justify-center gap-6 rounded-3xl">
            {/* Oculto si es imagen única; navegación lineal deshabilitada en el extremo inicial para indicar fin de lista */}
            {hasMultipleImages && (
              <button
                type="button"
                onClick={goToPrevious}
                disabled={currentIndex === 0}
                className="flex h-11 items-center justify-center rounded-full bg-white/50 px-3 py-2 backdrop-blur-[2.5px] transition-colors hover:bg-white/60 disabled:cursor-not-allowed disabled:opacity-50"
                aria-label="Imagen anterior"
              >
                <IconChevronLeft size={24} className="text-neutral-950" stroke={1.2} />
              </button>
            )}

            {/* w-140 (560px) con max-w-[80vw]: Regla defensiva responsive para evitar que el visor desborde pantallas compactas */}
            <div className="relative h-full w-140 max-w-[80vw] aspect-square">
              {/* rounded-[40px]: Radio amplio de esquina especificado en Figma para emular la curvatura de RecipeHero */}
              <div className="relative h-full w-full overflow-hidden rounded-[40px] bg-white">
                {/* priority fuerza la descarga inmediata al abrirse la experiencia inmersiva */}
                <Image
                  src={currentImage.src}
                  alt={currentImage.alt}
                  fill
                  sizes="80vw"
                  priority
                  className="object-cover"
                />
              </div>

              {/* text-[#717182]: Tono neutro suave de Figma para el icono de cierre que no compite con la fotografía */}
              <button
                type="button"
                onClick={onClose}
                className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-white transition-colors hover:bg-neutral-100"
                aria-label="Cerrar"
              >
                <IconX size={20} className="text-[#717182]" stroke={2} />
              </button>
            </div>

            {/* Navegación lineal deshabilitada en el último elemento para evitar saltos inesperados de ciclo */}
            {hasMultipleImages && (
              <button
                type="button"
                onClick={goToNext}
                disabled={currentIndex === images.length - 1}
                className="flex h-11 items-center justify-center rounded-full bg-white/50 px-3 py-2 backdrop-blur-[2.5px] transition-colors hover:bg-white/60 disabled:cursor-not-allowed disabled:opacity-50"
                aria-label="Imagen siguiente"
              >
                <IconChevronRight size={24} className="text-neutral-950" stroke={1.2} />
              </button>
            )}
          </div>

          {/* Indicador de puntos */}
          {/* rounded-[50px] y backdrop-blur-[20px]: Cápsula flotante translúcida para contrastar los indicadores sobre fotos oscuras */}
          {hasMultipleImages && (
            <div className="flex items-center justify-center gap-2 rounded-[50px] px-6 py-5 backdrop-blur-[20px]">
              {images.map((_, index) => (
                <div
                  key={index}
                  // Contraste pleno (100% opacidad) para la imagen activa vs opacidad atenuada (40%) para las secundarias
                  className={`size-2 rounded-full transition-colors ${
                    index === currentIndex ? "bg-white" : "bg-white/40"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

