import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Animated,
  Dimensions,
  Alert,
} from 'react-native';
import { ChefHat, Beaker, Zap, RotateCcw, Check, X, Atom, Flame, Filter } from 'lucide-react-native';

// Импорты
import { ingredients, INGREDIENT_CATEGORIES } from '../experiment/data/ingredients';
import { reactionDatabase } from '../experiment/data/reactions';
import { Ingredient, Reaction } from '../experiment/types/types';

const { width } = Dimensions.get('window');

// Компонент анимации
const ReactionAnimator = ({ onComplete }: { onComplete: () => void }) => {
  const scaleAnim = useRef(new Animated.Value(0.5)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      })
    ]).start(onComplete);
  }, []);

  return (
    <Animated.View style={[
      styles.reactionAnimator,
      {
        transform: [{ scale: scaleAnim }],
        opacity: opacityAnim
      }
    ]}>
      <View style={styles.bubbleContainer}>
        <Text style={styles.bubbleText}>⚗️</Text>
      </View>
      <Text style={styles.animatorText}>Реакция жүруде...</Text>
    </Animated.View>
  );
};

// Компонент карточки ингредиента
const IngredientCard = ({
  ingredient,
  isSelected,
  isDisabled,
  onPress
}: {
  ingredient: Ingredient;
  isSelected: boolean;
  isDisabled: boolean;
  onPress: () => void;
}) => {
  const category = INGREDIENT_CATEGORIES[ingredient.type];

  return (
    <TouchableOpacity
      style={[
        styles.ingredientCard,
        isSelected && styles.ingredientCardSelected,
        isDisabled && styles.ingredientCardDisabled,
        { borderLeftColor: category?.color || '#6B7280' }
      ]}
      onPress={onPress}
      disabled={isDisabled}
    >
      <Image source={{ uri: ingredient.image }} style={styles.ingredientImage} />
      <View style={styles.ingredientInfo}>
        <View style={styles.ingredientHeader}>
          <Text style={styles.ingredientName}>{ingredient.name}</Text>
          <Text style={styles.categoryIcon}>{category?.icon}</Text>
        </View>
        <Text style={styles.ingredientFormula}>{ingredient.formula}</Text>
        <Text style={styles.ingredientCategory}>{ingredient.category}</Text>
        <Text style={styles.ingredientDescription} numberOfLines={2}>
          {ingredient.description}
        </Text>
      </View>
      {isSelected && (
        <View style={[styles.selectedIndicator, { backgroundColor: category?.color }]}>
          <Check size={16} color="#fff" />
        </View>
      )}
    </TouchableOpacity>
  );
};

