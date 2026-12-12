// UI chrome strings (nav labels, breadcrumbs, picker labels, footer bits)
// for each locale this site publishes. Threaded through every
// locale-scoped route and +layout.svelte via ui(locale), per
// spec/locales-for-global-sharing-with-svelte/index.md's bug-fix note:
// "UI chrome was hardcoded English in the .svelte templates ... Fix: add
// i18n.js and threading ui(locale) through every locale-scoped route."
//
// This does not cover the book's own prose (chapters, glossary, index) —
// that is vendored per locale from the source repo — nor the home page's
// long-form copy at `/`, which is locale-neutral by design (see
// $lib/book.ts's DEFAULT_LOCALE doc comment) and stays in English. The
// contents page's own lead paragraph is translated here even though it
// reads more like prose than chrome, because it appears inline on an
// otherwise fully localized page.
import { canonicalLocale } from '#lib/locales.js';

export type Ui = typeof EN;

const EN = {
  siteName: 'Health Economics Guide',
  skipToContent: 'Skip to main content',
  home: 'Home',
  contents: 'Contents',
  glossary: 'Glossary',
  index: 'Index',
  source: 'Source',
  ledBy: 'Led by',
  part: 'Part',
  chapter: 'Topic',
  previous: 'Previous',
  next: 'Next',
  frontMatter: 'Front matter',
  reference: 'Reference',
  onThisPage: 'On this page',
  pickerTheme: 'Theme',
  pickerLocale: 'Language',
  pickerLink: 'Links',
  pickerTextSize: 'Text size',
  pickerShare: 'Share',
  pickerSearch: 'Search this site',
  pickerSearchInput: 'Search terms',
  pickerSearchSubmit: 'Search',
  copyLabel: 'Copy Link',
  copiedLabel: 'Copied!',
  copyFailedLabel: 'Copy failed — copy the address bar instead',
  readingIn: 'Reading in',
  switchLanguageHint: 'Switch language from the header picker.',
  contentsLead:
    'Every topic is self-contained. Read straight through for a course in health economics, or go directly to the topic that matches the decision in front of you.',
  contentsDescription: 'The full table of contents of the Health Economics Guide.'
};

