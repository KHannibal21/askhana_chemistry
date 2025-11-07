import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Search, BookOpen, TestTube, Zap, Droplets, Flame, Beaker, Atom, ChevronDown, ChevronUp } from 'lucide-react-native';

const glossaryTerms = [
  {
    term: 'Эмульсиялау',
    definition: 'Бір-бірімен араласпайтын сұйықтардың (мысалы, су мен майдың) бірқалыпты қоспа түзу процесі. Эмульгатор молекулалары май тамшыларын қоршап, олардың бірігуіне жол бермейді.',
    example: 'Майонез, винегрет соустары, сүт',
    chemical: 'Май + Су + Эмульгатор → Тұрақты эмульсия',
    process: 'Лецитин сияқты эмульгаторлар май тамшыларын стабильді етеді',
    category: 'Физикалық процесс',
    icon: Droplets,
    color: '#3B82F6'
  },
  {
    term: 'Майяр реакциясы',
    definition: 'Амин қышқылдары мен қанттың жоғары температурада (140-165°C) әрекеттесуі нәтижесінде түс пен дәм түзілетін химиялық реакция.',
    example: 'Ет пісіру, нан қызаруы, кофе қуыру, картоп қуыру',
    chemical: 'Амин қышқылдары + Қант → Меланоидиндер + Аромат',
    process: '140-165°C температура аралығында жүреді',
    category: 'Химиялық реакция',
    icon: Zap,
    color: '#F59E0B'
  },
  {
    term: 'Ферментация',
    definition: 'Микроорганизмдердің немесе ферменттердің тағам компоненттерін ыдырату биологиялық процессі.',
    example: 'Нан пісіру, йогурт жасау, сыра жасау, қымыз',
    chemical: 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂',
    process: 'Ашытқы глюкозаны спирт пен көмірқышқыл газына айналдырады',
    category: 'Биологиялық процесс',
    icon: TestTube,
    color: '#10B981'
  },
  {
    term: 'Денатурация',
    definition: 'Ақуыз молекулаларының құрылымдық өзгеруі, әдетте жылу, қышқыл не механикалық әсерден болады.',
    example: 'Жұмыртқа ақуызының пісуі, еттің пісуі, сүттің ұюы',
    chemical: 'Ақуыз (табиғи) → Ақуыз (денатурацияланған)',
    process: 'Жылу молекулааралық байланыстарды бұзады',
    category: 'Молекулалық процесс',
    icon: Flame,
    color: '#EF4444'
  },
  {
    term: 'Карамелизация',
    definition: 'Қанттың жоғары температурада (160-180°C) ыдырау процессі, нәтижесінде қоңыр түс пен сироп түзіледі.',
    example: 'Карамель жасау, кәмпит жасау, піскен көкөністер',
    chemical: 'C₁₂H₂₂O₁₁ → 12C + 11H₂O + жылу',
    process: 'Қант молекулалары ыдырап, карамель түзеді',
    category: 'Химиялық реакция',
    icon: Beaker,
    color: '#8B5CF6'
  },
  {
    term: 'Коагуляция',
    definition: 'Ақуыздардың ұсақ түйіршіктерге жиналу процесі.',
    example: 'Пешпенде ақуызының ұйығанда, ірімшік жасау, тофу',
    chemical: 'Ақуыз молекулалары → Түйіршіктер',
    process: 'Ақуыз молекулалары бірігіп, түйіршік түзеді',
    category: 'Коллоидтық процесс',
    icon: Atom,
    color: '#06B6D4'
  },
  {
    term: 'Желатиналу',
    definition: 'Крахмал бүршіктерінің су сіңіріп, ісінуі және тұтқыр ерітінді түзуі.',
    example: 'Қабық пісіру, соустардың қоюлануы, пудинг',
    chemical: 'Крахмал + Су + Жылу → Желатиналанған крахмал',
    process: '60-75°C температурада крахмал бүршіктері ісінеді',
    category: 'Физикалық процесс',
    icon: BookOpen,
    color: '#84CC16'
  },
  {
    term: 'Гидролиз',
    definition: 'Су қатысымен молекулалардың ыдырау реакциясы.',
    example: 'Етті ұзақ пісіру, крахмалдың ыдырауы',
    chemical: 'Үлкен молекула + H₂O → Кіші молекулалар',
    process: 'Су молекуласы үлкен молекулаларды бөледі',
    category: 'Химиялық реакция',
    icon: Droplets,
    color: '#EC4899'
  }
];

