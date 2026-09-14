/**
 * BuffetDrawer
 * Panel lateral del módulo de buffet que lista los platillos asignados a la estación activa.
 * Permite ordenar las recetas (A→Z) y abrir su detalle desde la tarjeta compacta `RecipeCompact`.
 */

import { IconArrowsDownUp, IconCheck } from "@tabler/icons-react";
import { SORT_OPTIONS, type SortId } from "@/types/buffet";
import type { Recipe } from "@/types/recipe";
import { RecipeCompact } from "../../RecipeCompact";

/**
 * Props para BuffetDrawer
 *
 * Configuración del panel de detalle de la estación activa con su lista de platillos.
 */
interface BuffetDrawerProps {
  /** Nombre de la estación activa que encabeza el panel (ej. "Cold Station") */
  stationLabel: string;

  /** Platillos asignados a la estación, ya hidratados con la receta completa */
  recipes: Recipe[];

  /** Criterio de orden activo (ids definidos en `SORT_OPTIONS` de types/buffet.ts) */
  sort: SortId;

  /** Controla si el menú desplegable de criterios de orden está abierto */
  isSortOpen: boolean;

  /** Callback para alternar la visibilidad del menú de orden */
  onToggleSort: () => void;

  /** Callback para fijar el nuevo criterio de orden de los platillos */
  onChangeSort: (sort: SortId) => void;

  /** Callback al hacer clic en una receta para abrir su detalle completo */
  onOpenRecipe: (recipeId: string) => void;
}

/**
 * Aplica el criterio de orden seleccionado a la lista de recetas sin mutar el arreglo original.
 * Devuelve una copia nueva solo cuando hace falta ordenar (`az`: alfabético A→Z).
 */
function sortRecipes(recipes: Recipe[], sort: SortId): Recipe[] {
  if (sort === "az") {
    return [...recipes].sort((a, b) => a.name.localeCompare(b.name));
  }
  return recipes;
}

/**
 * Decisiones clave:
 * - Patrón: panel lateral (aside) que reutiliza `RecipeCompact` para estandarizar la tarjeta de receta sin duplicar estilos en el módulo.
 * - Inmutabilidad: `sortRecipes` copia el arreglo (`[...recipes]`) antes de ordenar; protege el estado del padre y solo soporta `az` por ahora.
 * - Accesibilidad del menú: `aria-expanded={isSortOpen}` informa el estado del dropdown; `IconCheck` marca el criterio activo visualmente.
 * - Iconografía: `IconArrowsDownUp` comunica el ordenado de forma no ambigua frente a iconos genéricos de scroll.
 * - Estado vacío controlado: si la estación no tiene platillos, se muestra un mensaje guía en lugar de un panel en blanco.
 */
export function BuffetDrawer({
  stationLabel,
  recipes: recipesProp,
  sort,
  isSortOpen,
  onToggleSort,
  onChangeSort,
  onOpenRecipe
}: BuffetDrawerProps) {
  const recipes = sortRecipes(recipesProp, sort);

  return (
    <aside className="w-155.5 max-w-full h-full p-6 bg-white flex flex-col gap-4 overflow-hidden border-l border-black/10">
      {/* Cabecera del panel: título de la estación + control de orden */}
      <div className="flex justify-between items-center px-2">
        <h2 className="text-xl font-semibold text-neutral-950 leading-7">{stationLabel}</h2>

        <div className="relative">
          <button
            type="button"
            onClick={onToggleSort}
            aria-expanded={isSortOpen}
            className="h-10 px-3 rounded-2xl outline-1 -outline-offset-1 outline-black/10 flex items-center gap-2 text-sm font-medium text-stone-900 hover:bg-neutral-50"
          >
            <IconArrowsDownUp size={18} />
            Sort
          </button>

          {/* Menú desplegable de criterios de orden */}
          {isSortOpen && (
            <ul className="absolute right-0 mt-2 w-40 rounded-xl bg-white outline-1 outline-black/10 shadow-lg py-1 z-10">
              {SORT_OPTIONS.map((option) => (
                <li key={option.id}>
                  <button
                    type="button"
                    onClick={() => onChangeSort(option.id)}
                    className="w-full flex items-center justify-between gap-2 px-3 py-2 text-sm text-left hover:bg-neutral-50"
                  >
                    {option.label}
                    {option.id === sort && <IconCheck size={16} />}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Lista de recetas / Elementos iterados del panel */}
      <div className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-3 px-2">
        {recipes.map((recipe) => (
          <RecipeCompact
            key={recipe.id}
            imageSrc={recipe.coverImage}
            title={recipe.name}
            description={recipe.description}
            time={recipe.time}
            chef={recipe.chef}
            onClick={() => onOpenRecipe(recipe.id)}
          />
        ))}

        {/* Estado vacío: guía al usuario cuando la estación aún no tiene platillos */}
        {recipes.length === 0 && (
          <p className="text-sm text-gray-500 px-2">Esta estación todavía no tiene platillos asignados.</p>
        )}
      </div>
    </aside>
  )
}