const OVERRIDES: Record<string, Partial<Ui>> = {
  'cy-001': {
    siteName: 'Canllaw Economeg Iechyd',
    skipToContent: "Neidio i'r prif gynnwys",
    home: 'Hafan',
    contents: 'Cynnwys',
    glossary: 'Geirfa',
    index: 'Mynegai',
    source: 'Ffynhonnell',
    ledBy: 'Dan arweiniad',
    part: 'Rhan',
    chapter: 'Pwnc',
    previous: 'Blaenorol',
    next: 'Nesaf',
    frontMatter: 'Deunydd blaen',
    reference: 'Cyfeirnod',
    onThisPage: 'Ar y dudalen hon',
    pickerTheme: 'Thema',
    pickerLocale: 'Iaith',
    pickerLink: "Dolenni",
    pickerTextSize: 'Maint testun',
    pickerShare: 'Rhannu',
    pickerSearch: 'Chwilio\'r wefan',
    pickerSearchInput: 'Termau chwilio',
    pickerSearchSubmit: 'Chwilio',
    copyLabel: "Copïo'r ddolen",
    copiedLabel: 'Wedi copïo!',
    copyFailedLabel: "Methodd copïo — copïwch far y cyfeiriad yn lle hynny",
    readingIn: 'Darllen yn',
    switchLanguageHint: "Newidiwch iaith o'r dewisydd yn y pennawd.",
    contentsLead:
      "Mae pob pwnc yn gyflawn ynddo'i hun. Darllenwch drwyddi ar gyfer cwrs mewn economeg iechyd, neu ewch yn syth i'r pwnc sy'n cyd-fynd â'r penderfyniad o'ch blaen.",
    contentsDescription: "Tabl cynnwys llawn Canllaw Economeg Iechyd."
  },
  'de-de': {
    siteName: 'Leitfaden für Gesundheitsökonomie',
    skipToContent: 'Zum Hauptinhalt springen',
    home: 'Startseite',
    contents: 'Inhaltsverzeichnis',
    glossary: 'Glossar',
    index: 'Stichwortverzeichnis',
    source: 'Quellcode',
    ledBy: 'Geleitet von',
    part: 'Teil',
    chapter: 'Thema',
    previous: 'Zurück',
    next: 'Weiter',
    frontMatter: 'Vorspann',
    reference: 'Referenz',
    onThisPage: 'Auf dieser Seite',
    pickerTheme: 'Design',
    pickerLocale: 'Sprache',
    pickerLink: "Links",
    pickerTextSize: 'Textgröße',
    pickerShare: 'Teilen',
    pickerSearch: 'Diese Website durchsuchen',
    pickerSearchInput: 'Suchbegriffe',
    pickerSearchSubmit: 'Suchen',
    copyLabel: 'Link kopieren',
    copiedLabel: 'Kopiert!',
    copyFailedLabel: 'Kopieren fehlgeschlagen — kopieren Sie stattdessen die Adressleiste',
    readingIn: 'Lesen auf',
    switchLanguageHint: 'Sprache über die Auswahl in der Kopfzeile wechseln.',
    contentsLead:
      'Jedes Thema ist in sich geschlossen. Lesen Sie durchgehend für einen Kurs in Gesundheitsökonomie, oder gehen Sie direkt zu dem Thema, das der vor Ihnen liegenden Entscheidung entspricht.',
    contentsDescription: 'Das vollständige Inhaltsverzeichnis des Leitfadens für Gesundheitsökonomie.'
  },
  'hi-001': {
    siteName: 'स्वास्थ्य अर्थशास्त्र गाइड',
    skipToContent: 'मुख्य सामग्री पर जाएँ',
    home: 'होम',
    contents: 'विषय-सूची',
    glossary: 'शब्दावली',
    index: 'अनुक्रमणिका',
    source: 'स्रोत',
    ledBy: 'नेतृत्व:',
    part: 'भाग',
    chapter: 'विषय',
    previous: 'पिछला',
    next: 'अगला',
    frontMatter: 'प्रारंभिक सामग्री',
    reference: 'संदर्भ',
    onThisPage: 'इस पृष्ठ पर',
    pickerTheme: 'थीम',
    pickerLocale: 'भाषा',
    pickerLink: "लिंक",
    pickerTextSize: 'पाठ का आकार',
    pickerShare: 'साझा करें',
    pickerSearch: 'इस साइट में खोजें',
    pickerSearchInput: 'खोज शब्द',
    pickerSearchSubmit: 'खोजें',
    copyLabel: 'लिंक कॉपी करें',
    copiedLabel: 'कॉपी हो गया!',
    copyFailedLabel: 'कॉपी विफल — इसके बजाय पता बार कॉपी करें',
    readingIn: 'इस भाषा में पढ़ रहे हैं',
    switchLanguageHint: 'हेडर पिकर से भाषा बदलें।',
    contentsLead:
      'हर विषय अपने आप में पूर्ण है। स्वास्थ्य अर्थशास्त्र में एक पाठ्यक्रम के लिए सीधे पढ़ें, या सीधे उस विषय पर जाएँ जो आपके सामने के निर्णय से मेल खाता है।',
    contentsDescription: 'स्वास्थ्य अर्थशास्त्र गाइड की पूर्ण विषय-सूची।'
  },
  'zh-cn': {
    siteName: '健康经济学指南',
    skipToContent: '跳到主要内容',
    home: '首页',
    contents: '目录',
    glossary: '术语表',
    index: '索引',
    source: '源码',
    ledBy: '负责人：',
    part: '部分',
    chapter: '主题',
    previous: '上一章',
    next: '下一章',
    frontMatter: '前言部分',
    reference: '参考资料',
    onThisPage: '本页内容',
    pickerTheme: '主题',
    pickerLocale: '语言',
    pickerLink: "链接",
    pickerTextSize: '文字大小',
    pickerShare: '分享',
    pickerSearch: '搜索本站',
    pickerSearchInput: '搜索词',
    pickerSearchSubmit: '搜索',
    copyLabel: '复制链接',
    copiedLabel: '已复制！',
    copyFailedLabel: '复制失败——请改为复制地址栏内容',
    readingIn: '正在阅读语言',
    switchLanguageHint: '从页眉选择器切换语言。',
    contentsLead:
      '每个主题都是独立完整的。您可以从头到尾阅读，系统学习健康经济学；也可以直接跳转到与您当前决策相关的主题。',
    contentsDescription: '《健康经济学指南》完整目录。'
  },
  'es-001': {
    siteName: 'Guía de Economía de la Salud',
    skipToContent: 'Saltar al contenido principal',
    home: 'Inicio',
    contents: 'Contenido',
    glossary: 'Glosario',
    index: 'Índice',
    source: 'Código fuente',
    ledBy: 'Dirigido por',
    part: 'Parte',
    chapter: 'Tema',
    previous: 'Anterior',
    next: 'Siguiente',
    frontMatter: 'Material preliminar',
    reference: 'Referencia',
    onThisPage: 'En esta página',
    pickerTheme: 'Tema',
    pickerLocale: 'Idioma',
    pickerLink: "Enlaces",
    pickerTextSize: 'Tamaño del texto',
    pickerShare: 'Compartir',
    pickerSearch: 'Buscar en este sitio',
    pickerSearchInput: 'Términos de búsqueda',
    pickerSearchSubmit: 'Buscar',
    copyLabel: 'Copiar enlace',
    copiedLabel: '¡Copiado!',
    copyFailedLabel: 'Error al copiar — copie la barra de direcciones en su lugar',
    readingIn: 'Leyendo en',
    switchLanguageHint: 'Cambie de idioma desde el selector del encabezado.',
    contentsLead:
      'Cada tema es autónomo. Léalo de principio a fin como un curso de economía de la salud, o vaya directamente al tema que corresponda a la decisión que tiene por delante.',
    contentsDescription: 'El índice completo de la Guía de Economía de la Salud.'
  },
  'fr-001': {
    siteName: "Guide d'Économie de la Santé",
    skipToContent: 'Passer au contenu principal',
    home: 'Accueil',
    contents: 'Sommaire',
    glossary: 'Glossaire',
    index: 'Index',
    source: 'Code source',
    ledBy: 'Dirigé par',
    part: 'Partie',
    chapter: 'Sujet',
    previous: 'Précédent',
    next: 'Suivant',
    frontMatter: 'Avant-propos',
    reference: 'Référence',
    onThisPage: 'Sur cette page',
    pickerTheme: 'Thème',
    pickerLocale: 'Langue',
    pickerLink: "Liens",
    pickerTextSize: 'Taille du texte',
    pickerShare: 'Partager',
    pickerSearch: 'Rechercher sur ce site',
    pickerSearchInput: 'Termes de recherche',
    pickerSearchSubmit: 'Rechercher',
    copyLabel: 'Copier le lien',
    copiedLabel: 'Copié !',
    copyFailedLabel: "Échec de la copie — copiez plutôt la barre d'adresse",
    readingIn: 'Lecture en',
    switchLanguageHint: "Changez de langue depuis le sélecteur d'en-tête.",
    contentsLead:
      "Chaque sujet se suffit à lui-même. Lisez-le d'un bout à l'autre comme un cours d'économie de la santé, ou allez directement au sujet qui correspond à la décision qui se présente à vous.",
    contentsDescription: "La table des matières complète du Guide d'Économie de la Santé."
  },
  'pt-001': {
    siteName: 'Guia de Economia da Saúde',
    skipToContent: 'Pular para o conteúdo principal',
    home: 'Início',
    contents: 'Sumário',
    glossary: 'Glossário',
    index: 'Índice remissivo',
    source: 'Código-fonte',
    ledBy: 'Liderado por',
    part: 'Parte',
    chapter: 'Tópico',
    previous: 'Anterior',
    next: 'Próximo',
    frontMatter: 'Material preliminar',
    reference: 'Referência',
    onThisPage: 'Nesta página',
    pickerTheme: 'Tema',
    pickerLocale: 'Idioma',
    pickerLink: "Links",
    pickerTextSize: 'Tamanho do texto',
    pickerShare: 'Compartilhar',
    pickerSearch: 'Pesquisar neste site',
    pickerSearchInput: 'Termos de pesquisa',
    pickerSearchSubmit: 'Pesquisar',
    copyLabel: 'Copiar link',
    copiedLabel: 'Copiado!',
    copyFailedLabel: 'Falha ao copiar — copie a barra de endereço',
    readingIn: 'Lendo em',
    switchLanguageHint: 'Mude o idioma no seletor do cabeçalho.',
    contentsLead:
      'Cada tópico é autónomo. Leia do início ao fim como um curso de economia da saúde, ou vá diretamente ao tópico que corresponde à decisão que tem pela frente.',
    contentsDescription: 'O sumário completo do Guia de Economia da Saúde.'
  },
  'ru-001': {
    siteName: 'Руководство по экономике здравоохранения',
    skipToContent: 'Перейти к основному содержимому',
    home: 'Главная',
    contents: 'Содержание',
    glossary: 'Глоссарий',
    index: 'Предметный указатель',
    source: 'Исходный код',
    ledBy: 'Руководитель:',
    part: 'Часть',
    chapter: 'Тема',
    previous: 'Назад',
    next: 'Далее',
    frontMatter: 'Вступительная часть',
    reference: 'Справка',
    onThisPage: 'На этой странице',
    pickerTheme: 'Тема',
    pickerLocale: 'Язык',
    pickerLink: "Ссылки",
    pickerTextSize: 'Размер текста',
    pickerShare: 'Поделиться',
    pickerSearch: 'Поиск по сайту',
    pickerSearchInput: 'Поисковый запрос',
    pickerSearchSubmit: 'Найти',
    copyLabel: 'Скопировать ссылку',
    copiedLabel: 'Скопировано!',
    copyFailedLabel: 'Не удалось скопировать — скопируйте адрес вручную',
    readingIn: 'Чтение на языке',
    switchLanguageHint: 'Смените язык в переключателе в шапке сайта.',
    contentsLead:
      'Каждая тема самодостаточна. Читайте подряд — как курс экономики здравоохранения, — или переходите сразу к теме, которая соответствует стоящему перед вами решению.',
    contentsDescription: 'Полное оглавление Руководства по экономике здравоохранения.'
  },
  'bn-001': {
    siteName: 'স্বাস্থ্য অর্থনীতি গাইড',
    skipToContent: 'মূল বিষয়বস্তুতে যান',
    home: 'হোম',
    contents: 'সূচিপত্র',
    glossary: 'শব্দকোষ',
    index: 'নির্ঘণ্ট',
    source: 'সোর্স',
    ledBy: 'নেতৃত্বে:',
    part: 'ভাগ',
    chapter: 'বিষয়',
    previous: 'পূর্ববর্তী',
    next: 'পরবর্তী',
    frontMatter: 'প্রারম্ভিক অংশ',
    reference: 'তথ্যসূত্র',
    onThisPage: 'এই পৃষ্ঠায়',
    pickerTheme: 'থিম',
    pickerLocale: 'ভাষা',
    pickerLink: "লিঙ্ক",
    pickerTextSize: 'লেখার আকার',
    pickerShare: 'শেয়ার করুন',
    pickerSearch: 'এই সাইটে অনুসন্ধান করুন',
    pickerSearchInput: 'অনুসন্ধানের শব্দ',
    pickerSearchSubmit: 'অনুসন্ধান',
    copyLabel: 'লিঙ্ক কপি করুন',
    copiedLabel: 'কপি হয়েছে!',
    copyFailedLabel: 'কপি ব্যর্থ হয়েছে — ঠিকানা বার থেকে কপি করুন',
    readingIn: 'যে ভাষায় পড়ছেন',
    switchLanguageHint: 'হেডার পিকার থেকে ভাষা পরিবর্তন করুন।',
    contentsLead:
      'প্রতিটি বিষয় নিজে থেকেই সম্পূর্ণ। স্বাস্থ্য অর্থনীতির একটি কোর্সের জন্য শুরু থেকে শেষ পর্যন্ত পড়ুন, অথবা সরাসরি সেই বিষয়ে যান যা আপনার সামনে থাকা সিদ্ধান্তের সাথে মেলে।',
    contentsDescription: 'স্বাস্থ্য অর্থনীতি গাইডের সম্পূর্ণ সূচিপত্র।'
  },
  'ko-kr': {
    siteName: '보건경제학 가이드',
    skipToContent: '본문으로 건너뛰기',
    home: '홈',
    contents: '목차',
    glossary: '용어집',
    index: '색인',
    source: '소스',
    ledBy: '주도:',
    part: '부',
    chapter: '주제',
    previous: '이전',
    next: '다음',
    frontMatter: '앞부분',
    reference: '참고 자료',
    onThisPage: '이 페이지의 내용',
    pickerTheme: '테마',
    pickerLocale: '언어',
    pickerLink: "링크",
    pickerTextSize: '글자 크기',
    pickerShare: '공유',
    pickerSearch: '이 사이트 검색',
    pickerSearchInput: '검색어',
    pickerSearchSubmit: '검색',
    copyLabel: '링크 복사',
    copiedLabel: '복사했습니다!',
    copyFailedLabel: '복사하지 못했습니다. 주소 표시줄에서 복사하세요',
    readingIn: '읽고 있는 언어',
    switchLanguageHint: '머리글의 언어 선택기에서 언어를 바꾸세요.',
    contentsLead:
      '각 주제는 독립적으로 완결됩니다. 보건경제학 강좌처럼 처음부터 끝까지 읽어도 되고, 지금 앞에 놓인 결정에 맞는 주제로 바로 이동해도 됩니다.',
    contentsDescription: '『보건경제학 가이드』 전체 목차.'
  },
  'nl-nl': {
    siteName: 'Gids voor gezondheidseconomie',
    skipToContent: 'Ga naar de hoofdinhoud',
    home: 'Startpagina',
    contents: 'Inhoud',
    glossary: 'Woordenlijst',
    index: 'Register',
    source: 'Bron',
    ledBy: 'Onder leiding van',
    part: 'Deel',
    chapter: 'Onderwerp',
    previous: 'Vorige',
    next: 'Volgende',
    frontMatter: 'Voorwerk',
    reference: 'Referentie',
    onThisPage: 'Op deze pagina',
    pickerTheme: 'Thema',
    pickerLocale: 'Taal',
    pickerLink: 'Links',
    pickerTextSize: 'Tekstgrootte',
    pickerShare: 'Delen',
    pickerSearch: 'De site doorzoeken',
    pickerSearchInput: 'Zoekopdracht',
    pickerSearchSubmit: 'Zoeken',
    copyLabel: 'Link kopiëren',
    copiedLabel: 'Gekopieerd!',
    copyFailedLabel: 'Kopiëren mislukt — kopieer in plaats daarvan de adresbalk',
    readingIn: 'Lezen in',
    switchLanguageHint: 'Wissel van taal met de taalkiezer in de koptekst.',
    contentsLead:
      'Elk onderwerp staat op zichzelf. Lees het van begin tot eind als een cursus gezondheidseconomie, of ga rechtstreeks naar het onderwerp dat past bij de beslissing waarvoor u staat.',
    contentsDescription: 'De volledige inhoudsopgave van de Gids voor gezondheidseconomie.'
  },
  'is-is': {
    siteName: 'Handbók um heilsuhagfræði',
    skipToContent: 'Fara beint í aðalefni',
    home: 'Heim',
    contents: 'Efnisyfirlit',
    glossary: 'Orðalisti',
    index: 'Atriðisorðaskrá',
    source: 'Heimild',
    ledBy: 'Undir forystu',
    part: 'Hluti',
    chapter: 'Viðfangsefni',
    previous: 'Fyrra',
    next: 'Næsta',
    frontMatter: 'Inngangur',
    reference: 'Uppflettiefni',
    onThisPage: 'Á þessari síðu',
    pickerTheme: 'Þema',
    pickerLocale: 'Tungumál',
    pickerLink: 'Tenglar',
    pickerTextSize: 'Textastærð',
    pickerShare: 'Deila',
    pickerSearch: 'Leita á vefnum',
    pickerSearchInput: 'Leitarorð',
    pickerSearchSubmit: 'Leita',
    copyLabel: 'Afrita tengil',
    copiedLabel: 'Afritað!',
    copyFailedLabel: 'Afritun mistókst – afritaðu vistfangið úr veffangastikunni í staðinn',
    readingIn: 'Lestur á',
    switchLanguageHint: 'Skiptu um tungumál með tungumálavalinu í haus síðunnar.',
    contentsLead:
      'Hvert viðfangsefni stendur sjálfstætt. Lestu allt frá upphafi til enda sem námskeið í heilsuhagfræði, eða farðu beint í viðfangsefnið sem á við ákvörðunina sem þú stendur frammi fyrir.',
    contentsDescription: 'Heildarefnisyfirlit Handbókar um heilsuhagfræði.'
  },
  'sv-se': {
    siteName: 'Guide till hälsoekonomi',
    skipToContent: 'Hoppa till huvudinnehållet',
    home: 'Hem',
    contents: 'Innehåll',
    glossary: 'Ordlista',
    index: 'Register',
    source: 'Källa',
    ledBy: 'Ledd av',
    part: 'Del',
    chapter: 'Ämne',
    previous: 'Föregående',
    next: 'Nästa',
    frontMatter: 'Inledande delar',
    reference: 'Referens',
    onThisPage: 'På den här sidan',
    pickerTheme: 'Tema',
    pickerLocale: 'Språk',
    pickerLink: 'Länkar',
    pickerTextSize: 'Textstorlek',
    pickerShare: 'Dela',
    pickerSearch: 'Sök på webbplatsen',
    pickerSearchInput: 'Sökord',
    pickerSearchSubmit: 'Sök',
    copyLabel: 'Kopiera länk',
    copiedLabel: 'Kopierad!',
    copyFailedLabel: 'Kopieringen misslyckades — kopiera adressfältet i stället',
    readingIn: 'Läser på',
    switchLanguageHint: 'Byt språk med väljaren i sidhuvudet.',
    contentsLead:
      'Varje ämne är fristående. Läs rakt igenom för en kurs i hälsoekonomi, eller gå direkt till det ämne som passar det beslut ni står inför.',
    contentsDescription: 'Hela innehållsförteckningen för Guide till hälsoekonomi.'
  },
  'da-001': {
    siteName: 'Guide til sundhedsøkonomi',
    skipToContent: 'Gå til hovedindholdet',
    home: 'Hjem',
    contents: 'Indhold',
    glossary: 'Ordliste',
    index: 'Register',
    source: 'Kilde',
    ledBy: 'Ledet af',
    part: 'Del',
    chapter: 'Emne',
    previous: 'Forrige',
    next: 'Næste',
    frontMatter: 'Indledende dele',
    reference: 'Reference',
    onThisPage: 'På denne side',
    pickerTheme: 'Tema',
    pickerLocale: 'Sprog',
    pickerLink: 'Links',
    pickerTextSize: 'Tekststørrelse',
    pickerShare: 'Del',
    pickerSearch: 'Søg på webstedet',
    pickerSearchInput: 'Søgeord',
    pickerSearchSubmit: 'Søg',
    copyLabel: 'Kopiér link',
    copiedLabel: 'Kopieret!',
    copyFailedLabel: 'Kopieringen mislykkedes — kopiér adressen fra adresselinjen',
    readingIn: 'Læser på',
    switchLanguageHint: 'Skift sprog med sprogvælgeren øverst på siden.',
    contentsLead:
      'Hvert emne står for sig selv. Læs det hele igennem som et kursus i sundhedsøkonomi, eller gå direkte til det emne, der passer til den beslutning, I står over for.',
    contentsDescription: 'Det fulde indhold af Guide til sundhedsøkonomi.'
  },
  'sw-tz': {
    siteName: 'Mwongozo wa Uchumi wa Afya',
    skipToContent: 'Ruka hadi maudhui makuu',
    home: 'Mwanzo',
    contents: 'Yaliyomo',
    glossary: 'Kamusi ya istilahi',
    index: 'Faharasa',
    source: 'Chanzo',
    ledBy: 'Inaongozwa na',
    part: 'Sehemu',
    chapter: 'Mada',
    previous: 'Iliyotangulia',
    next: 'Inayofuata',
    frontMatter: 'Sehemu ya utangulizi',
    reference: 'Marejeleo',
    onThisPage: 'Katika ukurasa huu',
    pickerTheme: 'Mandhari',
    pickerLocale: 'Lugha',
    pickerLink: 'Viungo',
    pickerTextSize: 'Ukubwa wa maandishi',
    pickerShare: 'Shiriki',
    pickerSearch: 'Tafuta kwenye tovuti hii',
    pickerSearchInput: 'Maneno ya kutafuta',
    pickerSearchSubmit: 'Tafuta',
    copyLabel: 'Nakili kiungo',
    copiedLabel: 'Imenakiliwa!',
    copyFailedLabel: 'Kunakili kumeshindwa — nakili anwani kutoka upau wa anwani',
    readingIn: 'Unasoma kwa',
    switchLanguageHint: 'Badilisha lugha kupitia kichagua lugha kilicho juu ya ukurasa.',
    contentsLead:
      'Kila mada inajitosheleza. Isome yote tangu mwanzo hadi mwisho kama kozi ya uchumi wa afya, au nenda moja kwa moja kwenye mada inayolingana na uamuzi ulio mbele yako.',
    contentsDescription: 'Yaliyomo kamili ya Mwongozo wa Uchumi wa Afya.'
  },
  'vi-vn': {
    siteName: 'Hướng dẫn Kinh tế học Sức khỏe',
    skipToContent: 'Chuyển đến nội dung chính',
    home: 'Trang chủ',
    contents: 'Mục lục',
    glossary: 'Bảng thuật ngữ',
    index: 'Chỉ mục',
    source: 'Nguồn',
    ledBy: 'Do dẫn dắt',
    part: 'Phần',
    chapter: 'Chủ đề',
    previous: 'Trước',
    next: 'Tiếp',
    frontMatter: 'Phần mở đầu',
    reference: 'Tham khảo',
    onThisPage: 'Trên trang này',
    pickerTheme: 'Giao diện',
    pickerLocale: 'Ngôn ngữ',
    pickerLink: 'Liên kết',
    pickerTextSize: 'Cỡ chữ',
    pickerShare: 'Chia sẻ',
    pickerSearch: 'Tìm kiếm trên trang này',
    pickerSearchInput: 'Từ khóa tìm kiếm',
    pickerSearchSubmit: 'Tìm kiếm',
    copyLabel: 'Sao chép liên kết',
    copiedLabel: 'Đã sao chép!',
    copyFailedLabel: 'Sao chép không thành công — hãy sao chép địa chỉ từ thanh địa chỉ',
    readingIn: 'Đang đọc bằng',
    switchLanguageHint: 'Đổi ngôn ngữ bằng bộ chọn ở đầu trang.',
    contentsLead:
      'Mỗi chủ đề tự đứng được một mình. Hãy đọc liền một mạch như một khóa học về kinh tế học sức khỏe, hoặc đi thẳng đến chủ đề phù hợp với quyết định đang đặt trước mặt bạn.',
    contentsDescription: 'Mục lục đầy đủ của Hướng dẫn Kinh tế học Sức khỏe.'
  },
  'it-it': {
    siteName: "Guida all'economia sanitaria",
    skipToContent: 'Vai al contenuto principale',
    home: 'Home',
    contents: 'Indice dei contenuti',
    glossary: 'Glossario',
    index: 'Indice analitico',
    source: 'Fonte',
    ledBy: 'Guidato da',
    part: 'Parte',
    chapter: 'Argomento',
    previous: 'Precedente',
    next: 'Successivo',
    frontMatter: 'Parti introduttive',
    reference: 'Riferimento',
    onThisPage: 'In questa pagina',
    pickerTheme: 'Tema',
    pickerLocale: 'Lingua',
    pickerLink: 'Link',
    pickerTextSize: 'Dimensione del testo',
    pickerShare: 'Condividi',
    pickerSearch: 'Cerca nel sito',
    pickerSearchInput: 'Termini di ricerca',
    pickerSearchSubmit: 'Cerca',
    copyLabel: 'Copia il link',
    copiedLabel: 'Copiato!',
    copyFailedLabel: "Copia non riuscita — copia invece l'indirizzo dalla barra degli indirizzi",
    readingIn: 'Lettura in',
    switchLanguageHint: 'Cambia lingua con il selettore nell\'intestazione della pagina.',
    contentsLead:
      "Ogni argomento è autonomo. Leggilo dall'inizio alla fine come un corso di economia sanitaria, oppure vai direttamente all'argomento che riguarda la decisione che hai davanti.",
    contentsDescription: "Indice completo della Guida all'economia sanitaria."
  },
  'th-th': {
    siteName: 'คู่มือเศรษฐศาสตร์สุขภาพ',
    skipToContent: 'ข้ามไปยังเนื้อหาหลัก',
    home: 'หน้าแรก',
    contents: 'สารบัญ',
    glossary: 'อภิธานศัพท์',
    index: 'ดัชนี',
    source: 'ต้นฉบับ',
    ledBy: 'นำโดย',
    part: 'ภาค',
    chapter: 'หัวข้อ',
    previous: 'ก่อนหน้า',
    next: 'ถัดไป',
    frontMatter: 'ส่วนนำ',
    reference: 'อ้างอิง',
    onThisPage: 'ในหน้านี้',
    pickerTheme: 'ธีม',
    pickerLocale: 'ภาษา',
    pickerLink: 'ลิงก์',
    pickerTextSize: 'ขนาดตัวอักษร',
    pickerShare: 'แชร์',
    pickerSearch: 'ค้นหาในเว็บไซต์',
    pickerSearchInput: 'คำค้นหา',
    pickerSearchSubmit: 'ค้นหา',
    copyLabel: 'คัดลอกลิงก์',
    copiedLabel: 'คัดลอกแล้ว!',
    copyFailedLabel: 'คัดลอกไม่สำเร็จ — โปรดคัดลอกที่อยู่จากแถบที่อยู่แทน',
    readingIn: 'กำลังอ่านใน',
    switchLanguageHint: 'เปลี่ยนภาษาได้จากตัวเลือกในส่วนหัวของหน้า',
    contentsLead:
      'แต่ละหัวข้อเป็นเอกเทศ จะอ่านตั้งแต่ต้นจนจบเหมือนหลักสูตรเศรษฐศาสตร์สุขภาพ หรือข้ามไปยังหัวข้อที่เกี่ยวกับการตัดสินใจที่อยู่ตรงหน้าคุณก็ได้',
    contentsDescription: 'สารบัญฉบับเต็มของคู่มือเศรษฐศาสตร์สุขภาพ'
  },
  'tr-tr': {
    siteName: 'Sağlık Ekonomisi Rehberi',
    skipToContent: 'Ana içeriğe geç',
    home: 'Ana sayfa',
    contents: 'İçindekiler',
    glossary: 'Sözlük',
    index: 'Dizin',
    source: 'Kaynak',
    ledBy: 'Sorumlu',
    part: 'Bölüm',
    chapter: 'Konu',
    previous: 'Önceki',
    next: 'Sonraki',
    frontMatter: 'Ön bölümler',
    reference: 'Başvuru',
    onThisPage: 'Bu sayfada',
    pickerTheme: 'Tema',
    pickerLocale: 'Dil',
    pickerLink: 'Bağlantı',
    pickerTextSize: 'Yazı boyutu',
    pickerShare: 'Paylaş',
    pickerSearch: 'Sitede ara',
    pickerSearchInput: 'Arama terimleri',
    pickerSearchSubmit: 'Ara',
    copyLabel: 'Bağlantıyı kopyala',
    copiedLabel: 'Kopyalandı!',
    copyFailedLabel: 'Kopyalanamadı — bunun yerine adresi adres çubuğundan kopyalayın',
    readingIn: 'Okunan dil:',
    switchLanguageHint: 'Sayfa başlığındaki seçiciyle dili değiştirebilirsiniz.',
    contentsLead:
      'Her konu kendi içinde bütündür. Bir sağlık ekonomisi dersi gibi baştan sona okuyabilir ya da önünüzdeki karara ilişkin konuya doğrudan geçebilirsiniz.',
    contentsDescription: 'Sağlık Ekonomisi Rehberi’nin tam içindekiler listesi.'
  },
  'ja-jp': {
    siteName: '健康経済学ガイド',
    skipToContent: 'メインコンテンツへスキップ',
    home: 'ホーム',
    contents: '目次',
    glossary: '用語集',
    index: '索引',
    source: 'ソース',
    ledBy: 'リード：',
    part: '部',
    chapter: 'トピック',
    previous: '前へ',
    next: '次へ',
    frontMatter: '前付',
    reference: '参考資料',
    onThisPage: 'このページの内容',
    pickerTheme: 'テーマ',
    pickerLocale: '言語',
    pickerLink: "リンク",
    pickerTextSize: '文字サイズ',
    pickerShare: '共有',
    pickerSearch: 'このサイトを検索',
    pickerSearchInput: '検索語',
    pickerSearchSubmit: '検索',
    copyLabel: 'リンクをコピー',
    copiedLabel: 'コピーしました！',
    copyFailedLabel: 'コピーに失敗しました——アドレスバーからコピーしてください',
    readingIn: '閲覧中の言語',
    switchLanguageHint: 'ヘッダーの言語選択から切り替えてください。',
    contentsLead:
      '各トピックは独立して完結しています。健康経済学の講座として通読することも、目の前の決定に合ったトピックに直接進むこともできます。',
    contentsDescription: '『健康経済学ガイド』の完全な目次。'
  },
  'id-001': {
    siteName: 'Panduan Ekonomi Kesehatan',
    skipToContent: 'Lompat ke konten utama',
    home: 'Beranda',
    contents: 'Daftar isi',
    glossary: 'Glosarium',
    index: 'Indeks',
    source: 'Sumber',
    ledBy: 'Dipimpin oleh',
    part: 'Bagian',
    chapter: 'Topik',
    previous: 'Sebelumnya',
    next: 'Berikutnya',
    frontMatter: 'Bagian pembuka',
    reference: 'Referensi',
    onThisPage: 'Di halaman ini',
    pickerTheme: 'Tema',
    pickerLocale: 'Bahasa',
    pickerLink: "Tautan",
    pickerTextSize: 'Ukuran teks',
    pickerShare: 'Bagikan',
    pickerSearch: 'Cari di situs ini',
    pickerSearchInput: 'Kata pencarian',
    pickerSearchSubmit: 'Cari',
    copyLabel: 'Salin tautan',
    copiedLabel: 'Tersalin!',
    copyFailedLabel: 'Gagal menyalin — salin bilah alamat sebagai gantinya',
    readingIn: 'Membaca dalam',
    switchLanguageHint: 'Ganti bahasa dari pemilih di header.',
    contentsLead:
      'Setiap topik berdiri sendiri. Baca dari awal hingga akhir sebagai kursus ekonomi kesehatan, atau langsung menuju topik yang sesuai dengan keputusan yang sedang Anda hadapi.',
    contentsDescription: 'Daftar isi lengkap Panduan Ekonomi Kesehatan.'
  },
  'ar-001': {
    siteName: 'دليل اقتصاديات الصحة',
    skipToContent: 'الانتقال إلى المحتوى الرئيسي',
    home: 'الرئيسية',
    contents: 'المحتويات',
    glossary: 'قائمة المصطلحات',
    index: 'الفهرس',
    source: 'المصدر',
    ledBy: 'بقيادة',
    part: 'الجزء',
    chapter: 'الموضوع',
    previous: 'السابق',
    next: 'التالي',
    frontMatter: 'المقدمات',
    reference: 'مرجع',
    onThisPage: 'في هذه الصفحة',
    pickerTheme: 'المظهر',
    pickerLocale: 'اللغة',
    pickerLink: "روابط",
    pickerTextSize: 'حجم النص',
    pickerShare: 'مشاركة',
    pickerSearch: 'البحث في هذا الموقع',
    pickerSearchInput: 'عبارات البحث',
    pickerSearchSubmit: 'بحث',
    copyLabel: 'نسخ الرابط',
    copiedLabel: 'تم النسخ!',
    copyFailedLabel: 'فشل النسخ — انسخ من شريط العنوان بدلاً من ذلك',
    readingIn: 'تقرأ الآن باللغة',
    switchLanguageHint: 'غيّر اللغة من محدد اللغة في الرأس.',
    contentsLead:
      'كل موضوع قائم بذاته. اقرأه من البداية إلى النهاية كدورة في اقتصاديات الصحة، أو انتقل مباشرة إلى الموضوع الذي يطابق القرار الماثل أمامك.',
    contentsDescription: 'فهرس المحتويات الكامل لدليل اقتصاديات الصحة.'
  },
  'ur-001': {
    siteName: 'صحت کی معاشیات کی رہنما کتاب',
    skipToContent: 'مرکزی مواد پر جائیں',
    home: 'ہوم',
    contents: 'فہرست',
    glossary: 'لغت',
    index: 'اشاریہ',
    source: 'ماخذ',
    ledBy: 'قیادت:',
    part: 'حصہ',
    chapter: 'موضوع',
    previous: 'پچھلا',
    next: 'اگلا',
    frontMatter: 'ابتدائی مواد',
    reference: 'حوالہ',
    onThisPage: 'اس صفحے پر',
    pickerTheme: 'تھیم',
    pickerLocale: 'زبان',
    pickerLink: "روابط",
    pickerTextSize: 'تحریر کا حجم',
    pickerShare: 'شیئر کریں',
    pickerSearch: 'اس سائٹ میں تلاش کریں',
    pickerSearchInput: 'تلاش کے الفاظ',
    pickerSearchSubmit: 'تلاش',
    copyLabel: 'لنک کاپی کریں',
    copiedLabel: 'کاپی ہو گیا!',
    copyFailedLabel: 'کاپی ناکام — بجائے اس کے ایڈریس بار کاپی کریں',
    readingIn: 'جس زبان میں پڑھ رہے ہیں',
    switchLanguageHint: 'ہیڈر پکر سے زبان تبدیل کریں۔',
    contentsLead:
      'ہر موضوع اپنی جگہ مکمل ہے۔ صحت کی معاشیات کے ایک کورس کے طور پر شروع سے آخر تک پڑھیں، یا براہ راست اُس موضوع پر جائیں جو آپ کے سامنے موجود فیصلے سے مطابقت رکھتا ہے۔',
    contentsDescription: 'صحت کی معاشیات کی رہنما کتاب کی مکمل فہرست۔'
  },
  'bg-001': {
    siteName: 'Наръчник по здравна икономика',
    skipToContent: 'Към основното съдържание',
    home: 'Начало',
    contents: 'Съдържание',
    glossary: 'Речник',
    index: 'Показалец',
    source: 'Изходен код',
    ledBy: 'Под ръководството на',
    part: 'Част',
    chapter: 'Тема',
    previous: 'Предишна',
    next: 'Следваща',
    frontMatter: 'Уводни материали',
    reference: 'Справочни материали',
    onThisPage: 'На тази страница',
    pickerTheme: 'Тема на оформлението',
    pickerLocale: 'Език',
    pickerLink: 'Връзки',
    pickerTextSize: 'Размер на текста',
    pickerShare: 'Споделяне',
    pickerSearch: 'Търсене в сайта',
    pickerSearchInput: 'Думи за търсене',
    pickerSearchSubmit: 'Търсене',
    copyLabel: 'Копиране на връзката',
    copiedLabel: 'Копирано!',
    copyFailedLabel: 'Копирането не успя — копирайте адреса от адресната лента',
    readingIn: 'Четете на',
    switchLanguageHint: 'Сменете езика от менюто в горната лента.',
    contentsLead: 'Всяка тема е самостоятелна. Четете поред като курс по здравна икономика или отидете направо към темата, която отговаря на решението пред вас.',
    contentsDescription: 'Пълното съдържание на Наръчника по здравна икономика.'
  },
  'bho-in': {
    siteName: 'स्वास्थ्य अर्थशास्त्र गाइड',
    skipToContent: 'मुख्य सामग्री पर जाईं',
    home: 'होम',
    contents: 'विषय-सूची',
    glossary: 'शब्दावली',
    index: 'अनुक्रमणिका',
    source: 'स्रोत',
    ledBy: 'अगुवाई:',
    part: 'भाग',
    chapter: 'विषय',
    previous: 'पिछिला',
    next: 'अगिला',
    frontMatter: 'शुरुआती सामग्री',
    reference: 'संदर्भ',
    onThisPage: 'एह पन्ना पर',
    pickerTheme: 'थीम',
    pickerLocale: 'भाषा',
    pickerLink: 'लिंक',
    pickerTextSize: 'अक्षर के आकार',
    pickerShare: 'साझा करीं',
    pickerSearch: 'एह साइट में खोजीं',
    pickerSearchInput: 'खोज शब्द',
    pickerSearchSubmit: 'खोजीं',
    copyLabel: 'लिंक कॉपी करीं',
    copiedLabel: 'कॉपी हो गइल!',
    copyFailedLabel: 'कॉपी ना भइल — एकरा बदले पता पट्टी से कॉपी करीं',
    readingIn: 'रउआ एह भाषा में पढ़त बानी',
    switchLanguageHint: 'ऊपर के पट्टी से भाषा बदलीं।',
    contentsLead: 'हर विषय अपने आप में पूरा बा। स्वास्थ्य अर्थशास्त्र के पाठ्यक्रम खातिर क्रम से पढ़ीं, भा सीधे ओह विषय पर जाईं जवन रउआ सामने के फैसला से मिलत होखे।',
    contentsDescription: 'स्वास्थ्य अर्थशास्त्र गाइड के पूरा विषय-सूची।'
  },
  'cs-001': {
    siteName: 'Průvodce ekonomikou zdraví',
    skipToContent: 'Přejít k hlavnímu obsahu',
    home: 'Domů',
    contents: 'Obsah',
    glossary: 'Slovník pojmů',
    index: 'Rejstřík',
    source: 'Zdrojový kód',
    ledBy: 'Vede:',
    part: 'Část',
    chapter: 'Téma',
    previous: 'Předchozí',
    next: 'Další',
    frontMatter: 'Úvodní část',
    reference: 'Referenční část',
    onThisPage: 'Na této stránce',
    pickerTheme: 'Vzhled',
    pickerLocale: 'Jazyk',
    pickerLink: 'Odkaz',
    pickerTextSize: 'Velikost písma',
    pickerShare: 'Sdílet',
    pickerSearch: 'Hledat na tomto webu',
    pickerSearchInput: 'Hledaný výraz',
    pickerSearchSubmit: 'Hledat',
    copyLabel: 'Kopírovat odkaz',
    copiedLabel: 'Zkopírováno!',
    copyFailedLabel: 'Kopírování se nezdařilo — zkopírujte adresu z adresního řádku',
    readingIn: 'Čtete v jazyce',
    switchLanguageHint: 'Jazyk změníte v horní liště.',
    contentsLead: 'Každé téma stojí samostatně. Čtěte je popořadě jako kurz ekonomiky zdraví, nebo přejděte rovnou na téma, které odpovídá rozhodnutí, jež máte před sebou.',
    contentsDescription: 'Úplný obsah Průvodce ekonomikou zdraví.'
  },
  'el-001': {
    siteName: 'Οδηγός οικονομικών της υγείας',
    skipToContent: 'Μετάβαση στο κύριο περιεχόμενο',
    home: 'Αρχική',
    contents: 'Περιεχόμενα',
    glossary: 'Γλωσσάριο',
    index: 'Ευρετήριο',
    source: 'Πηγαίος κώδικας',
    ledBy: 'Με επικεφαλής:',
    part: 'Μέρος',
    chapter: 'Θέμα',
    previous: 'Προηγούμενο',
    next: 'Επόμενο',
    frontMatter: 'Εισαγωγικό υλικό',
    reference: 'Υλικό αναφοράς',
    onThisPage: 'Σε αυτή τη σελίδα',
    pickerTheme: 'Θέμα εμφάνισης',
    pickerLocale: 'Γλώσσα',
    pickerLink: 'Σύνδεσμος',
    pickerTextSize: 'Μέγεθος κειμένου',
    pickerShare: 'Κοινοποίηση',
    pickerSearch: 'Αναζήτηση σε αυτόν τον ιστότοπο',
    pickerSearchInput: 'Όρος αναζήτησης',
    pickerSearchSubmit: 'Αναζήτηση',
    copyLabel: 'Αντιγραφή συνδέσμου',
    copiedLabel: 'Αντιγράφηκε!',
    copyFailedLabel: 'Η αντιγραφή απέτυχε — αντιγράψτε τη διεύθυνση από τη γραμμή διευθύνσεων',
    readingIn: 'Διαβάζετε στα',
    switchLanguageHint: 'Αλλάξτε γλώσσα από την επάνω γραμμή.',
    contentsLead: 'Κάθε θέμα στέκει αυτόνομα. Διαβάστε τα με τη σειρά ως μάθημα οικονομικών της υγείας ή πηγαίνετε κατευθείαν στο θέμα που ταιριάζει με την απόφαση που έχετε μπροστά σας.',
    contentsDescription: 'Τα πλήρη περιεχόμενα του Οδηγού οικονομικών της υγείας.'
  },
  'et-ee': {
    siteName: 'Terviseökonoomika juhend',
    skipToContent: 'Liigu põhisisu juurde',
    home: 'Avaleht',
    contents: 'Sisukord',
    glossary: 'Sõnastik',
    index: 'Register',
    source: 'Lähtekood',
    ledBy: 'Juht:',
    part: 'Osa',
    chapter: 'Teema',
    previous: 'Eelmine',
    next: 'Järgmine',
    frontMatter: 'Sissejuhatav osa',
    reference: 'Teatmeosa',
    onThisPage: 'Sellel lehel',
    pickerTheme: 'Kujundus',
    pickerLocale: 'Keel',
    pickerLink: 'Link',
    pickerTextSize: 'Teksti suurus',
    pickerShare: 'Jaga',
    pickerSearch: 'Otsi sellelt saidilt',
    pickerSearchInput: 'Otsingusõna',
    pickerSearchSubmit: 'Otsi',
    copyLabel: 'Kopeeri link',
    copiedLabel: 'Kopeeritud!',
    copyFailedLabel: 'Kopeerimine ebaõnnestus — kopeerige aadress aadressiribalt',
    readingIn: 'Loete keeles',
    switchLanguageHint: 'Keelt saate vahetada ülemisel ribal.',
    contentsLead: 'Iga teema on iseseisev. Lugege neid järjest terviseökonoomika kursusena või minge otse teema juurde, mis vastab teie ees seisvale otsusele.',
    contentsDescription: 'Terviseökonoomika juhendi täielik sisukord.'
  },
  'fa-001': {
    siteName: 'راهنمای اقتصاد سلامت',
    skipToContent: 'رفتن به محتوای اصلی',
    home: 'خانه',
    contents: 'فهرست مطالب',
    glossary: 'واژه‌نامه',
    index: 'نمایه',
    source: 'کد منبع',
    ledBy: 'به رهبری',
    part: 'بخش',
    chapter: 'موضوع',
    previous: 'قبلی',
    next: 'بعدی',
    frontMatter: 'صفحات آغازین',
    reference: 'مرجع',
    onThisPage: 'در این صفحه',
    pickerTheme: 'پوسته',
    pickerLocale: 'زبان',
    pickerLink: 'پیوند',
    pickerTextSize: 'اندازه متن',
    pickerShare: 'هم‌رسانی',
    pickerSearch: 'جست‌وجو در این وبگاه',
    pickerSearchInput: 'عبارت جست‌وجو',
    pickerSearchSubmit: 'جست‌وجو',
    copyLabel: 'رونوشت پیوند',
    copiedLabel: 'رونوشت شد!',
    copyFailedLabel: 'رونوشت ناموفق بود — نشانی را از نوار نشانی رونوشت کنید',
    readingIn: 'در حال خواندن به',
    switchLanguageHint: 'زبان را از نوار بالا تغییر دهید.',
    contentsLead: 'هر موضوع مستقل است. آن‌ها را به ترتیب چون دوره‌ای در اقتصاد سلامت بخوانید یا مستقیم به موضوعی بروید که با تصمیم پیش رویتان همخوان است.',
    contentsDescription: 'فهرست کامل مطالب راهنمای اقتصاد سلامت.'
  },
  'fi-001': {
    siteName: 'Terveystaloustieteen opas',
    skipToContent: 'Siirry pääsisältöön',
    home: 'Etusivu',
    contents: 'Sisällys',
    glossary: 'Sanasto',
    index: 'Hakemisto',
    source: 'Lähdekoodi',
    ledBy: 'Vetäjä:',
    part: 'Osa',
    chapter: 'Aihe',
    previous: 'Edellinen',
    next: 'Seuraava',
    frontMatter: 'Alkusivut',
    reference: 'Viiteosa',
    onThisPage: 'Tällä sivulla',
    pickerTheme: 'Teema',
    pickerLocale: 'Kieli',
    pickerLink: 'Linkki',
    pickerTextSize: 'Tekstin koko',
    pickerShare: 'Jaa',
    pickerSearch: 'Hae tältä sivustolta',
    pickerSearchInput: 'Hakusana',
    pickerSearchSubmit: 'Hae',
    copyLabel: 'Kopioi linkki',
    copiedLabel: 'Kopioitu!',
    copyFailedLabel: 'Kopiointi epäonnistui — kopioi osoite osoitekentästä',
    readingIn: 'Luet kielellä',
    switchLanguageHint: 'Vaihda kieltä yläpalkista.',
    contentsLead: 'Jokainen aihe on itsenäinen. Lue ne järjestyksessä terveystaloustieteen kurssina tai siirry suoraan aiheeseen, joka vastaa edessäsi olevaa päätöstä.',
    contentsDescription: 'Terveystaloustieteen oppaan täydellinen sisällysluettelo.'
  },
  'ga-001': {
    siteName: 'Treoir Eacnamaíochta Sláinte',
    skipToContent: 'Léim chuig an bpríomhábhar',
    home: 'Baile',
    contents: 'Clár ábhair',
    glossary: 'Gluais',
    index: 'Innéacs',
    source: 'Foinse',
    ledBy: 'Ceannaire:',
    part: 'Cuid',
    chapter: 'Topaic',
    previous: 'Roimhe seo',
    next: 'Ar aghaidh',
    frontMatter: 'Réamhábhar',
    reference: 'Tagairt',
    onThisPage: 'Ar an leathanach seo',
    pickerTheme: 'Téama',
    pickerLocale: 'Teanga',
    pickerLink: 'Nasc',
    pickerTextSize: 'Méid an téacs',
    pickerShare: 'Comhroinn',
    pickerSearch: 'Cuardaigh an suíomh seo',
    pickerSearchInput: 'Téarma cuardaigh',
    pickerSearchSubmit: 'Cuardaigh',
    copyLabel: 'Cóipeáil an nasc',
    copiedLabel: 'Cóipeáilte!',
    copyFailedLabel: 'Theip ar an gcóipeáil — cóipeáil an seoladh ón mbarra seoltaí',
    readingIn: 'Á léamh i',
    switchLanguageHint: 'Athraigh an teanga ón mbarra uachtair.',
    contentsLead: 'Tá gach topaic neamhspleách. Léigh i ndiaidh a chéile iad mar chúrsa san eacnamaíocht sláinte, nó téigh díreach chuig an topaic a oireann don chinneadh atá romhat.',
    contentsDescription: 'Clár ábhair iomlán na Treorach Eacnamaíochta Sláinte.'
  },
  'gu-001': {
    siteName: 'આરોગ્ય અર્થશાસ્ત્ર માર્ગદર્શિકા',
    skipToContent: 'મુખ્ય સામગ્રી પર જાઓ',
    home: 'હોમ',
    contents: 'અનુક્રમણિકા',
    glossary: 'શબ્દાવલિ',
    index: 'સૂચિ',
    source: 'સ્રોત',
    ledBy: 'નેતૃત્વ:',
    part: 'ભાગ',
    chapter: 'વિષય',
    previous: 'પાછલું',
    next: 'આગળ',
    frontMatter: 'પ્રારંભિક સામગ્રી',
    reference: 'સંદર્ભ',
    onThisPage: 'આ પૃષ્ઠ પર',
    pickerTheme: 'થીમ',
    pickerLocale: 'ભાષા',
    pickerLink: 'લિંક',
    pickerTextSize: 'અક્ષરનું કદ',
    pickerShare: 'શેર કરો',
    pickerSearch: 'આ સાઇટમાં શોધો',
    pickerSearchInput: 'શોધ શબ્દ',
    pickerSearchSubmit: 'શોધો',
    copyLabel: 'લિંક કૉપિ કરો',
    copiedLabel: 'કૉપિ થયું!',
    copyFailedLabel: 'કૉપિ નિષ્ફળ — સરનામું બ્રાઉઝરના સરનામા બારમાંથી કૉપિ કરો',
    readingIn: 'વાંચન ભાષા:',
    switchLanguageHint: 'ઉપરના બારમાંથી ભાષા બદલો.',
    contentsLead: 'દરેક વિષય સ્વતંત્ર છે. તેમને આરોગ્ય અર્થશાસ્ત્રના અભ્યાસક્રમ તરીકે ક્રમમાં વાંચો, અથવા સીધા તમારા નિર્ણયને અનુરૂપ વિષય પર જાઓ.',
    contentsDescription: 'આરોગ્ય અર્થશાસ્ત્ર માર્ગદર્શિકાની સંપૂર્ણ અનુક્રમણિકા.'
  },
  'ha-001': {
    siteName: 'Jagorar Tattalin Arzikin Lafiya',
    skipToContent: 'Tsallake zuwa abun ciki',
    home: 'Gida',
    contents: 'Abubuwan ciki',
    glossary: 'Ƙamus',
    index: 'Fihirisa',
    source: 'Tushe',
    ledBy: 'Jagoranci daga',
    part: 'Sashe',
    chapter: 'Batu',
    previous: 'Na baya',
    next: 'Na gaba',
    frontMatter: 'Gabatarwa',
    reference: 'Nassoshi',
    onThisPage: 'A wannan shafi',
    pickerTheme: 'Jigo',
    pickerLocale: 'Harshe',
    pickerLink: 'Hanyoyin haɗi',
    pickerTextSize: 'Girman rubutu',
    pickerShare: 'Raba',
    pickerSearch: 'Bincika',
    pickerSearchInput: 'Bincika a wannan jagora',
    pickerSearchSubmit: 'Bincika',
    copyLabel: 'Kwafa',
    copiedLabel: 'An kwafa',
    copyFailedLabel: 'Kwafa ya gaza',
    readingIn: 'Ana karatu cikin',
    switchLanguageHint: 'Canja harshe daga mai zaɓi a saman shafi.',
    contentsLead: 'Kowane batu yana tsaye da kansa. Karanta su cikin tsari a matsayin kwas na tattalin arzikin lafiya, ko ku tafi kai tsaye zuwa batun da ya dace da shawararku.',
    contentsDescription: 'Cikakken jerin abubuwan ciki na Jagorar Tattalin Arzikin Lafiya.'
  },
  'hr-001': {
    siteName: 'Vodič kroz zdravstvenu ekonomiku',
    skipToContent: 'Preskoči na sadržaj',
    home: 'Početna',
    contents: 'Sadržaj',
    glossary: 'Pojmovnik',
    index: 'Kazalo',
    source: 'Izvor',
    ledBy: 'Vodi',
    part: 'Dio',
    chapter: 'Tema',
    previous: 'Prethodno',
    next: 'Sljedeće',
    frontMatter: 'Uvod',
    reference: 'Literatura',
    onThisPage: 'Na ovoj stranici',
    pickerTheme: 'Tema izgleda',
    pickerLocale: 'Jezik',
    pickerLink: 'Poveznice',
    pickerTextSize: 'Veličina teksta',
    pickerShare: 'Podijeli',
    pickerSearch: 'Traži',
    pickerSearchInput: 'Pretraži ovaj vodič',
    pickerSearchSubmit: 'Traži',
    copyLabel: 'Kopiraj',
    copiedLabel: 'Kopirano',
    copyFailedLabel: 'Kopiranje nije uspjelo',
    readingIn: 'Čitate na jeziku:',
    switchLanguageHint: 'Promijenite jezik putem izbornika u zaglavlju.',
    contentsLead: '(Svaka tema stoji samostalno; čitajte redom kao tečaj zdravstvene ekonomike ili skočite na temu koja odgovara vašoj odluci.)',
    contentsDescription: 'Cjelovit sadržaj Vodiča kroz zdravstvenu ekonomiku.'
  },
  'hu-001': {
    siteName: 'Egészség-gazdaságtani útmutató',
    skipToContent: 'Ugrás a tartalomhoz',
    home: 'Főoldal',
    contents: 'Tartalomjegyzék',
    glossary: 'Szószedet',
    index: 'Tárgymutató',
    source: 'Forrás',
    ledBy: 'Vezeti',
    part: 'Rész',
    chapter: 'Téma',
    previous: 'Előző',
    next: 'Következő',
    frontMatter: 'Előszó',
    reference: 'Irodalom',
    onThisPage: 'Ezen az oldalon',
    pickerTheme: 'Megjelenés',
    pickerLocale: 'Nyelv',
    pickerLink: 'Hivatkozások',
    pickerTextSize: 'Szövegméret',
    pickerShare: 'Megosztás',
    pickerSearch: 'Keresés',
    pickerSearchInput: 'Keresés az útmutatóban',
    pickerSearchSubmit: 'Keresés',
    copyLabel: 'Másolás',
    copiedLabel: 'Másolva',
    copyFailedLabel: 'A másolás nem sikerült',
    readingIn: 'Olvasási nyelv:',
    switchLanguageHint: 'A nyelvet a fejléc nyelvválasztójában válthatja.',
    contentsLead: '(Minden téma önállóan megáll; olvassa sorrendben egészség-gazdaságtani kurzusként, vagy ugorjon a döntésének megfelelő témára.)',
    contentsDescription: 'Az Egészség-gazdaságtani útmutató teljes tartalomjegyzéke.'
  },
  'jv-001': {
    siteName: 'Pandhuan Ekonomi Kesehatan',
    skipToContent: 'Mlumpat menyang isi',
    home: 'Ngarep',
    contents: 'Dhaptar isi',
    glossary: 'Glosarium',
    index: 'Indeks',
    source: 'Sumber',
    ledBy: 'Dipimpin dening',
    part: 'Bagean',
    chapter: 'Topik',
    previous: 'Sadurunge',
    next: 'Sabanjure',
    frontMatter: 'Pambuka',
    reference: 'Rujukan',
    onThisPage: 'Ing kaca iki',
    pickerTheme: 'Tampilan',
    pickerLocale: 'Basa',
    pickerLink: 'Pranala',
    pickerTextSize: 'Ukuran teks',
    pickerShare: 'Nuduhake',
    pickerSearch: 'Telusuran',
    pickerSearchInput: 'Telusuri ing pandhuan',
    pickerSearchSubmit: 'Telusuri',
    copyLabel: 'Salin',
    copiedLabel: 'Wis disalin',
    copyFailedLabel: 'Nyalin gagal',
    readingIn: 'Maca ing',
    switchLanguageHint: 'Ganti basa saka pamilih basa ing header.',
    contentsLead: '(Saben topik bisa diwaca dhewekan; waca urut kaya kursus ekonomi kesehatan, utawa mlumpata menyang topik sing cocog karo keputusan sampeyan.)',
    contentsDescription: 'Dhaptar isi lengkap Pandhuan Ekonomi Kesehatan.'
  },
  'kn-001': {
    siteName: 'ಆರೋಗ್ಯ ಅರ್ಥಶಾಸ್ತ್ರ ಮಾರ್ಗದರ್ಶಿ',
    skipToContent: 'ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹೋಗಿ',
    home: 'ಮುಖಪುಟ',
    contents: 'ವಿಷಯಸೂಚಿ',
    glossary: 'ಪದಕೋಶ',
    index: 'ಸೂಚ್ಯಂಕ',
    source: 'ಮೂಲ',
    ledBy: 'ನೇತೃತ್ವ:',
    part: 'ಭಾಗ',
    chapter: 'ವಿಷಯ',
    previous: 'ಹಿಂದಿನದು',
    next: 'ಮುಂದಿನದು',
    frontMatter: 'ಮುನ್ನುಡಿ',
    reference: 'ಉಲ್ಲೇಖಗಳು',
    onThisPage: 'ಈ ಪುಟದಲ್ಲಿ',
    pickerTheme: 'ಥೀಮ್',
    pickerLocale: 'ಭಾಷೆ',
    pickerLink: 'ಲಿಂಕ್‌ಗಳು',
    pickerTextSize: 'ಅಕ್ಷರ ಗಾತ್ರ',
    pickerShare: 'ಹಂಚಿಕೊಳ್ಳಿ',
    pickerSearch: 'ಈ ಸೈಟ್‌ನಲ್ಲಿ ಹುಡುಕಿ',
    pickerSearchInput: 'ಹುಡುಕಾಟ ಪದ',
    pickerSearchSubmit: 'ಹುಡುಕಿ',
    copyLabel: 'ಲಿಂಕ್ ನಕಲಿಸಿ',
    copiedLabel: 'ನಕಲಿಸಲಾಗಿದೆ!',
    copyFailedLabel: 'ನಕಲು ವಿಫಲವಾಗಿದೆ — ವಿಳಾಸವನ್ನು ಬ್ರೌಸರ್‌ನ ವಿಳಾಸ ಪಟ್ಟಿಯಿಂದ ನಕಲಿಸಿ',
    readingIn: 'ಓದುವ ಭಾಷೆ:',
    switchLanguageHint: 'ಮೇಲಿನ ಪಟ್ಟಿಯಿಂದ ಭಾಷೆ ಬದಲಿಸಿ.',
    contentsLead: 'ಪ್ರತಿ ವಿಷಯವೂ ಸ್ವತಂತ್ರ. ಅವುಗಳನ್ನು ಆರೋಗ್ಯ ಅರ್ಥಶಾಸ್ತ್ರದ ಪಠ್ಯಕ್ರಮವಾಗಿ ಕ್ರಮವಾಗಿ ಓದಿ, ಅಥವಾ ನಿಮ್ಮ ನಿರ್ಧಾರಕ್ಕೆ ಹೊಂದುವ ವಿಷಯಕ್ಕೆ ನೇರವಾಗಿ ಹೋಗಿ.',
    contentsDescription: 'ಆರೋಗ್ಯ ಅರ್ಥಶಾಸ್ತ್ರ ಮಾರ್ಗದರ್ಶಿಯ ಸಂಪೂರ್ಣ ವಿಷಯಸೂಚಿ.'
  }
};

