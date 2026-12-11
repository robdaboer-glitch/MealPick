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
const cookingpan = require('../../assets/images/cooking-pan.jpg');

interface CookingStepsProps {
  recipe: Recipe;
  onClose: () => void;
}

export default function CookingStepsScreen({
  recipe,
  onClose,
}: CookingStepsProps) {
  const [stepIndex, setStepIndex] = useState<number>(0);

  const stepsList =
    recipe.steps.length > 0
      ? recipe.steps
      : ['Prepare your ingredients and cook until done.'];

  const totalSteps = stepsList.length;
  const currentStep = stepsList[stepIndex];
  const progressWidth = `${((stepIndex + 1) / totalSteps) * 100}%` as `${number}%`;

  const handlePrevious = () => {
    if (stepIndex > 0) {
      setStepIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (stepIndex < totalSteps - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      onClose();
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Top Bar: Close (X), Title, Counter */}
      <View style={styles.topBar}>
        <Pressable onPress={onClose} style={styles.closeBtn}>
          <Text style={styles.closeText}>✕</Text>
        </Pressable>

        <Text style={styles.headerTitle}>Cooking Steps</Text>

        <Text style={styles.counterText}>
          {stepIndex + 1} of {totalSteps}
        </Text>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: progressWidth }]} />
      </View>

      {/* Cooking Image Card */}
      <View style={styles.mediaBox}>
        <Image
          source={require('../../assets/images/cooking-pan.jpg')}
          style={styles.stepImage}
          resizeMode="cover"
        />

        <View style={styles.playOverlay}>
          <Text style={styles.playIcon}>▶</Text>
        </View>
      </View>

      {/* Step Instruction */}
      <View style={styles.instructionCard}>
        <Text style={styles.stepHeading}>Step {stepIndex + 1}</Text>
        <Text style={styles.instructionText}>{currentStep}</Text>
      </View>

      {/* Bottom Previous / Next Controls */}
      <View style={styles.controlsRow}>
        <Pressable
          style={[styles.prevButton, stepIndex === 0 && styles.disabledButton]}
          onPress={handlePrevious}
          disabled={stepIndex === 0}
        >
          <Text style={styles.prevButtonText}>←</Text>
        </Pressable>

        <Pressable style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>
            {stepIndex < totalSteps - 1 ? '→' : 'Finish'}
          </Text>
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
    paddingTop: 14,
    paddingBottom: 32,
  },

  /* Top Bar */
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  closeBtn: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },

  closeText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F1A17',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1F1A17',
  },

  counterText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#7A726D',
  },

  /* Progress Bar */
  progressTrack: {
    height: 6,
    backgroundColor: '#E5DDD5',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 20,
  },

  progressFill: {
    height: '100%',
    backgroundColor: '#9E2A2B',
    borderRadius: 10,
  },

  /* Image Card */
  mediaBox: {
    width: '100%',
    height: 220,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#F6E6E2',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  stepImage: {
    width: '100%',
    height: '100%',
  },

  playOverlay: {
    position: 'absolute',
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: 'rgba(158, 42, 43, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  playIcon: {
    color: '#FFFFFF',
    fontSize: 18,
    marginLeft: 2,
  },

  /* Instruction */
  instructionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#EAE2DA',
    marginBottom: 24,
  },

  stepHeading: {
    fontSize: 19,
    fontWeight: '800',
    color: '#1F1A17',
    marginBottom: 8,
  },

  instructionText: {
    fontSize: 15,
    color: '#1F1A17',
    lineHeight: 23,
  },

  /* Bottom Navigation */
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  prevButton: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#F6E6E2',
    justifyContent: 'center',
    alignItems: 'center',
  },

  nextButton: {
    minWidth: 72,
    height: 54,
    paddingHorizontal: 22,
    borderRadius: 27,
    backgroundColor: '#9E2A2B',
    justifyContent: 'center',
    alignItems: 'center',
  },

  prevButtonText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#9E2A2B',
  },

  nextButtonText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  disabledButton: {
    opacity: 0.35,
  },
});


