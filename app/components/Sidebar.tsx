/**
 * Sidebar
 * Barra de navegación lateral fija para la plataforma operativa culinaria (Manuals, Manager, Properties, Users, Help).
 * Mantiene la selección activa de rutas y orquesta los botones de acceso vertical rápido.
 */

import { MenuButton } from "./ui/MenuButton";
import {
  IconBook,
  IconSettings,
  IconBuilding,
  IconUsers,
  IconHelpCircle,
  IconChefHat,
} from "@tabler/icons-react";

/**
 * Props para Sidebar
 * 
 * Configuración de la barra lateral global de la aplicación.
 */
interface SidebarProps {
  /** Ruta o URL del logotipo del restaurante o marca */
  logoSrc?: string;

  /**
   * Identificador del elemento de navegación activo en el momento.
   * @defaultValue "manuals"
   */
  activeItem?: string;

  /** Callback ejecutado al pulsar un botón de navegación para cambiar de sección */
  onNavigate?: (id: string) => void;
}

// ========================================
// DEFINICIÓN DE ITEMS DEL SIDEBAR
// ========================================

const mainNavItems = [
  {
    id: "manuals",
    label: "Manuals",
    Icon: IconBook,
  },
  {
    id: "manager",
    label: "Manager",
    Icon: IconSettings,
  },
  {
    id: "properties",
    label: "Properties",
    Icon: IconBuilding,
  },
  {
    id: "users",
    label: "Users",
    Icon: IconChefHat,
  },
];

const helpItems = [
  {
    id: "help",
    label: "Help",
    Icon: IconHelpCircle,
  },
];

// ========================================
// COMPONENTE SIDEBAR
// ========================================

/**
 * Decisiones clave:
 * - Patrón: barra de navegación lateral persistente con items declarativos desacoplados del render.
 * - Tokens y medidas de Figma: `w-36` (144px) con `h-screen border-r border-black/10` estandariza el marco lateral del dashboard.
 * - Composición: reutiliza el átomo `MenuButton` para estandarizar dimensiones táctiles (`w-31.25`) y estados activos (`#102137`).
 * - Lógica condicional: si no hay `logoSrc`, muestra un monograma tipográfico "AYB" como fallback visual.
 */
export function Sidebar({
  logoSrc,
  activeItem = "manuals",
  onNavigate,
}: SidebarProps) {
  const handleItemClick = (itemId: string) => {
    onNavigate?.(itemId);
  };

  return (
    <div className="w-36 h-screen bg-white border-r border-black/10 flex flex-col">
      {/* Cabecera del Sidebar con Logo o Monograma */}
      <div className="h-16 px-2 border-b border-black/10 flex items-center justify-center shrink-0">
        {logoSrc ? (
          <img src={logoSrc} alt="Logo" className="h-8 w-auto" />
        ) : (
          <div className="h-8 w-8 bg-neutral-200 rounded flex items-center justify-center text-xs font-semibold text-neutral-600">
            AYB
          </div>
        )}
      </div>

      {/* Navegación principal */}
      <div className="flex-1 px-3 py-4 flex flex-col justify-start items-center gap-4 overflow-hidden">
        {mainNavItems.map((item) => (
          <MenuButton
            key={item.id}
            text={item.label}
            icon={<item.Icon size={20} />}
            isActive={activeItem === item.id}
            onClick={() => handleItemClick(item.id)}
          />
        ))}
      </div>

      {/* Navegación inferior / Ayuda */}
      <div className="px-3 py-4 border-t border-black/10 flex flex-col justify-start items-center gap-4 shrink-0">
        {helpItems.map((item) => (
          <MenuButton
            key={item.id}
            text={item.label}
            icon={<item.Icon size={20} />}
            isActive={activeItem === item.id}
            onClick={() => handleItemClick(item.id)}
          />
        ))}
      </div>
    </div>
  );
}

