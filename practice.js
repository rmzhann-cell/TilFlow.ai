/* TilFlow — Proverb of the Day (Күн мақалы), Grammar Drills (18), & Kazakh Pronunciation Trainer (12) */
(function (global) {
  'use strict';

  /* ======================================================================= */
  /* 1. 14 AUTHENTIC KAZAKH PROVERBS FOR 7TH GRADE (КҮН МАҚАЛЫ)              */
  /* ======================================================================= */
  var PROVERBS = [
    {
      id: 'pv_1',
      kz: 'Тіл — тас жарады, тас жармаса бас жарады.',
      ru: 'Слово и камень рассекает, а если не камень, то голову. (О силе меткого слова)',
      kkMeaning: 'Сөздің құдіреті мен әсері туралы халық даналығы.'
    },
    {
      id: 'pv_2',
      kz: 'Оқу — білім бұлағы, білім — өмір шырағы.',
      ru: 'Учение — родник знаний, знание — светоч жизни.',
      kkMeaning: 'Білім мен оқудың өмірдегі басты маңызы туралы.'
    },
    {
      id: 'pv_3',
      kz: 'Жол мұраты — жету.',
      ru: 'Цель пути — дойти до места назначения.',
      kkMeaning: 'Бастаған істі және сапарды аяғына дейін жеткізу.'
    },
    {
      id: 'pv_4',
      kz: 'Еңбек түбі — береке.',
      ru: 'Основа труда — достаток и благополучие.',
      kkMeaning: 'Адал еңбектің нәтижесі қашан да берекелі болады.'
    },
    {
      id: 'pv_5',
      kz: 'Өзге тілдің бәрін біл, өз тіліңді құрметте.',
      ru: 'Знай все другие языки, но уважай свой родной язык. (Қ. Мырза Әли)',
      kkMeaning: 'Көп тіл меңгеріп, туған тілді қадірлеуге үндеу.'
    },
    {
      id: 'pv_6',
      kz: 'Білімді мыңды жығар, білекті бірді жығар.',
      ru: 'Знающий победит тысячу, а сильный руками — лишь одного.',
      kkMeaning: 'Ақыл мен білімнің қара күштен биік екендігі туралы.'
    },
    {
      id: 'pv_7',
      kz: 'Сәлем — сөздің анасы.',
      ru: 'Приветствие — мать всякой речи. (Культура общения)',
      kkMeaning: 'Әдепті сөйлеу ең алдымен жылы амандасудан басталады.'
    },
    {
      id: 'pv_8',
      kz: 'Туған жердей жер болмас, туған елдей ел болмас.',
      ru: 'Нет земли лучше родной земли, нет народа ближе родного народа.',
      kkMeaning: 'Отан мен туған жерге деген сүйіспеншілік.'
    },
    {
      id: 'pv_9',
      kz: 'Ақыл — тозбайтын тон, білім — таусылмайтын кен.',
      ru: 'Ум — неизнашиваемая шуба, знание — неиссякаемый клад.',
      kkMeaning: 'Білім мен ақыл адамның ең бағалы рухани байлығы.'
    },
    {
      id: 'pv_10',
      kz: 'Жақсы сөз — жарым ырыс.',
      ru: 'Доброе слово — половина благополучия и удачи.',
      kkMeaning: 'Жылы лебіз бен жақсы сөздің адамға берер қуаты.'
    },
    {
      id: 'pv_11',
      kz: 'Күш — білімде, білім — кітапта.',
      ru: 'Сила — в знании, а знание — в книгах.',
      kkMeaning: 'Кітап оқу арқылы білімді тереңдету туралы.'
    },
    {
      id: 'pv_12',
      kz: 'Дос — басқа, дұшпан — аяққа қарайды.',
      ru: 'Друг смотрит в лицо с добром, недоброжелатель ищет недостатки.',
      kkMeaning: 'Шынайы достық пен адал ниетті бағалау.'
    },
    {
      id: 'pv_13',
      kz: 'Ел іші — алтын бесік.',
      ru: 'Среди родного народа — как в золотой колыбели.',
      kkMeaning: 'Туған елдің ортасы — ең берекелі әрі жылы мекен.'
    },
    {
      id: 'pv_14',
      kz: 'Сабыр түбі — сары алтын.',
      ru: 'На дне терпения лежит чистое золото.',
      kkMeaning: 'Сабырлылық пен төзімділік жақсы нәтижеге жеткізеді.'
    }
  ];

  /* ======================================================================= */
  /* 2. GRAMMAR EXERCISES (3 TYPES x 6 QUESTIONS = 18 QUESTIONS, APP. 47)    */
  /* ======================================================================= */
  var GRAMMAR_SETS = {
    cases: [
      {
        id: 'gc_1',
        prompt: 'Мен мектеп___ шығып, базар___ барамын.',
        options: ['-тен / -ға', '-ке / -дан', '-те / -нан'],
        answerIdx: 0,
        ruleRu: 'Шығыс септік (-тен: откуда?) + Барыс септік (-ға: куда?).',
        ruleKk: 'Шығыс септік (-тен: қайдан?) + Барыс септік (-ға: қайда?).'
      },
      {
        id: 'gc_2',
        prompt: 'Бағдаршам___ кейін оңға бұрылыңыз.',
        options: ['-ға', '-нан', '-да'],
        answerIdx: 1,
        ruleRu: 'Послелог «кейін» требует шығыс септік: «бағдаршамнан кейін».',
        ruleKk: '«Кейін» септеулігі шығыс септікті (-нан) талап етеді.'
      },
      {
        id: 'gc_3',
        prompt: 'Сабақтан кейін досым___ саябақ___ серуендейміз.',
        options: ['-мен / -та', '-да / -қа', '-нан / -пен'],
        answerIdx: 0,
        ruleRu: 'Көмектес септік «досыммен» (с кем?) + Жатыс септік «саябақта» (где?).',
        ruleKk: 'Көмектес септік «досыммен» + Жатыс септік «саябақта» (қайда?).'
      },
      {
        id: 'gc_4',
        prompt: 'Қалалық кітапхана аялдама___ жаны___ орналасқан.',
        options: ['-ға / -нан', '-ның / -нда', '-дан / -да'],
        answerIdx: 1,
        ruleRu: 'Изафетная связь: ілік септік «аялдаманың» + жатыс «жанында».',
        ruleKk: 'Изафет тіркесі: ілік септік (-ның) + жатыс септік (-нда).'
      },
      {
        id: 'gc_5',
        prompt: 'Оқушылар үй___ сағат сегізде шығады.',
        options: ['-де', '-ге', '-ден'],
        answerIdx: 2,
        ruleRu: 'Исходная точка движения требует шығыс септік: «үйден» (из дома).',
        ruleKk: 'Қозғалыстың бастапқы нүктесі шығыс септікте (-ден) болады.'
      },
      {
        id: 'gc_6',
        prompt: 'Мен дәріхана___ кіріп, кейін кітапхана___ жетемін.',
        options: ['-ға / -ға', '-дан / -да', '-да / -нан'],
        answerIdx: 0,
        ruleRu: 'Направление к цели в обоих случаях оформляется барыс септік (-ға).',
        ruleKk: 'Бағытты білдіру үшін екі сөзде де барыс септік (-ға) қолданылады.'
      }
    ],
    sov: [
      {
        id: 'gs_1',
        tokens: ['жаяу', 'мектептен', 'барамын', 'Мен', 'кітапханаға'],
        answer: 'Мен мектептен кітапханаға жаяу барамын',
        ruleRu: 'Схема SOV: Подлежащее (Мен) → Откуда/Куда → Как → Глагол (барамын).',
        ruleKk: 'SOV тәртібі: Бастауыш (Мен) → Мекен/Мақсат → Баяндауыш (барамын).'
      },
      {
        id: 'gs_2',
        tokens: ['жүремін', 'көшесімен', 'Сәтбаев', 'түзу', 'Мен'],
        answer: 'Мен Сәтбаев көшесімен түзу жүремін',
        ruleRu: 'Глагол «жүремін» всегда ставится строго в конце предложения.',
        ruleKk: '«Жүремін» етістігі сөйлемнің ең соңында тұрады.'
      },
      {
        id: 'gs_3',
        tokens: ['бұрыламын', 'кейін', 'Бағдаршамнан', 'оңға'],
        answer: 'Бағдаршамнан кейін оңға бұрыламын',
        ruleRu: 'Сначала ориентир («Бағдаршамнан кейін»), затем направление («оңға»), в конце глагол.',
        ruleKk: 'Алдымен бағдар («Бағдаршамнан кейін»), кейін бағыт («оңға»), соңында етістік.'
      },
      {
        id: 'gs_4',
        tokens: ['орналасқан', 'жақта', 'кітапхана', 'Сол', 'облыстық'],
        answer: 'Сол жақта облыстық кітапхана орналасқан',
        ruleRu: 'Определение («облыстық») стоит перед определяемым («кітапхана»), сказуемое в конце.',
        ruleKk: 'Анықтауыш зат есімнің алдында, «орналасқан» баяндауышы соңында келеді.'
      },
      {
        id: 'gs_5',
        tokens: ['дүкенге', 'кейін', 'барамын', 'Сабақтан'],
        answer: 'Сабақтан кейін дүкенге барамын',
        ruleRu: 'Время («Сабақтан кейін») → Цель («дүкенге») → Сказуемое («барамын»).',
        ruleKk: 'Мезгіл («Сабақтан кейін») → Мақсат («дүкенге») → Баяндауыш («барамын»).'
      },
      {
        id: 'gs_6',
        tokens: ['болады', 'ауа', 'салқын', 'Бүгін', 'райы'],
        answer: 'Бүгін ауа райы салқын болады',
        ruleRu: 'Устойчивое сочетание «ауа райы» (погода) + признак («салқын») + связка в конце.',
        ruleKk: '«Ауа райы» тіркесінен кейін сын есім және «болады» етістігі қойылады.'
      }
    ],
    loans: [
      {
        id: 'gl_1',
        mixedPhrase: 'Светофордан кейін направо бұрыламын.',
        options: [
          'Бағдаршамнан кейін оңға бұрыламын.',
          'Светофордан кейін оң жақта жүремін.',
          'Қиылыстан кейін түзу бағдаршамға.'
        ],
        answerIdx: 0,
        ruleRu: 'Заменяем «светофор» → «бағдаршам», «направо» → «оңға».',
        ruleKk: '«Светофор» → «бағдаршам», «направо» → «оңға» сөздеріне ауыстырылады.'
      },
      {
        id: 'gl_2',
        mixedPhrase: 'Остановканың жанында библиотека орналасқан.',
        options: [
          'Аялдаманың жанында кітапхана орналасқан.',
          'Аялдамада саябаққа кітап орналасқан.',
          'Остановка жанында оқу залы барамын.'
        ],
        answerIdx: 0,
        ruleRu: 'Литературные казахские термины 7 класса: «остановка» → «аялдама», «библиотека» → «кітапхана».',
        ruleKk: '«Остановка» → «аялдама», «библиотека» → «кітапхана».'
      },
      {
        id: 'gl_3',
        mixedPhrase: 'Мен мектептен шығамын и прямо жүремін.',
        options: [
          'Мен мектептен шығамын да, түзу жүремін.',
          'Мен мектепке шығамын және оңға барамын.',
          'Мен мектепте прямо жаяу жүремін.'
        ],
        answerIdx: 0,
        ruleRu: 'Союз и частица («да / және»), направление «прямо» → «түзу».',
        ruleKk: 'Орысша «и прямо» орнына «және түзу» немесе «... шығамын да, түзу жүремін» қолданылады.'
      },
      {
        id: 'gl_4',
        mixedPhrase: 'Бүгін гололёд бар, абайлап жүреміз.',
        options: [
          'Бүгін көктайғақ бар, абайлап жүреміз.',
          'Бүгін жаңбыр көп, машинамен бармаймыз.',
          'Бүгін аялдамада тайғақ жүгіреміз.'
        ],
        answerIdx: 0,
        ruleRu: 'Термин раздела «Қала және бағыт» (Приложение 47): «гололёд» → «көктайғақ».',
        ruleKk: '47-қосымша сөздігі бойынша: «гололёд» → «көктайғақ».'
      },
      {
        id: 'gl_5',
        mixedPhrase: 'Кешке жолда пробка көп болады.',
        options: [
          'Кешке жолда кептеліс көп болады.',
          'Кешке көшеде аялдама көп болады.',
          'Кешке саябақта кептеліс жүремін.'
        ],
        answerIdx: 0,
        ruleRu: '«Пробка» на дороге по-казахски — «кептеліс».',
        ruleKk: 'Жолдағы «пробка» қазақша «кептеліс» деп айтылады.'
      },
      {
        id: 'gl_6',
        mixedPhrase: 'Перекрестоктан кейін налево бұрылыңыз.',
        options: [
          'Қиылыстан кейін солға бұрылыңыз.',
          'Бұрылыстан кейін оңға бұрыламыз.',
          'Алаңнан кейін артқа жүресіз.'
        ],
        answerIdx: 0,
        ruleRu: '«Перекрёсток» → «қиылыс» (шығыс «қиылыстан»), «налево» → «солға».',
        ruleKk: '«Перекрёсток» → «қиылыс» («қиылыстан»), «налево» → «солға».'
      }
    ]
  };

  /* ======================================================================= */
  /* 3. 12 PRONUNCIATION CARDS FOR SPECIFIC KAZAKH SOUNDS (ә,і,ң,ғ,ү,ұ,қ,ө,һ) */
  /* ======================================================================= */
  var PRONUNCIATION_CARDS = [
    {
      id: 'ph_1',
      kz: 'Қазақ тілі — қызық тіл.',
      ru: 'Казахский язык — интересный язык.',
      sounds: ['қ', 'і'],
      tipRu: 'Звук [қ] произносится глубоко в горле (твёрдый увулярный, не [к]); [і] — краткий мягкий гласный.',
      tipKk: '[қ] дыбысы тіл артынан терең айтылады; [і] — қысқа жіңішке дауысты.'
    },
    {
      id: 'ph_2',
      kz: 'Ғалым ғарышқа ұшты.',
      ru: 'Учёный полетел в космос.',
      sounds: ['ғ', 'қ', 'ұ'],
      tipRu: '[ғ] — глубокий звонкий звук на задней стенке нёба (не мягкий [г]); [ұ] — твёрдый короткий огубленный.',
      tipKk: '[ғ] — ұяң тіл арты дыбысы; [ұ] — жуан қысқа еріндік дауысты.'
    },
    {
      id: 'ph_3',
      kz: 'Өзге тілдің бәрін біл, өз тіліңді құрметте.',
      ru: 'Знай все языки, но уважай свой родной язык.',
      sounds: ['ө', 'і', 'ң', 'ә', 'қ'],
      tipRu: '[ө] — мягкий звук с округлёнными губами; [ң] — носовой сонорный (язык касается мягкого нёба, без [г] на конце).',
      tipKk: '[ө] — еріндік жіңішке дыбыс; [ң] — мұрын жолды үнді дыбыс.'
    },
    {
      id: 'ph_4',
      kz: 'Бағдаршамның жанында оңға бұрыламын.',
      ru: 'Возле светофора я поворачиваю направо.',
      sounds: ['ғ', 'ң', 'ұ'],
      tipRu: 'Обратите внимание на [ғ] и [ң] в «бағдаршамның» и «оңға» — именно носовой [ң] отличает слово «оңға» (направо).',
      tipKk: '«Бағдаршамның» және «оңға» сөздеріндегі [ғ] мен [ң] дыбыстарын анық айтыңыз.'
    },
    {
      id: 'ph_5',
      kz: 'Әдемі әңгіме тыңдап, үйге қайттық.',
      ru: 'Послушав красивый рассказ, мы вернулись домой.',
      sounds: ['ә', 'ң', 'і', 'ү', 'қ'],
      tipRu: '[ә] — открытый передний мягкий гласный; [ү] — мягкий огубленный (губы вытянуты трубочкой, язык вперёд).',
      tipKk: '[ә] — ашық жіңішке дауысты; [ү] — жіңішке еріндік дауысты дыбыс.'
    },
    {
      id: 'ph_6',
      kz: 'Көктайғақта баяу әрі абайлап жүреміз.',
      ru: 'В гололёд мы идём медленно и осторожно.',
      sounds: ['ө', 'ғ', 'қ', 'ә', 'і', 'ү'],
      tipRu: 'Чётко чередуйте твёрдые [ғ, қ] в «көктайғақта» и мягкие [ү, і] в «жүреміз».',
      tipKk: '«Көктайғақта» сөзінде [ө], [ғ], [қ] дыбыстарын анық дыбыстаңыз.'
    },
    {
      id: 'ph_7',
      kz: 'Ақ тауық ақ па, қара тауық қара ма?',
      ru: 'Белая курица белая ли, чёрная курица чёрная ли? (Скороговорка)',
      sounds: ['қ'],
      tipRu: 'Тренировка твёрдого увулярного [қ]: задняя часть спинки языка смыкается с маленьким язычком.',
      tipKk: 'Жаңылтпаш: қатаң [қ] дыбысын тіл артымен нық айтыңыз.'
    },
    {
      id: 'ph_8',
      kz: 'Үлкен үш қабатты үй оң жақта орналасқан.',
      ru: 'Большой трёхэтажный дом расположен справа.',
      sounds: ['ү', 'қ', 'ң'],
      tipRu: '[ү] в «үлкен», «үш», «үй» звучит мягко с округлёнными губами; в слове «оң» — чистый носовой [ң].',
      tipKk: '«Үлкен, үш, үй» сөздеріндегі [ү] мен «оң» сөзіндегі [ң] дыбысына мән беріңіз.'
    },
    {
      id: 'ph_9',
      kz: 'Қалалық кітапханада жаңа оқулықтар көп.',
      ru: 'В городской библиотеке много новых учебников.',
      sounds: ['қ', 'і', 'ң', 'ұ', 'ө'],
      tipRu: 'Различайте твёрдый [қ] («қалалық», «оқулықтар») и переднеязычный [к] («кітапханада», «көп»).',
      tipKk: 'Жуан [қ] («қалалық») пен жіңішке [к] («кітапханада») дыбыстарын ажыратып айтыңыз.'
    },
    {
      id: 'ph_10',
      kz: 'Көкшетауда күн салқын, бірақ ауа таза.',
      ru: 'В Кокшетау день прохладный, но воздух чистый.',
      sounds: ['ө', 'ү', 'қ', 'і'],
      tipRu: 'Первые слоги «Көкшетауда» и «күн» мягкие [ө], [ү], а второй слог «бірақ» завершается твёрдым [қ].',
      tipKk: '«Көкшетау», «күн» сөздеріндегі еріндік дыбыстарды жұмсақ, ал «бірақ» соңын қатаң [қ]-мен айтыңыз.'
    },
    {
      id: 'ph_11',
      kz: 'Құрметті мұғалім, бүгінгі сабақ өте қызықты өтті.',
      ru: 'Уважаемый учитель, сегодняшний урок прошёл очень интересно.',
      sounds: ['қ', 'ұ', 'ғ', 'і', 'ү', 'ө'],
      tipRu: 'Сначала твёрдый огубленный [ұ] в «құрметті, мұғалім», затем мягкий [ү, ө] в «бүгінгі, өте, өтті».',
      tipKk: '«Құрметті, мұғалім» сөздерінде жуан [ұ], ал «бүгінгі, өте» сөздерінде жіңішке [ү, ө] дыбысталады.'
    },
    {
      id: 'ph_12',
      kz: 'Гауһар жиһаз шеберханасының жанында тұрады.',
      ru: 'Гаухар живёт рядом с мебельной мастерской.',
      sounds: ['һ', 'ң'],
      tipRu: 'Звук [һ] (как в «Гауһар», «жиһаз») — лёгкое глухое придыхание, мягче русского [х].',
      tipKk: '[һ] дыбысы («Гауһар», «жиһаз») — көмейден жеңіл үрленіп шығатын қатаң дыбыс.'
    }
  ];

  /* ======================================================================= */
  /* 4. MODULE STATE                                                         */
  /* ======================================================================= */
  var proverbIdx = 0;
  var proverbVoiceStatus = '';
  var proverbVoiceError = '';
  var proverbResult = null; // { spoken, diff }
  var proverbTimer = null;

  var activeSection = 'grammar'; // 'grammar' | 'pronunciation'
  var activePracticeAssignmentId = null;

  var grammarSubMode = 'cases'; // 'cases' | 'sov' | 'loans'
  var grammarState = {
    cases: { idx: 0, selected: null, checked: {}, results: {}, savedForRun: false },
    sov: { idx: 0, builtTokens: [], checked: {}, results: {}, savedForRun: false },
    loans: { idx: 0, selected: null, checked: {}, results: {}, savedForRun: false }
  };

  var phonCardIdx = 0;
  var phonSlowSpeed = false;
  var phonVoiceStatus = '';
  var phonVoiceError = '';
  var phonResult = null; // { spoken, diff, cardId }
  var phonTimer = null;

  /* ======================================================================= */
  /* 5. HELPERS                                                              */
  /* ======================================================================= */
  function esc(str) {
    return global.TilFlowAnalyzer ? global.TilFlowAnalyzer.escapeHtml(str) : String(str || '');
  }

  function isKk() {
    return Boolean(global.TilFlowI18n && global.TilFlowI18n.getLang() === 'kk');
  }

  function tr(key, vars) {
    return global.TilFlowI18n && typeof global.TilFlowI18n.t === 'function'
      ? global.TilFlowI18n.t(key, vars)
      : key;
  }

  function refreshIcons(root) {
    if (global.lucide && typeof global.lucide.createIcons === 'function') {
      global.lucide.createIcons(root ? { nodes: [root] } : undefined);
    }
  }

  function gradePillHtml(grade10) {
    var g = Number(grade10 || 0);
    var meta = global.TilFlowAnalyzer && global.TilFlowAnalyzer.getGrade10Meta
      ? global.TilFlowAnalyzer.getGrade10Meta(g)
      : { className: g >= 8 ? 'tf-grade-high' : (g >= 5 ? 'tf-grade-mid' : 'tf-grade-low') };
    return '<span class="tf-grade-pill ' + meta.className + '">' + g + ' / 10</span>';
  }

  function highlightKazakhSoundsHtml(text, targetSounds) {
    var raw = String(text || '');
    var set = {};
    (targetSounds || ['ә', 'і', 'ң', 'ғ', 'ү', 'ұ', 'қ', 'ө', 'һ']).forEach(function (ch) {
      set[ch.toLowerCase()] = true;
    });
    var html = '';
    for (var i = 0; i < raw.length; i++) {
      var ch = raw.charAt(i);
      if (set[ch.toLowerCase()]) {
        html += '<span class="tf-kz-char-hl">' + esc(ch) + '</span>';
      } else {
        html += esc(ch);
      }
    }
    return html;
  }

  function renderWordDiffHtml(diffObj) {
    if (!diffObj || !diffObj.words) return '';
    return diffObj.words.map(function (w) {
      return '<span class="tf-word-diff ' + (w.ok ? 'is-ok' : 'is-miss') + '">' + esc(w.word) + '</span>';
    }).join(' ');
  }

  /* ======================================================================= */
  /* 6. BLOCK 1: КҮН МАҚАЛЫ / PROVERB OF THE DAY BANNER                     */
  /* ======================================================================= */
  function renderProverbBanner(session) {
    var host = document.getElementById('studentProverbBanner');
    if (!host || !session) return;

    var prov = PROVERBS[proverbIdx % PROVERBS.length];
    var voiceState = global.TilFlowVoice ? global.TilFlowVoice.getState() : 'idle';
    var isRec = voiceState === 'recording' && Boolean(proverbTimer);
    var isBusy = voiceState === 'transcribing';
    var st = proverbVoiceStatus || '';
    var err = proverbVoiceError || '';

    var resultHtml = '';
    if (proverbResult && proverbResult.provId === prov.id) {
      var diff = proverbResult.diff;
      var passed = diff.accuracy >= 40;
      resultHtml =
        '<div class="mt-2.5 pt-2.5 border-t border-[#E4E4E7] flex flex-wrap items-center justify-between gap-2 text-xs">' +
          '<div class="flex flex-wrap items-center gap-1.5">' +
            renderWordDiffHtml(diff) +
          '</div>' +
          '<span class="font-semibold ' + (passed ? 'text-[#0F766E]' : 'text-[#854D0E]') + '">' +
            esc(tr(passed ? 'prov_match_ok' : 'prov_match_low', { pct: diff.accuracy })) +
          '</span>' +
        '</div>';
    }

    host.innerHTML =
      '<div class="tf-proverb-banner" id="proverbBannerCard">' +
        '<div class="flex flex-wrap items-start justify-between gap-3">' +
          '<div class="min-w-0 flex-1 space-y-1">' +
            '<div class="flex flex-wrap items-center gap-2">' +
              '<span class="text-[11px] font-semibold uppercase tracking-wider text-[#0F766E]">' + esc(tr('prov_title')) + '</span>' +
              '<span class="tf-badge !text-[10.5px] !py-0">' + ((proverbIdx % PROVERBS.length) + 1) + ' / ' + PROVERBS.length + '</span>' +
            '</div>' +
            '<div class="text-[15.5px] font-semibold text-[#18181B]">«' + esc(prov.kz) + '»</div>' +
            '<div class="text-xs text-[#52525B]">' + esc(isKk() ? prov.kkMeaning : prov.ru) + '</div>' +
          '</div>' +

          '<div class="flex flex-wrap items-center gap-1.5 shrink-0">' +
            '<button type="button" id="btnProverbListen" class="tf-btn-secondary !text-xs !py-1.5 !px-2.5">' +
              '<i data-lucide="volume-2" class="w-3.5 h-3.5 text-[#0F766E]"></i>' +
              '<span>' + esc(tr('prov_listen')) + '</span>' +
            '</button>' +
            '<button type="button" id="btnProverbRepeat" ' + (isBusy ? 'disabled ' : '') +
            'class="' + (isRec ? 'tf-btn-secondary !border-[#DC2626] !text-[#DC2626]' : 'tf-btn-primary') + ' !text-xs !py-1.5 !px-2.5">' +
              '<i data-lucide="' + (isRec ? 'square' : 'mic') + '" class="w-3.5 h-3.5"></i>' +
              '<span>' + esc(isRec ? tr('prov_stop') : tr('prov_repeat')) + '</span>' +
            '</button>' +
            '<button type="button" id="btnProverbNext" class="tf-btn-secondary !text-xs !py-1.5 !px-2.5">' +
              '<i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>' +
              '<span>' + esc(tr('prov_next')) + '</span>' +
            '</button>' +
          '</div>' +
        '</div>' +

        (st || err
          ? '<div class="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs ' + (err ? 'text-[#991B1B]' : 'text-[#0F766E]') + '">' +
              '<span id="proverbVoiceStatus">' + esc(err || st) + '</span>' +
              (err && global.TilFlowVoice && global.TilFlowVoice.isBrowserSttSupported && global.TilFlowVoice.isBrowserSttSupported()
                ? '<button type="button" id="btnProverbBrowserSpeech" class="tf-btn-secondary !text-xs !py-0.5 !px-2 !border-[#0F766E] !text-[#0F766E]">Web Speech</button>'
                : '') +
            '</div>'
          : '') +

        resultHtml +
      '</div>';

    var btnListen = document.getElementById('btnProverbListen');
    if (btnListen) {
      btnListen.addEventListener('click', function () {
        if (global.TilFlowAnalyzer) global.TilFlowAnalyzer.speakKazakh(prov.kz, 0.9);
      });
    }

    var btnNext = document.getElementById('btnProverbNext');
    if (btnNext) {
      btnNext.addEventListener('click', function () {
        proverbIdx = (proverbIdx + 1) % PROVERBS.length;
        proverbResult = null;
        proverbVoiceStatus = '';
        proverbVoiceError = '';
        renderProverbBanner(session);
      });
    }

    function evaluateProverbTranscript(spokenText) {
      var diff = global.TilFlowAnalyzer.compareKazakhSpeech(spokenText, prov.kz);
      proverbResult = { provId: prov.id, spoken: spokenText, diff: diff };
      if (diff.accuracy >= 40 && global.TilFlowStore) {
        global.TilFlowStore.awardStudentXp(
          session.userId,
          10,
          'Күн мақалы (+10 XP): «' + prov.kz.slice(0, 36) + '»',
          'Совпадение: ' + diff.accuracy + '% · Пословица дня'
        );
        global.TilFlowApp.showToast(tr('prov_match_ok', { pct: diff.accuracy }));
      } else {
        renderProverbBanner(session);
      }
    }

    var btnRepeat = document.getElementById('btnProverbRepeat');
    if (btnRepeat) {
      btnRepeat.addEventListener('click', function () {
        var voice = global.TilFlowVoice;
        if (!voice) return;
        if (voice.getState() === 'recording') {
          if (proverbTimer) { global.clearInterval(proverbTimer); proverbTimer = null; }
          voice.stopRecording();
          return;
        }
        proverbVoiceError = '';
        proverbVoiceStatus = isKk() ? 'Микрофон сұралуда...' : 'Запрос микрофона...';
        renderProverbBanner(session);

        voice.startRecording({
          autoStopOnSilence: false,
          onDirectResult: function (res) {
            if (proverbTimer) { global.clearInterval(proverbTimer); proverbTimer = null; }
            proverbVoiceStatus = '';
            evaluateProverbTranscript(res.text);
          },
          onDirectError: function (e) {
            if (proverbTimer) { global.clearInterval(proverbTimer); proverbTimer = null; }
            proverbVoiceStatus = '';
            proverbVoiceError = (e && e.message) ? e.message : 'Ошибка распознавания браузером.';
            renderProverbBanner(session);
          },
          onBlobReady: function (blob) {
            if (proverbTimer) { global.clearInterval(proverbTimer); proverbTimer = null; }
            proverbVoiceStatus = isKk() ? 'Дауысты тану...' : 'Расшифровка речи...';
            renderProverbBanner(session);
            voice.transcribeBlob(blob, function (s) {
              proverbVoiceStatus = s;
              renderProverbBanner(session);
            }).then(function (res) {
              proverbVoiceStatus = '';
              proverbVoiceError = '';
              evaluateProverbTranscript(res.text);
            }).catch(function (e) {
              proverbVoiceStatus = '';
              proverbVoiceError = (e && e.message) ? e.message : 'Ошибка распознавания речи.';
              renderProverbBanner(session);
            });
          }
        }).then(function () {
          proverbVoiceStatus = isKk() ? 'Жазылуда · 00:00' : 'Идёт запись · 00:00';
          proverbTimer = global.setInterval(function () {
            if (voice.getState() !== 'recording') {
              global.clearInterval(proverbTimer);
              proverbTimer = null;
              return;
            }
            var s = voice.getElapsedSec();
            var lbl = document.getElementById('proverbVoiceStatus');
            if (lbl) lbl.textContent = (isKk() ? 'Жазылуда · 00:' : 'Идёт запись · 00:') + String(s).padStart(2, '0');
          }, 500);
          renderProverbBanner(session);
        }).catch(function (e) {
          proverbVoiceStatus = '';
          proverbVoiceError = (e && e.message) ? e.message : 'Микрофон недоступен.';
          renderProverbBanner(session);
        });
      });
    }

    var btnProvDirect = document.getElementById('btnProverbBrowserSpeech');
    if (btnProvDirect) {
      btnProvDirect.addEventListener('click', function () {
        var voice = global.TilFlowVoice;
        if (!voice || !voice.startDirectBrowserSpeech) return;
        proverbVoiceError = '';
        proverbVoiceStatus = 'Web Speech API (kk-KZ / ru-RU)...';
        renderProverbBanner(session);
        voice.startDirectBrowserSpeech({
          onResult: function (res) {
            proverbVoiceStatus = '';
            evaluateProverbTranscript(res.text);
          },
          onError: function (e) {
            proverbVoiceStatus = '';
            proverbVoiceError = (e && e.message) ? e.message : 'Web Speech error';
            renderProverbBanner(session);
          }
        });
      });
    }

    refreshIcons(host);
  }

  /* ======================================================================= */
  /* 7. SECTION A: GRAMMAR EXERCISES RENDER & STORE SUBMISSION               */
  /* ======================================================================= */
  function submitGrammarSetResults(session, modeKey) {
    var list = GRAMMAR_SETS[modeKey] || [];
    var st = grammarState[modeKey];
    var checkedKeys = Object.keys(st.checked);
    var total = list.length;
    var correctCount = checkedKeys.filter(function (id) { return st.results[id] === true; }).length;
    var denom = Math.max(1, Math.min(total, checkedKeys.length === total ? total : total));
    var pct = Math.round((correctCount / denom) * 100);
    var grade10 = global.TilFlowAnalyzer.scoreToGrade10(pct);

    var modeLabelMap = {
      cases: isKk() ? 'Септік жалғаулары' : 'Падежи (Септік)',
      sov: isKk() ? 'Сөз тәртібі (SOV)' : 'Порядок слов SOV',
      loans: isKk() ? 'Кірме сөздерді ауыстыру' : 'Замена русских заимствований'
    };

    var sampleSentence = list[0] ? (list[0].answer || (list[0].options ? list[0].options[list[0].answerIdx] : list[0].prompt)) : '';
    var textSummary =
      '[' + modeLabelMap[modeKey] + '] ' +
      (isKk() ? 'Нәтиже: ' : 'Результат: ') + correctCount + ' / ' + total + ' (' + pct + '%). ' +
      (sampleSentence ? sampleSentence : '');

    global.TilFlowStore.addResponse({
      studentId: session.userId,
      assignmentId: activePracticeAssignmentId || '',
      responseType: 'grammar',
      customTitle: modeLabelMap[modeKey],
      text: textSummary,
      score: pct,
      auto_grade: grade10,
      speechMode: isKk() ? 'Қазақ тілі' : 'Казахский язык',
      cleanKazakh: sampleSentence,
      errors: [],
      xpAward: 20
    });

    st.savedForRun = true;
    activePracticeAssignmentId = null;
    global.TilFlowApp.showToast(
      (isKk() ? 'Грамматика нәтижесі сақталды (' : 'Результат по грамматике сохранён (') +
      grade10 + '/10, +20 XP).'
    );
  }

  function renderGrammarSection(session) {
    var list = GRAMMAR_SETS[grammarSubMode] || [];
    var st = grammarState[grammarSubMode];
    if (st.idx >= list.length) st.idx = 0;
    var q = list[st.idx];
    var isChecked = Boolean(st.checked[q.id]);
    var isRight = Boolean(st.results[q.id]);
    var checkedCount = Object.keys(st.checked).length;
    var rightCount = Object.keys(st.checked).filter(function (id) { return st.results[id] === true; }).length;
    var livePct = checkedCount ? Math.round((rightCount / checkedCount) * 100) : 0;
    var liveGrade = global.TilFlowAnalyzer.scoreToGrade10(livePct);

    var modeTabs = [
      { id: 'cases', label: tr('pr_gram_cases') },
      { id: 'sov', label: tr('pr_gram_sov') },
      { id: 'loans', label: tr('pr_gram_loans') }
    ].map(function (m) {
      var act = grammarSubMode === m.id;
      return (
        '<button type="button" data-gram-mode="' + m.id + '" class="px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ' +
        (act ? 'bg-[#0F766E] text-white border-[#0F766E]' : 'bg-white text-[#52525B] border-[#E4E4E7] hover:text-[#18181B]') +
        '">' + esc(m.label) + '</button>'
      );
    }).join('');

    var questionDots = list.map(function (item, i) {
      var dotCls = 'px-2.5 py-1 rounded text-xs font-semibold border cursor-pointer transition-colors ';
      if (i === st.idx) dotCls += 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]';
      else if (st.checked[item.id] && st.results[item.id]) dotCls += 'border-[#86EFAC] bg-[#DCFCE7] text-[#15803D]';
      else if (st.checked[item.id] && !st.results[item.id]) dotCls += 'border-[#FCA5A5] bg-[#FEE2E2] text-[#B91C1C]';
      else dotCls += 'border-[#E4E4E7] bg-white text-[#52525B]';
      return '<button type="button" data-gram-jump="' + i + '" class="' + dotCls + '">' + (i + 1) + '</button>';
    }).join('');

    var bodyHtml = '';
    if (grammarSubMode === 'cases' || grammarSubMode === 'loans') {
      var stemHtml = grammarSubMode === 'cases'
        ? '<div class="text-[17px] font-semibold text-[#18181B] leading-relaxed">' + esc(q.prompt) + '</div>'
        : '<div class="space-y-1">' +
            '<div class="text-xs font-medium text-[#854D0E]">' + (isKk() ? 'Аралас сөйлемді дұрыс нұсқаға ауыстырыңыз:' : 'Замените смешанную фразу на грамотный казахский:') + '</div>' +
            '<div class="text-[16px] font-semibold text-[#18181B]">«' + esc(q.mixedPhrase) + '»</div>' +
          '</div>';

      var optsHtml = q.options.map(function (opt, idx) {
        var cls = 'tf-option-card';
        if (isChecked) {
          if (idx === q.answerIdx) cls += ' is-correct';
          else if (st.selected === idx) cls += ' is-wrong';
        } else if (st.selected === idx) {
          cls += ' is-selected';
        }
        return (
          '<button type="button" class="' + cls + '" data-gram-opt="' + idx + '"' + (isChecked ? ' disabled' : '') + '>' +
            '<span class="font-semibold text-[#71717A] mr-2">' + String.fromCharCode(65 + idx) + ')</span>' +
            '<span>' + esc(opt) + '</span>' +
          '</button>'
        );
      }).join('');

      bodyHtml = stemHtml + '<div class="space-y-2 pt-2">' + optsHtml + '</div>';
    } else {
      /* SOV Word Ordering */
      var placedTokens = st.builtTokens || [];
      var remainingCounts = {};
      q.tokens.forEach(function (tok) { remainingCounts[tok] = (remainingCounts[tok] || 0) + 1; });
      placedTokens.forEach(function (tok) {
        if (remainingCounts[tok] > 0) remainingCounts[tok] -= 1;
      });

      var placedChipsHtml = placedTokens.length
        ? placedTokens.map(function (tok, i) {
            return '<button type="button" class="tf-word-chip is-placed" data-sov-remove="' + i + '"' + (isChecked ? ' disabled' : '') + '>' + esc(tok) + '</button>';
          }).join('')
        : '<span class="text-xs text-[#71717A]">' + esc(tr('pr_sov_placeholder')) + '</span>';

      var availableChipsHtml = q.tokens.map(function (tok) {
        if (remainingCounts[tok] > 0) {
          remainingCounts[tok] -= 1;
          return '<button type="button" class="tf-word-chip" data-sov-add="' + esc(tok) + '"' + (isChecked ? ' disabled' : '') + '>' + esc(tok) + '</button>';
        }
        return '';
      }).join('');

      bodyHtml =
        '<div class="space-y-3">' +
          '<div class="text-xs font-medium text-[#52525B]">' + (isKk() ? 'Сөздерден SOV тәртібімен дұрыс сөйлем құраңыз:' : 'Соберите предложение по правилам порядка слов SOV (глагол в конце):') + '</div>' +
          '<div class="min-h-[54px] p-3 rounded-lg border ' +
            (isChecked ? (isRight ? 'border-[#16A34A] bg-[#F0FDF4]' : 'border-[#DC2626] bg-[#FEF2F2]') : 'border-[#E4E4E7] bg-[#FAFAF9]') +
            ' flex flex-wrap items-center gap-1.5">' +
            placedChipsHtml +
          '</div>' +
          '<div class="flex flex-wrap gap-1.5">' + availableChipsHtml + '</div>' +
          (!isChecked && placedTokens.length
            ? '<button type="button" id="btnSovReset" class="tf-btn-ghost !text-xs !px-2 !py-1">' + esc(tr('pr_sov_clear')) + '</button>'
            : '') +
          (isChecked && !isRight
            ? '<div class="text-xs font-medium text-[#0F766E]">' + (isKk() ? 'Дұрыс жауап: ' : 'Правильный вариант: ') + esc(q.answer) + '.</div>'
            : '') +
        '</div>';
    }

    var canCheck = !isChecked && (grammarSubMode === 'sov' ? (st.builtTokens && st.builtTokens.length === q.tokens.length) : st.selected !== null);

    return (
      '<div class="space-y-4">' +
        '<div class="flex flex-wrap gap-1.5">' + modeTabs + '</div>' +

        '<div class="tf-card p-5 space-y-4">' +
          '<div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E4E4E7]">' +
            '<div class="flex flex-wrap items-center gap-1.5">' + questionDots + '</div>' +
            '<div class="flex items-center gap-2 text-xs">' +
              '<span class="text-[#52525B]">' + rightCount + ' / ' + list.length + '</span>' +
              (checkedCount ? gradePillHtml(liveGrade) : '') +
            '</div>' +
          '</div>' +

          bodyHtml +

          (isChecked
            ? '<div class="rounded-lg border px-3.5 py-2.5 text-xs ' + (isRight ? 'border-[#86EFAC] bg-[#F0FDFA] text-[#0F766E]' : 'border-[#FCA5A5] bg-[#FEF2F2] text-[#991B1B]') + '">' +
                '<strong>' + (isRight ? (isKk() ? 'Дұрыс! ' : 'Верно! ') : (isKk() ? 'Есте сақтаңыз: ' : 'Обратите внимание: ')) + '</strong>' +
                esc(isKk() ? q.ruleKk : q.ruleRu) +
              '</div>'
            : '') +

          '<div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E4E4E7]">' +
            '<div class="flex flex-wrap items-center gap-2">' +
              (!isChecked
                ? '<button type="button" id="btnGrammarCheck" ' + (canCheck ? '' : 'disabled ') + 'class="tf-btn-primary !text-xs !py-2 !px-4' + (canCheck ? '' : ' opacity-50 cursor-not-allowed') + '">' +
                    esc(tr('pr_btn_check')) +
                  '</button>'
                : (st.idx < list.length - 1
                    ? '<button type="button" id="btnGrammarNext" class="tf-btn-primary !text-xs !py-2 !px-4">' + esc(tr('pr_btn_next_q')) + '</button>'
                    : '')) +
              (checkedCount > 0 && !st.savedForRun
                ? '<button type="button" id="btnGrammarSubmitJournal" class="tf-btn-secondary !text-xs !py-2 !px-3.5 !border-[#0F766E] !text-[#0F766E]">' +
                    '<i data-lucide="send" class="w-3.5 h-3.5"></i><span>' + esc(tr('pr_btn_finish_save')) + '</span>' +
                  '</button>'
                : '') +
            '</div>' +

            '<button type="button" id="btnGrammarRestart" class="tf-btn-ghost !text-xs">' + esc(tr('pr_btn_restart_set')) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /* ======================================================================= */
  /* 8. SECTION B: PRONUNCIATION TRAINER (ә, і, ң, ғ, ү, ұ, қ, ө, һ)         */
  /* ======================================================================= */
  function renderPhoneticsSection() {
    var card = PRONUNCIATION_CARDS[phonCardIdx % PRONUNCIATION_CARDS.length];
    var voiceState = global.TilFlowVoice ? global.TilFlowVoice.getState() : 'idle';
    var isRec = voiceState === 'recording' && Boolean(phonTimer);
    var isBusy = voiceState === 'transcribing';

    var cardDots = PRONUNCIATION_CARDS.map(function (c, idx) {
      var act = idx === phonCardIdx;
      return (
        '<button type="button" data-phon-pick="' + idx + '" ' +
        'class="px-2.5 py-1 rounded text-xs font-semibold border transition-colors ' +
        (act ? 'bg-[#0F766E] text-white border-[#0F766E]' : 'bg-white text-[#52525B] border-[#E4E4E7] hover:border-[#0F766E]') +
        '">' + (idx + 1) + '</button>'
      );
    }).join('');

    var soundBadges = card.sounds.map(function (s) {
      return '<span class="tf-badge tf-badge-accent font-bold !text-xs">' + esc(s) + '</span>';
    }).join('');

    var hasDiff = phonResult && phonResult.cardId === card.id && phonResult.diff;

    return (
      '<div class="space-y-4">' +
        '<div class="flex flex-wrap items-center gap-1.5">' + cardDots + '</div>' +

        '<div class="tf-card p-5 space-y-4">' +
          '<div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E4E4E7]">' +
            '<div class="flex flex-wrap items-center gap-1.5">' +
              '<span class="text-xs font-medium text-[#71717A]">' + esc(tr('pr_phon_sounds_title')) + '</span>' +
              soundBadges +
            '</div>' +

            /* Speed toggle: 1.0x | 0.75x */
            '<div class="tf-click-toggle">' +
              '<button type="button" data-phon-speed="norm" class="tf-click-toggle-btn ' + (!phonSlowSpeed ? 'is-active' : '') + '">' + esc(tr('pr_phon_speed_norm')) + '</button>' +
              '<button type="button" data-phon-speed="slow" class="tf-click-toggle-btn ' + (phonSlowSpeed ? 'is-active' : '') + '">' + esc(tr('pr_phon_speed_slow')) + '</button>' +
            '</div>' +
          '</div>' +

          '<div class="p-4 rounded-lg bg-[#FAFAF9] border border-[#E4E4E7] space-y-2">' +
            '<div class="text-[20px] font-bold tracking-[-0.01em] text-[#18181B] leading-snug">' +
              highlightKazakhSoundsHtml(card.kz, card.sounds) +
            '</div>' +
            '<div class="text-xs text-[#52525B]">' + esc(card.ru) + '</div>' +
            '<div class="pt-1.5 border-t border-[#E4E4E7] text-xs text-[#0F766E]">' +
              esc(isKk() ? card.tipKk : card.tipRu) +
            '</div>' +
          '</div>' +

          /* Controls: Listen TTS + Pronounce Mic (strictly NO <audio> element) */
          '<div class="flex flex-wrap items-center justify-between gap-2.5">' +
            '<div class="flex flex-wrap items-center gap-2">' +
              '<button type="button" id="btnPhonListen" class="tf-btn-secondary !text-xs !py-2 !px-3.5">' +
                '<i data-lucide="volume-2" class="w-4 h-4 text-[#0F766E]"></i>' +
                '<span>' + esc(tr('pr_phon_listen')) + ' (' + (phonSlowSpeed ? '0.75x' : '1.0x') + ')</span>' +
              '</button>' +
              '<button type="button" id="btnPhonSpeak" ' + (isBusy ? 'disabled ' : '') +
              'class="' + (isRec ? 'tf-btn-secondary !border-[#DC2626] !text-[#DC2626]' : 'tf-btn-primary') + ' !text-xs !py-2 !px-4">' +
                '<i data-lucide="' + (isRec ? 'square' : 'mic') + '" class="w-4 h-4"></i>' +
                '<span>' + esc(isRec ? tr('pr_phon_stop') : tr('pr_phon_speak')) + '</span>' +
              '</button>' +
            '</div>' +

            '<div class="flex items-center gap-1.5">' +
              '<button type="button" id="btnPhonPrev" class="tf-btn-secondary !text-xs !py-1.5 !px-2.5">←</button>' +
              '<button type="button" id="btnPhonNext" class="tf-btn-secondary !text-xs !py-1.5 !px-2.5">→</button>' +
            '</div>' +
          '</div>' +

          (phonVoiceStatus || phonVoiceError
            ? '<div class="flex flex-wrap items-center justify-between gap-2 text-xs ' + (phonVoiceError ? 'text-[#991B1B]' : 'text-[#0F766E]') + '">' +
                '<span id="phonVoiceStatusText">' + esc(phonVoiceError || phonVoiceStatus) + '</span>' +
                (phonVoiceError && global.TilFlowVoice && global.TilFlowVoice.isBrowserSttSupported && global.TilFlowVoice.isBrowserSttSupported()
                  ? '<button type="button" id="btnPhonBrowserSpeech" class="tf-btn-secondary !text-xs !py-1 !px-2.5 !border-[#0F766E] !text-[#0F766E]">Сказать через браузер (Web Speech)</button>'
                  : '') +
              '</div>'
            : '') +

          (hasDiff
            ? '<div class="rounded-lg border border-[#99F6E4] bg-[#F0FDFA] p-4 space-y-2.5" id="phonResultBox">' +
                '<div class="flex flex-wrap items-center justify-between gap-2">' +
                  '<span class="text-xs font-semibold text-[#0F766E]">' + esc(tr('pr_phon_word_diff')) + '</span>' +
                  '<div class="flex items-center gap-2">' +
                    '<span class="text-xs font-semibold text-[#18181B]">' + phonResult.diff.accuracy + '%</span>' +
                    gradePillHtml(phonResult.diff.grade10) +
                  '</div>' +
                '</div>' +
                '<div class="flex flex-wrap gap-1.5">' + renderWordDiffHtml(phonResult.diff) + '</div>' +
                '<div class="text-xs text-[#52525B]">' + (isKk() ? 'Танылған мәтін: ' : 'Распознано: ') + '«' + esc(phonResult.spoken) + '»</div>' +
                '<div class="text-[11.5px] font-medium text-[#0F766E]">' + esc(tr('pr_phon_saved_note')) + '</div>' +
              '</div>'
            : '') +
        '</div>' +
      '</div>'
    );
  }

  /* ======================================================================= */
  /* 9. MAIN PRACTICE TAB RENDER & EVENT BINDING                             */
  /* ======================================================================= */
  function renderTab(container, session, options) {
    if (!container || !session) return;
    var opts = options || {};
    if (opts.section === 'grammar' || opts.section === 'pronunciation') {
      activeSection = opts.section;
    }
    if (opts.assignmentId) {
      activePracticeAssignmentId = opts.assignmentId;
    }

    container.innerHTML =
      '<div class="space-y-5" id="studentPracticeRoot">' +
        '<div>' +
          '<div class="text-xs font-medium text-[#0F766E]">' + esc(tr('pr_eyebrow')) + '</div>' +
          '<h1 class="text-[22px] font-bold tracking-[-0.02em] text-[#18181B] mt-0.5">' + esc(tr('pr_title')) + '</h1>' +
        '</div>' +

        '<div class="tf-lb-subtab-bar" role="tablist">' +
          '<button type="button" role="tab" class="tf-lb-subtab ' + (activeSection === 'grammar' ? 'is-active' : '') + '" data-practice-section="grammar">' +
            esc(tr('pr_sec_grammar')) +
          '</button>' +
          '<button type="button" role="tab" class="tf-lb-subtab ' + (activeSection === 'pronunciation' ? 'is-active' : '') + '" data-practice-section="pronunciation">' +
            esc(tr('pr_sec_phonetics')) +
          '</button>' +
        '</div>' +

        (activeSection === 'grammar' ? renderGrammarSection(session) : renderPhoneticsSection()) +
      '</div>';

    /* Bind Section Switch */
    container.querySelectorAll('[data-practice-section]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeSection = btn.getAttribute('data-practice-section') || 'grammar';
        renderTab(container, session);
      });
    });

    /* Bind Grammar Events */
    container.querySelectorAll('[data-gram-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        grammarSubMode = btn.getAttribute('data-gram-mode');
        renderTab(container, session);
      });
    });

    container.querySelectorAll('[data-gram-jump]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = Number(btn.getAttribute('data-gram-jump'));
        grammarState[grammarSubMode].idx = idx;
        grammarState[grammarSubMode].selected = null;
        grammarState[grammarSubMode].builtTokens = [];
        renderTab(container, session);
      });
    });

    container.querySelectorAll('[data-gram-opt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        grammarState[grammarSubMode].selected = Number(btn.getAttribute('data-gram-opt'));
        renderTab(container, session);
      });
    });

    container.querySelectorAll('[data-sov-add]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var tok = btn.getAttribute('data-sov-add');
        grammarState.sov.builtTokens.push(tok);
        renderTab(container, session);
      });
    });

    container.querySelectorAll('[data-sov-remove]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var i = Number(btn.getAttribute('data-sov-remove'));
        grammarState.sov.builtTokens.splice(i, 1);
        renderTab(container, session);
      });
    });

    var btnSovReset = document.getElementById('btnSovReset');
    if (btnSovReset) {
      btnSovReset.addEventListener('click', function () {
        grammarState.sov.builtTokens = [];
        renderTab(container, session);
      });
    }

    var btnGramCheck = document.getElementById('btnGrammarCheck');
    if (btnGramCheck) {
      btnGramCheck.addEventListener('click', function () {
        var list = GRAMMAR_SETS[grammarSubMode];
        var st = grammarState[grammarSubMode];
        var q = list[st.idx];
        var isOk = false;
        if (grammarSubMode === 'sov') {
          isOk = st.builtTokens.join(' ').trim() === q.answer;
        } else {
          isOk = st.selected === q.answerIdx;
        }
        st.checked[q.id] = true;
        st.results[q.id] = isOk;

        /* Auto-submit set upon completing all 6 questions */
        if (Object.keys(st.checked).length === list.length && !st.savedForRun) {
          submitGrammarSetResults(session, grammarSubMode);
        } else {
          renderTab(container, session);
        }
      });
    }

    var btnGramNext = document.getElementById('btnGrammarNext');
    if (btnGramNext) {
      btnGramNext.addEventListener('click', function () {
        var list = GRAMMAR_SETS[grammarSubMode];
        var st = grammarState[grammarSubMode];
        if (st.idx < list.length - 1) {
          st.idx += 1;
          st.selected = null;
          st.builtTokens = [];
        }
        renderTab(container, session);
      });
    }

    var btnGramSave = document.getElementById('btnGrammarSubmitJournal');
    if (btnGramSave) {
      btnGramSave.addEventListener('click', function () {
        submitGrammarSetResults(session, grammarSubMode);
      });
    }

    var btnGramRestart = document.getElementById('btnGrammarRestart');
    if (btnGramRestart) {
      btnGramRestart.addEventListener('click', function () {
        grammarState[grammarSubMode] = { idx: 0, selected: null, builtTokens: [], checked: {}, results: {}, savedForRun: false };
        renderTab(container, session);
      });
    }

    /* Bind Pronunciation Events */
    container.querySelectorAll('[data-phon-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        phonCardIdx = Number(btn.getAttribute('data-phon-pick'));
        phonResult = null;
        phonVoiceError = '';
        phonVoiceStatus = '';
        renderTab(container, session);
      });
    });

    container.querySelectorAll('[data-phon-speed]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        phonSlowSpeed = btn.getAttribute('data-phon-speed') === 'slow';
        renderTab(container, session);
      });
    });

    var btnPhonListen = document.getElementById('btnPhonListen');
    if (btnPhonListen) {
      btnPhonListen.addEventListener('click', function () {
        var card = PRONUNCIATION_CARDS[phonCardIdx % PRONUNCIATION_CARDS.length];
        global.TilFlowAnalyzer.speakKazakh(card.kz, phonSlowSpeed ? 0.72 : 0.94);
      });
    }

    var btnPhonPrev = document.getElementById('btnPhonPrev');
    if (btnPhonPrev) {
      btnPhonPrev.addEventListener('click', function () {
        phonCardIdx = (phonCardIdx - 1 + PRONUNCIATION_CARDS.length) % PRONUNCIATION_CARDS.length;
        phonResult = null;
        phonVoiceError = '';
        renderTab(container, session);
      });
    }

    var btnPhonNext = document.getElementById('btnPhonNext');
    if (btnPhonNext) {
      btnPhonNext.addEventListener('click', function () {
        phonCardIdx = (phonCardIdx + 1) % PRONUNCIATION_CARDS.length;
        phonResult = null;
        phonVoiceError = '';
        renderTab(container, session);
      });
    }

    function evaluatePhonTranscript(spokenText) {
      var card = PRONUNCIATION_CARDS[phonCardIdx % PRONUNCIATION_CARDS.length];
      var diff = global.TilFlowAnalyzer.compareKazakhSpeech(spokenText, card.kz);
      phonResult = { cardId: card.id, spoken: spokenText, diff: diff };
      global.TilFlowStore.addResponse({
        studentId: session.userId,
        assignmentId: activePracticeAssignmentId || '',
        responseType: 'pronunciation',
        customTitle: (isKk() ? 'Айтылым (' : 'Произношение (') + card.sounds.join(', ') + ')',
        text: spokenText,
        score: diff.accuracy,
        auto_grade: diff.grade10,
        speechMode: 'Казахский язык',
        cleanKazakh: card.kz,
        errors: [],
        xpAward: 15
      });
      activePracticeAssignmentId = null;
      global.TilFlowApp.showToast(
        (isKk() ? 'Айтылым бағасы: ' : 'Оценка произношения: ') + diff.grade10 + '/10 (+15 XP)'
      );
    }

    var btnPhonSpeak = document.getElementById('btnPhonSpeak');
    if (btnPhonSpeak) {
      btnPhonSpeak.addEventListener('click', function () {
        var voice = global.TilFlowVoice;
        if (!voice) return;
        if (voice.getState() === 'recording') {
          if (phonTimer) { global.clearInterval(phonTimer); phonTimer = null; }
          voice.stopRecording();
          return;
        }
        phonVoiceError = '';
        phonVoiceStatus = isKk() ? 'Микрофон сұралуда...' : 'Запрос микрофона...';
        renderTab(container, session);

        voice.startRecording({
          autoStopOnSilence: false,
          onDirectResult: function (res) {
            if (phonTimer) { global.clearInterval(phonTimer); phonTimer = null; }
            phonVoiceStatus = '';
            evaluatePhonTranscript(res.text);
          },
          onDirectError: function (e) {
            if (phonTimer) { global.clearInterval(phonTimer); phonTimer = null; }
            phonVoiceStatus = '';
            phonVoiceError = (e && e.message) ? e.message : 'Ошибка распознавания браузером.';
            renderTab(container, session);
          },
          onBlobReady: function (blob) {
            if (phonTimer) { global.clearInterval(phonTimer); phonTimer = null; }
            phonVoiceStatus = isKk() ? 'Дауысты тану...' : 'Расшифровка речи...';
            renderTab(container, session);
            voice.transcribeBlob(blob, function (s) {
              phonVoiceStatus = s;
              renderTab(container, session);
            }).then(function (res) {
              phonVoiceStatus = '';
              phonVoiceError = '';
              evaluatePhonTranscript(res.text);
            }).catch(function (e) {
              phonVoiceStatus = '';
              phonVoiceError = (e && e.message) ? e.message : 'Ошибка распознавания речи.';
              renderTab(container, session);
            });
          }
        }).then(function () {
          phonVoiceStatus = isKk() ? 'Жазылуда · 00:00' : 'Идёт запись · 00:00';
          phonTimer = global.setInterval(function () {
            if (voice.getState() !== 'recording') {
              global.clearInterval(phonTimer);
              phonTimer = null;
              return;
            }
            var lbl = document.getElementById('phonVoiceStatusText');
            if (lbl) lbl.textContent = (isKk() ? 'Жазылуда · 00:' : 'Идёт запись · 00:') + String(voice.getElapsedSec()).padStart(2, '0');
          }, 500);
          renderTab(container, session);
        }).catch(function (e) {
          phonVoiceStatus = '';
          phonVoiceError = (e && e.message) ? e.message : 'Микрофон недоступен.';
          renderTab(container, session);
        });
      });
    }

    var btnPhonBrowser = document.getElementById('btnPhonBrowserSpeech');
    if (btnPhonBrowser) {
      btnPhonBrowser.addEventListener('click', function () {
        var voice = global.TilFlowVoice;
        if (!voice || !voice.startDirectBrowserSpeech) return;
        phonVoiceError = '';
        phonVoiceStatus = 'Web Speech API (kk-KZ / ru-RU)...';
        renderTab(container, session);
        voice.startDirectBrowserSpeech({
          onResult: function (res) {
            phonVoiceStatus = '';
            evaluatePhonTranscript(res.text);
          },
          onError: function (e) {
            phonVoiceStatus = '';
            phonVoiceError = (e && e.message) ? e.message : 'Web Speech error';
            renderTab(container, session);
          }
        });
      });
    }

    refreshIcons(container);
  }

  function setTarget(section, assignmentId) {
    if (section === 'grammar' || section === 'pronunciation') {
      activeSection = section;
    }
    if (assignmentId !== undefined) {
      activePracticeAssignmentId = assignmentId || null;
    }
  }

  global.TilFlowPractice = {
    PROVERBS: PROVERBS,
    GRAMMAR_SETS: GRAMMAR_SETS,
    PRONUNCIATION_CARDS: PRONUNCIATION_CARDS,
    renderProverbBanner: renderProverbBanner,
    renderTab: renderTab,
    setTarget: setTarget
  };
})(window);
