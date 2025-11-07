export interface Ingredient {
  id: string;
  name: string;
  category: string;
  formula: string;
  type: IngredientType;
  image: string;
  description: string;
}

export type IngredientType =
  | 'carbohydrate'
  | 'protein'
  | 'starch'
  | 'fat'
  | 'dairy'
  | 'microorganism'
  | 'liquid'
  | 'mineral'
  | 'acid'
  | 'base';

export interface Reaction {
  result: string;
  formula: string;
  description: string;
  success: boolean;
  image: string | null;
  type: ReactionType;
}

export type ReactionType =
  | 'physical'
  | 'chemical'
  | 'emulsion'
  | 'fermentation'
  | 'dissolution'
  | 'neutralization'
  | 'denaturation'
  | 'separation'
  | 'inhibition'
  | 'mixture'
  | 'mechanical'
  | 'unknown';

export interface IngredientCategory {
  name: string;
  color: string;
  icon: string;
}