// `de-001` is a copy of `de-de`: same German chrome.
OVERRIDES['de-001'] = OVERRIDES['de-de'];
// Regional and worldwide variants of the same language share their sibling's chrome.
OVERRIDES['cy-gb'] = OVERRIDES['cy-001'];
OVERRIDES['hi-in'] = OVERRIDES['hi-001'];
OVERRIDES['it-001'] = OVERRIDES['it-it'];
OVERRIDES['th-001'] = OVERRIDES['th-th'];
OVERRIDES['tr-001'] = OVERRIDES['tr-tr'];
OVERRIDES['ja-001'] = OVERRIDES['ja-jp'];
OVERRIDES['is-001'] = OVERRIDES['is-is'];
OVERRIDES['ko-001'] = OVERRIDES['ko-kr'];
OVERRIDES['nl-001'] = OVERRIDES['nl-nl'];
OVERRIDES['sv-001'] = OVERRIDES['sv-se'];
OVERRIDES['sw-001'] = OVERRIDES['sw-tz'];
OVERRIDES['vi-001'] = OVERRIDES['vi-vn'];
OVERRIDES['zh-001'] = OVERRIDES['zh-cn'];
OVERRIDES['id-id'] = OVERRIDES['id-001'];
OVERRIDES['es-mx'] = OVERRIDES['es-001'];
OVERRIDES['es-es'] = OVERRIDES['es-001'];
OVERRIDES['ar-eg'] = OVERRIDES['ar-001'];
OVERRIDES['ar-dz'] = OVERRIDES['ar-001'];
OVERRIDES['bn-bd'] = OVERRIDES['bn-001'];
OVERRIDES['bn-in'] = OVERRIDES['bn-001'];
OVERRIDES['id-my'] = OVERRIDES['id-001'];
OVERRIDES['ru-ru'] = OVERRIDES['ru-001'];
OVERRIDES['ru-by'] = OVERRIDES['ru-001'];
OVERRIDES['fr-ca'] = OVERRIDES['fr-001'];
OVERRIDES['fr-fr'] = OVERRIDES['fr-001'];
OVERRIDES['pt-br'] = OVERRIDES['pt-001'];
OVERRIDES['pt-pt'] = OVERRIDES['pt-001'];
OVERRIDES['zh-th'] = OVERRIDES['zh-cn'];
OVERRIDES['hi-np'] = OVERRIDES['hi-in'];
OVERRIDES['cy-ar'] = OVERRIDES['cy-gb'];
OVERRIDES['de-at'] = OVERRIDES['de-de'];
OVERRIDES['kn-in'] = OVERRIDES['kn-001'];
OVERRIDES['hu-hu'] = OVERRIDES['hu-001'];
OVERRIDES['hr-hr'] = OVERRIDES['hr-001'];
OVERRIDES['ha-ng'] = OVERRIDES['ha-001'];
OVERRIDES['gu-in'] = OVERRIDES['gu-001'];
OVERRIDES['ga-ie'] = OVERRIDES['ga-001'];
OVERRIDES['fi-fi'] = OVERRIDES['fi-001'];
OVERRIDES['fa-ir'] = OVERRIDES['fa-001'];
OVERRIDES['et-001'] = OVERRIDES['et-ee'];
OVERRIDES['el-cy'] = OVERRIDES['el-001'];
OVERRIDES['el-gr'] = OVERRIDES['el-001'];
OVERRIDES['cs-cz'] = OVERRIDES['cs-001'];
OVERRIDES['bho-001'] = OVERRIDES['bho-in'];
OVERRIDES['bg-bg'] = OVERRIDES['bg-001'];
OVERRIDES['ur-pk'] = OVERRIDES['ur-001'];
OVERRIDES['fr-be'] = OVERRIDES['fr-001'];
OVERRIDES['da-dk'] = OVERRIDES['da-001'];

