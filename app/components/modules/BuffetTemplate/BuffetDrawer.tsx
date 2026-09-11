import Image from "next/image";
import { SORT_OPTIONS, type SortId } from "@/types/buffet";
import type { Recipe } from "@/types/recipe";
import { IconArrowsUpDown } from "@tabler/icons-react";

interface BuffetDrawerProps {
  stationLabel: string;
  recipes: Recipe[];
  sort: SortId;
  isSortOpen: boolean;
  onToggleSort: () => void;
  onChangeSort: (sort: SortId) => void;
  onOpenRecipe: (recipeId: string) => string;
}

function sortRecipes(recipes: Recipe[], sort: SortId): Recipe[] {
  if (sort == "az") {
    return [...recipes].sort((a, b) => a.name.localeCompare(b.name));
  }
  return recipes;
}

export function BuffetDrawer({
  stationLabel,
  recipes: recipesProp,
  sort,
  isSortOpen,
  onToggleSort,
  onChangeSort,
  onOpenRecipe,
}: BuffetDrawerProps) {
  const recipes = sortRecipes(recipesProp, sort);

  return (
    <aside className="w-155.5 max-w-full h-full p-6 bg-white flex flex-col gap-4 overflow-hidden border-l border-black/10">
      <div className="flex justify-between items-center px-2">
        <h2 className="text-xl font-semibold text-neutral-950 leading-7">
          {stationLabel}
        </h2>

        <div className="relative">
          <button
            type="button"
            onClick={onToggleSort}
            aria-expanded={isSortOpen}
            className="h-10 px-3 rounded-2xl outline-1 -outline-offset-1 outline-black/10 flex items-center gap-2 text-sm font-medium text-stone-900 hover:bg-neutral-50"
          >
            <IconArrowsUpDown size={18} />
            Sort
          </button>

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
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-3 px-2">
        {recipes.map((recipe) => (
          <button
            key={recipe.id}
            type="button"
            onClick={() => onOpenRecipe(recipe.id)}
            className="p-4 rounded-2xl outline-1 -outline-offset-1 outline-black/10 flex gap-4 items-center text-left hover:outline-black/20 transition-colors"
          >
            <div className="relative size-16 shrink-0 rounded-[10px] overflow-hidden bg-neutral-100">
              <Image
                src={recipe.coverImage}
                alt={recipe.name}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div className="flex-1 flex flex-col gap-1 min-w-0">
              <p className="text-lg font-semibold leading-7 text-neutral-950 truncate">
                {recipe.name}
              </p>
              <p className="text-sm text-gray-500 leading-5 line-clamp-2">
                {recipe.description}
              </p>
            </div>
          </button>
        ))}

        {recipes.length === 0 && (
          <p className="text-sm text-gray-500 px-2">
            Esta estacion todavia no tiene platillos asigandos.
          </p>
        )}
      </div>
    </aside>
  );
}
