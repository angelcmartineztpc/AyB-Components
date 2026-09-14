/**
 * /types/ingredient.ts
 * Define las interfaces que representan la estructura de datos de la tabla.
 * types/ingredient.ts
 *
 * Modelo de datos para Tablas Técnicas de Ingredientes y Materias Primas (`CustomTable`).
 *
 * Concepto de diseño UX/UI:
 * Diseñado para presentar el desglose técnico de insumos que necesita un cocinero
 * en su mise en place diaria. Estructura cantidades, nombres, miniaturas fotográficas,
 * técnicas de corte gastronómico y procesos térmicos o mecánicos.
 * Permite identificar subrecetas navegables para profundizar en salsas o bases compuestas.
 */

/**
 * Fila técnica de ingrediente o materia prima en la tabla de desglose.
 */
export interface Ingredient {
  /** Identificador único del insumo en la tabla (ej. "ing-01") */
  id: string;

  /** Cantidad o gramaje con su unidad correspondiente (ej. "200 g", "15 ml", 2) */
  quantity: string | number;

  /** Nombre del ingrediente o materia prima (ej. "Cebolla morada", "Fondo oscuro de res") */
  name: string;

  /** Ruta o URL de la fotografía miniatura cuadrada del ingrediente (ej. "/images/onion.webp") */
  imageSrc?: string;

  /** Técnica o tratamiento previo aplicado (ej. "Blanqueado", "Salteado", "Reducción") */
  process?: string;

  /** Técnica gastronómica de corte requerida (ej. "Brunoise", "Juliana", "Chiffonade") */
  cutType?: string;

  /**
   * Orden cronológico de incorporación en la preparación culinaria.
   * Utilizado para ordenar las filas de la tabla de forma inmutable (`sortOrder`).
   */
  sortOrder: number;

  /**
   * Indica si este insumo es una subreceta compleja que cuenta con su propia ficha técnica navegable.
   * Si es true, el nombre se pinta en azul con subrayado al pasar el cursor (affordance de enlace).
   */
  isSubrecipe?: boolean;
}

/**
 * Definición de columnas sincronizadas para `TableHeader` e `IngredientRow`.
 */
export interface TableColumn {
  /** Texto del encabezado de la columna (ej. "Weight", "Ingredients", "Process", "Cut Type") */
  label: string;

  /** Clase de ancho fijo de Tailwind (ej. "w-28", "w-64") para sincronizar la cuadrícula sin usar tablas HTML */
  width: string;
}