export function ui(locale: string): Ui {
  return { ...EN, ...(OVERRIDES[canonicalLocale(locale)] ?? {}) };
}

export const DEFAULT_UI: Ui = EN;

// Part titles, matching $lib/book.ts's PARTS (English; canonical).
const EN_PART_TITLES: Record<number, string> = {
  1: 'Foundations',
  2: 'Evaluation and Evidence',
  3: 'Systems, Policy and Priorities',
  4: 'Global and Societal Issues',
  5: 'Digital, Software, and Technology'
};

const PART_TITLE_OVERRIDES: Record<string, Record<number, string>> = {
  'cy-001': {
    1: 'Sylfeini',
    2: 'Gwerthuso a Thystiolaeth',
    3: 'Systemau, Polisi a Blaenoriaethau',
    4: 'Materion Byd-eang a Chymdeithasol',
    5: 'Digidol, Meddalwedd, a Thechnoleg'
  },
  'hi-001': {
    1: 'आधारभूत सिद्धांत',
    2: 'मूल्यांकन और साक्ष्य',
    3: 'प्रणालियाँ, नीति और प्राथमिकताएँ',
    4: 'वैश्विक और सामाजिक मुद्दे',
    5: 'डिजिटल, सॉफ़्टवेयर और प्रौद्योगिकी'
  },
  'zh-cn': {
    1: '基础',
    2: '评估与证据',
    3: '体系、政策与优先事项',
    4: '全球与社会问题',
    5: '数字化、软件与技术'
  },
  'de-de': {
    1: 'Grundlagen',
    2: 'Evaluation und Evidenz',
    3: 'Systeme, Politik und Prioritäten',
    4: 'Globale und gesellschaftliche Themen',
    5: 'Digitales, Software, und Technologie'
  },
  'es-001': {
    1: 'Fundamentos',
    2: 'Evaluación y Evidencia',
    3: 'Sistemas, Política y Prioridades',
    4: 'Cuestiones Globales y Sociales',
    5: 'Digital, Software y Tecnología'
  },
  'fr-001': {
    1: 'Fondements',
    2: 'Évaluation et données probantes',
    3: 'Systèmes, politiques et priorités',
    4: 'Enjeux mondiaux et sociétaux',
    5: 'Numérique, logiciel et technologie'
  },
  'pt-001': {
    1: 'Fundamentos',
    2: 'Avaliação e Evidências',
    3: 'Sistemas, Políticas e Prioridades',
    4: 'Questões Globais e Sociais',
    5: 'Digital, Software e Tecnologia'
  },
  'ru-001': {
    1: 'Основы',
    2: 'Оценка и данные',
    3: 'Системы, политика и приоритеты',
    4: 'Глобальные и общественные проблемы',
    5: 'Цифровые технологии и ПО'
  },
  'bn-001': {
    1: 'ভিত্তি',
    2: 'মূল্যায়ন ও প্রমাণ',
    3: 'ব্যবস্থা, নীতি ও অগ্রাধিকার',
    4: 'বৈশ্বিক ও সামাজিক বিষয়',
    5: 'ডিজিটাল, সফটওয়্যার ও প্রযুক্তি'
  },
  'id-001': {
    1: 'Dasar-Dasar',
    2: 'Evaluasi dan Bukti',
    3: 'Sistem, Kebijakan, dan Prioritas',
    4: 'Isu Global dan Sosial',
    5: 'Digital, Perangkat Lunak, dan Teknologi'
  },
  'ko-kr': {
    1: '기초',
    2: '평가와 근거',
    3: '체계, 정책, 우선순위',
    4: '세계적·사회적 이슈',
    5: '디지털, 소프트웨어, 기술'
  },
  'nl-nl': {
    1: 'Grondslagen',
    2: 'Evaluatie en bewijs',
    3: 'Stelsels, beleid en prioriteiten',
    4: 'Mondiale en maatschappelijke vraagstukken',
    5: 'Digitaal, software en technologie'
  },
  'is-is': {
    1: 'Undirstöður',
    2: 'Mat og sönnunargögn',
    3: 'Kerfi, stefna og forgangsröðun',
    4: 'Hnattræn og samfélagsleg álitamál',
    5: 'Stafrænt, hugbúnaður og tækni'
  },
  'sv-se': {
    1: 'Grunder',
    2: 'Utvärdering och evidens',
    3: 'System, politik och prioriteringar',
    4: 'Globala och samhälleliga frågor',
    5: 'Digitalt, mjukvara och teknik'
  },
  'da-001': {
    1: 'Grundlag',
    2: 'Evaluering og evidens',
    3: 'Systemer, politik og prioritering',
    4: 'Globale og samfundsmæssige spørgsmål',
    5: 'Digitalt, software og teknologi'
  },
  'sw-tz': {
    1: 'Misingi',
    2: 'Tathmini na ushahidi',
    3: 'Mifumo, sera na vipaumbele',
    4: 'Masuala ya dunia na ya jamii',
    5: 'Kidijitali, programu na teknolojia'
  },
  'vi-vn': {
    1: 'Nền tảng',
    2: 'Đánh giá và bằng chứng',
    3: 'Hệ thống, chính sách và ưu tiên',
    4: 'Các vấn đề toàn cầu và xã hội',
    5: 'Số hóa, phần mềm và công nghệ'
  },
  'it-it': {
    1: 'Fondamenti',
    2: 'Valutazione ed evidenze',
    3: 'Sistemi, politiche e priorità',
    4: 'Questioni globali e sociali',
    5: 'Digitale, software e tecnologia'
  },
  'th-th': {
    1: 'พื้นฐาน',
    2: 'การประเมินและหลักฐาน',
    3: 'ระบบ นโยบาย และลำดับความสำคัญ',
    4: 'ประเด็นระดับโลกและสังคม',
    5: 'ดิจิทัล ซอฟต์แวร์ และเทคโนโลยี'
  },
  'tr-tr': {
    1: 'Temeller',
    2: 'Değerlendirme ve kanıt',
    3: 'Sistemler, politikalar ve öncelikler',
    4: 'Küresel ve toplumsal konular',
    5: 'Dijital, yazılım ve teknoloji'
  },
  'ja-jp': {
    1: '基礎',
    2: '評価とエビデンス',
    3: '制度、政策、優先順位',
    4: 'グローバルと社会の課題',
    5: 'デジタル、ソフトウェア、テクノロジー'
  },
  'ar-001': {
    1: 'الأسس',
    2: 'التقييم والأدلة',
    3: 'الأنظمة والسياسات والأولويات',
    4: 'القضايا العالمية والمجتمعية',
    5: 'الرقمنة والبرمجيات والتكنولوجيا'
  },
  'ur-001': {
    1: 'بنیادیں',
    2: 'تشخیص اور شواہد',
    3: 'نظام، پالیسی اور ترجیحات',
    4: 'عالمی اور معاشرتی مسائل',
    5: 'ڈیجیٹل، سافٹ ویئر اور ٹیکنالوجی'
  },
  'bg-001': {
    1: 'Основи',
    2: 'Оценка и доказателства',
    3: 'Системи, политика и приоритети',
    4: 'Глобални и обществени въпроси',
    5: 'Дигитално здраве, софтуер и технологии'
  },
  'bho-in': {
    1: 'बुनियाद',
    2: 'मूल्यांकन आ साक्ष्य',
    3: 'प्रणाली, नीति आ प्राथमिकता',
    4: 'वैश्विक आ सामाजिक मुद्दा',
    5: 'डिजिटल, सॉफ्टवेयर आ प्रौद्योगिकी'
  },
  'cs-001': {
    1: 'Základy',
    2: 'Hodnocení a důkazy',
    3: 'Systémy, politika a priority',
    4: 'Globální a společenské otázky',
    5: 'Digitalizace, software a technologie'
  },
  'el-001': {
    1: 'Θεμέλια',
    2: 'Αξιολόγηση και τεκμηρίωση',
    3: 'Συστήματα, πολιτική και προτεραιότητες',
    4: 'Παγκόσμια και κοινωνικά ζητήματα',
    5: 'Ψηφιακά, λογισμικό και τεχνολογία'
  },
  'et-ee': {
    1: 'Alused',
    2: 'Hindamine ja tõendid',
    3: 'Süsteemid, poliitika ja prioriteedid',
    4: 'Globaalsed ja ühiskondlikud küsimused',
    5: 'Digi, tarkvara ja tehnoloogia'
  },
  'fa-001': {
    1: 'مبانی',
    2: 'ارزیابی و شواهد',
    3: 'نظام‌ها، سیاست و اولویت‌ها',
    4: 'مسائل جهانی و اجتماعی',
    5: 'دیجیتال، نرم‌افزار و فناوری'
  },
  'fi-001': {
    1: 'Perusteet',
    2: 'Arviointi ja näyttö',
    3: 'Järjestelmät, politiikka ja painopisteet',
    4: 'Globaalit ja yhteiskunnalliset kysymykset',
    5: 'Digitaalisuus, ohjelmistot ja teknologia'
  },
  'ga-001': {
    1: 'Bunphrionsabail',
    2: 'Meastóireacht agus Fianaise',
    3: 'Córais, Beartas agus Tosaíochtaí',
    4: 'Saincheisteanna Domhanda agus Sochaíocha',
    5: 'Digiteach, Bogearraí, agus Teicneolaíocht'
  },
  'gu-001': {
    1: 'પાયા',
    2: 'મૂલ્યાંકન અને પુરાવા',
    3: 'પ્રણાલીઓ, નીતિ અને અગ્રતાઓ',
    4: 'વૈશ્વિક અને સામાજિક મુદ્દાઓ',
    5: 'ડિજિટલ, સૉફ્ટવેર અને ટેકનોલોજી'
  },
  'ha-001': {
    1: 'Tushe',
    2: 'Kimantawa da Shaida',
    3: 'Tsare-tsare, Manufofi da Fifiko',
    4: 'Al\'amuran Duniya da na Al\'umma',
    5: 'Dijital, Software, da Fasaha'
  },
  'hr-001': {
    1: 'Temelji',
    2: 'Vrednovanje i dokazi',
    3: 'Sustavi, politika i prioriteti',
    4: 'Globalna i društvena pitanja',
    5: 'Digitalno, softversko i tehnološko'
  },
  'hu-001': {
    1: 'Alapok',
    2: 'Értékelés és bizonyítékok',
    3: 'Rendszerek, szakpolitika és prioritások',
    4: 'Globális és társadalmi kérdések',
    5: 'Digitális, szoftveres és technológiai kérdések'
  },
  'jv-001': {
    1: 'Dhasar',
    2: 'Evaluasi lan Bukti',
    3: 'Sistem, Kabijakan, lan Prioritas',
    4: 'Masalah Global lan Masarakat',
    5: 'Digital, Piranti Lunak, lan Teknologi'
  },
  'kn-001': {
    1: 'ಅಡಿಪಾಯಗಳು',
    2: 'ಮೌಲ್ಯಮಾಪನ ಮತ್ತು ಪುರಾವೆ',
    3: 'ವ್ಯವಸ್ಥೆಗಳು, ನೀತಿ ಮತ್ತು ಆದ್ಯತೆಗಳು',
    4: 'ಜಾಗತಿಕ ಮತ್ತು ಸಾಮಾಜಿಕ ವಿಷಯಗಳು',
    5: 'ಡಿಜಿಟಲ್, ಸಾಫ್ಟ್‌ವೇರ್ ಮತ್ತು ತಂತ್ರಜ್ಞಾನ'
  }
};

