/**
 * types/buffet.ts
 *
 * Se llama `Buffet` (no "Manual") para no chocar con el concepto de
 * "manual/receta" de /manuales — son cosas distintas: un Buffet es un menú
 * semanal con estaciones sobre un plano.
 * Modelo de datos del módulo de Buffet y Planos Arquitectónicos.
 * 
 * Concepto de diseño UX/UI:
 * Un "Buffet" representa la distribución física y el menú operativo de un salón de comidas por días y turnos.
 * Se diferencia del "Manual" porque el buffet no es una lista plana de recetas, sino un plano interactivo
 * dividido en estaciones térmicas (frías/calientes) geolocalizadas mediante coordenadas porcentuales (x, y).
 *
 * Station guarda `recipeIds: string[]`, no recetas embebidas: la receta
 * completa vive una sola vez en data/recipes.ts. Si cada estación cargara
 * su propia copia, corregir una receta significaría acordarte de
 * corregirla en cada buffet que la sirve.
 * Desacoplamiento de datos:
 * La entidad `Station` guarda únicamente `recipeIds: string[]` (referencias ligeras), no la receta completa.
 * La receta completa vive de forma centralizada en el recetario global. Esto previene que al actualizar
 * los ingredientes o tiempos de una receta haya que sincronizar manualmente cada estación de buffet que la sirva.
 */

import type { Recipe } from "./recipe";

/**
 * Naturaleza térmica u operativa de la estación de autoservicio.
 * - "cold": Estación fría (ensaladas, ceviches, mariscos, postres refrigerados).
 * - "hot": Estación caliente (planchas, guisados, sopas, carnes al corte).
 */
export type StationKind = "cold" | "hot";

/**
 * Estación física o barra de comida ubicada sobre el plano arquitectónico.
 */
export interface Station {
    /** Identificador único de la estación (ej. "station-cold-1") */
    id: string;

    /** Nombre visible para el comensal o cocinero en la cápsula del pin (ej. "Cold Station", "Postres") */
    label: string;

    /** Categoría térmica de la estación (determina convenciones visuales u operativas) */
    kind: StationKind;
    /** Posición del pin sobre el plano, en % (0–100) relativo a mapImage. */

    /**
     * Posición horizontal del pin sobre el lienzo expresada en porcentaje (0–100%) relativo al ancho del plano.
     * Diseñado así para que el marcador no se desplace al redimensionar la pantalla o hacer zoom.
     */
    x: number;

    /**
     * Posición vertical del pin sobre el lienzo expresada en porcentaje (0–100%) relativo a la altura del plano.
     */
    y: number;

    /** Identificadores de las recetas asignadas a esta estación durante el turno activo */
    recipeIds: string[];
}

/**
 * Entidad principal de Buffet con plano y metadatos de sede.
 */
export interface Buffet {
    /** Identificador único del buffet (ej. "buffet-grand-palace-main") */
    id: string;

    /** Título visible del buffet (ej. "International Breakfast & Brunch") */
    title: string;

    /** Nombre del restaurante donde se ofrece el buffet (ej. "The Grand Buffet") */
    restaurant: string;

    /** Propiedad u hotel asociado (ej. "Moon Palace Cancun") */
    hotel: string;

    /** Fecha legible de la última actualización del plano o menú (ej. "14, Sep, 2026") */
    lastUpdate: string;

    /** Ruta o URL de la imagen arquitectónica del plano (ej. "/images/buffet-floor-plan.webp") */
    mapImage: string;

    /** Colección de estaciones distribuidas a lo largo del plano */
    stations: Station[];
}

/**
 * Versiones "hidratadas": recipeIds ya resueltos a Recipe[]. Esto es lo que
 * consumen los componentes de UI — la resolución ocurre una sola vez, en
 * data/buffets.ts.
 * Estación hidratada para consumo directo en componentes de UI (ej. BuffetCanvas, BuffetDrawer).
 * Reemplaza los IDs simples (`recipeIds`) por objetos completos `Recipe[]` para que las tarjetas
 * puedan renderizar fotos, tiempos, chefs e ingredientes sin consultar fuentes de datos secundarias.
 */

export interface StationWithRecipes extends Omit<Station, "recipeIds"> {
    /** Platillos completos asignados a la estación listos para renderizar */
    recipes: Recipe[];
}

/**
 * Buffet hidratado consumido directamente por la vista principal `BuffetTemplate`.
 */
export interface BuffetWithRecipes extends Omit<Buffet, "stations"> {
    /** Estaciones con sus recetas completas ya resueltas */
    stations: StationWithRecipes[];
}

/**
 * Lista inmutable de días de la semana disponibles en el selector de filtros del buffet.
 */
export const DAYS = [
    "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
] as const;

/**
 * Tipo derivado para los días válidos del recetario semanal.
 */
export type Day = (typeof DAYS) [number];

/**
 * Turnos de servicio diarios del buffet (Desayuno, Almuerzo, Cena).
 */
export const MEALS = ["Breakfast", "Lunch", "Dinner"] as const;

/**
 * Tipo derivado para los turnos de servicio de comida.
 */
export type Meal = (typeof MEALS) [number];

/**
 * Criterios de ordenación disponibles en el cajón lateral `BuffetDrawer` para organizar las recetas de la estación.
 */
export const SORT_OPTIONS = [
    {id: "default", label: "Default"},
    {id: "az", label: "A -> Z"},
    {id: "updated", label: "Last updated"},

] as const;

/**
 * Identificador de la opción de ordenamiento seleccionada.
 */
export type SortId = (typeof SORT_OPTIONS) [number]["id"];