/**
 * useBuffetState
 * Hook personalizado que encapsula y administra todo el estado reactivo del módulo de Buffet.
 * Controla el día de la semana activo, turno de comida, estación seleccionada en el mapa, criterio de orden y menús desplegables.
 */

import { useState } from "react";
import { DAYS, MEALS, type Day, type Meal, type SortId } from "@/types/buffet";

/**
 * Decisiones clave:
 * - Patrón: custom hook de estado que desacopla la lógica de negocio y selección de la UI de presentación (`BuffetTemplate`).
 * - Selección alternable: `selectStation(id)` alterna entre seleccionar y deseleccionar la estación activa (`current === id ? null : id`).
 * - Menús mutuamente excluyentes: `openDropdown` permite que solo un dropdown esté abierto a la vez (`"day" | "sort" | null`), cerrándose automáticamente al conmutar.
 * - Estado derivado: `day` se calcula directamente a partir de `dayIndex` y la constante inmutable `DAYS` para evitar inconsistencias de sincronización.
 */
export function useBuffetState() {
  const [dayIndex, setDayIndex] = useState(0);
  const [meal, setMeal] = useState<Meal>(MEALS[0]);
  const [stationId, setStationId] = useState<string | null>(null);
  const [sort, setSort] = useState<SortId>("default");
  const [openDropdown, setOpenDropdown] = useState<"day" | "sort" | null>(null);

  const day: Day = DAYS[dayIndex];

  const toggleDropdown = (which: "day" | "sort") =>
    setOpenDropdown((current) => (current === which ? null : which));

  const closeDropdowns = () => setOpenDropdown(null);

  const selectStation = (id: string) => {
    setStationId((current) => (current === id ? null : id));
  };

  return {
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
  };
}
