
export interface Cupcake {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  ingredients?: string[];
  detailedIngredients?: { name: string, origin: string }[];
  sizes: string[];
  stock: number;
  calories: number;
}

export interface Order {
  id: string;
  items: {
    cupcake: Cupcake;
    quantity: number;
    selectedSize?: string;
  }[];
  total: number;
  date: string;
  status: 'Delivered' | 'In Progress' | 'Cancelled';
}

export interface DailyRecommendation {
  name: string;
  description: string;
  flavorProfile: string;
  secretIngredient: string;
  price: number;
}
