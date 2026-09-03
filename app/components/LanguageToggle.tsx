/**
 * LanguageToggle
 * Selector segmentado tipo cápsula para alternar el idioma de la aplicación y recetarios (EN/ES).
 * Se utiliza en cabeceras de navegación, barras de herramientas o menús de preferencias.
 */

interface LanguageToggleProps {
  language?: "en" | "es";
  onChange?: (language?: "en" | "es") => void;
}

export function LanguageToggle({
  language = "en",
  onChange,
}: LanguageToggleProps) {
  // shadow-[0px_2px_8px_...] eleva la opción activa simulando una perilla física sobre el riel base
  const activeStyles =
    "bg-white shadow-[0px_2px_8px_0px_rgba(0,0,0,0.10)] text-zinc-900 font-medium";
  // text-neutral-400 mantiene visible la opción inactiva con bajo contraste para no competir con el estado activo
  const inactiveStyles = "text-neutral-400 font-normal";

  // p-1 y rounded-full crean el riel contenedor compacto donde se desplaza la cápsula de selección
  const baseContainerStyles = "inline-flex p-1 bg-gray-200 rounded-full gap-0";

  // px-5 py-2.5 asegura un target táctil ergonómico para pantallas táctiles en cocina sin saturar la barra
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
      {/* aria-pressed y aria-label comunican el estado activo y el idioma completo a lectores de pantalla */}
      <button
        type="button"
        onClick={() => handleLanguageClick("en")}
        className={getOptionStyles(language === "en")}
        aria-label="English"
        aria-pressed={language === "en"}
      >
        <span className="text-sm">EN</span>
      </button>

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