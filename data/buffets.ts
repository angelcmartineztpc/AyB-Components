/**
 * buffets.ts (Data Provider)
 * Proveedor y capa de datos centralizada para los menús y planos de Buffet.
 * Administra la colección de buffets, coordenadas de estaciones sobre el plano e hidratación de recetas asociadas.
 */

import type { Buffet, BuffetWithRecipes } from "@/types/buffet";
import type { Recipe } from "@/types/recipe";
import { getRecipeById, getAllRecipes } from "./recipes";

/**
 * Identificadores de todas las recetas cargadas en el sistema.
 * Se utilizan para vincular platillos a las estaciones sin duplicar la información de cada receta.
 */
const ALL_IDS = getAllRecipes().map((r) => r.id);

/**
 * Colección de buffets registrados en el sistema operativo culinario.
 * Contiene metadatos de sede, imagen arquitectónica del plano y estaciones geoposicionadas.
 */
const BUFFETS: Buffet[] = [
  {
    id: "grand-buffet",
    title: "Menu Grand Buffet",
    restaurant: "Grand Buffet",
    hotel: "Moon Palace The Grand Punta Cana",
    lastUpdate: "21, Sep, 2026 - 15:00 hrs",
    mapImage: "/images/image-4.png",
    stations: [
      {
        id: "carving",
        label: "Carving Station",
        kind: "cold",
        x: 30,
        y: 45,
        recipeIds: [ALL_IDS[3], ALL_IDS[4]],
      },
      {
        id: "hot",
        label: "Placa caliente",
        kind: "hot",
        x: 65,
        y: 55,
        recipeIds: [ALL_IDS[0], ALL_IDS[1], ALL_IDS[2]],
      },
    ],
  },
];

/**
 * Retorna todos los buffets registrados en el recetario.
 * Utilizado para catálogos y pantallas de selección general de buffets.
 */
export function getAllBuffets(): Buffet[] {
  return BUFFETS;
}

/**
 * Busca un buffet específico por su identificador único.
 * Retorna el modelo ligero con solo los IDs de las recetas asignadas a cada estación.
 */
export function getBuffetById(id: string): Buffet | undefined {
  return BUFFETS.find((b) => b.id === id);
}

/**
 * Decisiones clave:
 * - Patrón de Hidratación: resuelve en un solo paso los `recipeIds: string[]` de cada estación a objetos completos `Recipe[]`.
 * - Optimización de UI: evita que componentes visuales como `BuffetCanvas` o `BuffetDrawer` hagan búsquedas secundarias en cada render.
 * - Tipado seguro: `.filter((r): r is Recipe => Boolean(r))` descarta de forma segura recetas que no existan sin romper la interfaz.
 */
export function getBuffetWithRecipes(
  id: string,
): BuffetWithRecipes | undefined {
  const buffet = getBuffetById(id);
  if (!buffet) return undefined;

  return {
    ...buffet,
    stations: buffet.stations.map((station) => ({
      ...station,
      recipes: station.recipeIds
        .map((recipeId) => getRecipeById(recipeId))
        .filter((r): r is Recipe => Boolean(r)),
    })),
  };
}
