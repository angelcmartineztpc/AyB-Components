/**
 * SearchBar
 * Campo de búsqueda interactivo para filtrar recetas, ingredientes o chefs en tiempo real.
 * Se utiliza en cabeceras de catálogos, barras de herramientas y paneles de búsqueda globales.
 */

import { IconSearch, IconX } from "@tabler/icons-react";

/**
 * Props para SearchBar
 * 
 * Componente controlado que delega el estado y la sincronización de filtros al componente padre.
 */
interface SearchBarProps {
  /** Valor de texto actual de la búsqueda en curso */
  value: string;

  /** Callback ejecutado en cada pulsación de tecla para actualizar la consulta */
  onChange: (value: string) => void;

  /**
   * Texto de ayuda cuando el campo está vacío.
   * @defaultValue "Search recipes, properties, chefs..."
   */
  placeholder?: string;
}

/**
 * Decisiones clave:
 * - Patrón: componente controlado puro que delega el estado para búsquedas reactivas inmediatas.
 * - Tokens y medidas de Figma: `h-9 px-4 bg-gray-100 rounded-lg` proporciona una altura compacta (36px) con fondo neutro de baja saturación.
 * - Lógica defensiva: `shrink-0` en los iconos previene deformación al comprimirse el contenedor; `min-w-0` en el input evita desbordamientos en layouts flexbox.
 * - UX condicional: el botón de borrado (`IconX`) solo se renderiza si `value` contiene texto, evitando ruido visual cuando el campo está inactivo.
 */
export function SearchBar({
  value,
  onChange,
  placeholder = "Search recipes, properties, chefs...",
}: SearchBarProps) {
  return (
    // h-9 px-4 bg-gray-100: Altura compacta (36px) y fondo neutro suave definidos en Figma para barras de búsqueda
    <div className="flex items-center gap-2 h-9 px-4 bg-gray-100 rounded-lg border border-gray-200 w-full">
      {/* shrink-0 evita que flexbox comprima el icono de lupa cuando el contenedor se estrecha */}
      <IconSearch size={20} className="text-gray-500 shrink-0" strokeWidth={1.2} />

      {/* min-w-0 previene que el input desborde el contenedor flex; bg-transparent y outline-none ceden el control visual al contenedor */}
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="flex-1 min-w-0 bg-transparent outline-none text-sm text-gray-900 placeholder-gray-500"
      />

      {/* Solo se renderiza cuando hay texto para evitar ruido visual y permitir limpiar el filtro con un solo clic */}
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="text-gray-400 hover:text-gray-600 transition-colors shrink-0"
        >
          <IconX size={16} strokeWidth={1.5} />
        </button>
      )}
    </div>
  );
}


