/**
 * LanguageToggle
 * Selector segmentado tipo cápsula para alternar el idioma de la aplicación y recetarios (EN/ES).
 * Se utiliza en cabeceras de navegación, barras de herramientas o menús de preferencias.
 */

/**
 * Props para LanguageToggle
 * 
 * Interfaz de control de estado para el selector bilingüe de la aplicación.
 */
interface LanguageToggleProps {
  /**
   * Código del idioma seleccionado actualmente.
   * @defaultValue "en"
   */
  language?: "en" | "es";

  /** Callback invocado cuando el usuario selecciona un idioma diferente */
  onChange?: (language?: "en" | "es") => void;
}

/**
 * Decisiones clave:
 * - Patrón: componente controlado con fallback predeterminado ("en") para permitir sincronización global de i18n.
 * - Tokens y medidas de Figma: `p-1 bg-gray-200 rounded-full` crea el riel base; `shadow-[0px_2px_8px_...]` eleva la cápsula activa con efecto skeuomórfico sutil.
 * - Lógica condicional: `isActive ? activeStyles : inactiveStyles` conmuta contraste pleno para el idioma activo y bajo contraste (`text-neutral-400`) para el inactivo.
 * - Accesibilidad: utiliza `aria-pressed` y `aria-label` para comunicar estado y significado completo a lectores de pantalla.
 */
export function LanguageToggle({
  language = "en",
  onChange,
}: LanguageToggleProps) {
  const activeStyles =
    "bg-white shadow-[0px_2px_8px_0px_rgba(0,0,0,0.10)] text-zinc-900 font-medium";
  const inactiveStyles = "text-neutral-400 font-normal";

  const baseContainerStyles = "inline-flex p-1 bg-gray-200 rounded-full gap-0";

  const baseOptionStyles =
    "px-5 py-2.5 rounded-full flex justify-center items-center cursor-pointer transition-all duration-200";

  const getOptionStyles = (isActive: boolean) => {
    return `${baseOptionStyles} ${isActive ? activeStyles : inactiveStyles}`;
  };

  const handleLanguageClick = (newLanguage: "en" | "es") => {
    if (onChange) {
      onChange(newLanguage);
    }
  };

  return (
    <div className={baseContainerStyles} role="group" aria-label="Language selector">
      {/* Opción Inglés (EN) */}
      <button
        type="button"
        onClick={() => handleLanguageClick("en")}
        className={getOptionStyles(language === "en")}
        aria-label="English"
        aria-pressed={language === "en"}
      >
        <span className="text-sm">EN</span>
      </button>

      {/* Opción Español (ES) */}
      <button
        type="button"
        onClick={() => handleLanguageClick("es")}
        className={getOptionStyles(language === "es")}
        aria-label="Español"
        aria-pressed={language === "es"}
      >
        <span className="text-sm">ES</span>
      </button>
    </div>
  );
}