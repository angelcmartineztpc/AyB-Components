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

interface BuffetTemplateProps {
  buffet: BuffetWithRecipes;
  backHref: string;
  onOpenRecipe: (recipeId: string) => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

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
      <div className="px-6 py-4 border-b border-black/10 flex items-center gap-4">
        <Link
          href={backHref}
          aria-label="Volver"
          className="p-2 rounded-[10px] hover:bg-neutral-100"
        >
          <IconChevronLeft size={24} />
        </Link>

        <div className="flex-1 flex flex-col">
          <h1 className="text-2xl font-semibold text-neutral-950 leading-8 tracking-tight">
            {buffet.title}
          </h1>
          <p className="text-sm text-gray-500">
            {buffet.restaurant} . {buffet.hotel}
          </p>
        </div>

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

      <div className="px-6 py-4 border-b border-black/10 flex items-center gap-4">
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

      <div className="flex-1 min-h-0 flex">
        <BuffetCanvas
          mapImage={buffet.mapImage}
          stations={buffet.stations}
          activeStationId={stationId}
          onSelectStation={selectStation}
          onOpenRecipe={onOpenRecipe}
        />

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
