import { Reaction } from '../types/types';

export const reactionDatabase: Record<string, Reaction> = {
  // ⚗️ ХИМИЯЛЫҚ РЕАКЦИЯЛАР (2 ингредиента) - ОТСОРТИРОВАНЫ
  'baking_soda+lemon': {
    result: 'Көпіршіктер',
    formula: 'NaHCO₃ + C₆H₈O₇ → Na₃C₆H₅O₇ + 3H₂O + 3CO₂↑',
    description: 'Лимон қышқылы содаға әсер етіп, көпіршікті реакция тудырады.',
    success: true,
    image: 'https://www.thesymbol.ru/upload/img_cache/f9c/f9c7bebcd950709b95ccccda1d772da3_cropped_510x631.webp',
    type: 'chemical'
  },
  'baking_soda+milk': {
    result: 'Жұмсақ реакция',
    formula: 'NaHCO₃ + C₁₂H₂₂O₁₁ → Na-сүт тұздары + CO₂↑',
    description: 'Сода сүттің сәл қышқыл ортасымен әрекеттесіп, жұмсақ газ бөледі.',
    success: true,
    image: 'https://i.ytimg.com/vi/6dyD3eB0rPw/maxresdefault.jpg',
    type: 'chemical'
  },
  'baking_soda+vinegar': {
    result: 'Көпіршік бомбасы',
    formula: 'NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂↑',
    description: 'Сірке қышқылы содаға қосылғанда газ көпіршіктерін бөледі.',
    success: true,
    image: 'https://cdn.7days.ru/pic/2bb/951593/1264178/104.jpg',
    type: 'chemical'
  },
  'chocolate+milk': {
    result: 'Шоколадты сүт',
    formula: 'Какао + сүт → біртекті сусын',
    description: 'Какао жылы сүтте ериді, дәмді сусын түзіледі.',
    success: true,
    image: 'https://obitel-minsk.ru/assets/images/read/2023/main/domashnij-shokolad-big.jpg',
    type: 'physical'
  },
  'egg+oil': {
    result: 'Майонез',
    formula: 'Лецитин + май → тұрақты эмульсия',
    description: 'Жұмыртқадағы лецитин майды біріктіріп, тұрақты майонез түзеді.',
    success: true,
    image: 'https://calorizator.ru/sites/default/files/imagecache/product_512/product/sauce-8.jpg',
    type: 'emulsion'
  },
  'flour+oil': {
    result: 'Ұнтық масса',
    formula: 'Физикалық бөлу',
    description: 'Ұн майда жабысып, қамыр түзілмейді.',
    success: false,
    image: 'https://upload.wikimedia.org/wikipedia/commons/5/5f/Rye_Flour_%285811761026%29.jpg',
    type: 'separation'
  },
  'flour+water': {
    result: 'Қамыр',
    formula: 'Крахмал + су → желатиндену',
    description: 'Ұн су сіңіріп, тұтқыр қамыр түзеді.',
    success: true,
    image: 'https://www.russianfood.com/dycontent/images_upl/615/big_614456.jpg',
    type: 'physical'
  },
  'honey+water': {
    result: 'Балды су',
    formula: 'C₆H₁₂O₆(aq)',
    description: 'Бал суда жақсы ериді, пайдалы сусын түзіледі.',
    success: true,
    image: 'https://www.sports.kz/upload/2024-05/664b575bb6118.jpg',
    type: 'physical'
  },
  'lemon+milk': {
    result: 'Пешпенде (ұйыған сүт)',
    formula: 'C₁₂H₂₂O₁₁ + C₆H₈O₇ → Коагуляция',
    description: 'Қышқыл сүттегі казеин ақуызын ұйытады.',
    success: true,
    image: 'https://dom-gastronom.com.ua/image/cache/catalog/retsepty/kislomolochnye-produkty/domashnyaya-smetana-400x400.jpg',
    type: 'chemical'
  },
  'milk+oil': {
    result: 'Сүтті эмульсия',
    formula: 'Май + ақуыз → уақытша эмульсия',
    description: 'Сүт пен май қысқа мерзімге біртұтас сұйықтық түзейді.',
    success: true,
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/0e/Milk_glass.jpg',
    type: 'emulsion'
  },
  'salt+water': {
    result: 'Тұзды ерітінді',
    formula: 'NaCl → Na⁺ + Cl⁻ (aq)',
    description: 'Тұз суда ериді, электролит түзіледі.',
    success: true,
    image: 'https://www.wikihow.com/images/5/5e/Make-a-Saline-Solution-Step-8-Version-3.jpg',
    type: 'dissolution'
  },
  'sugar+oil': {
    result: 'Қабаттасқан қоспа',
    formula: 'Ерімейді',
    description: 'Қант пен май араласпайды, екі қабат түзіледі.',
    success: false,
    image: 'https://www.oilworld.ru/data/postimages/314456.png',
    type: 'separation'
  },
  'sugar+water': {
    result: 'Қантты сироп',
    formula: 'C₁₂H₂₂O₁₁(aq)',
    description: 'Қант суда толығымен ериді, тәтті сироп пайда болады.',
    success: true,
    image: 'https://resizer.mail.ru/p/a25838de-21ab-53d1-b482-ca28eff16dff/AQAFb3p-WuoKEDgVJsP67MFsD7yZ47-OPYyBnjEs3hx4-GFRmayWSwa25HCw8F4nCF4A-20g_Ux_a3oY-btt9gQ4urY.jpg',
    type: 'physical'
  },
  'salt+yeast': {
    result: 'Ашымады',
    formula: 'NaCl → фермент тежелуі',
    description: 'Тұз ашытқы белсенділігін тежейді.',
    success: false,
    image: 'https://solodplus.ru/thumb/2/mTsJP2jpPazL0ARMutY5ag/500r500/d/pitatelnaya_sol_dlya_drozhzhej.jpg',
    type: 'inhibition'
  },
  'sugar+yeast': {
    result: 'Ашыту процесі',
    formula: 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂↑',
    description: 'Ашытқы қантты спиртке және газға айналдырады.',
    success: true,
    image: 'https://s3.vegetarian.ru/iblock/a3b/a3b2f2ab7f4434c06cbe47c5d01ef245.jpg',
    type: 'fermentation'
  },

  // 🧪 3 ИНГРЕДИЕНТА - ОТСОРТИРОВАНЫ
  'egg+sugar+butter': {
    result: 'Крем негізі',
    formula: 'Май + ақуыз + қант → ауа сіңірілген масса',
    description: 'Жұмыртқа мен май бірігіп, тәтті крем түзеді.',
    success: true,
    image: 'https://i0.wp.com/bakethiscake.com/wp-content/uploads/2016/10/creamed-eggs-butter-sugar-in-1912-pumpkin-spice-cake-by-bakethiscake.jpg?resize=1200%2C1200&ssl=1',
    type: 'mechanical'
  },
  'flour+milk+butter': {
    result: 'Бешамель соусы',
    formula: 'Май + ұн + сүт → біртекті қою соус',
    description: 'Классикалық ақ соус — бешамель.',
    success: true,
    image: 'https://klopotenko.com/wp-content/uploads/2020/01/Prostoi-sous-beshamel_siteWeb.jpg?v=1579515472',
    type: 'physical'
  },
  'chocolate+milk+sugar': {
    result: 'Шоколадты глазурь',
    formula: 'Какао + қант + сүт → тұтқыр масса',
    description: 'Глазурь кекстерге арналған тәтті қоспа.',
    success: true,
    image: 'https://st21.stpulscen.ru/images/product/558/024/228_original.jpg',
    type: 'physical'
  },
  'egg+flour+milk': {
    result: 'Блин қамыры',
    formula: 'Ақуыз + крахмал + су → тұтқыр масса',
    description: 'Жұмыртқа, сүт және ұн бірігіп, блин негізін түзеді.',
    success: true,
    image: 'https://img.povar.ru/mobile/9b/2c/0e/48/testo_dlya_tonkih_blinov-246701.jpg',
    type: 'physical'
  },
  'egg+lemon+oil': {
    result: 'Майонез соусы',
    formula: 'Лецитин + май + қышқыл → тұрақты эмульсия',
    description: 'Лимон дәм беріп, жұмыртқа эмульсияны тұрақтандырады.',
    success: true,
    image: 'https://chef138.ru/image/cache/catalog/sousy/majonez-500x500.jpg',
    type: 'emulsion'
  },
  'egg+milk+oil': {
    result: 'Голландез соусы',
    formula: 'Ақуыз + май + су → ыстық эмульсия',
    description: 'Ыстықта жұмыртқа ақуызы эмульсияны қоюлатады.',
    success: true,
    image: 'https://eda.ru/images/RecipePhoto/390x390/sous-gollandez-gollandskij_26742_photo_16342.jpg',
    type: 'emulsion'
  },
  'flour+sugar+butter': {
    result: 'Печенье қамыры',
    formula: 'Ұн + май + қант → біртекті масса',
    description: 'Негізгі печенье қамыры түзіледі.',
    success: true,
    image: 'https://www.russianfood.com/dycontent/images_upl/601/big_600008.jpg',
    type: 'mechanical'
  },
  'flour+water+yeast': {
    result: 'Нан қамыры',
    formula: 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂↑',
    description: 'Ашытқы көмірсуларды ыдыратып, қамырды көтереді.',
    success: true,
    image: 'https://static.insales-cdn.com/files/1/655/10019471/original/IMGP6224.JPG',
    type: 'fermentation'
  },
  'honey+lemon+water': {
    result: 'Бал-лимон сусыны',
    formula: 'C₆H₁₂O₆ + C₆H₈O₇ → витаминді ерітінді',
    description: 'Жылы суға бал мен лимон қосылып, пайдалы сусын түзіледі.',
    success: true,
    image: 'https://kedem.ru/photo/recipe/rnamebig/limon-s-myodom.jpg',
    type: 'physical'
  },
  'lemon+oil+meat': {
    result: 'Маринадталған ет',
    formula: 'Қышқыл + май → ақуыз денатурациясы',
    description: 'Лимон мен май етті жұмсартады және дәм қосады.',
    success: true,
    image: 'https://shop.alem.ws/wa-data/public/photos/23/00/23/23.970.jpg',
    type: 'chemical'
  },
  'salt+water+meat': {
    result: 'Тұздалған ет',
    formula: 'NaCl → осмостық тепе-теңдік',
    description: 'Тұз еттен суды шығарып, оны сақтауға көмектеседі.',
    success: true,
    image: 'https://img-fotki.yandex.ru/get/906517/39586260.155/0_f5db3_9fa6dc9b_XL.jpg',
    type: 'physical'
  },
  'egg+honey+milk': {
    result: 'Энергетикалық сусын',
    formula: 'Сүт + бал + ақуыз → жоғары энергиялы қоспа',
    description: 'Дәруменге бай сүтті коктейль.',
    success: true,
    image: 'https://thumbs.dreamstime.com/b/%D0%BC%D0%BE-%D0%BE%D0%BA%D0%BE-%D0%BC%D0%B5-%D0%B8-%D1%8F%D0%B8%D1%87%D0%BA%D0%BE-%D1%81-%D1%85-%D0%B5%D0%B1%D0%BE%D0%BC-35966998.jpg',
    type: 'physical'
  },
  'milk+sugar+yeast': {
    result: 'Қымыз (ашыған сүт)',
    formula: 'C₁₂H₂₂O₁₁ → C₂H₅OH + CO₂ + сүт қышқылы',
    description: 'Сүт пен қант ашып, пайдалы сусынға айналады.',
    success: true,
    image: 'https://syromaniya.ru/upload/iblock/a23/joqqcjd2vvx3nsghec1jy261bt1ko92l/%D0%91%D0%B5%D0%B7%20%D0%B8%D0%BC%D0%B5%D0%BD%D0%B8-1.jpg',
    type: 'fermentation'
  },
  'lemon+sugar+water': {
    result: 'Лимонад',
    formula: 'C₁₂H₂₂O₁₁ + C₆H₈O₇ → тәтті қышқылды сусын',
    description: 'Қант, лимон және су бірігіп, табиғи лимонад береді.',
    success: true,
    image: 'https://static.insales-cdn.com/images/articles/1/5925/2283301/lemonade-1.jpg',
    type: 'physical'
  }
};