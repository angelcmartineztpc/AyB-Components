"use client";

import { IconUser, IconClock } from "@tabler/icons-react";
import { MenuButton } from "./components/ui/MenuButton";
import { Tag } from "./components/ui/Tag";
import { IconLabel } from "./components/ui/IconLabel";
import { SearchBar } from "./components/SearchBar";
import { useState } from "react";
import { Step } from "./components/ui/Step";
import { MetaCard } from "./components/MetaCard";
import { Profile } from "./components/Profile";
import { StepItem } from "./components/StepItem";
import { Pill } from "./components/ui/Pill";
import { ImageLabel } from "./components/ImageLabel";
import { LanguageToggle } from "./components/LanguageToggle";
import { RecipeCompact } from "./components/RecipeCompact";
import { RecipeCard } from "./components/RecipeCard";
import { ManualCard } from "./components/ManualCard";
import { CustomTable } from "./components/modules/CustomTable/CustomTable";
import { mockIngredientsWagyu } from "./data/mockIngredientsWagyu";
import { RecipeHero } from "./components/RecipeHero";
import type { SegmentOption } from "./components/ui/SegmentedControl";
import { DirectionItem } from "./components/ui/DirectionItem";
import { ModalRecipe, ModalRecipeStep } from "./components/ModalRecipe";
import { ViewProductionButton } from "./components/ui/ViewProductionButton";
import { Sidebar } from "./components/Sidebar";
import { GallerySection } from "./components/GallerySection";

// Mock de datos para la receta
const mockRecipe = {
  title: "Signature Wagyu Ribeye",
  pictogramImage: "/images/Signature-Wagyu-Ribeye.webp",
  miseEnPlaceImage: "/images/Signature-Wagyu-Ribeye.webp",
};

