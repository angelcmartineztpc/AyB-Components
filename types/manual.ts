export type CategoryId = "todos" | "pasteleria" | "heladeria" | "panaderia";

export interface Category {
    id: CategoryId;
    label: string;
}

export const CATEGORIES: Category[] = [
    {id: "todos", label: "Ver todos"},
    {id: "pasteleria", label: "Pasteleria"},
    {id: "heladeria", label: "Heladeria"},
    {id: "panaderia", label: "Panaderia"},
];

/** "Sincronizadas de jamon y pavo" -> "sincronizadas-de-jamon-y-pavo" */
export function slugify(name: string): string {
    return name
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g,"")
        .replace(/[^a-z0-9]+/g, "-")
}