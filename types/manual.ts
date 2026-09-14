/**
 * types/manual.ts
 *
 * Definición de Categorías de Manuales Operativos y Utilidades de Enrutamiento.
 *
 * Concepto de diseño UX/UI:
 * Este archivo centraliza la taxonomía de especialidades gastronómicas utilizadas
 * en las barras de filtrado rápido (`Pill`, `IconLabel`) para explorar manuales
 * de pastelería, heladería y panadería sin recargar la página.
 */

/**
 * Identificadores únicos de las categorías de manuales gastronómicos.
 */
export type CategoryId = "todos" | "pasteleria" | "heladeria" | "panaderia";

/**
 * Representa una categoría disponible en las barras de filtros.
 */
export interface Category {
    /** Identificador de filtro */
    id: CategoryId;

    /** Etiqueta visible en el chip o botón (ej. "Pastelería", "Ver todos") */
    label: string;
}

/**
 * Colección oficial de categorías para la barra de navegación y filtrado del recetario.
 */
export const CATEGORIES: Category[] = [
    {id: "todos", label: "Ver todos"},
    {id: "pasteleria", label: "Pasteleria"},
    {id: "heladeria", label: "Heladeria"},
    {id: "panaderia", label: "Panaderia"},
];

/** "Sincronizadas de jamon y pavo" -> "sincronizadas-de-jamon-y-pavo" */
/**
 * Convierte cualquier título de receta en una cadena amigable para la URL (slug).
 * Elimina acentos, mayúsculas y espacios reemplazándolos por guiones medios.
 *
 * Ejemplo UX:
 * "Sincronizadas de jamón y pavo" -> "sincronizadas-de-jamon-y-pavo"
 */
export function slugify(name: string): string {
    return name
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g,"")
        .replace(/[^a-z0-9]+/g, "-")
}