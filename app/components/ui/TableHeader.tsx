/**
 * TableHeader
 * Encabezado modular para tablas de datos (ingredientes, costos, procesos).
 * Recibe la configuración de columnas dinámicamente para desacoplar el diseño de la tabla de sus datos.
 */

import { TableColumn } from "@/types/ingredient";

/**
 * Props para TableHeader
 * 
 * Configuración dinámica de columnas para la cabecera de tablas de datos.
 */
interface TableHeaderProps {
  /** Arreglo de columnas con su etiqueta visible y clase de ancho Tailwind (ej. [{ label: "Weight", width: "w-28" }]) */
  columns: TableColumn[];
}

/**
 * Decisiones clave:
 * - Patrón: cabecera desacoplada de la estructura de datos que recibe la configuración de columnas como prop.
 * - Sincronización: padding `px-4 py-3` y `border-b border-black/10` sincronizados exactamente con `IngredientRow` para garantizar alineación vertical perfecta sin usar tabla HTML nativa.
 */
export function TableHeader({ columns }: TableHeaderProps) {
  // px-4 py-3 y border-b replican el padding exacto de IngredientRow para mantener la alineación vertical de las columnas
  return (
    <div className="flex border-b border-black/10 px-4 py-3 text-sm font-medium text-gray-500">
      {/* Celdas de columnas dinámicas con ancho sincronizado */}
      {columns.map((column) => (
        <div key={column.label} className={column.width}>
          {column.label}
        </div>
      ))}
    </div>
  );
}