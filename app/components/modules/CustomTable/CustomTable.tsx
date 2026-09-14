/**
 * CustomTable
 * Módulo compuesto que orquesta la tabla completa de ingredientes y desgloses técnicos.
 * Coordina TableHeader e IngredientRow, maneja el orden de preparación y eventos de navegación de subrecetas.
 */

import { TableHeader } from "@/app/components/ui/TableHeader";
import { IngredientRow } from "@/app/components/ui/IngredientRow";
import { Ingredient, TableColumn } from "@/types/ingredient";

/**
 * Props para CustomTable
 * 
 * Configuración del módulo de desglose de ingredientes y materias primas.
 */
interface CustomTableProps {
  /** Lista de ingredientes con cantidades, procesos y tipos de corte */
  ingredients: Ingredient[];

  /** Callback para navegar a la ficha técnica de una subreceta cuando el usuario hace clic en su nombre */
  onSubrecipeClick?: (ingredientId: string) => void;
}

/**
 * Decisiones clave:
 * - Patrón: orquestador de módulo compuesto que desacopla la definición de columnas y coordina átomos `TableHeader` e `IngredientRow`.
 * - Tokens y sincronización: centraliza anchos de columna (`w-28`, `w-64`) para garantizar alineación milimétrica entre cabecera y filas.
 * - Inmutabilidad: realiza copia superficial `[...ingredients]` antes de ordenar por `sortOrder` para no mutar el estado exterior.
 * - Navegación condicional: vincula `onNameClick` solo cuando `ingredient.isSubrecipe` es verdadero, activando el estilo de enlace navegable.
 */
export function CustomTable({
  ingredients,
  onSubrecipeClick,
}: CustomTableProps) {
  // Centraliza la configuración de columnas y anchos para que TableHeader e IngredientRow se mantengan alineados
  const tableColumns: TableColumn[] = [
    { label: "Weight", width: "w-28" },
    { label: "Ingredients", width: "w-64" },
    { label: "Process", width: "w-28" },
    { label: "Cut Type", width: "w-28" },
  ];

  // Inmutabilidad: copia el arreglo antes de ordenar para no mutar los props originales; sortOrder garantiza el orden de cocina
  const sortedIngredients = [...ingredients].sort(
    (a, b) => a.sortOrder - b.sortOrder
  );

  return (
    <div className="w-full flex flex-col">
      {/* Cabecera de columnas de la tabla */}
      <TableHeader columns={tableColumns} />

      {/* Contenedor de filas de ingredientes / Elementos iterados */}
      <div>
        {sortedIngredients.length > 0 ? (
          sortedIngredients.map((ingredient) => (
            <IngredientRow
              key={ingredient.id}
              quantity={ingredient.quantity}
              name={ingredient.name}
              imageSrc={ingredient.imageSrc}
              process={ingredient.process}
              cutType={ingredient.cutType}
              isSubrecipe={ingredient.isSubrecipe ?? false}
              // Vincula el evento de clic solo si el ingrediente es una subreceta navegable
              onNameClick={
                ingredient.isSubrecipe && onSubrecipeClick
                  ? () => onSubrecipeClick(ingredient.id)
                  : undefined
              }
            />
          ))
        ) : (
          // Estado vacío para guiar al usuario si la receta aún no tiene ingredientes cargados
          <div className="text-center py-8 text-gray-400">
            No hay ingredientes para mostrar
          </div>
        )}
      </div>
    </div>
  );
}