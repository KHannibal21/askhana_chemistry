import { Ingredient, IngredientCategory } from '../types';

export const INGREDIENT_CATEGORIES: Record<string, IngredientCategory> = {
  carbohydrate: { name: 'Көмірсулар', color: '#F59E0B', icon: '🍬' },
  protein: { name: 'Ақуыздар', color: '#EF4444', icon: '🥚' },
  starch: { name: 'Крахмалдар', color: '#8B5CF6', icon: '🌾' },
  fat: { name: 'Майлар', color: '#F59E0B', icon: '🧈' },
  dairy: { name: 'Сүт өнімдері', color: '#60A5FA', icon: '🥛' },
  microorganism: { name: 'Ферменттер', color: '#10B981', icon: '🦠' },
  liquid: { name: 'Сұйықтар', color: '#3B82F6', icon: '💧' },
  mineral: { name: 'Минералдар', color: '#6B7280', icon: '🧂' },
  acid: { name: 'Қышқылдар', color: '#EC4899', icon: '🍋' },
  base: { name: 'Сілтілер', color: '#8B5CF6', icon: '🧪' }
};

export const ingredients: Ingredient[] = [
  {
    id: 'sugar',
    name: 'Қант',
    category: 'Қанттар',
    formula: 'C₁₂H₂₂O₁₁',
    type: 'carbohydrate',
    image: 'https://zira.uz/wp-content/uploads/2017/08/granulatedsugar.jpg',
    description: 'Табиғи тәтті зат, фотосинтез арқылы өсімдіктерде түзіледі'
  },
  {
    id: 'egg',
    name: 'Жұмыртқа',
    category: 'Ақуыздар',
    formula: 'C₆H₁₂O₆N₂ (лецитин)',
    type: 'protein',
    image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=200',
    description: 'Жоғары сапалы ақуыз көзі, эмульгатор ретінде әрекет етеді'
  },
  {
    id: 'flour',
    name: 'Ұн',
    category: 'Крахмалдар',
    formula: '(C₆H₁₀O₅)ₙ',
    type: 'starch',
    image: 'https://ir.ozone.ru/s3/multimedia-4/w500/6694712140.jpg',
    description: 'Бидай дәндерінен алынатын крахмалды өнім'
  },
  {
    id: 'butter',
    name: 'Май',
    category: 'Майлар',
    formula: 'C₅₅H₉₈O₆',
    type: 'fat',
    image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=200',
    description: 'Сүттен алынатын май, эмульсия түзу үшін қолданылады'
  },
  {
    id: 'milk',
    name: 'Сүт',
    category: 'Сүт өнімдері',
    formula: 'C₁₂H₂₂O₁₁ (лактоза)',
    type: 'dairy',
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=200',
    description: 'Сүт ақуыздары мен лактоза қамтитын сұйық'
  },
  {
    id: 'meat',
    name: 'Ет',
    category: 'Ет өнімдері',
    formula: 'C₆H₁₂O₆N₂ (ақуыз)',
    type: 'protein',
    image: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=200',
    description: 'Жануарлардан алынатын ақуызды өнім'
  },
  {
    id: 'yeast',
    name: 'Ашытқы',
    category: 'Ферменттер',
    formula: 'C₆H₁₂O₆',
    type: 'microorganism',
    image: 'https://avatars.mds.yandex.net/i?id=916f47a8d4bd2a0d5e908657164ac2e39b67153a-9844228-images-thumbs&n=13',
    description: 'Ашыту процесін жүргізетін микроскопиялық саңырауқұлақтар'
  },
  {
    id: 'water',
    name: 'Су',
    category: 'Сұйықтар',
    formula: 'H₂O',
    type: 'liquid',
    image: 'https://gorodvod.ru/upload/iblock/326/0ehkth84kth0pcjvoqs42ghgltj7or7t.jpg',
    description: 'Өмір үшін маңызды әмбебап еріткіш'
  },
  {
    id: 'salt',
    name: 'Тұз',
    category: 'Минералдар',
    formula: 'NaCl',
    type: 'mineral',
    image: 'https://s0.rbk.ru/v6_top_pics/media/img/4/34/756801814761344.webp',
    description: 'Натрий хлориды, дәмдеткіш ретінде қолданылады'
  },
  {
    id: 'oil',
    name: 'Өсімдік майы',
    category: 'Майлар',
    formula: 'C₅₅H₉₈O₆',
    type: 'fat',
    image: 'https://s2.stc.all.kpcdn.net/expert/wp-content/uploads/2022/08/luchshee-podsolnechnoe-maslo-960x540.jpg',
    description: 'Өсімдіктерден алынатын май, ашытқыға әсер етпейді'
  },
  {
    id: 'lemon',
    name: 'Лимон',
    category: 'Жемістер',
    formula: 'C₆H₈O₇',
    type: 'acid',
    image: 'https://images.unsplash.com/photo-1587496679742-bad502958fbf?w=200',
    description: 'Лимон қышқылын қамтитын ашытымды жеміс'
  },
  {
    id: 'baking_soda',
    name: 'Ашытқы содасы',
    category: 'Сілтілер',
    formula: 'NaHCO₃',
    type: 'base',
    image: 'https://avatars.mds.yandex.net/i?id=92402f5cf02d0ab4f4c441603770ed1c3d22fc03-10262551-images-thumbs&n=13',
    description: 'Натрий гидрокарбонаты, әрекеттескенде CO₂ бөледі'
  },
  {
    id: 'vinegar',
    name: 'Сірке суы',
    category: 'Қышқылдар',
    formula: 'CH₃COOH',
    type: 'acid',
    image: 'https://s9.stc.all.kpcdn.net/expert/wp-content/uploads/2023/04/luchshie-proizvoditeli-uksusa-v-rossii-960.jpg',
    description: 'Ацетон қышқылы, әлсіз қышқыл'
  },
  {
    id: 'honey',
    name: 'Бал',
    category: 'Табиғи тәттілер',
    formula: 'C₆H₁₂O₆',
    type: 'carbohydrate',
    image: 'https://www.caravan.kz/wp-content/uploads/images/683908.jpg',
    description: 'Аралардың табиғи тәтті өнімі, глюкоза мен фруктоза қоспасы'
  },
  {
    id: 'chocolate',
    name: 'Шоколад',
    category: 'Какао өнімдері',
    formula: 'C₇H₈N₄O₂',
    type: 'carbohydrate',
    image: 'https://www.zakon.kz/pbi/WEBP/2025-07-06/file-88e3eb23-5b0c-4e15-8428-f7d1a8f48cb4/800x450.orig.webp',
    description: 'Какао бұршақтарынан жасалған тәтті өнім'
  }
];