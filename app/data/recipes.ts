/**
 * recipes.ts (Data Provider)
 * Proveedor centralizado de recetas culinarias, fichas técnicas y funciones de consulta.
 * Actúa como la fuente única de verdad para catálogos, filtros por categoría y vistas de detalle.
 */

import type { Recipe } from "@/types/recipe";
import { slugify } from "@/types/manual";

/**
 * Fotografías de portada asignadas a las recetas en rotación.
 */
const COVER_IMAGES = [
    "/images/Signature-Wagyu-Ribeye.webp",
    "/images/TGB.webp",
    "/images/image-4.png",
    "/images/Sarah-Williams_.webp",
];

/**
 * Definición en crudo de recetas culinarias sin identificadores derivados.
 * Omite `id`, `slug` y `coverImage` para generarlos de manera determinista y evitar errores humanos.
 */
const RAW_RECIPES: Omit <Recipe, "id" | "slug" | "coverImage" | "gallery"> [] = [
    {
        name: "Pastel Palace",
        category: "panaderia",
        categoryLabel: "Panaderia",
        restaurant: "Corporativo",
        hotel: "Palace Resorts",
        lastUpdate: "21, Sep, 2026 - 15:00 hrs",
        description:
            "Pastel especial hecho con ingredientes de calidad de primera clase",
        ingredients: [{id: "0001", name: "Cubierta de pastel", amount: "1"}],
        steps: [{id: "s1", title: "Cubrir", content: "Marinar el pollo por 4 horas."}],
    },
    
];

/**
 * Catálogo completo de recetas transformadas con IDs y slugs normalizados para URLs.
 */
const RECIPES: Recipe[] = RAW_RECIPES.map((r, index) => {
    const slug = slugify(r.name);
    return {
        ...r,
        id: slug,
        slug,
        coverImage: COVER_IMAGES[index % COVER_IMAGES.length],
    };
});

/**
 * Retorna la lista completa de recetas disponibles en el catálogo central.
 */
export function getAllRecipes(): Recipe[] {
    return RECIPES;
}

/**
 * Filtra las recetas según la categoría seleccionada en los controles segmentados o chips.
 * Si categoryId es "todos" o falsy, devuelve el catálogo íntegro.
 */
export function getRecipesByCategory(categoryId: string): Recipe[] {
    if (categoryId === "todos" || !categoryId) return RECIPES;
    return RECIPES.filter((r) => r.category === categoryId);
}

/**
 * Busca una receta por su slug amigable para páginas dinámicas (ej. /recipes/[slug]).
 */
export function getRecipesBySlug(slug: string): Recipe | undefined {
    return RECIPES.find((r) => r.slug === slug);
}

/**
 * Busca una receta por su identificador único.
 * Utilizado para resolver recetas vinculadas a estaciones de buffet.
 */
export function getRecipeById(id: string): Recipe | undefined {
    return RECIPES.find((r) => r.id === id);
}