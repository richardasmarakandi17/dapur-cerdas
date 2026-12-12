export const TabId = {
  MEAL_PREP: "meal-prep",
  CALCULATOR: "calculator",
  PANTRY: "pantry",
  CLEARANCE: "clearance",
  GROSIR: "grosir",
} as const;

export type TabId = (typeof TabId)[keyof typeof TabId];

export interface PantryItem {
  id: string;
  name: string;
  category: "Sayur & Buah" | "Protein" | "Bumbu & Sembako" | "Lainnya";
  quantity: number;
  unit: string;
  expiryDaysLeft: number;
  isLowStock: boolean;
}

export interface MealMenu {
  time: "Pagi" | "Siang" | "Malam";
  dishName: string;
  description: string;
  usedFromPantry: string[];
  estimatedCost: number;
}

export interface ShoppingListItem {
  item: string;
  warungUnit: string;
  estimatedPrice: number;
}

export interface MealPlanResponse {
  menus: MealMenu[];
  shoppingList: ShoppingListItem[];
  totalShoppingCost: number;
  savingsTip: string;
}

export interface DishComparison {
  id: string;
  name: string;
  category: string;
  baseIngredientCostPerPortion: number;
  fixedSpiceAndGasCost: number;
  wartegPricePerPortion: number;
  ojolPricePerPortion: number;
  prepMinutes: number;
  ingredientsSummary: string;
}

export interface ClearanceDeal {
  id: string;
  storeName: string;
  storeType: "Supermarket" | "Bakery" | "Pasar" | "Minimarket";
  distanceKm: number;
  itemName: string;
  originalPrice: number;
  discountPrice: number;
  discountPct: number;
  expiresIn: string;
  stockLeft: number;
  booked: boolean;
}

export interface GroupBuyDeal {
  id: string;
  itemName: string;
  unitPerShare: string;
  wholesalePricePerShare: number;
  retailPricePerShare: number;
  currentParticipants: number;
  targetParticipants: number;
  locationRT: string;
  deadline: string;
  joined: boolean;
}
