/**
 * types/buffet.ts
 *
 * Se llama `Buffet` (no "Manual") para no chocar con el concepto de
 * "manual/receta" de /manuales — son cosas distintas: un Buffet es un menú
 * semanal con estaciones sobre un plano.
 *
 * Station guarda `recipeIds: string[]`, no recetas embebidas: la receta
 * completa vive una sola vez en data/recipes.ts. Si cada estación cargara
 * su propia copia, corregir una receta significaría acordarte de
 * corregirla en cada buffet que la sirve.
 */

import type { Recipe } from "./recipe";

export type StationKind = "cold" | "hot";

export interface Station {
    id: string;
    label: string;
    kind: StationKind;
    /** Posición del pin sobre el plano, en % (0–100) relativo a mapImage. */
    x: number;
    y: number;
    recipeIds: string[];
}

export interface Buffet {
    id: string;
    title: string;
    restaurant: string;
    hotel: string;
    lastUpdate: string;
    mapImage: string;
    stations: Station[];
}

/**
 * Versiones "hidratadas": recipeIds ya resueltos a Recipe[]. Esto es lo que
 * consumen los componentes de UI — la resolución ocurre una sola vez, en
 * data/buffets.ts.
 */

export interface StationWithRecipes extends Omit<Station, "recipeIds"> {
    recipes: Recipe[];
}

export interface BuffetWithRecipes extends Omit<Buffet, "stations"> {
    stations: StationWithRecipes[];
}

export const DAYS = [
    "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
] as const;

export type Day = (typeof DAYS) [number];

export const MEALS = ["Breakfast", "Lunch", "Dinner"] as const;

export type Meal = (typeof MEALS) [number];

export const SORT_OPTIONS = [
    {id: "default", label: "Default"},
    {id: "az", label: "A -> Z"},
    {id: "updated", label: "Last updated"},

] as const;

export type SortId = (typeof SORT_OPTIONS) [number]["id"];