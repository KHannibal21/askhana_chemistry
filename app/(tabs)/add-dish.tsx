import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Image,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { router } from 'expo-router';
import { Camera, X, Save, Upload } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import { storageService } from '../utils/storage';

export default function AddDishScreen() {
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    time: '',
    difficulty: 'Оңай',
    chemistry: '',
    description: '',
    ingredients: [''],
    process: [''],
    chemistryDescription: '',
    formula: '',
    equation: '',
    science: '',
  });

  const [image, setImage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  const categories = ['Соустар', 'Ет', 'Нан өнімдері', 'Тәттілер', 'Сусындар', 'Салаттар'];
  const difficulties = ['Оңай', 'Орташа', 'Қиын'];

  // Функция для выбора изображения
  const pickImage = async () => {
    try {
      setIsUploadingImage(true);

      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Рұқсат қажет', 'Фототекаға қатынау үшін рұқсат беру керек');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.7,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const selectedImage = result.assets[0];
        setImage(selectedImage.uri);
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Қате', 'Суретті таңдау кезінде қате орын алды');
    } finally {
      setIsUploadingImage(false);
    }
  };

  // Функция для удаления изображения
  const removeImage = () => {
    setImage(null);
  };

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const updateArrayField = (field: 'ingredients' | 'process', index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => i === index ? value : item)
    }));
  };

  const addArrayField = (field: 'ingredients' | 'process') => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], '']
    }));
  };

  const removeArrayField = (field: 'ingredients' | 'process', index: number) => {
    if (formData[field].length > 1) {
      setFormData(prev => ({
        ...prev,
        [field]: prev[field].filter((_, i) => i !== index)
      }));
    }
  };

  const validateForm = () => {
    if (!formData.title.trim()) {
      Alert.alert('Қате', 'Тағам атауын енгізіңіз');
      return false;
    }

    if (!formData.category) {
      Alert.alert('Қате', 'Санатты таңдаңыз');
      return false;
    }

    if (!formData.chemistry.trim()) {
      Alert.alert('Қате', 'Химиялық процесті енгізіңіз');
      return false;
    }

    const validIngredients = formData.ingredients.filter(ing => ing.trim());
    if (validIngredients.length === 0) {
      Alert.alert('Қате', 'Кем дегенде бір ингредиентті енгізіңіз');
      return false;
    }

    const validProcess = formData.process.filter(step => step.trim());
    if (validProcess.length === 0) {
      Alert.alert('Қате', 'Кем дегенде бір дайындау қадамын енгізіңіз');
      return false;
    }

    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const dishData = {
        id: Date.now().toString(),
        title: formData.title.trim(),
        category: formData.category,
        time: formData.time.trim() || '30 мин',
        difficulty: formData.difficulty,
        chemistry: formData.chemistry.trim(),
        description: formData.description.trim() || `${formData.title} дайындау процесі`,
        ingredients: formData.ingredients.filter(ing => ing.trim()),
        process: formData.process.filter(step => step.trim()),
        chemistryDescription: formData.chemistryDescription.trim() ||
          `${formData.chemistry} процесі тағам дайындауда маңызды рөл атқарады`,
        formula: formData.formula.trim() || `${formData.chemistry} формуласы`,
        equation: formData.equation.trim() || `${formData.chemistry} теңдеуі`,
        science: formData.science.trim() || `${formData.chemistry} ғылыми негіздері`,
        image: image || undefined,
        createdAt: new Date().toISOString(),
      };

      const savedDish = await storageService.saveDish(dishData);

      Alert.alert(
        'Сәтті!',
        `${savedDish.title} тағамы сәтті қосылды`,
        [
          {
            text: 'Тағамдарды көру',
            onPress: () => router.push('/dishes')
          },
          {
            text: 'Тағы қосу',
            onPress: resetForm,
            style: 'cancel'
          }
        ]
      );

    } catch (error) {
      console.error('Error saving dish:', error);
      Alert.alert('Қате', 'Тағамды сақтау кезінде қате орын алды');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      category: '',
      time: '',
      difficulty: 'Оңай',
      chemistry: '',
      description: '',
      ingredients: [''],
      process: [''],
      chemistryDescription: '',
      formula: '',
      equation: '',
      science: '',
    });
    setImage(null);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Жаңа тағам қосу</Text>
          <Text style={styles.subtitle}>Рецепт пен химиялық процесті сипаттаңыз</Text>
        </View>

        {/* Image Upload */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Сурет (міндетті емес)</Text>

          <TouchableOpacity
            style={[
              styles.imageUpload,
              image && styles.imageUploadWithImage
            ]}
            onPress={pickImage}
            disabled={isUploadingImage}
          >
            {isUploadingImage ? (
              <View style={styles.uploadPlaceholder}>
                <ActivityIndicator size="large" color="#3B82F6" />
                <Text style={styles.uploadText}>Жүктелуде...</Text>
              </View>
            ) : image ? (
              <View style={styles.imageContainer}>
                <Image source={{ uri: image }} style={styles.uploadedImage} />
                <TouchableOpacity
                  style={styles.removeImageButton}
                  onPress={removeImage}
                >
                  <X size={20} color="#fff" />
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.uploadPlaceholder}>
                <Upload size={32} color="#9CA3AF" />
                <Text style={styles.uploadText}>Сурет жүктеу</Text>
                <Text style={styles.uploadSubtext}>JPEG, PNG, максимум 5MB</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Basic Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Негізгі ақпарат *</Text>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Тағам атауы</Text>
            <TextInput
              style={styles.input}
              placeholder="Мысалы: Майонез"
              value={formData.title}
              onChangeText={(value) => updateField('title', value)}
              placeholderTextColor="#9CA3AF"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Санат</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.categoriesScroll}
            >
              <View style={styles.categoriesContainer}>
                {categories.map((category) => (
                  <TouchableOpacity
                    key={category}
                    style={[
                      styles.categoryChip,
                      formData.category === category && styles.categoryChipActive
                    ]}
                    onPress={() => updateField('category', category)}
                  >
                    <Text style={[
                      styles.categoryChipText,
                      formData.category === category && styles.categoryChipTextActive
                    ]}>
                      {category}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>

          <View style={styles.row}>
            <View style={[styles.formGroup, styles.halfInput]}>
              <Text style={styles.label}>Дайындау уақыты</Text>
              <TextInput
                style={styles.input}
                placeholder="30 мин"
                value={formData.time}
                onChangeText={(value) => updateField('time', value)}
                placeholderTextColor="#9CA3AF"
              />
            </View>

            <View style={[styles.formGroup, styles.halfInput]}>
              <Text style={styles.label}>Қиындығы</Text>
              <View style={styles.difficultyContainer}>
                {difficulties.map((difficulty) => (
                  <TouchableOpacity
                    key={difficulty}
                    style={[
                      styles.difficultyChip,
                      formData.difficulty === difficulty && styles.difficultyChipActive
                    ]}
                    onPress={() => updateField('difficulty', difficulty)}
                  >
                    <Text style={[
                      styles.difficultyChipText,
                      formData.difficulty === difficulty && styles.difficultyChipTextActive
                    ]}>
                      {difficulty}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Сипаттама (міндетті емес)</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Тағамның қысқаша сипаттамасы..."
              multiline
              numberOfLines={3}
              value={formData.description}
              onChangeText={(value) => updateField('description', value)}
              placeholderTextColor="#9CA3AF"
            />
          </View>
        </View>

        {/* Chemistry Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Химиялық ақпарат *</Text>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Химиялық процесс</Text>
            <TextInput
              style={styles.input}
              placeholder="Мысалы: Эмульсиялау"
              value={formData.chemistry}
              onChangeText={(value) => updateField('chemistry', value)}
              placeholderTextColor="#9CA3AF"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Сипаттама (міндетті емес)</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Процесті сипаттаңыз..."
              multiline
              numberOfLines={3}
              value={formData.chemistryDescription}
              onChangeText={(value) => updateField('chemistryDescription', value)}
              placeholderTextColor="#9CA3AF"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Химиялық формула (міндетті емес)</Text>
            <TextInput
              style={styles.input}
              placeholder="Май + Су + Эмульгатор → Эмульсия"
              value={formData.formula}
              onChangeText={(value) => updateField('formula', value)}
              placeholderTextColor="#9CA3AF"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Теңдеу (міндетті емес)</Text>
            <TextInput
              style={styles.input}
              placeholder="H₂O + C₅₅H₉₈O₆ → Эмульсия"
              value={formData.equation}
              onChangeText={(value) => updateField('equation', value)}
              placeholderTextColor="#9CA3AF"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Ғылыми түсіндірме (міндетті емес)</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Процестің ғылыми негіздерін сипаттаңыз..."
              multiline
              numberOfLines={3}
              value={formData.science}
              onChangeText={(value) => updateField('science', value)}
              placeholderTextColor="#9CA3AF"
            />
          </View>
        </View>

        {/* Ingredients */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Ингредиенттер *</Text>
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => addArrayField('ingredients')}
            >
              <Text style={styles.addButtonText}>+ Қосу</Text>
            </TouchableOpacity>
          </View>

          {formData.ingredients.map((ingredient, index) => (
            <View key={index} style={styles.arrayItem}>
              <TextInput
                style={[styles.input, styles.arrayInput]}
                placeholder={`Ингредиент ${index + 1} (мысалы: 2 ас қасық май)`}
                value={ingredient}
                onChangeText={(value) => updateArrayField('ingredients', index, value)}
                placeholderTextColor="#9CA3AF"
              />
              {formData.ingredients.length > 1 && (
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => removeArrayField('ingredients', index)}
                >
                  <X size={20} color="#EF4444" />
                </TouchableOpacity>
              )}
            </View>
          ))}
        </View>

        {/* Process */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Дайындау әдісі *</Text>
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => addArrayField('process')}
            >
              <Text style={styles.addButtonText}>+ Қосу</Text>
            </TouchableOpacity>
          </View>

          {formData.process.map((step, index) => (
            <View key={index} style={styles.arrayItem}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{index + 1}</Text>
              </View>
              <TextInput
                style={[styles.input, styles.arrayInput, styles.textArea]}
                placeholder={`Қадам ${index + 1} (мысалы: Ингредиенттерді араластырыңыз)`}
                multiline
                numberOfLines={3}
                value={step}
                onChangeText={(value) => updateArrayField('process', index, value)}
                placeholderTextColor="#9CA3AF"
              />
              {formData.process.length > 1 && (
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => removeArrayField('process', index)}
                >
                  <X size={20} color="#EF4444" />
                </TouchableOpacity>
              )}
            </View>
          ))}
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={resetForm}
            disabled={isSubmitting}
          >
            <Text style={styles.cancelButtonText}>Тазарту</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.submitButton,
              isSubmitting && styles.submitButtonDisabled
            ]}
            onPress={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Save size={20} color="#fff" />
            )}
            <Text style={styles.submitButtonText}>
              {isSubmitting ? 'Сақтау...' : 'Сақтау'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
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
  section: {
    backgroundColor: '#fff',
    marginTop: 8,
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 0,
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#1F2937',
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  halfInput: {
    flex: 1,
  },
  categoriesScroll: {
    marginHorizontal: -20,
  },
  categoriesContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  categoryChipActive: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  categoryChipText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  categoryChipTextActive: {
    color: '#fff',
  },
  difficultyContainer: {
    flexDirection: 'row',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 4,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  difficultyChip: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  difficultyChipActive: {
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  difficultyChipText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  difficultyChipTextActive: {
    color: '#3B82F6',
    fontWeight: '600',
  },
  imageUpload: {
    height: 200,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  imageUploadWithImage: {
    borderStyle: 'solid',
    borderColor: '#10B981',
  },
  uploadPlaceholder: {
    alignItems: 'center',
    padding: 20,
  },
  uploadText: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 8,
    fontWeight: '500',
  },
  uploadSubtext: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 4,
    textAlign: 'center',
  },
  imageContainer: {
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  uploadedImage: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
  removeImageButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 20,
    padding: 6,
  },
  arrayItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    gap: 8,
  },
  stepNumber: {
    width: 32,
    height: 32,
    backgroundColor: '#3B82F6',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  stepNumberText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  arrayInput: {
    flex: 1,
    marginRight: 0,
  },
  removeButton: {
    padding: 12,
    marginTop: 8,
  },
  addButton: {
    padding: 8,
  },
  addButtonText: {
    color: '#3B82F6',
    fontWeight: '600',
    fontSize: 14,
  },
  actions: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: '#fff',
    marginTop: 8,
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cancelButtonText: {
    color: '#6B7280',
    fontWeight: '600',
    fontSize: 16,
  },
  submitButton: {
    flex: 2,
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#10B981',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  submitButtonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  submitButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});