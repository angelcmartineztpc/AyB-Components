import { Ingredient } from "@/types/ingredient";

export const mockIngredientsWagyu: Ingredient[] = [
  {
    id: "1",
    quantity: "4 steaks (12 oz each)",
    name: "Wagyu Ribeye (A5 Grade)",
    imageSrc: "https://placehold.co/48x48?text=Wagyu",
    process: "Sear",
    cutType: "Prime Rib",
    sortOrder: 0,
    isSubrecipe: false,
  },
  {
    id: "2",
    quantity: "200ml",
    name: "Demi-glace Sauce",
    imageSrc: "https://placehold.co/48x48?text=Sauce",
    process: "Reduce",
    cutType: undefined,
    sortOrder: 1,
    isSubrecipe: true,
  },
  {
    id: "3",
    quantity: "500g",
    name: "Potatoes",
    process: undefined,
    cutType: "Diced",
    sortOrder: 2,
    isSubrecipe: false,
  },
];