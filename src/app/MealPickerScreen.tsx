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

interface MealPickerProps {
  recipes: Recipe[];
  savedIds: string[];
  onLikeRecipe: (recipe: Recipe) => void;
  onSelectRecipe: (recipe: Recipe) => void;
  onBack: () => void;
}

// Local images saved in assets/images/
const MEAL_IMAGES: Record<string, any> = {
  '1': require('../../assets/images/jollof-rice.jpg'),
  '2': require('../../assets/images/chicken-avocado-bowl.jpg'),
  '3': require('../../assets/images/grilled-fish-bowl.jpg'),
};

export default function MealPickerScreen({
  recipes,
  savedIds,
  onLikeRecipe,
  onSelectRecipe,
  onBack,
}: MealPickerProps) {
  // Start at index 1 so "Chicken Avocado Bowl" appears first like the design
  const defaultStartIndex = recipes.length > 1 ? 1 : 0;
  const [currentIndex, setCurrentIndex] = useState<number>(defaultStartIndex);
  const [history, setHistory] = useState<number[]>([]);

  const currentRecipe =
    recipes.length > 0 ? recipes[currentIndex % recipes.length] : undefined;

  const isLiked = currentRecipe ? savedIds.includes(currentRecipe.id) : false;

  // Move to the next meal and save current index in history for Undo
  const handleSkip = () => {
    if (recipes.length === 0) return;
    setHistory((prev) => [...prev, currentIndex]);
    setCurrentIndex((prev) => (prev + 1) % recipes.length);
  };

  // Go back to the previous meal card
  const handleUndo = () => {
    if (history.length === 0) return;
    const lastIndex = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setCurrentIndex(lastIndex);
  };

  // Like / save meal and open detail view
  const handleLike = () => {
    if (!currentRecipe) return;
    onLikeRecipe(currentRecipe);
  };

  if (!currentRecipe) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No meals found.</Text>
        <Pressable style={styles.backPill} onPress={onBack}>
          <Text style={styles.backPillText}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  const imageSource =
    MEAL_IMAGES[currentRecipe.id] ||
    require('../../assets/images/chicken-avocado-bowl.jpg');

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.headerButton}>
          <Text style={styles.headerArrow}>←</Text>
        </Pressable>

        <View style={styles.headerTitles}>
          <Text style={styles.title}>Meal Picker</Text>
          <Text style={styles.subtitle}>Tap or choose meals for today</Text>
        </View>

        <View style={styles.headerSpacer} />
      </View>

      {/* Meal Card */}
      <Pressable
        style={styles.card}
        onPress={() => onSelectRecipe(currentRecipe)}
      >
        <Image
          source={imageSource}
          style={styles.mealImage}
          resizeMode="cover"
        />

        <View style={styles.cardBody}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{currentRecipe.category}</Text>
          </View>

          <Text style={styles.mealTitle}>{currentRecipe.title}</Text>

          <Text style={styles.metaText}>
            {currentRecipe.prepTime}  •  {currentRecipe.calories} kcal
          </Text>

          <Text style={styles.tapLink}>View Recipe Details →</Text>
        </View>
      </Pressable>

      {/* Action Buttons: Undo, Like, Skip */}
      <View style={styles.actionsRow}>
        <Pressable
          style={[
            styles.smallCircleBtn,
            history.length === 0 && styles.disabledBtn,
          ]}
          onPress={handleUndo}
          disabled={history.length === 0}
        >
          <Text style={styles.undoText}>↺</Text>
        </Pressable>

        <Pressable style={styles.likeCircleBtn} onPress={handleLike}>
          <Text style={styles.likeText}>{isLiked ? '♥' : '♡'}</Text>
        </Pressable>

        <Pressable style={styles.smallCircleBtn} onPress={handleSkip}>
          <Text style={styles.skipText}>✕</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF5F0',
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 32,
  },

  /* Header */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  headerButton: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerArrow: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1F1A17',
  },

  headerTitles: {
    alignItems: 'center',
  },

  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1F1A17',
  },

  subtitle: {
    fontSize: 13,
    color: '#7A726D',
    marginTop: 2,
  },

  headerSpacer: {
    width: 36,
  },

  /* Meal Card */
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#EAE2DA',
    marginBottom: 24,
  },

  mealImage: {
    width: '100%',
    height: 250,
    backgroundColor: '#F6E6E2',
  },

  cardBody: {
    padding: 18,
  },

  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#F6E6E2',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
    marginBottom: 10,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#9E2A2B',
  },

  mealTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1F1A17',
    marginBottom: 6,
  },

  metaText: {
    fontSize: 14,
    color: '#7A726D',
    marginBottom: 10,
  },

  tapLink: {
    fontSize: 13,
    fontWeight: '700',
    color: '#9E2A2B',
  },

  /* Action Buttons */
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 22,
  },

  smallCircleBtn: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAE2DA',
    justifyContent: 'center',
    alignItems: 'center',
  },

  likeCircleBtn: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#9E2A2B',
    justifyContent: 'center',
    alignItems: 'center',
  },

  undoText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1F1A17',
  },

  likeText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  skipText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#9E2A2B',
  },

  disabledBtn: {
    opacity: 0.35,
  },

  emptyContainer: {
    flex: 1,
    backgroundColor: '#FAF5F0',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  emptyText: {
    fontSize: 16,
    color: '#7A726D',
    marginBottom: 14,
  },

  backPill: {
    backgroundColor: '#9E2A2B',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },

  backPillText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});

