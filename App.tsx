import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text } from 'react-native';
import { RECIPES, Recipe } from './src/data/recipes';
import MealPickerScreen from './src/app/MealPickerScreen';
import RecipeDetailScreen from './src/app/RecipeDetailsScreen';
import CookingStepsScreen from './src/app/CookingStepsScreen';

type ActiveScreen = 'MealPicker' | 'RecipeDetail' | 'CookingSteps';

const MEAL_PICKER_SCREEN: ActiveScreen = 'MealPicker';
const COOKING_STEPS_SCREEN: ActiveScreen = 'CookingSteps';
const RECIPE_DETAIL_SCREEN: ActiveScreen = 'RecipeDetail';

export default function App() {
  const [screen, setScreen] = useState<ActiveScreen>(MEAL_PICKER_SCREEN);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe>(
    RECIPES[1] || RECIPES[0]
  );
  const [savedIds, setSavedIds] = useState<string[]>([]);

  // Toggle whether a recipe is saved/liked
  const handleToggleSave = (recipeId: string) => {
    setSavedIds((prev) =>
      prev.includes(recipeId)
        ? prev.filter((id) => id !== recipeId)
        : [...prev, recipeId]
    );
  };

  // Like meal from Meal Picker, save it, and open its detail screen
  const handleLikeRecipe = (recipe: Recipe) => {
    setSavedIds((prev) => (prev.includes(recipe.id) ? prev : [...prev, recipe.id]));
    setSelectedRecipe(recipe);
    setScreen(RECIPE_DETAIL_SCREEN);
  };

  // Open a meal directly in Recipe Detail
  const handleSelectRecipe = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setScreen(RECIPE_DETAIL_SCREEN);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={{ padding: 8, color: 'red', }}>Current: {screen}</Text>
      {screen === MEAL_PICKER_SCREEN && (
        <MealPickerScreen
          recipes={RECIPES}
          savedIds={savedIds}
          onLikeRecipe={handleLikeRecipe}
          onSelectRecipe={handleSelectRecipe}
          onBack={() => setScreen(MEAL_PICKER_SCREEN)}
        />
      )}

      {screen === RECIPE_DETAIL_SCREEN && (
        <RecipeDetailScreen
          recipe={selectedRecipe}
          isSaved={savedIds.includes(selectedRecipe.id)}
          onToggleSave={() => handleToggleSave(selectedRecipe.id)}
          onCookThis={() => setScreen(COOKING_STEPS_SCREEN)}
          onBack={() => setScreen(MEAL_PICKER_SCREEN)}
        />
      )}

      {screen === COOKING_STEPS_SCREEN && (
        <CookingStepsScreen
          recipe={selectedRecipe}
          onClose={() => setScreen(RECIPE_DETAIL_SCREEN)}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF5F0',
  },
});