const categories = ['Барлығы', 'Химиялық реакция', 'Физикалық процесс', 'Биологиялық процесс', 'Молекулалық процесс', 'Коллоидтық процесс'];

export default function GlossaryScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Барлығы');
  const [expandedTerm, setExpandedTerm] = useState(null);

  const filteredTerms = glossaryTerms.filter(term => {
    const matchesSearch = term.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         term.definition.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Барлығы' || term.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleTerm = (termIndex) => {
    setExpandedTerm(expandedTerm === termIndex ? null : termIndex);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Химиялық анықтама</Text>
        <Text style={styles.subtitle}>Аспаздық химиясының негізгі терминдері</Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInput}>
          <Search size={20} color="#9CA3AF" />
          <TextInput
            style={styles.input}
            placeholder="Термин іздеу..."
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

      {/* Terms List */}
      <ScrollView
        style={styles.termsContainer}
        showsVerticalScrollIndicator={false}
      >
        {filteredTerms.map((term, index) => {
          const IconComponent = term.icon;
          const isExpanded = expandedTerm === index;

          return (
            <TouchableOpacity
              key={index}
              style={styles.termCard}
              onPress={() => toggleTerm(index)}
              activeOpacity={0.7}
            >
              <View style={styles.termHeader}>
                <View style={[styles.termIcon, { backgroundColor: term.color }]}>
                  <IconComponent size={20} color="#fff" />
                </View>
                <View style={styles.termTitleContainer}>
                  <Text style={styles.term}>{term.term}</Text>
                  <View style={styles.categoryTag}>
                    <Text style={styles.categoryTagText}>{term.category}</Text>
                  </View>
                </View>
                {isExpanded ? (
                  <ChevronUp size={20} color="#6B7280" />
                ) : (
                  <ChevronDown size={20} color="#6B7280" />
                )}
              </View>

              <Text style={styles.definition}>{term.definition}</Text>

              {isExpanded && (
                <View style={styles.expandedContent}>
                  <View style={styles.detailSection}>
                    <Text style={styles.detailLabel}>Мысалдар:</Text>
                    <Text style={styles.detailText}>{term.example}</Text>
                  </View>

                  <View style={styles.detailSection}>
                    <Text style={styles.detailLabel}>Химиялық теңдеу:</Text>
                    <Text style={[styles.detailText, styles.chemicalText]}>{term.chemical}</Text>
                  </View>

                  <View style={styles.detailSection}>
                    <Text style={styles.detailLabel}>Процесс:</Text>
                    <Text style={styles.detailText}>{term.process}</Text>
                  </View>
                </View>
              )}
            </TouchableOpacity>
          );
        })}

        {filteredTerms.length === 0 && (
          <View style={styles.emptyState}>
            <BookOpen size={48} color="#9CA3AF" />
            <Text style={styles.emptyStateText}>Терминдер табылмады</Text>
            <Text style={styles.emptyStateSubtext}>
              {searchQuery ? `"${searchQuery}" бойынша термин табылмады` : 'Басқа сөзбен іздеп көріңіз'}
            </Text>
          </View>
        )}

        {/* Info Section */}
        <View style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <BookOpen size={24} color="#6B7280" />
            <Text style={styles.infoTitle}>Қалай пайдалану керек?</Text>
          </View>
          <Text style={styles.infoText}>
            • Терминдерді іздеу үшін жоғарыдағы жолды пайдаланыңыз{'\n'}
            • Санат бойынша сүзгілеу үшін төмендегі түймелерді басыңыз{'\n'}
            • Толық ақпаратты көру үшін терминдерді басыңыз
          </Text>
        </View>
      </ScrollView>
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
  termsContainer: {
    flex: 1,
    padding: 20,
  },
  termCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  termHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  termIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    flexShrink: 0,
  },
  termTitleContainer: {
    flex: 1,
    marginRight: 12,
  },
  term: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 6,
  },
  categoryTag: {
    alignSelf: 'flex-start',
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  categoryTagText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  definition: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  expandedContent: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  detailSection: {
    marginBottom: 12,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 4,
  },
  detailText: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  chemicalText: {
    fontFamily: 'monospace',
    backgroundColor: '#F8FAFC',
    padding: 8,
    borderRadius: 6,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
  },
  infoCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    marginTop: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginLeft: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
});