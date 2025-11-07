import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Share,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, Stack, router } from 'expo-router';
import { Clock, Zap, ChefHat, BookOpen, TestTube, Share2, Heart, ArrowLeft } from 'lucide-react-native';
import { storageService, Dish } from './utils/storage';

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams();
  const [dish, setDish] = useState<Dish | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    loadDish();
  }, [id]);

  const loadDish = async () => {
    try {
      if (id) {
        const dishData = await storageService.getDishById(id as string);
        setDish(dishData);
      }
    } catch (error) {
      console.error('Error loading dish:', error);
      Alert.alert('Қате', 'Тағамды жүктеу кезінде қате орын алды');
    } finally {
      setIsLoading(false);
    }
  };

  const handleShare = async () => {
    if (!dish) return;

    try {
      await Share.share({
        message: `${dish.title} рецептісін қараңыз - ${dish.chemistry} процесі\n\n${dish.description}`,
      });
    } catch (error) {
      Alert.alert('Қате', 'Бөлісу сәтсіз аяқталды');
    }
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text style={styles.loadingText}>Тағам жүктелуде...</Text>
      </View>
    );
  }

  if (!dish) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorTitle}>Тағам табылмады</Text>
        <Text style={styles.errorText}>Сіз іздеген тағам жүктелмеген немесе жойылған</Text>
        <TouchableOpacity
          style={styles.backHomeButton}
          onPress={() => router.push('/(tabs)/dishes')}
        >
          <Text style={styles.backHomeButtonText}>Тағамдар тізіміне оралу</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: dish.title,
          headerStyle: {
            backgroundColor: '#FFFFFF',
          },
          headerTintColor: '#000000',
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
              <ArrowLeft size={24} color="#000000" />
            </TouchableOpacity>
          ),
          headerRight: () => (
            <View style={styles.headerActions}>
              <TouchableOpacity onPress={handleShare} style={styles.headerButton}>
                <Share2 size={24} color="#000000" />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        {dish.image ? (
          <Image source={{ uri: dish.image }} style={styles.heroImage} />
        ) : (
          <View style={styles.noImageContainer}>
            <ChefHat size={64} color="#9CA3AF" />
            <Text style={styles.noImageText}>Сурет жоқ</Text>
          </View>
        )}

        {/* Basic Info */}
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.titleContainer}>
              <Text style={styles.title}>{dish.title}</Text>
              <View style={styles.rating}>
                <Text style={styles.ratingText}>{dish.rating.toFixed(1)}</Text>
              </View>
            </View>
            <Text style={styles.category}>{dish.category}</Text>
          </View>

          <View style={styles.metaGrid}>
            <View style={styles.metaItem}>
              <Clock size={20} color="#6B7280" />
              <Text style={styles.metaLabel}>Уақыт</Text>
              <Text style={styles.metaValue}>{dish.time}</Text>
            </View>
            <View style={styles.metaItem}>
              <Zap size={20} color="#6B7280" />
              <Text style={styles.metaLabel}>Қиындығы</Text>
              <Text style={styles.metaValue}>{dish.difficulty}</Text>
            </View>
            <View style={styles.metaItem}>
              <ChefHat size={20} color="#6B7280" />
              <Text style={styles.metaLabel}>Ингредиенттер</Text>
              <Text style={styles.metaValue}>{dish.ingredients.length}</Text>
            </View>
          </View>

          {/* Description */}
          {dish.description && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Сипаттама</Text>
              <Text style={styles.descriptionText}>{dish.description}</Text>
            </View>
          )}

          {/* Ingredients */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Ингредиенттер</Text>
            <View style={styles.ingredientsList}>
              {dish.ingredients.map((ingredient, index) => (
                <View key={index} style={styles.ingredientItem}>
                  <View style={styles.ingredientDot} />
                  <Text style={styles.ingredientText}>{ingredient}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Process */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Дайындау әдісі</Text>
            <View style={styles.processList}>
              {dish.process.map((step, index) => (
                <View key={index} style={styles.processItem}>
                  <View style={styles.processNumber}>
                    <Text style={styles.processNumberText}>{index + 1}</Text>
                  </View>
                  <Text style={styles.processText}>{step}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Chemistry */}
          <View style={styles.chemistrySection}>
            <View style={styles.chemistryHeader}>
              <TestTube size={24} color="#F59E0B" />
              <Text style={styles.chemistryTitle}>{dish.chemistry}</Text>
            </View>

            {dish.chemistryDescription && (
              <Text style={styles.chemistryDescription}>{dish.chemistryDescription}</Text>
            )}

            {dish.formula && (
              <View style={styles.formulaCard}>
                <BookOpen size={20} color="#6B7280" />
                <View style={styles.formulaContent}>
                  <Text style={styles.formulaLabel}>Химиялық формула</Text>
                  <Text style={styles.formula}>{dish.formula}</Text>
                </View>
              </View>
            )}

            {dish.equation && (
              <View style={styles.formulaCard}>
                <TestTube size={20} color="#6B7280" />
                <View style={styles.formulaContent}>
                  <Text style={styles.formulaLabel}>Теңдеу</Text>
                  <Text style={styles.formula}>{dish.equation}</Text>
                </View>
              </View>
            )}

            {dish.science && (
              <Text style={styles.scienceText}>{dish.science}</Text>
            )}
          </View>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#6B7280',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 24,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  errorText: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  backHomeButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backHomeButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  backButton: {
    padding: 8,
    marginLeft: -8,
  },
  headerActions: {
    flexDirection: 'row',
  },
  headerButton: {
    padding: 8,
    marginLeft: 8,
  },
  heroImage: {
    width: '100%',
    height: 300,
  },
  noImageContainer: {
    width: '100%',
    height: 200,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  noImageText: {
    marginTop: 12,
    fontSize: 16,
    color: '#9CA3AF',
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 24,
  },
  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    flex: 1,
  },
  rating: {
    backgroundColor: '#10B981',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    minWidth: 40,
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '600',
  },
  category: {
    fontSize: 16,
    color: '#3B82F6',
    fontWeight: '500',
  },
  metaGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  metaItem: {
    alignItems: 'center',
    flex: 1,
  },
  metaLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 8,
    marginBottom: 4,
  },
  metaValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  descriptionText: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
  },
  ingredientsList: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
  },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  ingredientDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
    marginTop: 8,
    marginRight: 12,
  },
  ingredientText: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
    flex: 1,
  },
  processList: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
  },
  processItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  processNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    flexShrink: 0,
  },
  processNumberText: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '600',
  },
  processText: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
    flex: 1,
  },
  chemistrySection: {
    backgroundColor: '#EFF6FF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  chemistryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  chemistryTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginLeft: 12,
  },
  chemistryDescription: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
    marginBottom: 16,
  },
  formulaCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  formulaContent: {
    flex: 1,
    marginLeft: 12,
  },
  formulaLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 4,
  },
  formula: {
    fontSize: 16,
    color: '#1F2937',
    fontFamily: 'monospace',
  },
  scienceText: {
    fontSize: 14,
    color: '#6B7280',
    fontStyle: 'italic',
    lineHeight: 20,
    marginTop: 12,
  },
});