//12 pasos de prueba para el modal de producción
const MOCK_STEPS: ModalRecipeStep[] = [
  {
    src: "/images/pastel_zanahoria/step_1.png",
    caption: "Preparar los ingredientes en la mesa de trabajo",
  },
  {
    src: "/images/pastel_zanahoria/step_2.png",
    caption: "Mezclar la harina con el agua tibia",
  },
  {
    src: "/images/pastel_zanahoria/step_3.png",
    caption: "Amasar la mezcla durante 10 minutos",
  },
  {
    src: "/images/pastel_zanahoria/step_4.png",
    caption: "Deixar reposar la masa 30 minutos en un lugar cálido",
  },
  {
    src: "/images/pastel_zanahoria/step_5.png",
    caption: "Dividir la masa en 8 porciones iguales",
  },
  {
    src: "/images/pastel_zanahoria/step_6.png",
    caption: "Dar forma de bola a cada porción",
  },
  {
    src: "/images/pastel_zanahoria/step_7.png",
    caption: "Dejar reposar nuevamente durante 20 minutos",
  },
  {
    src: "/images/pastel_zanahoria/step_8.png",
    caption: "Hornear a 180°C durante 25 minutos",
  },
  {
    src: "/images/pastel_zanahoria/step_9.png",
    caption: "Sacar del horno cuando esté dorado",
  },
  {
    src: "/images/pastel_zanahoria/step_10.png",
    caption: "Dejar enfriar 5 minutos sobre rejilla",
  },
  {
    src: "/images/pastel_zanahoria/step_11.png",
    caption: "Aplicar glaseado sobre el producto",
  },
  {
    src: "/images/pastel_zanahoria/step_12.png",
    caption: "Servir o empacar para llevar",
  },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState<"en" | "es">("en");
  const [heroTab, setHeroTab] = useState<SegmentOption>("pictogram");
  const [isModalRecipeOpen, setIsModalRecipeOpen] = useState(false);

  const hasMise = !!mockRecipe.miseEnPlaceImage;

  const handleCloseRecipeModal = () => {
    setIsModalRecipeOpen(false);
  };

  // ✅ Manejo de completar la receta
  const handleCompleteRecipe = () => {
    console.log("✅ Producción completada");
    // Aquí puedes:
    // - Guardar en BD
    // - Enviar analytics
    // - Actualizar estado global
    // - Mostrar notificación de éxito
  };

  const handleZoom = () => {
    console.log("Botón de zoom clickeado");
    // Aquí puedes agregar lógica para abrir un modal, lightbox, etc.
  };

  const handleRecipeClick = (recipeId: string) => {
    console.log("Recipe clicked:", recipeId);
    // Aquí puedes navegar, abrir un modal o actualizar el estado del producto.
  };

  return (
    <div className="bg-gray-100 p-10">
      <div className="text-display-desktop-l flex flex-col gap-4 text-sky-950">
        <Tag text="30 min" icon={<IconClock size={16} />} variant="ghost" />
        Display 1
        <IconUser stroke={2} />
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search recipes, properties, chefs..."
        />
        <Step text="1" variant="filled" />
        <Step text="2" variant="default" />
        <div className="w-28">
          <MenuButton
            text="Users"
            icon={<IconUser size={20} />}
            isActive={true}
          />
          <IconLabel text="Category" variant="active" showIcon={true} />
          <MetaCard
            tagText="Yield"
            text="8 pieces"
            tagIcon={<IconClock size={16} />}
          />
          <RecipeCard
            title="Signature Wagyu Ribeye"
            description="Prime Japanese Wagyu ribeye steak, dry-aged for 45 days, served with truffle butter and seasonal vegetables"
            imageUrl="/images/Signature-Wagyu-Ribeye.webp"
            tags={["Beef", "Premium", "Aged"]}
            time="45 m"
            chef="Chef Name"
          />
          <Profile
            avatarSrc="/images/Sarah-Williams_.webp"
            name="Sarah Williams"
            role="Sous Chef"
          />
          <ImageLabel
            text="Label"
            imageSrc="/images/Signature-Wagyu-Ribeye.webp"
          />
          <StepItem
            stepNumber={1}
            text="Remove steaks from refrigeration 1 hour before cooking to bring to room temperature."
            variant="active"
          />
          <Pill
            text="Postres Fuego"
            variant="default"
            onClick={() => console.log("Pill clickeado")}
          />
          <RecipeCompact
            imageSrc="/images/image-4.png"
            title="Margherita Pizza"
            description="Fresh mozzarella, basil, tomato sauce on thin crust"
            time="25 m"
            chef="Maria Rossi"
            variant="default"
            onClick={() => handleRecipeClick("pizza")}
          />
          <LanguageToggle
            language={language}
            onChange={(nextLanguage) => {
              if (nextLanguage) setLanguage(nextLanguage);
            }}
          />
          <ManualCard
            imageUrl="/images/TGB.webp"
            lastUpdate="15, Sep, 2026"
            recipeCount="50 recipes"
            restaurantName="Grand Palace"
            onClick={() => console.log("Clickeado")}
          />

          <DirectionItem stepNumber={1} description="Step description" />

          {/* RecipeHero — Hero image con toggle Pictogram/Mise en Place */}
          <div className="mt-10">
            <RecipeHero
              recipe={{
                title: mockRecipe.title,
                miseEnPlaceImage: mockRecipe.miseEnPlaceImage,
              }}
              heroTab={heroTab}
              onHeroTabChange={setHeroTab}
              hasMise={hasMise}
              heroImage={mockRecipe.pictogramImage}
              onZoom={handleZoom}
            />
          </div>
        </div>
        <div className="mt-12 flex justify-center">
          <ViewProductionButton
            text="View production"
            onClick={() => setIsModalRecipeOpen(true)}
          />
        </div>
        {isModalRecipeOpen && (
          <ModalRecipe
            steps={MOCK_STEPS}
            title="Produccion - Signature Wagyu Ribeye"
            onClose={handleCloseRecipeModal}
            onComplete={handleCompleteRecipe}
          />
        )}
        <CustomTable
          ingredients={mockIngredientsWagyu}
          onSubrecipeClick={(id) => console.log("Subreceta clickeada:", id)}
        />
        <Sidebar
          logoSrc="/images/TGB.webp"
          activeItem="Manuals"
          onNavigate={(item) => console.log("Navegando a:", item)}
        />
        <GallerySection 
        images={[
          "/images/Signature-Wagyu-Ribeye.webp",
          "/images/Signature-Wagyu-Ribeye.webp",
          "/images/Signature-Wagyu-Ribeye.webp",
          "/images/Signature-Wagyu-Ribeye.webp",
          "/images/Signature-Wagyu-Ribeye.webp",
          "/images/Signature-Wagyu-Ribeye.webp",
          "/images/Signature-Wagyu-Ribeye.webp",
          "/images/Signature-Wagyu-Ribeye.webp",
          "/images/Signature-Wagyu-Ribeye.webp",
          "/images/Signature-Wagyu-Ribeye.webp",
        ]}
        totalCount={8}
        onShowMore={() => console.log("Cargar mas imagenes")}
        title="Gallery" 
        />
      </div>
    </div>
  );
}
