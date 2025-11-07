import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { ChefHat, BookText, TestTube, Plus, Clock, Zap, Droplets, Beaker } from 'lucide-react-native';
import { storageService } from '../utils/storage';

export default function HomeScreen() {
  const [dishesCount, setDishesCount] = useState(0);
  const [recentDishes, setRecentDishes] = useState([]);

  useEffect(() => {
    loadDishesData();
  }, []);

  const loadDishesData = async () => {
    try {
      const dishes = await storageService.getDishes();
      setDishesCount(dishes.length);
      // Берем последние 3 блюда
      setRecentDishes(dishes.slice(-3).reverse());
    } catch (error) {
      console.error('Error loading dishes:', error);
    }
  };

  const popularProcesses = [
    {
      icon: Droplets,
      title: 'Эмульсиялау',
      description: 'Майонез, соустар',
      color: '#3B82F6'
    },
    {
      icon: Zap,
      title: 'Майяр реакциясы',
      description: 'Ет, нан, кофе',
      color: '#F59E0B'
    },
    {
      icon: Beaker,
      title: 'Ферментация',
      description: 'Нан, ішімдіктер',
      color: '#10B981'
    },
    {
      icon: Clock,
      title: 'Денатурация',
      description: 'Жұмыртқа, ет',
      color: '#EF4444'
    },
  ];

  const features = [
    {
      icon: ChefHat,
      title: 'Химиялық процестер',
      description: 'Тағам дайындаудағы барлық химиялық реакциялар'
    },
    {
      icon: BookText,
      title: 'Толық анықтама',
      description: 'Аспаздық химиясының негізгі терминдері'
    },
    {
      icon: TestTube,
      title: 'Химиялық процестер',
      description: 'Интерактивті процесс зерттеу'
    },
    {
      icon: Plus,
      title: 'Өз тағамыңызды қосыңыз',
      description: 'Жаңа рецепттерді қосып, бөлісіңіз'
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
      <View style={styles.hero}>
        <View style={styles.heroContent}>
          <Text style={styles.heroTitle}>Асхана химиясы</Text>
          <Text style={styles.heroSubtitle}>
            Тағам дайындаудағы химиялық процестерді түсініңіз
          </Text>
          <View style={styles.statsCard}>
            <View style={styles.statItem}>
              <ChefHat size={20} color="#3B82F6" />
              <Text style={styles.statValue}>{dishesCount}</Text>
              <Text style={styles.statLabel}>Тағамдар</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <BookText size={20} color="#10B981" />
              <Text style={styles.statValue}>8+</Text>
              <Text style={styles.statLabel}>Терминдер</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <TestTube size={20} color="#F59E0B" />
              <Text style={styles.statValue}>6+</Text>
              <Text style={styles.statLabel}>Процестер</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Popular Processes */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Танымал химиялық процестер</Text>
        <View style={styles.processesGrid}>
          {popularProcesses.map((process, index) => {
            const IconComponent = process.icon;
            return (
              <View key={index} style={styles.processCard}>
                <View style={[styles.processIcon, { backgroundColor: process.color }]}>
                  <IconComponent size={20} color="#fff" />
                </View>
                <Text style={styles.processTitle}>{process.title}</Text>
                <Text style={styles.processDescription}>{process.description}</Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Жылдам әрекеттер</Text>
        <View style={styles.actionsGrid}>
          <Link href="/(tabs)/dishes" asChild>
            <TouchableOpacity style={styles.actionCard}>
              <View style={[styles.actionIcon, { backgroundColor: '#EFF6FF' }]}>
                <ChefHat size={24} color="#3B82F6" />
              </View>
              <Text style={styles.actionTitle}>Тағамдар</Text>
              <Text style={styles.actionDescription}>Барлық рецепттер</Text>
            </TouchableOpacity>
          </Link>

          <Link href="/(tabs)/add-dish" asChild>
            <TouchableOpacity style={styles.actionCard}>
              <View style={[styles.actionIcon, { backgroundColor: '#ECFDF5' }]}>
                <Plus size={24} color="#10B981" />
              </View>
              <Text style={styles.actionTitle}>Қосу</Text>
              <Text style={styles.actionDescription}>Жаңа тағам</Text>
            </TouchableOpacity>
          </Link>

          <Link href="/(tabs)/experiments" asChild>
            <TouchableOpacity style={styles.actionCard}>
              <View style={[styles.actionIcon, { backgroundColor: '#FEF3C7' }]}>
                <TestTube size={24} color="#F59E0B" />
              </View>
              <Text style={styles.actionTitle}>Процестер</Text>
              <Text style={styles.actionDescription}>Химиялық реакциялар</Text>
            </TouchableOpacity>
          </Link>

          <Link href="/(tabs)/glossary" asChild>
            <TouchableOpacity style={styles.actionCard}>
              <View style={[styles.actionIcon, { backgroundColor: '#F3E8FF' }]}>
                <BookText size={24} color="#8B5CF6" />
              </View>
              <Text style={styles.actionTitle}>Анықтама</Text>
              <Text style={styles.actionDescription}>Терминдер</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>

      {/* Recent Activity */}
      {recentDishes.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Соңғы қосылғандар</Text>
            <Link href="/(tabs)/dishes" asChild>
              <TouchableOpacity>
                <Text style={styles.seeAllText}>Барлығын көру</Text>
              </TouchableOpacity>
            </Link>
          </View>
          <View style={styles.recentGrid}>
            {recentDishes.map((dish, index) => (
              <Link key={dish.id} href={{ pathname: '/dish-details', params: { id: dish.id } }} asChild>
                <TouchableOpacity style={styles.recentCard}>
                  <View style={[styles.recentIcon, { backgroundColor: '#EFF6FF' }]}>
                    <ChefHat size={16} color="#3B82F6" />
                  </View>
                  <Text style={styles.recentText} numberOfLines={1}>{dish.title}</Text>
                </TouchableOpacity>
              </Link>
            ))}
          </View>
        </View>
      )}

      {/* Features */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Мүмкіндіктер</Text>
        <View style={styles.featuresList}>
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <View key={index} style={styles.featureCard}>
                <View style={styles.featureIcon}>
                  <IconComponent size={20} color="#6B7280" />
                </View>
                <View style={styles.featureContent}>
                  <Text style={styles.featureTitle}>{feature.title}</Text>
                  <Text style={styles.featureDescription}>{feature.description}</Text>
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  hero: {
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 32,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  heroContent: {
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 24,
  },
  statsCard: {
    flexDirection: 'row',
    backgroundColor: '#F8FAFC',
    padding: 20,
    borderRadius: 16,
    width: '100%',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statDivider: {
    width: 1,
    backgroundColor: '#E5E7EB',
    marginHorizontal: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
    textAlign: 'center',
  },
  section: {
    padding: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  seeAllText: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: '500',
  },
  processesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  processCard: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  processIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  processTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
    textAlign: 'center',
  },
  processDescription: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  actionDescription: {
    fontSize: 12,
    color: '#6B7280',
    lineHeight: 16,
  },
  featuresList: {
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  recentGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  recentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    width: '31%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  recentIcon: {
    width: 24,
    height: 24,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  recentText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1F2937',
    flex: 1,
  },
});