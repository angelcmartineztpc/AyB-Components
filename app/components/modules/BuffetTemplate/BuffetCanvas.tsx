/**
 * BuffetCanvas
 * Lienzo interactivo sobre el plano del buffet con zoom (rueda, botones y pinch) y panorámica (pan).
 * Renderiza los pines de estaciones y la vista previa de la receta principal de la estación activa.
 */

"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { IconPlus, IconMinus } from "@tabler/icons-react";
import { PinMaker } from "./PinMaker";
import { RecipeCompact } from "../../RecipeCompact";
import type { StationWithRecipes } from "@/types/buffet";

/**
 * Props para BuffetCanvas
 *
 * Configuración del lienzo táctil sobre el que se posicionan las estaciones del buffet.
 */
interface BuffetCanvasProps {
  /** Ruta o URL de la imagen del plano del buffet (ej. "/buffets/banquet-floor-plan.webp") */
  mapImage: string;

  /** Estaciones ya hidratadas con sus recetas resueltas (`StationWithRecipes[]`, definidas en types/buffet.ts) */
  stations: StationWithRecipes[];

  /** Identificador de la estación activa; `null` cuando ninguna estación está seleccionada */
  activeStationId: string | null;

  /** Callback al pulsar un pin para marcar la estación como activa en el módulo padre */
  onSelectStation: (id: string) => void;

  /** Callback al hacer clic en la vista previa para abrir el detalle completo de una receta */
  onOpenRecipe: (recipeId: string) => void;
}

const MIN_SCALE = 0.5;
const MAX_SCALE = 3;

/**
 * Decisiones clave:
 * - Patrón de gestos: usa Pointer Events con un mapa de punteros activos para soportar mouse y táctil sin librerías externas.
 * - Lógica condicional de gestos: 1 puntero = pan (traslación); 2 punteros = pinch (zoom proporcional a la distancia entre dedos).
 * - Límites defensivos: `clampScale` con MIN_SCALE/MAX_SCALE (0.5–3) evita que el plano quede ilegible o infinitamente ampliado.
 * - Zoom relativo: `zoomBy(factor)` multiplica la escala actual para que rueda, botones y pinch compartan la misma sensibilidad.
 * - Tokens y medidas: `touch-none` desactiva el gesto nativo del navegador para que pan/pinch no compitan con el scroll del lienzo.
 * - Composición: reutiliza `PinMaker` para posicionar estaciones y `RecipeCompact` como vista previa flotante de la estación activa.
 */
