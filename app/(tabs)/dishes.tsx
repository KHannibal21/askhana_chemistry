import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Link, useFocusEffect } from 'expo-router'; // Добавляем useFocusEffect
import { Search, ChefHat, Clock, Zap } from 'lucide-react-native';
import { storageService, Dish } from '../utils/storage';

const categories = ['Барлығы', 'Соустар', 'Ет', 'Нан өнімдері', 'Тәттілер', 'Сусындар', 'Салаттар'];

export default function DishesScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Барлығы');
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadDishes = async () => {
    try {
      setIsLoading(true);
      const savedDishes = await storageService.getDishes();
      setDishes(savedDishes);
    } catch (error) {
      console.error('Error loading dishes:', error);
      Alert.alert('Қате', 'Тағамдарды жүктеу кезінде қате орын алды');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadDishes();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadDishes();
    }, [])
  );

  const filteredDishes = dishes.filter(dish => {
    const matchesSearch = dish.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         dish.chemistry.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         dish.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Барлығы' || dish.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text style={styles.loadingText}>Тағамдар жүктелуде...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Тағамдар</Text>
        <Text style={styles.subtitle}>Химиялық процестер бойынша рецепттер</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInput}>
          <Search size={20} color="#9CA3AF" />
          <TextInput
            style={styles.input}
            placeholder="Тағам немесе процесс іздеу..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#9CA3AF"
          />
        </View>
      </View>

      {/* Categories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryButton,
              selectedCategory === category && styles.categoryButtonActive
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text style={[
              styles.categoryText,
              selectedCategory === category && styles.categoryTextActive
            ]}>
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Dishes Grid */}
      <ScrollView style={styles.dishesContainer} showsVerticalScrollIndicator={false}>
        {filteredDishes.length === 0 ? (
          <View style={styles.emptyState}>
            <ChefHat size={64} color="#9CA3AF" />
            <Text style={styles.emptyStateTitle}>Тағамдар табылмады</Text>
            <Text style={styles.emptyStateText}>
              {searchQuery || selectedCategory !== 'Барлығы'
                ? 'Сіздің іздеу шарттарыңыз бойынша тағамдар табылмады'
                : 'Әлі ешбір тағам қосылмаған'
              }
            </Text>
            {(searchQuery || selectedCategory !== 'Барлығы') && (
              <TouchableOpacity
                style={styles.clearButton}
                onPress={() => {
                  setSearchQuery('');
                  setSelectedCategory('Барлығы');
                }}
              >
                <Text style={styles.clearButtonText}>Шарттарды тазарту</Text>
              </TouchableOpacity>
            )}
            {!searchQuery && selectedCategory === 'Барлығы' && (
              <Link href="/(tabs)/add-dish" asChild>
                <TouchableOpacity style={styles.addButton}>
                  <Text style={styles.addButtonText}>Бірінші тағамды қосу</Text>
                </TouchableOpacity>
              </Link>
            )}
          </View>
        ) : (
          <View style={styles.dishesGrid}>
            {filteredDishes.map((dish) => (
              <Link key={dish.id} href={{ pathname: '/dish-details', params: { id: dish.id } }} asChild>
                <TouchableOpacity style={styles.dishCard}>
                  {dish.image ? (
                    <Image source={{ uri: dish.image }} style={styles.dishImage} />
                  ) : (
                    <View style={styles.noImageContainer}>
                      <ChefHat size={40} color="#9CA3AF" />
                      <Text style={styles.noImageText}>Сурет жоқ</Text>
                    </View>
                  )}
                  <View style={styles.dishContent}>
                    <View style={styles.dishHeader}>
                      <Text style={styles.dishTitle} numberOfLines={1}>{dish.title}</Text>
                      <View style={styles.rating}>
                        <Text style={styles.ratingText}>{dish.rating.toFixed(1)}</Text>
                      </View>
                    </View>

                    <Text style={styles.dishCategory}>{dish.category}</Text>

                    <View style={styles.chemistryContainer}>
                      <Text style={styles.chemistryBadge}>{dish.chemistry}</Text>
                    </View>

                    <Text style={styles.dishDescription} numberOfLines={2}>
                      {dish.description}
                    </Text>

                    <View style={styles.dishMeta}>
                      <View style={styles.metaItem}>
                        <Clock size={14} color="#6B7280" />
                        <Text style={styles.metaText}>{dish.time}</Text>
                      </View>
                      <View style={styles.metaItem}>
                        <Zap size={14} color="#6B7280" />
                        <Text style={styles.metaText}>{dish.difficulty}</Text>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              </Link>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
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
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    lineHeight: 20,
  },
  searchContainer: {
    padding: 20,
    paddingBottom: 16,
    backgroundColor: '#fff',
  },
  searchInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  input: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: '#1F2937',
  },
  categoriesContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingBottom: 16,
    maxHeight: 55,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  categoryButtonActive: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  categoryText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  categoryTextActive: {
    color: '#fff',
  },
  dishesContainer: {
    flex: 1,
    padding: 20,
  },
  dishesGrid: {
    gap: 16,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  clearButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
  clearButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  addButton: {
    backgroundColor: '#10B981',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  dishCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    overflow: 'hidden',
  },
  dishImage: {
    width: '100%',
    height: 160,
  },
  noImageContainer: {
    width: '100%',
    height: 160,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  noImageText: {
    marginTop: 8,
    fontSize: 14,
    color: '#9CA3AF',
  },
  dishContent: {
    padding: 16,
  },
  dishHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  dishTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    flex: 1,
    marginRight: 8,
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
    fontSize: 12,
    color: '#fff',
    fontWeight: '600',
  },
  dishCategory: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: '500',
    marginBottom: 8,
  },
  chemistryContainer: {
    marginBottom: 8,
  },
  chemistryBadge: {
    fontSize: 12,
    color: '#F59E0B',
    fontWeight: '600',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  dishDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 12,
  },
  dishMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
});