/**
 * /types/ingredient.ts
 * Define las interfaces que representan la estructura de datos de la tabla.
 */

export interface Ingredient {
  id: string;
  quantity: string | number;
  name: string;
  imageSrc?: string;
  process?: string;
  cutType?: string;
  sortOrder: number;
  isSubrecipe?: boolean;
}

export interface TableColumn {
  label: string;
  width: string;
}