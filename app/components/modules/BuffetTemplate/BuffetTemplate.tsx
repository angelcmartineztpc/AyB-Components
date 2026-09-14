/**
 * BuffetTemplate
 * Módulo de plantilla para la gestión y visualización de planos de buffet interactivos.
 * Orquesta la cabecera con metadatos y acciones, selectores de día/comida, el lienzo táctil (BuffetCanvas) y el panel lateral de recetas (BuffetDrawer).
 */

import Link from "next/link";
import {
  IconChevronLeft,
  IconChevronDown,
  IconCalendar,
  IconCheck,
  IconPencil,
  IconTrash,
} from "@tabler/icons-react";
import { Pill } from "../../ui/Pill";
import { BuffetCanvas } from "./BuffetCanvas";
import { BuffetDrawer } from "./BuffetDrawer";
import { useBuffetState } from "./useBuffetState";
import { DAYS, MEALS, type BuffetWithRecipes } from "@/types/buffet";
import next from "next";

/**
 * Props para BuffetTemplate
 * 
 * Configuración de la vista de buffet con estaciones, recetas y acciones de edición.
 */
interface BuffetTemplateProps {
  /** Modelo de buffet completo hidratado con sus estaciones y recetas resueltas */
  buffet: BuffetWithRecipes;

  /** Ruta de retorno al listado anterior (ej. "/buffets") */
  backHref: string;

  /** Callback al seleccionar una receta para abrir su ficha técnica detallada */
  onOpenRecipe: (recipeId: string) => void;

  /** Callback opcional para disparar la edición del plano o metadatos del buffet */
  onEdit?: () => void;

  /** Callback opcional para confirmar y ejecutar la eliminación del buffet */
  onDelete?: () => void;
}

/**
 * Decisiones clave:
 * - Patrón: vista compuesta que orquesta estado local encapsulado en `useBuffetState`, lienzo interactivo (`BuffetCanvas`) y panel lateral (`BuffetDrawer`).
 * - Layout fluido: `h-full flex flex-col` con `flex-1 min-h-0 flex` en el área de trabajo previene desbordamientos de página y permite scroll independiente en el cajón.
 * - Despliegues contextuales: dropdowns accesibles con `aria-expanded` para selección de día y ordenamiento de recetas.
 * - Composición atómica: reutiliza `Pill` para el selector de turnos (`MEALS`), `IconChevronLeft` para navegación y botones de acción estándar (`IconPencil`, `IconTrash`).
 */
export function BuffetTemplate({
  buffet,
  backHref,
  onOpenRecipe,
  onEdit,
  onDelete,
}: BuffetTemplateProps) {
  const {
    day,
    dayIndex,
    setDayIndex,
    meal,
    setMeal,
    stationId,
    selectStation,
    sort,
    setSort,
    openDropdown,
    toggleDropdown,
    closeDropdowns,
  } = useBuffetState();

  const activeStation = buffet.stations.find((s) => s.id === stationId) ?? null;

  return (
    <div className="h-full flex flex-col">
      {/* Cabecera superior: navegación atrás, metadatos y acciones */}
      <div className="px-6 py-4 border-b border-black/10 flex items-center gap-4">
        <Link
          href={backHref}
          aria-label="Volver"
          className="p-2 rounded-[10px] hover:bg-neutral-100"
        >
          <IconChevronLeft size={24} />
        </Link>

        {/* Metadatos del buffet */}
        <div className="flex-1 flex flex-col">
          <h1 className="text-2xl font-semibold text-neutral-950 leading-8 tracking-tight">
            {buffet.title}
          </h1>
          <p className="text-sm text-gray-500">
            {buffet.restaurant} . {buffet.hotel}
          </p>
        </div>

        {/* Botones de acción contextual */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onEdit}
            aria-label="Editar"
            className="size-10 rounded-full outline-1 outline-black/10 flex items-center justify-center hover:bg-neutral-50"
          >
            <IconPencil size={18} />
          </button>
          <button
            type="button"
            onClick={onDelete}
            aria-label="Eliminar"
            className="size-10 rounded-full outline-1 outline-black/10 flex items-center justify-center hover:bg-neutral-50 text-red-600"
          >
            <IconTrash size={18} />
          </button>
        </div>
      </div>

      {/* Barra de filtros: selector de día de la semana y turno de comida */}
      <div className="px-6 py-4 border-b border-black/10 flex items-center gap-4">
        {/* Selector desplegable de día */}
        <div className="relative">
          <button
            type="button"
            onClick={() => toggleDropdown("day")}
            aria-expanded={openDropdown === "day"}
            className="h-10 px-3 rounded-2xl outline-1 -outline-offset-1 outline-black/10 flex items-center gap-2 text-sm font-medium text-stone-900 hover:bg-neutral-50"
          >
            <IconCalendar size={20} />
            {day}
            <IconChevronDown size={16} />
          </button>

          {openDropdown === "day" && (
            <ul className="absolute left-0 mt-2 w-40 rounded-xl bg-white outline-1 outline-black/10 shadow-lg py-1 z-10">
              {DAYS.map((d, index) => (
                <li key={d}>
                  <button
                    type="button"
                    onClick={() => {
                      setDayIndex(index);
                      closeDropdowns();
                    }}
                    className="w-full flex items-center justify-between gap-2 px-3 py-2 text-sm text-left hover:bg-neutral-50"
                  >
                    {d}
                    {index === dayIndex && <IconCheck size={16} />}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Selector de turno de comida */}
        <div className="flex items-center gap-2>">
          {MEALS.map((m) => (
            <Pill
              key={m}
              text={m}
              variant={m === meal ? "selected" : "default"}
              onClick={() => setMeal(m)}
            />
          ))}
        </div>
      </div>

      {/* Área principal de trabajo: lienzo del buffet y panel lateral */}
      <div className="flex-1 min-h-0 flex">
        {/* Lienzo interactivo con pines de estaciones */}
        <BuffetCanvas
          mapImage={buffet.mapImage}
          stations={buffet.stations}
          activeStationId={stationId}
          onSelectStation={selectStation}
          onOpenRecipe={onOpenRecipe}
        />

        {/* Cajón lateral de recetas de la estación activa */}
        {activeStation && (
          <BuffetDrawer
            stationLabel={activeStation.label}
            recipes={activeStation.recipes}
            sort={sort}
            isSortOpen={openDropdown === "sort"}
            onToggleSort={() => toggleDropdown("sort")}
            onChangeSort={(next) => {
              setSort(next);
              closeDropdowns();
            }}
            onOpenRecipe={onOpenRecipe}
          />
        )}
      </div>
    </div>
  );
}
