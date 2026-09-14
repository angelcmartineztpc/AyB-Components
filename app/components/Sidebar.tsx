/**
 * Sidebar
 * Barra de navegación lateral fija para la plataforma operativa culinaria (Manuals, Manager, Properties, Users, Help).
 * Resuelve automáticamente la ruta activa mediante Next.js navigation y gestiona la navegación con botones táctiles.
 */
import { usePathname, useRouter } from "next/navigation";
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
   * Se utiliza como fallback si la URL no coincide con ninguna ruta registrada.
   * @defaultValue "manuals"
   */
  activeItem?: string;

  /** Callback ejecutado al pulsar un botón de navegación para cambiar de sección */
  onNavigate?: (id: string) => void;
}

// ========================================
// DEFINICIÓN DE ITEMS DEL SIDEBAR
// ========================================

/**
 * Colección de rutas principales del sistema operativo y recetario.
 */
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

// ========================================

/**
 * Colección de enlaces inferiores de soporte técnico y manuales de ayuda.
 */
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
 * Mapa de rutas de navegación de la aplicación asociadas a cada identificador de menú.
 * Permite desacoplar las URLs de la lógica de renderizado del componente.
 */
const NAV_ROUTES: Record<string, string> = {
  manuals: "/manuals",
  recipes: "/recipes",
  buffets: "/buffets",
};

/**
 * Prefijos de URL activos para cada sección de la barra de navegación.
 * Permite que rutas jerárquicas y dinámicas (ej. "/buffets/123", "/recipes/wagyu-a5")
 * mantengan iluminado y activo el botón de menú correspondiente en el Sidebar.
 */
const ACTIVE_PREFIXES: Record<string, string[]> = {
  manuals: ["/manuals"],
  recipes: ["/recipes"],
  buffets: ["/buffets"],
}
};

/**
 * Decisiones clave:
 * - Patrón de enrutamiento: combina resolución automática por URL (`usePathname`) con navegación programática (`router.push`) y fallback a `activeItem`.
 * - Desacoplamiento de rutas: `NAV_ROUTES` centraliza los paths URL sin ensuciar los objetos de configuración de interfaz (`mainNavItems`).
 * - Tokens y medidas de Figma: `w-36` (144px) con `h-screen border-r border-black/10` estandariza el marco lateral del dashboard.
 * - Jerarquía activa: `ACTIVE_PREFIXES` asegura que vistas hijas (como fichas técnicas dentro de un manual o planos de buffet) mantengan el estado visual activo en el menú lateral.
 * - Tokens y medidas de Figma: `w-36` (144px) con `h-full border-r border-black/10` estandariza el marco lateral del dashboard adaptándose a la altura del contenedor padre flex.
 * - Composición: reutiliza el átomo `MenuButton` para estandarizar dimensiones táctiles (`w-31.25`) y estados activos (`#102137`).
 * - Lógica condicional: si no hay `logoSrc`, muestra un monograma tipográfico "AYB" como fallback visual.
 */
export function Sidebar({
  logoSrc,
  activeItem = "manuals",
  onNavigate,
}: SidebarProps) {

  const pathname = usePathname();
  const router = useRouter();

  // Comprueba si la ruta actual en el navegador coincide con alguno de los prefijos registrados
  const routeMatch = Object.entries(ACTIVE_PREFIXES).find(([, prefixes]) =>
    prefixes.some((prefix) => pathname?.startsWith(prefix))
  );
  // Prioriza la ruta detectada en la URL; si no hay coincidencia, recurre a la prop activeItem
  const resolvedActiveItem = routeMatch?.[0] ?? activeItem;

  // Dispara el cambio de URL en Next.js y ejecuta el callback de notificación opcional
  const handleItemClick = (itemId: string) => {
    const href = NAV_ROUTES[itemId];
    if (href) {
      router.push(href);
    }
    onNavigate?.(itemId);
  };

  return (
    <div className="w-36 h-full bg-white border-r border-black/10 flex flex-col">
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
            isActive={resolvedActiveItem === item.id}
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
            isActive={resolvedActiveItem === item.id}
            onClick={() => handleItemClick(item.id)}
          />
        ))}
      </div>
    </div>
  );
}