export function BuffetCanvas({
  mapImage,
  stations,
  activeStationId,
  onSelectStation,
  onOpenRecipe,
}: BuffetCanvasProps) {
  const [scale, setScale] = useState(1);
  const [tx, setTx] = useState(0);
  const [ty, setTy] = useState(0);

  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const lastPinchDistance = useRef<number | null>(null);
  const lastPanPoint = useRef<{ x: number; y: number } | null>(null);

  const clampScale = (value: number) =>
    Math.min(MAX_SCALE, Math.max(MIN_SCALE, value));
  const zoomBy = (factor: number) => setScale((s) => clampScale(s * factor));

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    // Zoom con rueda: aleja (0.9) o acerca (1.1) según la dirección; preventDefault evita el scroll del contenedor
    zoomBy(e.deltaY > 0 ? 0.9 : 1.1);
  };

  // Distancia euclidiana entre dos punteros: base para calcular el factor de zoom del pinch
  const distanceBetween = (
    a: { x: number; y: number },
    b: { x: number; y: number },
  ) => Math.hypot(a.x - b.x, a.y - b.y);

  // Registra punteros activos: el primero inicia el pan; el segundo fija la referencia del pinch
  const handlePointerDown = (e: React.PointerEvent) => {
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.current.size === 1) {
      lastPanPoint.current = { x: e.clientX, y: e.clientY };
    }
    if (pointers.current.size === 2) {
      const [a, b] = Array.from(pointers.current.values());
      lastPinchDistance.current = distanceBetween(a, b);
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    // Gesto de pinch: el zoom crece/decrece en proporción a la variación de distancia entre los dos punteros
    if (pointers.current.size === 2) {
      const [a, b] = Array.from(pointers.current.values());
      const distance = distanceBetween(a, b);
      if (lastPinchDistance.current != null) {
        zoomBy(distance / lastPinchDistance.current);
      }
      lastPinchDistance.current = distance;
      return;
    }

    // Gesto de pan: traslada la capa según el desplazamiento acumulado del puntero activo
    if (pointers.current.size === 1 && lastPanPoint.current) {
      const dx = e.clientX - lastPanPoint.current.x;
      const dy = e.clientY - lastPanPoint.current.y;
      setTx((v) => v + dx);
      setTy((v) => v + dy);
      lastPanPoint.current = { x: e.clientX, y: e.clientY };
    }
  };

  // Al liberar punteros se limpian las referencias de gesto para no arrastrar transformaciones fantasma
  const clearPointer = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) lastPinchDistance.current = null;
    if (pointers.current.size === 0) lastPanPoint.current = null;
  };

  const activeStation = stations.find((s) => s.id === activeStationId) ?? null;
  const previewRecipe = activeStation?.recipes[0] ?? null;

  return (
    <div className="relative flex-1 min-h-0 bg-neutral-100 overflow-hidden">
      {/* Área de gestos: captura wheel y punteros para pan, pinch y zoom sobre todo el lienzo */}
      <div
        className="absolute inset-0 cursor-grab active:cursor-grabbing touch-none"
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={clearPointer}
        onPointerLeave={clearPointer}
        onPointerCancel={clearPointer}
      >
        {/* Capa transformada: traslación y escala aplicadas al plano y a los pines */}
        <div
          className="absolute inset-0 origin-center"
          style={{ transform: `translate(${tx}px, ${ty}px) scale(${scale})` }}
        >
          {/* Plano del buffet (no interactivo: solo contexto visual del layout de estaciones) */}
          <Image
            src={mapImage}
            alt="Plano del buffet"
            fill
            sizes="(max-width: 1024px) 100vw, 1216px"
            className="object-contain pointer-events-none select-none"
            draggable={false}
          />

          {/* Pines de estaciones / Elementos iterados sobre el plano */}
          {stations.map((station) => (
            <div
              key={station.id}
              className="absolute"
              style={{ left: `${station.x}%`, top: `${station.y}%` }}
            >
              <PinMaker
                label={station.label}
                active={station.id === activeStationId}
                onClick={() => onSelectStation(station.id)}
              />
            </div>
          ))}
          {/* Vista previa de la estación activa: se coloca desplazada del pin para no taparlo */}
          {previewRecipe && activeStation && (
            <div
              className="absolute  max-w-[80vw]"
              style={{
                left: `calc(${activeStation.x}% + 24px)`,
                top: `calc(${activeStation.y}% + 24px)`,
              }}
            >
              <RecipeCompact
                imageSrc={previewRecipe.coverImage}
                title={previewRecipe.name}
                description={previewRecipe.description}
                time={previewRecipe.time}
                chef={previewRecipe.chef}
                onClick={() => onOpenRecipe(previewRecipe.id)}
              />
            </div>
          )}
        </div>
      </div>

      {/* Controles de zoom: botones de acercar/alejar en la esquina inferior derecha */}
      <div className="absolute bottom-4 right-4 flex flex-col rounded-2xl bg-white outline-1 outline-black/10 overflow-hidden">
        <button
          type="button"
          onClick={() => zoomBy(1.2)}
          aria-label="Acercar"
          className="p-2 hover:bg-neutral-50"
        >
          <IconPlus size={18} />
        </button>
        <div className="h-px bg-black/10" />
        <button
          type="button"
          onClick={() => zoomBy(1 / 1.2)}
          aria-label="Alejar"
          className="p-2 hover:bg-neutral-50"
        >
          <IconMinus size={18} />
        </button>
      </div>
    </div>
  );
}
