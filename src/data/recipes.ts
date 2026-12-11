export interface Recipe {
  id: string;
  title: string;
  category: 'Weight Loss' | 'Healthy' | 'Allergy-Safe';
  prepTime: string;
  calories: number;
  allergens: string[];
  nutrition: {
    protein: string;
    carbs: string;
    fats: string;
  };
  ingredients: string[];
  steps: string[];
}

export const RECIPES: Recipe[] = [
  {
    id: '1',
    title: 'Nigerian Jollof (Lite)',
    category: 'Weight Loss',
    prepTime: '25 min',
    calories: 420,
    allergens: [],
    nutrition: { protein: '28g', carbs: '52g', fats: '10g' },
    ingredients: [
      '1 cup brown rice',
      '3 fresh tomatoes (blended)',
      '1 red bell pepper',
      '1 medium onion',
      '150g grilled chicken breast',
    ],
    steps: [
      'Rinse brown rice thoroughly and parboil for 10 minutes.',
      'Saute chopped onions and peppers in 1 tsp olive oil for 3 minutes.',
      'Add blended tomatoes, thyme, curry, and seasoning; simmer for 8 minutes.',
      'Stir in the rice and low-sodium chicken stock, cover, and cook on low heat until tender.',
      'Serve warm topped with sliced grilled chicken breast.',
    ],
  },
  {
    id: '2',
    title: 'Chicken Avocado Bowl',
    category: 'Healthy',
    prepTime: '20 min',
    calories: 380,
    allergens: [],
    nutrition: { protein: '32g', carbs: '24g', fats: '16g' },
    ingredients: [
      '150g spiced grilled chicken',
      '1/2 ripe avocado (sliced)',
      '1 cup mixed lettuce & cucumber',
      '1/2 cup sweet corn',
      '1 tbsp lemon-herb dressing',
    ],
    steps: [
      'Season chicken breast with paprika, garlic powder, and a pinch of salt.',
      'Grill on medium heat for 6 minutes per side until cooked through, then slice.',
      'Arrange lettuce, cucumber, and sweet corn in a bowl.',
      'Top with sliced chicken and avocado, then drizzle with lemon-herb dressing.',
    ],
  },
  {
    id: '3',
    title: 'Grilled Fish, Salad & Plantain',
    category: 'Healthy',
    prepTime: '30 min',
    calories: 450,
    allergens: [],
    nutrition: { protein: '35g', carbs: '44g', fats: '14g' },
    ingredients: [
      '1 medium croaker or tilapia fillet',
      '1/2 ripe plantain (baked or air-fried)',
      '1 cup shredded cabbage & carrot slaw',
      '1 tsp suya spice & lemon juice',
    ],
    steps: [
      'Rub fish fillet with lemon juice, garlic, and suya spice.',
      'Grill or bake at 180°C for 18 minutes.',
      'Slice plantain diagonally and bake alongside the fish until golden.',
      'Serve together with fresh cabbage and carrot salad.',
    ],
  },
  {
    id: '4',
    title: 'Moi Moi Bites',
    category: 'Allergy-Safe',
    prepTime: '15 min',
    calories: 310,
    allergens: ['Eggs'],
    nutrition: { protein: '18g', carbs: '36g', fats: '9g' },
    ingredients: [
      '1 cup peeled beans flour',
      '1 red bell pepper & 1 small onion',
      '1 tbsp vegetable oil',
      '1 boiled egg (optional)',
    ],
    steps: [
      'Whisk beans flour with warm water, blended pepper, onion, and oil until smooth.',
      'Pour batter into greased ramekins or foil cups and add sliced boiled egg.',
      'Steam over simmering water for 25–30 minutes until firm.',
    ],
  },
  {
    id: '5',
    title: 'Suya Salad Bowl',
    category: 'Weight Loss',
    prepTime: '20 min',
    calories: 360,
    allergens: ['Peanuts'],
    nutrition: { protein: '30g', carbs: '18g', fats: '18g' },
    ingredients: [
      '150g lean beef strips',
      '1 tbsp Yaji (suya spice)',
      '2 cups chopped lettuce, tomatoes & red onion',
      '1 tsp olive oil',
    ],
    steps: [
      'Coat lean beef strips in suya spice and pan-sear for 5–6 minutes.',
      'Toss fresh lettuce, diced tomatoes, and red onion rings in a bowl.',
      'Top with warm beef suya strips and serve immediately.',
    ],
  },
  {
    id: '6',
    title: 'Veggie Efo Riro',
    category: 'Allergy-Safe',
    prepTime: '20 min',
    calories: 290,
    allergens: [],
    nutrition: { protein: '16g', carbs: '22g', fats: '15g' },
    ingredients: [
      '3 cups chopped spinach or ugu leaves',
      '2 red bell peppers & 1 scotch bonnet',
      '1 tbsp palm oil',
      '100g diced mushrooms or smoked fish',
    ],
    steps: [
      'Blanch chopped greens in hot water for 1 minute and squeeze dry.',
      'Heat palm oil gently and fry blended bell peppers and onions for 6 minutes.',
      'Stir in mushrooms, seasoning, and blanched greens; simmer for 3 minutes.',
    ],
  },
];


