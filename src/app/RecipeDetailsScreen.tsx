import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
  ScrollView,
} from 'react-native';
import { Recipe } from '../data/recipes';

interface RecipeDetailProps {
  recipe: Recipe;
  isSaved: boolean;
  onToggleSave: () => void;
  onCookThis: () => void;
  onBack: () => void;
}

type DetailTab = 'Ingredients' | 'Steps' | 'Nutrition';

const DETAIL_TABS: DetailTab[] = ['Ingredients', 'Steps', 'Nutrition'];

const MEAL_IMAGES: Record<string, any> = {
  '1': require('../../assets/images/jollof-rice.jpg'),
  '2': require('../../assets/images/chicken-avocado-bowl.jpg'),
  '3': require('../../assets/images/grilled-fish-bowl.jpg'),
};

export default function RecipeDetailScreen({
  recipe,
  isSaved,
  onToggleSave,
  onCookThis,
  onBack,
}: RecipeDetailProps) {
  const [activeTab, setActiveTab] = useState<DetailTab>('Ingredients');
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  const showIngredients = activeTab === 'Ingredients';
  const showSteps = activeTab === 'Steps';
  const showNutrition = activeTab === 'Nutrition';

  // Toggle a single ingredient checkbox on or off
  const handleToggleIngredient = (index: number) => {
    setCheckedItems((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const imageSource =
    MEAL_IMAGES[recipe.id] ||
    require('../../assets/images/jollof-rice.jpg');

  return (
    <View style={styles.wrapper}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Bar */}
        <View style={styles.topBar}>
          <Pressable onPress={onBack} style={styles.iconBtn}>
            <Text style={styles.backArrow}>←</Text>
          </Pressable>

          <Pressable onPress={onToggleSave} style={styles.iconBtn}>
            <Text style={styles.saveIcon}>{isSaved ? '♥' : '♡'}</Text>
          </Pressable>
        </View>

        {/* Meal Image */}
        <Image
          source={imageSource}
          style={styles.heroImage}
          resizeMode="cover"
        />

        {/* Meal Title & Metadata */}
        <Text style={styles.title}>{recipe.title}</Text>
        <Text style={styles.metaText}>
          {recipe.prepTime}  •  {recipe.calories} kcal
        </Text>

        {/* Filter / Diet Tags */}
        <View style={styles.tagsRow}>
          <View style={styles.tagPill}>
            <Text style={styles.tagText}>{recipe.category}</Text>
          </View>

          <View style={styles.tagPill}>
            <Text style={styles.tagText}>
              {recipe.allergens.length === 0
                ? 'Allergy-Safe'
                : `Allergens: ${recipe.allergens.join(', ')}`}
            </Text>
          </View>
        </View>

        {/* Tabs: Ingredients | Steps | Nutrition */}
        <View style={styles.tabsRow}>
          {DETAIL_TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <Pressable
                key={tab}
                style={[styles.tabItem, isActive && styles.activeTabItem]}
                onPress={() => setActiveTab(tab)}
              >
                <Text
                  style={[styles.tabText, isActive && styles.activeTabText]}
                >
                  {tab}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Tab 1: Ingredients */}
        {showIngredients && (
          <View style={styles.boxCard}>
            {recipe.ingredients.map((ingredient: string, index: number) => {
              const checked = !!checkedItems[index];
              return (
                <Pressable
                  key={index}
                  style={styles.ingredientRow}
                  onPress={() => handleToggleIngredient(index)}
                >
                  <View
                    style={[styles.checkbox, checked && styles.checkboxChecked]}
                  >
                    {checked && <Text style={styles.checkmark}>✓</Text>}
                  </View>

                  <Text
                    style={[
                      styles.ingredientText,
                      checked && styles.ingredientCheckedText,
                    ]}
                  >
                    {ingredient}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        )}

        {/* Tab 2: Steps */}
        {showSteps && (
          <View style={styles.boxCard}>
            {recipe.steps.map((step: string, index: number) => (
              <View key={index} style={styles.stepItem}>
                <Text style={styles.stepTitle}>Step {index + 1}</Text>
                <Text style={styles.stepBody}>{step}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Tab 3: Nutrition */}
        {showNutrition && (
          <View style={styles.boxCard}>
            <View style={styles.nutritionRow}>
              <Text style={styles.nutritionLabel}>Calories</Text>
              <Text style={styles.nutritionValue}>{recipe.calories} kcal</Text>
            </View>
            <View style={styles.nutritionRow}>
              <Text style={styles.nutritionLabel}>Protein</Text>
              <Text style={styles.nutritionValue}>
                {recipe.nutrition.protein}
              </Text>
            </View>
            <View style={styles.nutritionRow}>
              <Text style={styles.nutritionLabel}>Carbs</Text>
              <Text style={styles.nutritionValue}>{recipe.nutrition.carbs}</Text>
            </View>
            <View style={[styles.nutritionRow, styles.lastRow]}>
              <Text style={styles.nutritionLabel}>Fats</Text>
              <Text style={styles.nutritionValue}>{recipe.nutrition.fats}</Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Bottom Cook This Button */}
      <View style={styles.bottomBar}>
        <Pressable style={styles.cookButton} onPress={onCookThis}>
          <Text style={styles.cookButtonText}>▶  Cook This</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#FAF5F0',
  },

  container: {
    flex: 1,
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 100,
  },

  /* Top Bar */
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  iconBtn: {
    width: 38,
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
  },

  backArrow: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1F1A17',
  },

  saveIcon: {
    fontSize: 24,
    fontWeight: '700',
    color: '#9E2A2B',
  },

  /* Hero Image & Info */
  heroImage: {
    width: '100%',
    height: 190,
    borderRadius: 18,
    backgroundColor: '#F6E6E2',
    marginBottom: 14,
  },

  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1F1A17',
  },

  metaText: {
    fontSize: 14,
    color: '#7A726D',
    marginTop: 4,
  },

  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
    marginBottom: 16,
  },

  tagPill: {
    backgroundColor: '#F6E6E2',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },

  tagText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#9E2A2B',
  },

  /* Tabs */
  tabsRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#EAE2DA',
    marginBottom: 16,
  },

  tabItem: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },

  activeTabItem: {
    borderBottomColor: '#9E2A2B',
  },

  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7A726D',
  },

  activeTabText: {
    color: '#9E2A2B',
    fontWeight: '700',
  },

  /* Content Box */
  boxCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#EAE2DA',
  },

  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },

  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#9E2A2B',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  checkboxChecked: {
    backgroundColor: '#9E2A2B',
  },

  checkmark: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },

  ingredientText: {
    fontSize: 15,
    color: '#1F1A17',
    flex: 1,
  },

  ingredientCheckedText: {
    textDecorationLine: 'line-through',
    color: '#7A726D',
  },

  stepItem: {
    marginBottom: 14,
  },

  stepTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#9E2A2B',
    marginBottom: 3,
  },

  stepBody: {
    fontSize: 14,
    color: '#1F1A17',
    lineHeight: 20,
  },

  nutritionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EAE2DA',
  },

  lastRow: {
    borderBottomWidth: 0,
  },

  nutritionLabel: {
    fontSize: 15,
    color: '#7A726D',
  },

  nutritionValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F1A17',
  },

  /* Bottom CTA */
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#FAF5F0',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#EAE2DA',
  },

  cookButton: {
    backgroundColor: '#9E2A2B',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  cookButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});

