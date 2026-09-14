export interface RecipeIngredient {
    id: string;
    name: string;
    amount: string;
}

export interface RecipeStep {
    id: string;
    title: string;
    content: string;
}

export interface Recipe {
    id: string;
    slug: string;
    name: string;
    categoryLabel: string;
    restaurant: string;
    hotel: string;
    lastUpdate: string;
    coverImage: string;
    description: string;
    time?: string;
    chef?: string;
    ingredients: RecipeIngredient[];
    steps: RecipeStep[];
    notes?: string;
    gallery?: string[];
}