// `de-001` is a copy of `de-de`: same German chrome.
PART_TITLE_OVERRIDES['de-001'] = PART_TITLE_OVERRIDES['de-de'];
PART_TITLE_OVERRIDES['cy-gb'] = PART_TITLE_OVERRIDES['cy-001'];
PART_TITLE_OVERRIDES['hi-in'] = PART_TITLE_OVERRIDES['hi-001'];
PART_TITLE_OVERRIDES['it-001'] = PART_TITLE_OVERRIDES['it-it'];
PART_TITLE_OVERRIDES['th-001'] = PART_TITLE_OVERRIDES['th-th'];
PART_TITLE_OVERRIDES['tr-001'] = PART_TITLE_OVERRIDES['tr-tr'];
PART_TITLE_OVERRIDES['ja-001'] = PART_TITLE_OVERRIDES['ja-jp'];
PART_TITLE_OVERRIDES['is-001'] = PART_TITLE_OVERRIDES['is-is'];
PART_TITLE_OVERRIDES['ko-001'] = PART_TITLE_OVERRIDES['ko-kr'];
PART_TITLE_OVERRIDES['nl-001'] = PART_TITLE_OVERRIDES['nl-nl'];
PART_TITLE_OVERRIDES['sv-001'] = PART_TITLE_OVERRIDES['sv-se'];
PART_TITLE_OVERRIDES['sw-001'] = PART_TITLE_OVERRIDES['sw-tz'];
PART_TITLE_OVERRIDES['vi-001'] = PART_TITLE_OVERRIDES['vi-vn'];
PART_TITLE_OVERRIDES['zh-001'] = PART_TITLE_OVERRIDES['zh-cn'];
PART_TITLE_OVERRIDES['id-id'] = PART_TITLE_OVERRIDES['id-001'];
PART_TITLE_OVERRIDES['es-mx'] = PART_TITLE_OVERRIDES['es-001'];
PART_TITLE_OVERRIDES['es-es'] = PART_TITLE_OVERRIDES['es-001'];
PART_TITLE_OVERRIDES['ar-eg'] = PART_TITLE_OVERRIDES['ar-001'];
PART_TITLE_OVERRIDES['ar-dz'] = PART_TITLE_OVERRIDES['ar-001'];
PART_TITLE_OVERRIDES['bn-bd'] = PART_TITLE_OVERRIDES['bn-001'];
PART_TITLE_OVERRIDES['bn-in'] = PART_TITLE_OVERRIDES['bn-001'];
PART_TITLE_OVERRIDES['id-my'] = PART_TITLE_OVERRIDES['id-001'];
PART_TITLE_OVERRIDES['ru-ru'] = PART_TITLE_OVERRIDES['ru-001'];
PART_TITLE_OVERRIDES['ru-by'] = PART_TITLE_OVERRIDES['ru-001'];
PART_TITLE_OVERRIDES['fr-ca'] = PART_TITLE_OVERRIDES['fr-001'];
PART_TITLE_OVERRIDES['fr-fr'] = PART_TITLE_OVERRIDES['fr-001'];
PART_TITLE_OVERRIDES['pt-br'] = PART_TITLE_OVERRIDES['pt-001'];
PART_TITLE_OVERRIDES['pt-pt'] = PART_TITLE_OVERRIDES['pt-001'];
PART_TITLE_OVERRIDES['zh-th'] = PART_TITLE_OVERRIDES['zh-cn'];
PART_TITLE_OVERRIDES['hi-np'] = PART_TITLE_OVERRIDES['hi-in'];
PART_TITLE_OVERRIDES['cy-ar'] = PART_TITLE_OVERRIDES['cy-gb'];
PART_TITLE_OVERRIDES['de-at'] = PART_TITLE_OVERRIDES['de-de'];
PART_TITLE_OVERRIDES['kn-in'] = PART_TITLE_OVERRIDES['kn-001'];
PART_TITLE_OVERRIDES['hu-hu'] = PART_TITLE_OVERRIDES['hu-001'];
PART_TITLE_OVERRIDES['hr-hr'] = PART_TITLE_OVERRIDES['hr-001'];
PART_TITLE_OVERRIDES['ha-ng'] = PART_TITLE_OVERRIDES['ha-001'];
PART_TITLE_OVERRIDES['gu-in'] = PART_TITLE_OVERRIDES['gu-001'];
PART_TITLE_OVERRIDES['ga-ie'] = PART_TITLE_OVERRIDES['ga-001'];
PART_TITLE_OVERRIDES['fi-fi'] = PART_TITLE_OVERRIDES['fi-001'];
PART_TITLE_OVERRIDES['fa-ir'] = PART_TITLE_OVERRIDES['fa-001'];
PART_TITLE_OVERRIDES['et-001'] = PART_TITLE_OVERRIDES['et-ee'];
PART_TITLE_OVERRIDES['el-cy'] = PART_TITLE_OVERRIDES['el-001'];
PART_TITLE_OVERRIDES['el-gr'] = PART_TITLE_OVERRIDES['el-001'];
PART_TITLE_OVERRIDES['cs-cz'] = PART_TITLE_OVERRIDES['cs-001'];
PART_TITLE_OVERRIDES['bho-001'] = PART_TITLE_OVERRIDES['bho-in'];
PART_TITLE_OVERRIDES['bg-bg'] = PART_TITLE_OVERRIDES['bg-001'];
PART_TITLE_OVERRIDES['ur-pk'] = PART_TITLE_OVERRIDES['ur-001'];
PART_TITLE_OVERRIDES['fr-be'] = PART_TITLE_OVERRIDES['fr-001'];
PART_TITLE_OVERRIDES['da-dk'] = PART_TITLE_OVERRIDES['da-001'];

