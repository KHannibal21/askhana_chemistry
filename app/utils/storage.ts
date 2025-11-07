import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Dish {
  id: string;
  title: string;
  image?: string;
  time: string;
  difficulty: string;
  chemistry: string;
  description: string;
  category: string;
  ingredients: string[];
  process: string[];
  chemistryDescription: string;
  formula: string;
  equation: string;
  science: string;
  rating: number;
  createdAt: Date;
}

class StorageService {
  private readonly DISHES_KEY = 'dishes';

  async getDishes(): Promise<Dish[]> {
    try {
      // Для React Native используем AsyncStorage
      const dishesJson = await AsyncStorage.getItem(this.DISHES_KEY);
      if (dishesJson) {
        const dishes = JSON.parse(dishesJson);
        // Преобразуем строки дат обратно в объекты Date
        return dishes.map((dish: any) => ({
          ...dish,
          createdAt: new Date(dish.createdAt),
        }));
      }
      return [];
    } catch (error) {
      console.error('Error getting dishes:', error);
      return [];
    }
  }

  async saveDish(dish: Omit<Dish, 'id' | 'createdAt' | 'rating'>): Promise<Dish> {
    try {
      // Получаем существующие блюда
      const existingDishes = await this.getDishes();

      // Создаем новое блюдо
      const newDish: Dish = {
        ...dish,
        id: Date.now().toString(),
        rating: 4.0 + (Math.random() * 1.0), // Рейтинг от 4.0 до 5.0
        createdAt: new Date(),
      };

      // Добавляем новое блюдо к существующим
      const updatedDishes = [...existingDishes, newDish];

      // Сохраняем обновленный список в хранилище
      await AsyncStorage.setItem(this.DISHES_KEY, JSON.stringify(updatedDishes));

      return newDish;
    } catch (error) {
      console.error('Error saving dish:', error);
      throw error;
    }
  }

  // Дополнительные полезные методы
  async getDishById(id: string): Promise<Dish | null> {
    try {
      const dishes = await this.getDishes();
      return dishes.find(dish => dish.id === id) || null;
    } catch (error) {
      console.error('Error getting dish by id:', error);
      return null;
    }
  }

  async deleteDish(id: string): Promise<boolean> {
    try {
      const dishes = await this.getDishes();
      const filteredDishes = dishes.filter(dish => dish.id !== id);

      if (filteredDishes.length === dishes.length) {
        return false; // Блюдо не найдено
      }

      await AsyncStorage.setItem(this.DISHES_KEY, JSON.stringify(filteredDishes));
      return true;
    } catch (error) {
      console.error('Error deleting dish:', error);
      return false;
    }
  }

  async updateDish(updatedDish: Dish): Promise<Dish | null> {
    try {
      const dishes = await this.getDishes();
      const index = dishes.findIndex(dish => dish.id === updatedDish.id);

      if (index === -1) {
        return null; // Блюдо не найдено
      }

      dishes[index] = updatedDish;
      await AsyncStorage.setItem(this.DISHES_KEY, JSON.stringify(dishes));

      return updatedDish;
    } catch (error) {
      console.error('Error updating dish:', error);
      return null;
    }
  }

  // Метод для получения блюд по категории
  async getDishesByCategory(category: string): Promise<Dish[]> {
    try {
      const dishes = await this.getDishes();
      return dishes.filter(dish => dish.category === category);
    } catch (error) {
      console.error('Error getting dishes by category:', error);
      return [];
    }
  }

  // Метод для поиска блюд
  async searchDishes(query: string): Promise<Dish[]> {
    try {
      const dishes = await this.getDishes();
      const lowerQuery = query.toLowerCase();

      return dishes.filter(dish =>
        dish.title.toLowerCase().includes(lowerQuery) ||
        dish.description.toLowerCase().includes(lowerQuery) ||
        dish.chemistry.toLowerCase().includes(lowerQuery) ||
        dish.ingredients.some(ing => ing.toLowerCase().includes(lowerQuery))
      );
    } catch (error) {
      console.error('Error searching dishes:', error);
      return [];
    }
  }
}

export const storageService = new StorageService();