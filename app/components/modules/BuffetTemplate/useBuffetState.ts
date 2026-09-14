import { useState } from "react";
import { DAYS, MEALS, type Day, type Meal, type SortId } from "@/types/buffet";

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