/** This locale's title for part `number`, falling back to the canonical English one. */
export function partTitle(locale: string, number: number): string {
  return PART_TITLE_OVERRIDES[locale]?.[number] ?? EN_PART_TITLES[number];
}

// Part taglines, matching $lib/book.ts's PARTS (English; canonical).
// Translated per an earlier request, then the contents page stopped
// showing any part subtitle at all (also per request) — so partTagline()
// currently has no caller. Left in place rather than deleted: it's real
// translated content across every published locale, not dead scaffolding,
// and may be wanted again if a subtitle returns somewhere.
const EN_PART_TAGLINES: Record<number, string> = {
  1: 'why health is economically different, and the models that explain it',
  2: "the analyst's toolkit: valuing outcomes, building models, testing claims",
  3: 'how societies organize, fund, and share out healthcare',
  4: 'health beyond one system: behaviour, global trade and financing, the planet, and the public conversation',
  5: 'the economics of health technology: innovation, digital care, artificial intelligence, software, robotics, and data'
};

const PART_TAGLINE_OVERRIDES: Record<string, Record<number, string>> = {
  'cy-001': {
    1: "pam mae iechyd yn economaidd wahanol, a'r modelau sy'n ei esbonio",
    2: "twlcis y dadansoddwr: prisio canlyniadau, adeiladu modelau, profi honiadau",
    3: "sut mae cymdeithasau'n trefnu, ariannu, a rhannu gofal iechyd",
    4: 'iechyd y tu hwnt i un system: ymddygiad, masnach a chyllid byd-eang, y blaned, a\'r sgwrs gyhoeddus',
    5: 'economeg technoleg iechyd: arloesi, gofal digidol, deallusrwydd artiffisial, meddalwedd, roboteg, a data'
  },
  'hi-001': {
    1: 'स्वास्थ्य आर्थिक रूप से अलग क्यों है, और वे मॉडल जो इसे समझाते हैं',
    2: 'विश्लेषक की टूलकिट: परिणामों का मूल्यांकन, मॉडल बनाना, दावों का परीक्षण',
    3: 'समाज स्वास्थ्य सेवा को कैसे व्यवस्थित, वित्तपोषित और वितरित करते हैं',
    4: 'एक प्रणाली से परे स्वास्थ्य: व्यवहार, वैश्विक व्यापार और वित्तपोषण, ग्रह, और सार्वजनिक बातचीत',
    5: 'स्वास्थ्य प्रौद्योगिकी का अर्थशास्त्र: नवाचार, डिजिटल देखभाल, कृत्रिम बुद्धिमत्ता, सॉफ़्टवेयर, रोबोटिक्स, और डेटा'
  },
  'zh-cn': {
    1: '为什么健康在经济上有其特殊性，以及解释这一点的模型',
    2: '分析师的工具箱：评估结果、构建模型、检验主张',
    3: '社会如何组织、资助并分配医疗保健',
    4: '超越单一体系的健康：行为、全球贸易与融资、地球，以及公共讨论',
    5: '健康科技的经济学：创新、数字化医疗、人工智能、软件、机器人技术与数据'
  },
  'de-de': {
    1: 'warum Gesundheit ökonomisch anders ist, und die Modelle, die das erklären',
    2: 'der Werkzeugkasten des Analysten: Ergebnisse bewerten, Modelle bauen, Behauptungen testen',
    3: 'wie Gesellschaften Gesundheitsversorgung organisieren, finanzieren, und verteilen',
    4: 'Gesundheit jenseits eines Systems: Verhalten, globaler Handel und globale Finanzierung, der Planet, und das öffentliche Gespräch',
    5: 'die Ökonomie der Gesundheitstechnologie: Innovation, digitale Versorgung, künstliche Intelligenz, Software, Robotik, und Daten'
  },
  'es-001': {
    1: 'por qué la salud es económicamente diferente, y los modelos que lo explican',
    2: 'el conjunto de herramientas del analista: valorar resultados, construir modelos, poner a prueba afirmaciones',
    3: 'cómo las sociedades organizan, financian y distribuyen la atención sanitaria',
    4: 'la salud más allá de un solo sistema: comportamiento, comercio y financiación globales, el planeta, y el debate público',
    5: 'la economía de la tecnología sanitaria: innovación, salud digital, inteligencia artificial, software, robótica y datos'
  },
  'fr-001': {
    1: "pourquoi la santé est économiquement différente, et les modèles qui l'expliquent",
    2: "la boîte à outils de l'analyste : évaluer les résultats, construire des modèles, tester des affirmations",
    3: 'comment les sociétés organisent, financent et répartissent les soins de santé',
    4: 'la santé au-delà d\'un seul système : comportement, commerce et financement mondiaux, la planète, et le débat public',
    5: "l'économie de la technologie de la santé : innovation, santé numérique, intelligence artificielle, logiciels, robotique et données"
  },
  'pt-001': {
    1: 'por que a saúde é economicamente diferente, e os modelos que o explicam',
    2: 'o conjunto de ferramentas do analista: avaliar resultados, construir modelos, testar afirmações',
    3: 'como as sociedades organizam, financiam e distribuem os cuidados de saúde',
    4: 'a saúde para além de um único sistema: comportamento, comércio e financiamento globais, o planeta, e o debate público',
    5: 'a economia da tecnologia da saúde: inovação, saúde digital, inteligência artificial, software, robótica e dados'
  },
  'ru-001': {
    1: 'почему здоровье экономически особенное и какие модели это объясняют',
    2: 'инструментарий аналитика: оценка результатов, построение моделей, проверка утверждений',
    3: 'как общества организуют, финансируют и распределяют здравоохранение',
    4: 'здоровье за пределами одной системы: поведение, глобальная торговля и финансирование, планета и общественная дискуссия',
    5: 'экономика медицинских технологий: инновации, цифровое здравоохранение, искусственный интеллект, программное обеспечение, робототехника и данные'
  },
  'bn-001': {
    1: 'কেন স্বাস্থ্য অর্থনৈতিকভাবে ভিন্ন, এবং যেসব মডেল এটি ব্যাখ্যা করে',
    2: 'বিশ্লেষকের টুলকিট: ফলাফল মূল্যায়ন, মডেল তৈরি, দাবি যাচাই',
    3: 'সমাজ কীভাবে স্বাস্থ্যসেবা সংগঠিত, অর্থায়ন এবং বণ্টন করে',
    4: 'একটি একক ব্যবস্থার বাইরে স্বাস্থ্য: আচরণ, বৈশ্বিক বাণিজ্য ও অর্থায়ন, গ্রহ, এবং জনসাধারণের আলোচনা',
    5: 'স্বাস্থ্য প্রযুক্তির অর্থনীতি: উদ্ভাবন, ডিজিটাল স্বাস্থ্যসেবা, কৃত্রিম বুদ্ধিমত্তা, সফটওয়্যার, রোবোটিক্স, এবং ডেটা'
  },
  'id-001': {
    1: 'mengapa kesehatan secara ekonomi berbeda, dan model-model yang menjelaskannya',
    2: 'perangkat analis: menilai hasil, membangun model, menguji klaim',
    3: 'bagaimana masyarakat mengatur, mendanai, dan mendistribusikan layanan kesehatan',
    4: 'kesehatan di luar satu sistem: perilaku, perdagangan dan pembiayaan global, planet ini, dan wacana publik',
    5: 'ekonomi teknologi kesehatan: inovasi, kesehatan digital, kecerdasan buatan, perangkat lunak, robotika, dan data'
  },
  'ko-kr': {
    1: '건강이 경제적으로 특별한 이유와 그것을 설명하는 모형',
    2: '분석가의 도구 상자: 성과 평가, 모형 구축, 주장 검증',
    3: '사회가 보건의료를 어떻게 조직하고, 재원을 조달하고, 분배하는가',
    4: '하나의 체계를 넘어선 건강: 행동, 세계 무역과 재원, 지구, 그리고 공론',
    5: '보건 기술의 경제학: 혁신, 디지털 보건, 인공지능, 소프트웨어, 로봇공학, 데이터'
  },
  'nl-nl': {
    1: 'waarom gezondheid economisch anders is, en de modellen die dat verklaren',
    2: 'het gereedschap van de analist: uitkomsten waarderen, modellen bouwen, beweringen toetsen',
    3: 'hoe samenlevingen gezondheidszorg organiseren, financieren en verdelen',
    4: 'gezondheid voorbij één stelsel: gedrag, wereldhandel en -financiering, de planeet en het publieke gesprek',
    5: 'de economie van gezondheidstechnologie: innovatie, digitale zorg, kunstmatige intelligentie, software, robotica en data'
  },
  'is-is': {
    1: 'hvers vegna heilsa er hagfræðilega ólík, og líkönin sem skýra það',
    2: 'verkfærakista greinandans: að verðmeta niðurstöður, smíða líkön, prófa fullyrðingar',
    3: 'hvernig samfélög skipuleggja, fjármagna og úthluta heilbrigðisþjónustu',
    4: 'heilsa handan eins kerfis: hegðun, hnattræn viðskipti og fjármögnun, plánetan og opinber umræða',
    5: 'hagfræði heilbrigðistækni: nýsköpun, stafræn þjónusta, gervigreind, hugbúnaður, vélmennatækni og gögn'
  },
  'sv-se': {
    1: 'varför hälsa är ekonomiskt annorlunda, och modellerna som förklarar det',
    2: 'analytikerns verktygslåda: värdera utfall, bygga modeller, pröva påståenden',
    3: 'hur samhällen organiserar, finansierar och fördelar hälso- och sjukvård',
    4: 'hälsa bortom ett enskilt system: beteende, global handel och finansiering, planeten och det offentliga samtalet',
    5: 'hälsoteknikens ekonomi: innovation, digital vård, artificiell intelligens, mjukvara, robotik och data'
  },
  'da-001': {
    1: 'hvorfor sundhed er økonomisk anderledes, og de modeller der forklarer det',
    2: 'analytikerens værktøjskasse: værdisætning af udfald, modelbygning, test af påstande',
    3: 'hvordan samfund organiserer, finansierer og fordeler sundhedsydelser',
    4: 'sundhed ud over ét system: adfærd, global handel og finansiering, planeten og den offentlige samtale',
    5: 'økonomien i sundhedsteknologi: innovation, digital sundhed, kunstig intelligens, software, robotteknologi og data'
  },
  'sw-tz': {
    1: 'kwa nini afya ni tofauti kiuchumi, na mifano inayoeleza hilo',
    2: 'sanduku la zana la mchambuzi: kuthamini matokeo, kujenga mifano, kujaribu madai',
    3: 'jinsi jamii zinavyopanga, kufadhili, na kugawa huduma ya afya',
    4: 'afya zaidi ya mfumo mmoja: tabia, biashara na ufadhili wa dunia, sayari, na mjadala wa umma',
    5: 'uchumi wa teknolojia ya afya: ubunifu, huduma ya kidijitali, akili bandia, programu, roboti, na data'
  },
  'vi-vn': {
    1: 'vì sao sức khỏe khác biệt về kinh tế, và các mô hình giải thích điều đó',
    2: 'bộ công cụ của nhà phân tích: định giá kết cục, xây mô hình, kiểm chứng các tuyên bố',
    3: 'cách các xã hội tổ chức, tài trợ và phân bổ chăm sóc sức khỏe',
    4: 'sức khỏe vượt ngoài một hệ thống: hành vi, thương mại và tài chính toàn cầu, hành tinh, và cuộc trò chuyện công chúng',
    5: 'kinh tế học của công nghệ y tế: đổi mới sáng tạo, chăm sóc số, trí tuệ nhân tạo, phần mềm, robot và dữ liệu'
  },
  'it-it': {
    1: 'perché la salute è economicamente diversa, e i modelli che lo spiegano',
    2: "la cassetta degli attrezzi dell'analista: valutare gli esiti, costruire modelli, mettere alla prova le affermazioni",
    3: "come le società organizzano, finanziano e ripartiscono l'assistenza sanitaria",
    4: 'la salute oltre il singolo sistema: comportamento, commercio e finanza globali, il pianeta e il dibattito pubblico',
    5: "l'economia delle tecnologie sanitarie: innovazione, assistenza digitale, intelligenza artificiale, software, robotica e dati"
  },
  'th-th': {
    1: 'ทำไมสุขภาพจึงมีลักษณะทางเศรษฐศาสตร์ที่แตกต่าง และแบบจำลองที่อธิบายเรื่องนี้',
    2: 'ชุดเครื่องมือของนักวิเคราะห์: การประเมินผลลัพธ์ การสร้างแบบจำลอง และการทดสอบข้ออ้าง',
    3: 'สังคมจัดระเบียบ จัดหาเงินทุน และกระจายการดูแลสุขภาพอย่างไร',
    4: 'สุขภาพที่เหนือกว่าระบบใดระบบหนึ่ง: พฤติกรรม การค้าและการเงินระดับโลก โลกของเรา และการอภิปรายสาธารณะ',
    5: 'เศรษฐศาสตร์ของเทคโนโลยีสุขภาพ: นวัตกรรม การดูแลสุขภาพดิจิทัล ปัญญาประดิษฐ์ ซอฟต์แวร์ หุ่นยนต์ และข้อมูล'
  },
  'tr-tr': {
    1: 'sağlık neden ekonomik olarak farklıdır ve bunu açıklayan modeller',
    2: 'analistin araç çantası: sonuçları değerlendirmek, model kurmak, iddiaları sınamak',
    3: 'toplumlar sağlık hizmetini nasıl örgütler, finanse eder ve paylaştırır',
    4: 'tek bir sistemin ötesinde sağlık: davranış, küresel ticaret ve finans, gezegen ve kamusal tartışma',
    5: 'sağlık teknolojisinin ekonomisi: yenilik, dijital bakım, yapay zekâ, yazılım, robotik ve veri'
  },
  'ja-jp': {
    1: '健康がなぜ経済的に特異なのか、そしてそれを説明するモデル',
    2: 'アナリストの道具箱：アウトカムの評価、モデルの構築、主張の検証',
    3: '社会がどのように医療を組織し、資金提供し、分配するか',
    4: '一つの制度を超えた健康：行動、グローバルな貿易と資金、地球、そして公的な議論',
    5: '健康技術の経済学：イノベーション、デジタルケア、人工知能、ソフトウェア、ロボティクス、データ'
  },
  'ar-001': {
    1: 'لماذا تُعد الصحة حالة اقتصادية مختلفة، والنماذج التي تفسر ذلك',
    2: 'عدة المحلل: تقييم النتائج، وبناء النماذج، واختبار الادعاءات',
    3: 'كيف تنظّم المجتمعات الرعاية الصحية وتموّلها وتوزّعها',
    4: 'الصحة خارج نطاق نظام واحد: السلوك، والتجارة والتمويل العالميين، والكوكب، والنقاش العام',
    5: 'اقتصاديات التكنولوجيا الصحية: الابتكار، والرعاية الرقمية، والذكاء الاصطناعي، والبرمجيات، والروبوتات، والبيانات'
  },
  'ur-001': {
    1: 'صحت معاشی طور پر مختلف کیوں ہے، اور وہ ماڈل جو اسے بیان کرتے ہیں',
    2: 'تجزیہ کار کا ٹول کٹ: نتائج کی قدر کرنا، ماڈل بنانا، دعووں کی جانچ',
    3: 'معاشرے صحت کی دیکھ بھال کو کیسے منظم، مالی طور پر معاون، اور تقسیم کرتے ہیں',
    4: 'ایک نظام سے آگے صحت: رویہ، عالمی تجارت و مالیات، سیارہ، اور عوامی گفتگو',
    5: 'صحت ٹیکنالوجی کی معاشیات: ایجاد، ڈیجیٹل نگہداشت، مصنوعی ذہانت، سافٹ ویئر، روبوٹکس، اور ڈیٹا'
  },
  'bg-001': {
    1: 'защо здравето е икономически различно и моделите, които го обясняват',
    2: 'инструментариумът на анализатора: остойностяване на резултати, изграждане на модели, проверка на твърдения',
    3: 'как обществата организират, финансират и разпределят здравните грижи',
    4: 'здравето отвъд една система: поведение, световна търговия и финансиране, планетата и общественият разговор',
    5: 'икономиката на здравните технологии: иновации, дигитални грижи, изкуствен интелект, софтуер, роботика и данни'
  },
  'bho-in': {
    1: 'स्वास्थ्य आर्थिक रूप से अलग काहे बा, आ एकरा के समझावे वाला मॉडल',
    2: 'विश्लेषक के औजार पेटी: नतीजा आँकल, मॉडल बनावल, दावा जाँचल',
    3: 'समाज स्वास्थ्य सेवा के कइसे संगठित, पोसित आ बाँटेला',
    4: 'एक प्रणाली से आगे स्वास्थ्य: व्यवहार, वैश्विक व्यापार आ वित्त, ग्रह, आ सार्वजनिक बातचीत',
    5: 'स्वास्थ्य प्रौद्योगिकी के अर्थशास्त्र: नवाचार, डिजिटल देखभाल, कृत्रिम बुद्धिमत्ता, सॉफ्टवेयर, रोबोटिक्स आ डेटा'
  },
  'cs-001': {
    1: 'proč je zdraví ekonomicky odlišné a modely, které to vysvětlují',
    2: 'nástroje analytika: oceňování výsledků, stavba modelů, prověřování tvrzení',
    3: 'jak společnosti zdravotní péči organizují, financují a rozdělují',
    4: 'zdraví za hranicí jednoho systému: chování, globální obchod a financování, planeta a veřejná debata',
    5: 'ekonomika zdravotnických technologií: inovace, digitální péče, umělá inteligence, software, robotika a data'
  },
  'el-001': {
    1: 'γιατί η υγεία διαφέρει οικονομικά και τα μοντέλα που το εξηγούν',
    2: 'η εργαλειοθήκη του αναλυτή: αποτίμηση αποτελεσμάτων, κατασκευή μοντέλων, δοκιμή ισχυρισμών',
    3: 'πώς οι κοινωνίες οργανώνουν, χρηματοδοτούν και μοιράζουν την υγειονομική περίθαλψη',
    4: 'η υγεία πέρα από ένα σύστημα: συμπεριφορά, παγκόσμιο εμπόριο και χρηματοδότηση, ο πλανήτης και ο δημόσιος διάλογος',
    5: 'τα οικονομικά της τεχνολογίας υγείας: καινοτομία, ψηφιακή φροντίδα, τεχνητή νοημοσύνη, λογισμικό, ρομποτική και δεδομένα'
  },
  'et-ee': {
    1: 'miks tervis on majanduslikult teistsugune ja mudelid, mis seda selgitavad',
    2: 'analüütiku tööriistad: tulemuste väärtustamine, mudelite ehitamine, väidete kontrollimine',
    3: 'kuidas ühiskonnad tervishoidu korraldavad, rahastavad ja jaotavad',
    4: 'tervis väljaspool üht süsteemi: käitumine, ülemaailmne kaubandus ja rahastamine, planeet ja avalik arutelu',
    5: 'tervisetehnoloogia ökonoomika: innovatsioon, digihooldus, tehisintellekt, tarkvara, robootika ja andmed'
  },
  'fa-001': {
    1: 'چرا سلامت از نظر اقتصادی متفاوت است و مدل‌هایی که توضیحش می‌دهند',
    2: 'جعبه‌ابزار تحلیلگر: ارزش‌گذاری پیامدها، ساختن مدل‌ها، آزمودن ادعاها',
    3: 'جوامع مراقبت سلامت را چگونه سازمان می‌دهند، تأمین مالی و تقسیم می‌کنند',
    4: 'سلامت فراتر از یک نظام: رفتار، تجارت و تأمین مالی جهانی، سیاره و گفت‌وگوی عمومی',
    5: 'اقتصاد فناوری سلامت: نوآوری، مراقبت دیجیتال، هوش مصنوعی، نرم‌افزار، رباتیک و داده'
  },
  'fi-001': {
    1: 'miksi terveys on taloudellisesti erilaista, ja mallit, jotka sen selittävät',
    2: 'analyytikon työkalupakki: lopputulemien arvottaminen, mallien rakentaminen, väitteiden testaaminen',
    3: 'miten yhteiskunnat järjestävät, rahoittavat ja jakavat terveydenhuoltoa',
    4: 'terveys yhden järjestelmän tuolla puolen: käyttäytyminen, globaali kauppa ja rahoitus, planeetta ja julkinen keskustelu',
    5: 'terveysteknologian taloustiede: innovaatio, digitaalinen hoito, tekoäly, ohjelmistot, robotiikka ja data'
  },
  'ga-001': {
    1: 'cén fáth a bhfuil sláinte difriúil go heacnamaíoch, agus na samhlacha a mhíníonn é',
    2: 'uirlisí an anailísí: torthaí a luacháil, samhlacha a thógáil, éilimh a thástáil',
    3: 'an chaoi a n-eagraíonn, a mhaoiníonn, agus a roinneann sochaithe cúram sláinte',
    4: 'sláinte thar aon chóras amháin: iompar, trádáil agus maoiniú domhanda, an pláinéad, agus an comhrá poiblí',
    5: 'eacnamaíocht na teicneolaíochta sláinte: nuálaíocht, cúram digiteach, intleacht shaorga, bogearraí, róbataic, agus sonraí'
  },
  'gu-001': {
    1: 'આરોગ્ય આર્થિક રીતે શા માટે અલગ છે, અને તેને સમજાવતાં મૉડલ',
    2: 'વિશ્લેષકની ટૂલકિટ: પરિણામોનું મૂલ્યાંકન, મૉડલ બનાવવાં, દાવાઓની કસોટી',
    3: 'સમાજો આરોગ્યસંભાળ કેવી રીતે ગોઠવે, ભંડોળ આપે અને વહેંચે છે',
    4: 'એક પ્રણાલીથી આગળ આરોગ્ય: વર્તણૂક, વૈશ્વિક વેપાર અને ભંડોળ, ગ્રહ, અને જાહેર સંવાદ',
    5: 'આરોગ્ય ટેકનોલોજીનું અર્થશાસ્ત્ર: નવીનતા, ડિજિટલ સંભાળ, કૃત્રિમ બુદ્ધિ, સૉફ્ટવેર, રોબોટિક્સ અને ડેટા'
  },
  'ha-001': {
    1: 'dalilin da ya sa lafiya ta bambanta a tattalin arziki, da samfuran da ke bayyana ta',
    2: 'kayan aikin mai nazari: ƙima sakamako, gina samfura, gwada iƙirari',
    3: 'yadda al\'ummomi ke tsara, ba da kuɗi, da raba kiwon lafiya',
    4: 'lafiya fiye da tsari ɗaya: ɗabi\'a, kasuwancin duniya da kuɗi, duniyar halitta, da tattaunawar jama\'a',
    5: 'tattalin arzikin fasahar lafiya: ƙirƙira, kulawa ta dijital, fasahar wucin gadi, software, robotics, da bayanai'
  },
  'hr-001': {
    1: 'zašto je zdravlje ekonomski drukčije i modeli koji to objašnjavaju',
    2: 'analitičarov alat: vrednovanje ishoda, izgradnja modela, provjera tvrdnji',
    3: 'kako društva organiziraju, financiraju i dijele zdravstvenu skrb',
    4: 'zdravlje izvan jednog sustava: ponašanje, globalna trgovina i financiranje, planet i javna rasprava',
    5: 'ekonomika zdravstvene tehnologije: inovacije, digitalna skrb, umjetna inteligencija, softver, robotika i podaci'
  },
  'hu-001': {
    1: 'miért gazdaságilag más az egészség, és az azt magyarázó modellek',
    2: 'az elemző eszköztára: az eredmények értékelése, modellépítés, állítások tesztelése',
    3: 'hogyan szervezik, finanszírozzák és osztják el a társadalmak az egészségügyi ellátást',
    4: 'az egészség egyetlen rendszeren túl: viselkedés, globális kereskedelem és finanszírozás, a bolygó és a közéleti vita',
    5: 'az egészségügyi technológia gazdaságtana: innováció, digitális ellátás, mesterséges intelligencia, szoftver, robotika és adatok'
  },
  'jv-001': {
    1: 'kenapa kesehatan beda sacara ekonomi, lan model sing njlentrehake',
    2: 'piranti analis: ngregani asil, mbangun model, nguji pratelan',
    3: 'kepriye masarakat ngatur, mbiayai, lan mbagi perawatan kesehatan',
    4: 'kesehatan ngluwihi siji sistem: tumindak, perdagangan lan pembiayaan global, planet, lan wicara umum',
    5: 'ekonomi teknologi kesehatan: inovasi, perawatan digital, kecerdasan buatan, piranti lunak, robotika, lan data'
  },
  'kn-001': {
    1: 'ಆರೋಗ್ಯ ಆರ್ಥಿಕವಾಗಿ ಏಕೆ ಭಿನ್ನ, ಮತ್ತು ಅದನ್ನು ವಿವರಿಸುವ ಮಾದರಿಗಳು',
    2: 'ವಿಶ್ಲೇಷಕರ ಉಪಕರಣ ಪೆಟ್ಟಿಗೆ: ಫಲಿತಾಂಶಗಳಿಗೆ ಮೌಲ್ಯ ಕಟ್ಟುವುದು, ಮಾದರಿ ರಚನೆ, ಹೇಳಿಕೆಗಳ ಪರೀಕ್ಷೆ',
    3: 'ಸಮಾಜಗಳು ಆರೋಗ್ಯಸೇವೆಯನ್ನು ಹೇಗೆ ಸಂಘಟಿಸುತ್ತವೆ, ಹಣ ನೀಡುತ್ತವೆ ಮತ್ತು ಹಂಚುತ್ತವೆ',
    4: 'ಒಂದು ವ್ಯವಸ್ಥೆಯಾಚೆಗಿನ ಆರೋಗ್ಯ: ವರ್ತನೆ, ಜಾಗತಿಕ ವ್ಯಾಪಾರ ಮತ್ತು ಹಣಕಾಸು, ಗ್ರಹ, ಮತ್ತು ಸಾರ್ವಜನಿಕ ಸಂವಾದ',
    5: 'ಆರೋಗ್ಯ ತಂತ್ರಜ್ಞಾನದ ಅರ್ಥಶಾಸ್ತ್ರ: ನಾವೀನ್ಯತೆ, ಡಿಜಿಟಲ್ ಆರೈಕೆ, ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ, ಸಾಫ್ಟ್‌ವೇರ್, ರೋಬೋಟಿಕ್ಸ್ ಮತ್ತು ದತ್ತಾಂಶ'
  }
};

