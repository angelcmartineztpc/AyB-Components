/**
 * types/recipe.ts
 *
 * Modelo de datos del Recetario Culinario Central.
 *
 * Concepto de diseño UX/UI:
 * Este archivo define la estructura de información de una receta técnica culinaria.
 * Actúa como la fuente única de verdad para múltiples vistas de la aplicación:
 * - Tarjetas de catálogo y búsqueda (`RecipeCard`, `RecipeCompact`).
 * - Ficha técnica de detalle y presentación (`RecipeHero`, `ModalRecipe`).
 * - Previsualizaciones en estaciones de planos de buffet (`BuffetCanvas`, `BuffetDrawer`).
 */

/**
 * Insumo o materia prima con su gramaje o volumen especificado para la preparación.
 */
export interface RecipeIngredient {
    /** Identificador único del ingrediente en la receta */
    id: string;

    /** Nombre de la materia prima (ej. "Lomo Wagyu A5", "Mantequilla clarificada") */
    name: string;

    /** Medida o gramaje con unidad (ej. "250 g", "15 ml", "2 piezas") */
    amount: string;
}

/**
 * Paso procedimental o instrucción técnica de cocina.
 */
export interface RecipeStep {
    /** Identificador del paso dentro de la secuencia */
    id: string;

    /** Nombre o fase del paso (ej. "Sellado de la carne", "Reducción de salsa") */
    title: string;

    /** Explicación detallada del procedimiento, temperaturas o tiempos de cocción */
    content: string;
}

/**
 * Ficha técnica completa de una receta culinaria.
 */
export interface Recipe {
    /** Identificador único en base de datos (ej. "rec-wagyu-a5-01") */
    id: string;

    /** Identificador amigable para URLs limpias (ej. "wagyu-a5-pure-trufa") */
    slug: string;

    /** Nombre comercial o técnico del platillo (ej. "Wagyu A5 con Puré de Trufa") */
    name: string;

    /** Categoría normalizada, usada para filtrar el catálogo. */
    category: "pasteleria" | "heladeria" | "panaderia";

    /** Etiqueta de la sección o categoría del menú (ej. "Carnes", "Pastelería") */
    categoryLabel: string;

    /** Restaurante o centro de consumo de origen (ej. "Le Chique") */
    restaurant: string;

    /** Propiedad u hotel asociado (ej. "Grand Velas Riviera Maya") */
    hotel: string;

    /** Fecha legible de la última revisión de la ficha (ej. "12, Sep, 2026") */
    lastUpdate: string;

    /** Ruta o URL de la fotografía principal del platillo terminado (ej. "/images/wagyu.webp") */
    coverImage: string;

    /** Resumen descriptivo del platillo y perfil organoléptico */
    description: string;

    /**
     * Tiempo estimado de preparación o cocinado (ej. "35 min").
     * Opcional: si la receta no lo declara, los componentes visuales ocultan el chip automáticamente.
     */
    time?: string;

    /**
     * Chef autor de la receta (ej. "Thomas Keller").
     * Opcional: si la receta es institucional o no tiene autor registrado, se omite el chip.
     */
    chef?: string;

    /** Lista completa de ingredientes requeridos con sus medidas */
    ingredients: RecipeIngredient[];

    /** Instrucciones de preparación paso a paso */
    steps: RecipeStep[];

    /** Notas de servicio, sugerencias de emplatado o advertencias de alérgenos */
    notes?: string;

    /** Colección de fotografías auxiliares de pasos, mise en place o emplatados */
    gallery?: string[];
}