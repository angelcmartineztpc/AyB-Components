/**
 * ModalRecipe
 * Modal interactivo para visualizar los pasos detallados de producción y preparación de recetas en grilla paginada (8 por página).
 * Incluye numeración secuencial global, navegación paginada y confirmación al completar el proceso.
 */

"use client";

import { useState } from "react";
import Image from "next/image";
import { IconX } from "@tabler/icons-react";
import { Button } from "./ui/Button";

// 8 pasos por página = grilla de 2 filas × 4 columnas, tal como en el diseño de Figma
const PAGE_SIZE = 8;

/**
 * Representa un paso individual de producción o preparación culinaria.
 */
export type ModalRecipeStep = {
  /** Ruta o URL de la fotografía del paso técnico (ej. "/images/prep-step-1.webp") */
  src: string;

  /** Explicación o instrucción operativa del paso (ej. "Cortar la carne en medallones de 2 cm") */
  caption: string;
};

/**
 * Props para ModalRecipe
 * 
 * Configuración del modal de producción paginado para guiar la ejecución de la receta.
 */
interface ModalRecipeProps {
  /** Lista completa de pasos secuenciales a paginar */
  steps: ModalRecipeStep[];

  /**
   * Título principal del modal.
   * @defaultValue "Producción"
   */
  title?: string;

  /** Callback al pulsar cerrar o presionar el fondo oscuro */
  onClose: () => void;

  /** Callback opcional ejecutado al finalizar todos los pasos en la última página */
  onComplete?: () => void;
}

/* Badge numerado — flota sobre la imagen, translúcido para verse bien sobre cualquier foto */
function StepBadge({ n }: { n: number }) {
  return (
    <div className="absolute left-1.5 top-1.5 flex size-7 items-center justify-center rounded-full bg-white/45 backdrop-blur-[2px]">
      <span className="select-none text-[11px] font-medium leading-none text-white">
        {n}
      </span>
    </div>
  );
}

/**
 * Decisiones clave:
 * - Patrón: modal de flujo guiado que pagina colecciones largas en bloques de 8 items (2 filas × 4 columnas) para evitar sobrecarga cognitiva en cocina.
 * - Tokens y medidas de Figma: `rounded-[28px]`, `bg-white/72 backdrop-blur-2xl` y sombra multicapa generan efecto frosted glass premium.
 * - Lógica condicional: `isLastPage` cambia la etiqueta y acción del botón principal de "Siguiente" a "Completar"; `isFirstPage` alterna entre "Cerrar" y "Anterior".
 * - Compatibilidad: incluye `WebkitBackdropFilter` explícito para soporte en dispositivos Safari y iPad.
 * - Composición: reutiliza el átomo `Button` con variantes `ghost` y `primary`.
 */
export function ModalRecipe({
  steps,
  title = "Producción",
  onClose,
  onComplete,
}: ModalRecipeProps) {
  const [page, setPage] = useState(0);

  const safeSteps = steps || [];
  const totalPages = Math.max(1, Math.ceil(safeSteps.length / PAGE_SIZE));
  const pageItems = safeSteps.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const isFirstPage = page === 0;
  const isLastPage = page === totalPages - 1;

  const handlePrimaryClick = () => {
    if (isLastPage) {
      onComplete?.();
      onClose();
    } else {
      setPage((p) => p + 1);
    }
  };

  return (
    // Overlay — oscurece y desenfoca el fondo para que el modal sea el foco visual
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-6 backdrop-blur-xs"
      onClick={onClose}
    >
      {/* Panel del modal — cristal esmerilado (frosted glass): blur intenso + fondo translúcido + sombra en capas */}
      <div
        className="relative flex max-h-[90vh] w-full max-w-281.5 flex-col overflow-hidden rounded-[28px] bg-white/72 shadow-[0_32px_80px_rgba(0,0,0,0.22),0_0_0_0.5px_rgba(255,255,255,0.6)_inset] backdrop-blur-2xl"
        onClick={(e) => e.stopPropagation()}
        style={{ WebkitBackdropFilter: "blur(40px)" }} // Safari no aplica backdrop-blur sin el prefijo -webkit-
      >
        {/* Cabecera — barra de título fija; el borde inferior separa el título del contenido que se desplaza */}
        <div className="flex shrink-0 items-center justify-between border-b border-[rgba(0,0,0,0.06)] px-7 pt-6 pb-4">
          <p className="text-[20px] font-semibold tracking-[-0.3px] text-[#0a0a0a]">
            {title}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="flex size-8 items-center justify-center rounded-full bg-[rgba(0,0,0,0.06)] transition-colors hover:bg-[rgba(0,0,0,0.1)]"
          >
            <IconX size={16} className="text-[#3c3c43]" strokeWidth={2} />
          </button>
        </div>

        {/* Contenido desplazable — la cabecera y el paginador quedan fijos, solo esto hace scroll si hay muchos pasos */}
        <div className="flex flex-col gap-7 overflow-y-auto p-7">
          {/* Grilla de pasos — w-56 fijo por tarjeta, se envuelve en filas de 4 según el ancho disponible */}
          <div className="flex flex-wrap content-start justify-center gap-10">
            {pageItems.map((step, i) => {
              const stepNumber = page * PAGE_SIZE + i + 1; // numeración global, no reinicia por página
              return (
                <div
                  key={stepNumber}
                  className="relative flex w-56 flex-col items-start gap-6"
                >
                  <div className="relative h-48 w-full overflow-hidden rounded-[10px]">
                    <Image
                      src={step.src}
                      alt={step.caption}
                      fill
                      sizes="224px"
                      className="object-cover"
                    />
                    <StepBadge n={stepNumber} />
                  </div>
                  <p className="text-base font-normal leading-7 text-neutral-950">
                    {step.caption}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Paginador — contador de páginas a la izquierda, navegación a la derecha */}
          <div className="flex shrink-0 items-center justify-between">
            <div className="flex items-center gap-2">
              {totalPages > 1 &&
                Array.from({ length: totalPages }).map((_, pi) => (
                  <button
                    key={pi}
                    type="button"
                    onClick={() => setPage(pi)}
                    className={`flex size-9 items-center justify-center rounded-full text-[15px] font-medium transition-colors ${
                      pi === page
                        ? "bg-[#102137] text-white"
                        : "bg-[rgba(0,0,0,0.06)] text-[#3c3c43] hover:bg-[rgba(0,0,0,0.1)]"
                    }`}
                  >
                    {pi + 1}
                  </button>
                ))}
            </div>

            <div className="flex items-center gap-2.5">
              {isFirstPage ? (
                <Button text="Cerrar" variant="ghost" onClick={onClose} />
              ) : (
                <Button
                  text="Anterior"
                  variant="ghost"
                  //startIcon={IconArrowLeft}
                  onClick={() => setPage((p) => p - 1)}
                />
              )}
              <Button
                text={isLastPage ? "Completar" : "Siguiente"}
                variant="primary"
                onClick={handlePrimaryClick}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}