// `de-001` is a copy of `de-de`: same German chrome.
PART_TAGLINE_OVERRIDES['de-001'] = PART_TAGLINE_OVERRIDES['de-de'];
PART_TAGLINE_OVERRIDES['cy-gb'] = PART_TAGLINE_OVERRIDES['cy-001'];
PART_TAGLINE_OVERRIDES['hi-in'] = PART_TAGLINE_OVERRIDES['hi-001'];
PART_TAGLINE_OVERRIDES['it-001'] = PART_TAGLINE_OVERRIDES['it-it'];
PART_TAGLINE_OVERRIDES['th-001'] = PART_TAGLINE_OVERRIDES['th-th'];
PART_TAGLINE_OVERRIDES['tr-001'] = PART_TAGLINE_OVERRIDES['tr-tr'];
PART_TAGLINE_OVERRIDES['ja-001'] = PART_TAGLINE_OVERRIDES['ja-jp'];
PART_TAGLINE_OVERRIDES['is-001'] = PART_TAGLINE_OVERRIDES['is-is'];
PART_TAGLINE_OVERRIDES['ko-001'] = PART_TAGLINE_OVERRIDES['ko-kr'];
PART_TAGLINE_OVERRIDES['nl-001'] = PART_TAGLINE_OVERRIDES['nl-nl'];
PART_TAGLINE_OVERRIDES['sv-001'] = PART_TAGLINE_OVERRIDES['sv-se'];
PART_TAGLINE_OVERRIDES['sw-001'] = PART_TAGLINE_OVERRIDES['sw-tz'];
PART_TAGLINE_OVERRIDES['vi-001'] = PART_TAGLINE_OVERRIDES['vi-vn'];
PART_TAGLINE_OVERRIDES['zh-001'] = PART_TAGLINE_OVERRIDES['zh-cn'];
PART_TAGLINE_OVERRIDES['id-id'] = PART_TAGLINE_OVERRIDES['id-001'];
PART_TAGLINE_OVERRIDES['es-mx'] = PART_TAGLINE_OVERRIDES['es-001'];
PART_TAGLINE_OVERRIDES['es-es'] = PART_TAGLINE_OVERRIDES['es-001'];
PART_TAGLINE_OVERRIDES['ar-eg'] = PART_TAGLINE_OVERRIDES['ar-001'];
PART_TAGLINE_OVERRIDES['ar-dz'] = PART_TAGLINE_OVERRIDES['ar-001'];
PART_TAGLINE_OVERRIDES['bn-bd'] = PART_TAGLINE_OVERRIDES['bn-001'];
PART_TAGLINE_OVERRIDES['bn-in'] = PART_TAGLINE_OVERRIDES['bn-001'];
PART_TAGLINE_OVERRIDES['id-my'] = PART_TAGLINE_OVERRIDES['id-001'];
PART_TAGLINE_OVERRIDES['ru-ru'] = PART_TAGLINE_OVERRIDES['ru-001'];
PART_TAGLINE_OVERRIDES['ru-by'] = PART_TAGLINE_OVERRIDES['ru-001'];
PART_TAGLINE_OVERRIDES['fr-ca'] = PART_TAGLINE_OVERRIDES['fr-001'];
PART_TAGLINE_OVERRIDES['fr-fr'] = PART_TAGLINE_OVERRIDES['fr-001'];
PART_TAGLINE_OVERRIDES['pt-br'] = PART_TAGLINE_OVERRIDES['pt-001'];
PART_TAGLINE_OVERRIDES['pt-pt'] = PART_TAGLINE_OVERRIDES['pt-001'];
PART_TAGLINE_OVERRIDES['zh-th'] = PART_TAGLINE_OVERRIDES['zh-cn'];
PART_TAGLINE_OVERRIDES['hi-np'] = PART_TAGLINE_OVERRIDES['hi-in'];
PART_TAGLINE_OVERRIDES['cy-ar'] = PART_TAGLINE_OVERRIDES['cy-gb'];
PART_TAGLINE_OVERRIDES['de-at'] = PART_TAGLINE_OVERRIDES['de-de'];
PART_TAGLINE_OVERRIDES['kn-in'] = PART_TAGLINE_OVERRIDES['kn-001'];
PART_TAGLINE_OVERRIDES['hu-hu'] = PART_TAGLINE_OVERRIDES['hu-001'];
PART_TAGLINE_OVERRIDES['hr-hr'] = PART_TAGLINE_OVERRIDES['hr-001'];
PART_TAGLINE_OVERRIDES['ha-ng'] = PART_TAGLINE_OVERRIDES['ha-001'];
PART_TAGLINE_OVERRIDES['gu-in'] = PART_TAGLINE_OVERRIDES['gu-001'];
PART_TAGLINE_OVERRIDES['ga-ie'] = PART_TAGLINE_OVERRIDES['ga-001'];
PART_TAGLINE_OVERRIDES['fi-fi'] = PART_TAGLINE_OVERRIDES['fi-001'];
PART_TAGLINE_OVERRIDES['fa-ir'] = PART_TAGLINE_OVERRIDES['fa-001'];
PART_TAGLINE_OVERRIDES['et-001'] = PART_TAGLINE_OVERRIDES['et-ee'];
PART_TAGLINE_OVERRIDES['el-cy'] = PART_TAGLINE_OVERRIDES['el-001'];
PART_TAGLINE_OVERRIDES['el-gr'] = PART_TAGLINE_OVERRIDES['el-001'];
PART_TAGLINE_OVERRIDES['cs-cz'] = PART_TAGLINE_OVERRIDES['cs-001'];
PART_TAGLINE_OVERRIDES['bho-001'] = PART_TAGLINE_OVERRIDES['bho-in'];
PART_TAGLINE_OVERRIDES['bg-bg'] = PART_TAGLINE_OVERRIDES['bg-001'];
PART_TAGLINE_OVERRIDES['ur-pk'] = PART_TAGLINE_OVERRIDES['ur-001'];
PART_TAGLINE_OVERRIDES['fr-be'] = PART_TAGLINE_OVERRIDES['fr-001'];
PART_TAGLINE_OVERRIDES['da-dk'] = PART_TAGLINE_OVERRIDES['da-001'];

/** This locale's tagline for part `number`, falling back to the canonical English one. */
export function partTagline(locale: string, number: number): string {
  return PART_TAGLINE_OVERRIDES[locale]?.[number] ?? EN_PART_TAGLINES[number];
}