// Компонент фильтра категорий
const CategoryFilter = ({
  selectedCategory,
  onCategoryChange
}: {
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
}) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.categoryFilter}
      contentContainerStyle={styles.categoryFilterContent}
    >
      <TouchableOpacity
        style={[
          styles.categoryButton,
          !selectedCategory && styles.categoryButtonActive
        ]}
        onPress={() => onCategoryChange(null)}
      >
        <Text style={[
          styles.categoryButtonText,
          !selectedCategory && styles.categoryButtonTextActive
        ]}>
          Барлығы
        </Text>
      </TouchableOpacity>

      {Object.entries(INGREDIENT_CATEGORIES).map(([key, category]) => (
        <TouchableOpacity
          key={key}
          style={[
            styles.categoryButton,
            selectedCategory === key && styles.categoryButtonActive,
            { backgroundColor: selectedCategory === key ? category.color : '#F3F4F6' }
          ]}
          onPress={() => onCategoryChange(key)}
        >
          <Text style={[
            styles.categoryButtonText,
            selectedCategory === key && styles.categoryButtonTextActive
          ]}>
            {category.icon} {category.name}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

// ВСЕ ФУНКЦИИ ПОИСКА РЕАКЦИЙ - ОДНА ГРУППА
const getDefaultReaction = (): Reaction => ({
  result: 'Белгісіз қоспа',
  formula: 'Белгісіз реакция',
  description: 'Бұл ингредиенттердің арасында белгілі химиялық реакция жоқ. Нәтижесінде араласқан, бірақ дәмсіз қоспа түзілді.',
  success: false,
  image: null,
  type: 'unknown'
});

const findReactionByType = (ingredients: Ingredient[]): Reaction => {
  const types = ingredients.map(ing => ing.type);
  const uniqueTypes = [...new Set(types)];

  console.log('🔬 Поиск по типам:', uniqueTypes);

  const hasAcid = types.includes('acid');
  const hasBase = types.includes('base');
  const hasProtein = types.includes('protein');
  const hasFat = types.includes('fat');
  const hasLiquid = types.includes('liquid');
  const hasCarbohydrate = types.includes('carbohydrate');

  // Кислота + Основание = нейтрализация
  if (hasAcid && hasBase) {
    return {
      result: 'Бейтараптанған қоспа',
      formula: 'Қышқыл + Сілті → Тұз + Су + CO₂',
      description: 'Қышқыл мен сілті әрекеттесіп, бейтараптанды. Көмірқышқыл газы бөлінді.',
      success: true,
      image: null,
      type: 'neutralization'
    };
  }

  // Белок + Кислота = коагуляция
  if (hasProtein && hasAcid) {
    return {
      result: 'Ұйыған ақуыз',
      formula: 'Ақуыз + Қышқыл → Денатурация',
      description: 'Қышқыл ақуыз молекулаларының құрылымын бұзып, оны ұйытқы.',
      success: false,
      image: null,
      type: 'denaturation'
    };
  }

  // Белок + Жир + Жидкость = эмульсия
  if (hasProtein && hasFat && hasLiquid) {
    return {
      result: 'Эмульсия',
      formula: 'Ақуыз + Май + Сұйық → Эмульсия',
      description: 'Ақуыз эмульгатор ретінде әрекет етіп, май мен сұйықты араластырды.',
      success: true,
      image: null,
      type: 'emulsion'
    };
  }

  // Углевод + Жир = несовместимая смесь
  if (hasCarbohydrate && hasFat) {
    return {
      result: 'Бірікпейтін қоспа',
      formula: 'Қант + Май → Бөлек фазалар',
      description: 'Қант пен май бір-бірінде ерімейді, бөлек қабаттар түзілді.',
      success: false,
      image: null,
      type: 'separation'
    };
  }

  // Минерал + Жидкость = растворение
  if (types.includes('mineral') && hasLiquid) {
    return {
      result: 'Ерітінді',
      formula: 'Минерал + Сұйық → Ерітінді',
      description: 'Минерал сұйықта еріді, бірақ химиялық реакция жүрмейді.',
      success: true,
      image: null,
      type: 'dissolution'
    };
  }

  return getDefaultReaction();
};

const findReaction = (selectedIngredients: Ingredient[]): Reaction => {
  if (selectedIngredients.length === 0) {
    return getDefaultReaction();
  }

  // СОРТИРУЕМ ID по алфавиту чтобы ключ всегда был одинаковым
  const sortedKey = selectedIngredients
    .map(ing => ing.id)
    .sort((a, b) => a.localeCompare(b)) // Важно: сортируем по алфавиту
    .join('+');

  console.log('🔍 Поиск реакции для ключа:', sortedKey);
  console.log('📋 Ингредиенты:', selectedIngredients.map(i => i.name));

  // Сначала ищем в основной базе
  if (reactionDatabase[sortedKey]) {
    console.log('✅ Найдена в reactionDatabase:', reactionDatabase[sortedKey].result);
    return reactionDatabase[sortedKey];
  }

  console.log('❌ Реакция не найдена в базе, ищем по типам...');
  return findReactionByType(selectedIngredients);
};

// Функция для тестирования реакций
const testReactions = () => {
  console.log('🧪 ТЕСТИРУЕМ РЕАКЦИИ:');

  const getIngredient = (id: string) => ingredients.find(i => i.id === id);

  // Тест 1: Сахар + Вода
  const sugar = getIngredient('sugar');
  const water = getIngredient('water');
  if (sugar && water) {
    const reaction1 = findReaction([sugar, water]);
    const reaction2 = findReaction([water, sugar]); // Обратный порядок
    console.log('✅ Сахар + Вода:', reaction1.result);
    console.log('✅ Вода + Сахар:', reaction2.result);
  }

  // Тест 2: Мука + Вода + Дрожжи
  const flour = getIngredient('flour');
  const yeast = getIngredient('yeast');
  if (flour && water && yeast) {
    const reaction = findReaction([flour, yeast, water]);
    console.log('✅ Мука + Дрожжи + Вода:', reaction.result);
  }
};

// Основной компонент
export default function ExperimentsScreen() {
  const [selectedIngredients, setSelectedIngredients] = useState<Ingredient[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [reaction, setReaction] = useState<Reaction | null>(null);
  const [showAnimation, setShowAnimation] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const progressAnim = useRef(new Animated.Value(0)).current;

  const filteredIngredients = selectedCategory
    ? ingredients.filter(ing => ing.type === selectedCategory)
    : ingredients;

  const toggleIngredient = (ingredient: Ingredient) => {
    if (selectedIngredients.find(item => item.id === ingredient.id)) {
      setSelectedIngredients(selectedIngredients.filter(item => item.id !== ingredient.id));
    } else if (selectedIngredients.length < 3) {
      setSelectedIngredients([...selectedIngredients, ingredient]);
    } else {
      Alert.alert('Шектеу', 'Максимум 3 ингредиент таңдауға болады');
    }
  };

  const startReaction = () => {
    if (selectedIngredients.length === 0) return;

    setShowAnimation(true);

    progressAnim.setValue(0);
    Animated.timing(progressAnim, {
      toValue: 100,
      duration: 2500,
      useNativeDriver: false,
    }).start(() => {
      const foundReaction = findReaction(selectedIngredients);
      setReaction(foundReaction);
      setShowAnimation(false);
      setShowResult(true);
    });
  };

  const resetExperiment = () => {
    setSelectedIngredients([]);
    setShowResult(false);
    setReaction(null);
    setShowAnimation(false);
    progressAnim.setValue(0);
  };

  // Тестируем реакции при загрузке
  React.useEffect(() => {
    testReactions();
  }, []);

  if (showAnimation) {
    return (
      <View style={styles.container}>
        <ReactionAnimator onComplete={() => {}} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Atom size={32} color="#3B82F6" />
          <Text style={styles.title}>Химиялық конструктор</Text>
        </View>
        <Text style={styles.subtitle}>Ингредиенттерді араластырып, реакция нәтижелерін көріңіз</Text>
      </View>

      {showResult && reaction ? (
          <ScrollView style={styles.resultContainer} showsVerticalScrollIndicator={false}>
            {/* Result Header */}
            <View style={styles.resultHeader}>
              <View style={styles.resultTitleContainer}>
                <Text style={styles.resultTitle}>Реакция нәтижесі</Text>
                <View style={[
                  styles.successBadge,
                  { backgroundColor: reaction.success ? '#10B981' : '#EF4444' }
                ]}>
                  <Text style={styles.successText}>
                    {reaction.success ? 'СӘТТІ' : 'СӘТСІЗ'}
                  </Text>
                </View>
              </View>
              <TouchableOpacity onPress={resetExperiment} style={styles.resetButton}>
                <RotateCcw size={20} color="#3B82F6" />
                <Text style={styles.resetText}>Жаңадан</Text>
              </TouchableOpacity>
            </View>

            {/* Progress Animation */}
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <Animated.View
                  style={[
                    styles.progressFill,
                    {
                      width: progressAnim.interpolate({
                        inputRange: [0, 100],
                        outputRange: ['0%', '100%']
                      }),
                      backgroundColor: reaction.success ? '#10B981' : '#EF4444'
                    }
                  ]}
                />
              </View>
            </View>

            {/* Ингредиенты отдельно */}
            <View style={styles.ingredientsDisplay}>
              <Text style={styles.ingredientsTitle}>Ингредиенттер:</Text>
              <View style={styles.ingredientsList}>
                {selectedIngredients.map((ingredient, index) => (
                  <View key={ingredient.id} style={styles.ingredientDisplayItem}>
                    <Image source={{ uri: ingredient.image }} style={styles.ingredientDisplayImage} />
                    <View style={styles.ingredientDisplayInfo}>
                      <Text style={styles.ingredientDisplayName}>{ingredient.name}</Text>
                      <Text style={styles.ingredientDisplayFormula}>{ingredient.formula}</Text>
                    </View>
                    {index < selectedIngredients.length - 1 && (
                      <Text style={styles.plusSign}>+</Text>
                    )}
                  </View>
                ))}
              </View>
            </View>

            {/* Reaction Result */}
            <View style={styles.reactionCard}>
              <View style={styles.resultIcon}>
                {reaction.success ? (
                  <Check size={48} color="#10B981" />
                ) : (
                  <X size={48} color="#EF4444" />
                )}
              </View>

              <Text style={[
                styles.resultName,
                { color: reaction.success ? '#10B981' : '#EF4444' }
              ]}>
                {reaction.result}
              </Text>

              <View style={styles.formulaCard}>
                <Text style={styles.formulaLabel}>Химиялық теңдеу:</Text>
                <Text style={styles.formula}>{reaction.formula}</Text>
              </View>

              <Text style={styles.resultDescription}>{reaction.description}</Text>

              {reaction.image && (
                <Image source={{ uri: reaction.image }} style={styles.resultImage} />
              )}
            </View>
          </ScrollView>
        ) : (
        <ScrollView style={styles.constructorContainer} showsVerticalScrollIndicator={false}>
          {/* Category Filter */}
          <View style={styles.filterSection}>
            <Text style={styles.filterTitle}>Сүзгілеу:</Text>
            <CategoryFilter
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
          </View>

          {/* Ingredients Selection */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Ингредиенттерді таңдаңыз</Text>
              <View style={styles.counterBadge}>
                <Text style={styles.counterText}>
                  {selectedIngredients.length}/3
                </Text>
              </View>
            </View>
            <Text style={styles.sectionSubtitle}>
              {selectedIngredients.length === 0
                ? 'Реакцияны бастау үшін ингредиенттерді таңдаңыз'
                : `${3 - selectedIngredients.length} ингредиент таңдауға болады`
              }
            </Text>
            <View style={styles.ingredientsGrid}>
              {filteredIngredients.map((ingredient) => {
                const isSelected = selectedIngredients.find(item => item.id === ingredient.id);
                const isDisabled = selectedIngredients.length >= 3 && !isSelected;

                return (
                  <IngredientCard
                    key={ingredient.id}
                    ingredient={ingredient}
                    isSelected={isSelected}
                    isDisabled={isDisabled}
                    onPress={() => toggleIngredient(ingredient)}
                  />
                );
              })}
            </View>
          </View>

          {/* Selected Ingredients Preview */}
          {selectedIngredients.length > 0 && (
            <View style={styles.previewSection}>
              <Text style={styles.previewTitle}>Таңдалған ингредиенттер:</Text>
              <View style={styles.previewList}>
                {selectedIngredients.map((ingredient, index) => (
                  <View key={ingredient.id} style={styles.previewItem}>
                    <View style={styles.previewItemContent}>
                      <Image source={{ uri: ingredient.image }} style={styles.previewImage} />
                      <Text style={styles.previewText}>{ingredient.name}</Text>
                    </View>
                    {index < selectedIngredients.length - 1 && (
                      <Text style={styles.previewPlus}>+</Text>
                    )}
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Start Button */}
          <View style={styles.actionSection}>
            <TouchableOpacity
              style={[
                styles.startButton,
                selectedIngredients.length === 0 && styles.startButtonDisabled
              ]}
              onPress={startReaction}
              disabled={selectedIngredients.length === 0}
            >
              <Beaker size={24} color="#fff" />
              <Text style={styles.startButtonText}>АРАЛАСТЫРУ</Text>
              <Zap size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    lineHeight: 22,
  },

  // Filter Section
  filterSection: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  filterTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  categoryFilter: {
    marginHorizontal: -20,
  },
  categoryFilterContent: {
    paddingHorizontal: 20,
    gap: 8,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
  },
  categoryButtonActive: {
    backgroundColor: '#3B82F6',
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  categoryButtonTextActive: {
    color: '#fff',
  },

  // Constructor Container
  constructorContainer: {
    flex: 1,
  },
  section: {
    padding: 20,
    backgroundColor: '#fff',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  counterBadge: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  counterText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 16,
  },

  // Ingredients Grid
  ingredientsGrid: {
    gap: 12,
  },
  ingredientCard: {
    flexDirection: 'row',
    backgroundColor: '#F8FAFC',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    borderLeftWidth: 4,
    position: 'relative',
  },
  ingredientCardSelected: {
    borderColor: '#10B981',
    backgroundColor: '#ECFDF5',
  },
  ingredientCardDisabled: {
    opacity: 0.5,
  },
  ingredientImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  ingredientInfo: {
    flex: 1,
  },
  ingredientHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  ingredientName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    flex: 1,
  },
  categoryIcon: {
    fontSize: 16,
    marginLeft: 8,
  },
  ingredientFormula: {
    fontSize: 14,
    color: '#6B7280',
    fontFamily: 'monospace',
    marginBottom: 2,
  },
  ingredientCategory: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 4,
  },
  ingredientDescription: {
    fontSize: 12,
    color: '#6B7280',
    lineHeight: 16,
  },
  selectedIndicator: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Ingredients Display (NEW - для показа ингредиентов в результате)
  ingredientsDisplay: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  ingredientsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 12,
  },
  ingredientsList: {
    gap: 12,
  },
  ingredientDisplayItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  ingredientDisplayImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginRight: 12,
  },
  ingredientDisplayInfo: {
    flex: 1,
  },
  ingredientDisplayName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  ingredientDisplayFormula: {
    fontSize: 14,
    color: '#6B7280',
    fontFamily: 'monospace',
  },
  plusSign: {
    fontSize: 20,
    color: '#6B7280',
    fontWeight: 'bold',
    marginHorizontal: 8,
  },

  // Preview Section
  previewSection: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  previewTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  previewList: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  previewItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  previewItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  previewImage: {
    width: 32,
    height: 32,
    borderRadius: 6,
  },
  previewText: {
    fontSize: 16,
    color: '#3B82F6',
    fontWeight: '500',
  },
  previewPlus: {
    fontSize: 16,
    color: '#6B7280',
    marginHorizontal: 8,
    fontWeight: 'bold',
  },

  // Action Section
  actionSection: {
    padding: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3B82F6',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 16,
    gap: 12,
    shadowColor: '#3B82F6',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  startButtonDisabled: {
    backgroundColor: '#9CA3AF',
    shadowColor: '#6B7280',
  },
  startButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  helperText: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 12,
    textAlign: 'center',
    fontStyle: 'italic',
  },

  // Result Container
  resultContainer: {
    flex: 1,
    padding: 20,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  resultTitleContainer: {
    flex: 1,
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  successBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  successText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '700',
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 8,
  },
  resetText: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: '600',
  },

  // Progress
  progressContainer: {
    marginBottom: 24,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },

  // Reaction Card
  reactionCard: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 20,
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  resultIcon: {
    marginBottom: 16,
  },
  resultName: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  reactionTypeBadge: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 16,
  },
  reactionTypeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
  },
  resultImage: {
    width: 140,
    height: 140,
    borderRadius: 16,
    marginTop: 16,
  },

  // Formula Card (UPDATED - темный фон для формул)
  formulaCard: {
    backgroundColor: '#1F2937',
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
    width: '100%',
    borderWidth: 1,
    borderColor: '#374151',
  },
  formulaLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#9CA3AF',
    marginBottom: 8,
    textAlign: 'center',
  },
  formula: {
    fontSize: 18,
    color: '#FFFFFF',
    fontFamily: 'monospace',
    textAlign: 'center',
    fontWeight: '500',
    lineHeight: 24,
  },

  resultDescription: {
    fontSize: 16,
    color: '#6B7280',
    lineHeight: 24,
    textAlign: 'center',
  },

  // Selected Items (можно удалить, т.к. теперь используем ingredientsDisplay)
  selectedItems: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
  },
  selectedTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  selectedList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    alignItems: 'center',
  },
  selectedItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectedItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  selectedItemImage: {
    width: 40,
    height: 40,
    borderRadius: 8,
  },
  selectedText: {
    fontSize: 16,
    color: '#3B82F6',
    fontWeight: '500',
  },

  // Explanation Card
  explanationCard: {
    backgroundColor: '#F0F9FF',
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E0F2FE',
  },
  explanationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0369A1',
    marginBottom: 12,
  },
  explanationText: {
    fontSize: 15,
    color: '#0C4A6E',
    lineHeight: 22,
  },

  // Info Cards
  infoCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    margin: 20,
    marginBottom: 0,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  infoText: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },

  // Examples Card
  examplesCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    margin: 20,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  examplesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  examplesTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  examplesList: {
    gap: 8,
  },
  exampleItem: {
    paddingVertical: 4,
  },
  exampleText: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '500',
  },
  exampleSubtext: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 8,
    fontStyle: 'italic',
  },

  // Animation
  reactionAnimator: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  bubbleContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  bubbleText: {
    fontSize: 48,
  },
  animatorText: {
    fontSize: 18,
    color: '#6B7280',
    fontWeight: '600',
  },
});