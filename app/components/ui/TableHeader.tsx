/**
 * TableHeader
 * Encabezado modular para tablas de datos (ingredientes, costos, procesos).
 * Recibe la configuración de columnas dinámicamente para desacoplar el diseño de la tabla de sus datos.
 */

import { TableColumn } from "@/types/ingredient";

interface TableHeaderProps {
  // Arreglo dinámico de columnas para reutilizar la misma cabecera en tablas de diferentes modelos
  columns: TableColumn[];
}

export function TableHeader({ columns }: TableHeaderProps) {
  // px-4 py-3 y border-b replican el padding exacto de IngredientRow para mantener la alineación vertical de las columnas
  return (
    <div className="flex border-b border-black/10 px-4 py-3 text-sm font-medium text-gray-500">
      {columns.map((column) => (
        <div key={column.label} className={column.width}>
          {column.label}
        </div>
      ))}
    </div>
  );
}