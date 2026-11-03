import { Question } from '../types';

export interface RawQuestion {
  q: string;
  qHi: string;
  a: string;
  alts: string[];
}

export const scienceQuestions: RawQuestion[] = [
  {
    "q": "Which gas is most abundant in Earth atmosphere (~78%)?",
    "qHi": "पृथ्वी के वायुमंडल में सबसे अधिक (~78%) कौन सी गैस है?",
    "a": "Nitrogen (नाइट्रोजन)",
    "alts": [
      "Oxygen",
      "Carbon Dioxide",
      "Hydrogen",
      "Helium"
    ]
  },
  {
    "q": "What is the speed of light in vacuum approximately?",
    "qHi": "निर्वात में प्रकाश की गति लगभग कितनी होती है?",
    "a": "3 × 10⁸ m/s (3 लाख km/s)",
    "alts": [
      "3 × 10⁶ m/s",
      "340 m/s",
      "1.5 × 10⁸ m/s",
      "3 × 10¹⁰ m/s"
    ]
  },
  {
    "q": "Which vitamin is synthesized in skin via sunlight exposure?",
    "qHi": "धूप से शरीर में कौन सा विटामिन बनता है?",
    "a": "Vitamin D",
    "alts": [
      "Vitamin C",
      "Vitamin A",
      "Vitamin B12",
      "Vitamin K"
    ]
  },
  {
    "q": "What is the chemical symbol for Gold in the periodic table?",
    "qHi": "सोने (Gold) का रासायनिक प्रतीक क्या है?",
    "a": "Au",
    "alts": [
      "Ag",
      "Fe",
      "Cu",
      "Pt"
    ]
  },
  {
    "q": "What is the human normal body temperature in Celsius?",
    "qHi": "मानव शरीर का सामान्य तापमान कितना होता है?",
    "a": "37°C",
    "alts": [
      "98.6°C",
      "35°C",
      "40°C",
      "32°C"
    ]
  },
  {
    "q": "Which planet in solar system is known as the \"Red Planet\"?",
    "qHi": "सौरमंडल का कौन सा ग्रह \"लाल ग्रह\" कहलाता है?",
    "a": "Mars (मंगल)",
    "alts": [
      "Venus",
      "Jupiter",
      "Mercury",
      "Saturn"
    ]
  },
  {
    "q": "Sound waves cannot travel through which of the following?",
    "qHi": "ध्वनि तरंगें किस माध्यम में यात्रा नहीं कर सकतीं?",
    "a": "Vacuum (निर्वात/शून्य)",
    "alts": [
      "Water (जल)",
      "Steel (लोहा)",
      "Air (हवा)",
      "Wood (लकड़ी)"
    ]
  },
  {
    "q": "Which organ in the human body filters blood to form urine?",
    "qHi": "मानव शरीर में रक्त छानने का काम कौन सा अंग करता है?",
    "a": "Kidneys (वृक्क/गुर्दे)",
    "alts": [
      "Liver",
      "Heart",
      "Lungs",
      "Stomach"
    ]
  },
  {
    "q": "What is the unit of electric current?",
    "qHi": "विद्युत धारा (Electric Current) का मात्रक क्या है?",
    "a": "Ampere (एम्पीयर)",
    "alts": [
      "Volt",
      "Ohm",
      "Watt",
      "Joule"
    ]
  },
  {
    "q": "What is the pH value of pure distilled water at 25°C?",
    "qHi": "शुद्ध जल का pH मान कितना होता है?",
    "a": "7 (उदासीन)",
    "alts": [
      "0",
      "14",
      "5.5",
      "8.5"
    ]
  },
  {
    "q": "Which part of plant cell contains chlorophyll for photosynthesis?",
    "qHi": "पौधों में प्रकाश संश्लेषण के लिए क्लोरोफिल कहाँ होता है?",
    "a": "Chloroplast (हरितलवक)",
    "alts": [
      "Mitochondria",
      "Vacuole",
      "Ribosome",
      "Nucleus"
    ]
  },
  {
    "q": "Which gas is commonly known as \"Laughing Gas\"?",
    "qHi": "लाफिंग गैस (हंसाने वाली गैस) का रासायनिक नाम क्या है?",
    "a": "Nitrous Oxide (N₂O)",
    "alts": [
      "Nitric Oxide",
      "Methane",
      "Ozone",
      "Carbon Monoxide"
    ]
  },
  {
    "q": "Which metal is liquid at standard room temperature?",
    "qHi": "कमरे के तापमान पर कौन सी धातु द्रव अवस्था में रहती है?",
    "a": "Mercury (पारा/Hg)",
    "alts": [
      "Iron",
      "Sodium",
      "Lead",
      "Aluminum"
    ]
  },
  {
    "q": "Earth rotates from which direction to which direction?",
    "qHi": "पृथ्वी अपनी धुरी पर किस दिशा में घूमती है?",
    "a": "West to East (पश्चिम से पूर्व)",
    "alts": [
      "East to West",
      "North to South",
      "South to North",
      "Clockwise only"
    ]
  },
  {
    "q": "What is the hardest natural mineral substance found on Earth?",
    "qHi": "पृथ्वी पर पाया जाने वाला सबसे कठोर प्राकृतिक पदार्थ क्या है?",
    "a": "Diamond (हीरा)",
    "alts": [
      "Quartz",
      "Topaz",
      "Granite",
      "Tungsten"
    ]
  },
  {
    "q": "What force keeps planets in orbit around the Sun?",
    "qHi": "ग्रहों को सूर्य के चारों ओर कक्षा में कौन सा बल बांधे रखता है?",
    "a": "Gravitational Force (गुरुत्वाकर्षण बल)",
    "alts": [
      "Magnetic Force",
      "Centrifugal Force",
      "Electrostatic Force",
      "Friction Force"
    ]
  },
  {
    "q": "Which blood cells fight infections and pathogens in human body?",
    "qHi": "रोगों से लड़ने वाली रक्त कोशिकाएं कौन सी हैं?",
    "a": "White Blood Cells (WBC)",
    "alts": [
      "Red Blood Cells (RBC)",
      "Platelets",
      "Plasma",
      "Hemoglobin"
    ]
  },
  {
    "q": "Which acid is found in citrus fruits like lemons and oranges?",
    "qHi": "नींबू और संतरे में कौन सा अम्ल पाया जाता है?",
    "a": "Citric Acid (साइट्रिक अम्ल)",
    "alts": [
      "Acetic Acid",
      "Lactic Acid",
      "Hydrochloric Acid",
      "Oxalic Acid"
    ]
  },
  {
    "q": "What is the acceleration due to gravity on Earth surface (g)?",
    "qHi": "पृथ्वी की सतह पर गुरुत्वीय त्वरण (g) का मान क्या है?",
    "a": "9.8 m/s²",
    "alts": [
      "8.9 m/s²",
      "11.2 m/s²",
      "9.8 km/s",
      "6.67 m/s²"
    ]
  },
  {
    "q": "Which component carries genetic blueprint in living cells?",
    "qHi": "सजीवों में आनुवंशिक जानकारी कौन ले जाता है?",
    "a": "DNA (डीएनए)",
    "alts": [
      "Lipids",
      "Glucose",
      "Hemoglobin",
      "Insulin"
    ]
  }
];

export const englishQuestions: RawQuestion[] = [
  {
    "q": "Select the correct Antonym of \"GENEROUS\":",
    "qHi": "\"GENEROUS\" (उदार) का विलोम शब्द चुनें:",
    "a": "Stingy (कंजूस)",
    "alts": [
      "Kind",
      "Helpful",
      "Courageous",
      "Brave"
    ]
  },
  {
    "q": "Choose the correct spelling:",
    "qHi": "शुद्ध वर्तनी वाला शब्द पहचानें:",
    "a": "ACCOMMODATE",
    "alts": [
      "ACOMMODATE",
      "ACCOMODATE",
      "ACOMMODETE",
      "ACCOMADATE"
    ]
  },
  {
    "q": "What is the past participle form of the verb \"BEGIN\"?",
    "qHi": "\"Begin\" का Past Participle रूप क्या है?",
    "a": "Begun",
    "alts": [
      "Began",
      "Beginned",
      "Begins",
      "Beginning"
    ]
  },
  {
    "q": "What do you call a person who writes poems?",
    "qHi": "कविताएं लिखने वाले व्यक्ति को क्या कहते हैं?",
    "a": "Poet",
    "alts": [
      "Author",
      "Novelist",
      "Editor",
      "Playwright"
    ]
  },
  {
    "q": "Complete idiom: \"Actions speak louder than ___.\"",
    "qHi": "कहावत पूरी करें: \"Actions speak louder than ___\"",
    "a": "words",
    "alts": [
      "voice",
      "sound",
      "books",
      "thoughts"
    ]
  },
  {
    "q": "Which word is an Adverb in: \"He solved the puzzle quickly\"?",
    "qHi": "\"He solved the puzzle quickly\" में Adverb कौन सा है?",
    "a": "quickly",
    "alts": [
      "solved",
      "puzzle",
      "He",
      "the"
    ]
  },
  {
    "q": "What is the plural form of \"CRITERION\"?",
    "qHi": "\"Criterion\" का बहुवचन (Plural) क्या है?",
    "a": "Criteria",
    "alts": [
      "Criterions",
      "Criterias",
      "Criteriones",
      "Criterionies"
    ]
  },
  {
    "q": "Choose the synonym of \"ABUNDANT\":",
    "qHi": "\"ABUNDANT\" (प्रचुर) का समानार्थी शब्द क्या है?",
    "a": "Plentiful",
    "alts": [
      "Scarce",
      "Rare",
      "Deficient",
      "Meager"
    ]
  },
  {
    "q": "Fill in blank: \"She is good ___ playing chess.\"",
    "qHi": "सही Preposition: \"She is good ___ chess\"",
    "a": "at",
    "alts": [
      "in",
      "on",
      "with",
      "for"
    ]
  },
  {
    "q": "Which is a collective noun for lions?",
    "qHi": "शेरों के समूह (Group of lions) को क्या कहते हैं?",
    "a": "A Pride",
    "alts": [
      "A Pack",
      "A Herd",
      "A Flock",
      "A Swarm"
    ]
  },
  {
    "q": "Antonym of \"ANCIENT\" is:",
    "qHi": "\"ANCIENT\" (प्राचीन) का विलोम शब्द:",
    "a": "Modern",
    "alts": [
      "Old",
      "Historic",
      "Antique",
      "Elder"
    ]
  },
  {
    "q": "What is a book written by a person about their own life called?",
    "qHi": "अपनी आत्मकथा को अंग्रेजी में क्या कहते हैं?",
    "a": "Autobiography",
    "alts": [
      "Biography",
      "Novel",
      "Chronicle",
      "Memoirist"
    ]
  },
  {
    "q": "Choose the correct spelling:",
    "qHi": "सही स्पेलिंग चुनें:",
    "a": "NECESSARY",
    "alts": [
      "NECESSARYY",
      "NECESSERY",
      "NECCESARY",
      "NESESSARY"
    ]
  },
  {
    "q": "Synonym of \"ENORMOUS\" is:",
    "qHi": "\"ENORMOUS\" का समानार्थी शब्द:",
    "a": "Gigantic",
    "alts": [
      "Tiny",
      "Minute",
      "Slender",
      "Fragile"
    ]
  },
  {
    "q": "Fill in: \"Neither of the boys ___ present yesterday.\"",
    "qHi": "\"Neither of the boys ___ present yesterday.\"",
    "a": "was",
    "alts": [
      "were",
      "are",
      "have",
      "been"
    ]
  },
  {
    "q": "What sound does a horse make?",
    "qHi": "घोड़े की आवाज़ को अंग्रेजी में क्या कहते हैं?",
    "a": "Neigh",
    "alts": [
      "Roar",
      "Bark",
      "Bleat",
      "Hiss"
    ]
  },
  {
    "q": "Which punctuation mark is used for direct speech quotes?",
    "qHi": "प्रत्यक्ष संवाद के लिए कौन सा विराम चिह्न आता है?",
    "a": "Quotation marks (\" \")",
    "alts": [
      "Semicolon (;)",
      "Hyphen (-)",
      "Ellipsis (...)",
      "Slash (/)"
    ]
  },
  {
    "q": "Antonym of \"COURAGEOUS\" is:",
    "qHi": "\"COURAGEOUS\" (साहसी) का विपरीतार्थी:",
    "a": "Cowardly (डरपोक)",
    "alts": [
      "Valiant",
      "Heroic",
      "Bold",
      "Audacious"
    ]
  },
  {
    "q": "A place where books are kept for reading and borrowing:",
    "qHi": "पुस्तकालय को अंग्रेजी में क्या कहते हैं?",
    "a": "Library",
    "alts": [
      "Museum",
      "Laboratory",
      "Auditorium",
      "Bookstore"
    ]
  },
  {
    "q": "Which prefix added to \"POSSIBLE\" creates its antonym?",
    "qHi": "\"Possible\" का विलोम बनाने के लिए कौन सा उपसर्ग लगाते हैं?",
    "a": "Im- (Impossible)",
    "alts": [
      "Un-",
      "Dis-",
      "In-",
      "Mis-"
    ]
  }
];

export const hindiQuestions: RawQuestion[] = [
  {
    "q": "\"अनुराग\" का सही विलोम शब्द क्या है?",
    "qHi": "अनुराग का विलोम शब्द पहचानें:",
    "a": "विराग",
    "alts": [
      "द्वेष",
      "घृणा",
      "क्रोध",
      "विमुख"
    ]
  },
  {
    "q": "\"अमृत\" का पर्यायवाची शब्द कौन सा है?",
    "qHi": "अमृत का समानार्थी:",
    "a": "पीयूष",
    "alts": [
      "गरल",
      "विष",
      "हलाहल",
      "वारि"
    ]
  },
  {
    "q": "मुहावरे \"अंगूठा दिखाना\" का सही अर्थ क्या है?",
    "qHi": "मुहावरा: \"अंगूठा दिखाना\"",
    "a": "साफ मना करना",
    "alts": [
      "मदद करना",
      "चिढ़ाना",
      "प्रशंसा करना",
      "नाचना"
    ]
  },
  {
    "q": "शुद्ध वर्तनी वाला शब्द पहचानें:",
    "qHi": "इनमें से शुद्ध शब्द कौन सा है?",
    "a": "कवयित्री",
    "alts": [
      "कविइत्री",
      "कवयितरी",
      "कवियत्री",
      "कविअत्री"
    ]
  },
  {
    "q": "\"सूर्योदय\" में कौन सी संधि है?",
    "qHi": "सूर्य + उदय = सूर्योदय में संधि:",
    "a": "गुण स्वर संधि",
    "alts": [
      "दीर्घ स्वर संधि",
      "वृद्धि स्वर संधि",
      "यण संधि",
      "व्यंजन संधि"
    ]
  },
  {
    "q": "\"रात-दिन\" में कौन सा समास है?",
    "qHi": "रात-दिन (रात और दिन) में समास:",
    "a": "द्वन्द्व समास",
    "alts": [
      "द्विगु समास",
      "तत्पुरुष समास",
      "कर्मधारय",
      "अव्ययीभाव"
    ]
  },
  {
    "q": "\"जल\" का पर्यायवाची शब्द नहीं है?",
    "qHi": "कौन सा शब्द जल का पर्यायवाची नहीं है?",
    "a": "अनल (आग)",
    "alts": [
      "नीर",
      "वारि",
      "तोय",
      "अम्बु"
    ]
  },
  {
    "q": "मुहावरे \"ईद का चाँद होना\" का अर्थ क्या है?",
    "qHi": "मुहावरा: \"ईद का चाँद होना\"",
    "a": "बहुत दिनों बाद दिखाई देना",
    "alts": [
      "सुंदर होना",
      "रात में निकलना",
      "रूठ जाना",
      "चाँद देखना"
    ]
  },
  {
    "q": "\"सत्यवादी\" का विलोम शब्द क्या है?",
    "qHi": "सत्यवादी का विलोम:",
    "a": "मिथ्यावादी (झूठा)",
    "alts": [
      "कपट",
      "पापी",
      "अधर्मी",
      "दुष्ट"
    ]
  },
  {
    "q": "हिंदी भाषा की लिपि कौन सी है?",
    "qHi": "हिंदी भाषा किस लिपि में लिखी जाती है?",
    "a": "देवनागरी लिपि",
    "alts": [
      "रोमन",
      "गुरुमुखी",
      "फारसी",
      "ब्राह्मी"
    ]
  },
  {
    "q": "\"जो सब कुछ जानता हो\" - एक शब्द:",
    "qHi": "अनेक शब्दों के लिए एक शब्द:",
    "a": "सर्वज्ञ",
    "alts": [
      "अल्पज्ञ",
      "विद्वान",
      "सर्वव्यापी",
      "बहुज्ञ"
    ]
  },
  {
    "q": "सर्वनाम के कुल कितने भेद होते हैं?",
    "qHi": "हिंदी व्याकरण में सर्वनाम के भेद:",
    "a": "6 भेद",
    "alts": [
      "4 भेद",
      "5 भेद",
      "7 भेद",
      "3 भेद"
    ]
  },
  {
    "q": "\"हाथ कंगन को आरसी क्या\" लोकोक्ति का अर्थ:",
    "qHi": "लोकोक्ति: हाथ कंगन को आरसी क्या",
    "a": "प्रत्यक्ष को प्रमाण की आवश्यकता नहीं",
    "alts": [
      "कंगन पहनना",
      "शीशा देखना",
      "सुंदर आभूषण",
      "बिना हाथ के"
    ]
  },
  {
    "q": "शुद्ध वाक्य का चयन करें:",
    "qHi": "व्याकरण की दृष्टि से शुद्ध वाक्य:",
    "a": "मुझे केवल एक गिलास पानी चाहिए।",
    "alts": [
      "मेरे को पानी दो।",
      "कृपया करके पानी दीजिए।",
      "वह पानी को पीता है।",
      "पानी एक गिलास मुझे दो।"
    ]
  },
  {
    "q": "\"आँखों का तारा होना\" मुहावरे का अर्थ:",
    "qHi": "मुहावरा: आँखों का तारा होना",
    "a": "अत्यधिक प्रिय होना",
    "alts": [
      "कम दिखाई देना",
      "तारे गिनना",
      "आँख में दर्द",
      "गुस्सा होना"
    ]
  },
  {
    "q": "\"अंधकार\" का तद्भव रूप क्या है?",
    "qHi": "अंधकार का तद्भव रूप:",
    "a": "अंधेरा",
    "alts": [
      "रात",
      "काला",
      "छाया",
      "तिमिर"
    ]
  },
  {
    "q": "\"सज्जन\" का सही संधि विच्छेद क्या है?",
    "qHi": "सज्जन का संधि विच्छेद:",
    "a": "सत् + जन",
    "alts": [
      "सज + जन",
      "सद् + जन",
      "सज् + जन",
      "सत + अन"
    ]
  },
  {
    "q": "\"उत्थान\" का विलोम शब्द क्या है?",
    "qHi": "उत्थान का विलोम शब्द:",
    "a": "पतन",
    "alts": [
      "गिरावट",
      "विनाश",
      "अंत",
      "अपमान"
    ]
  },
  {
    "q": "हिंदी में कारक के कितने भेद माने गए हैं?",
    "qHi": "हिंदी व्याकरण में कुल कारक:",
    "a": "8 कारक",
    "alts": [
      "6 कारक",
      "7 कारक",
      "5 कारक",
      "9 कारक"
    ]
  },
  {
    "q": "\"फूल\" का तत्सम रूप क्या होता है?",
    "qHi": "फूल का संस्कृत/तत्सम रूप:",
    "a": "पुष्प",
    "alts": [
      "प्रसून",
      "कुसुम",
      "पंखुड़ी",
      "लता"
    ]
  }
];

export const socialQuestions: RawQuestion[] = [
  {
    "q": "What is the capital of Australia?",
    "qHi": "ऑस्ट्रेलिया की राजधानी क्या है?",
    "a": "Canberra",
    "alts": [
      "Sydney",
      "Melbourne",
      "Brisbane",
      "Perth"
    ]
  },
  {
    "q": "Which is the largest ocean on Earth covering over 30% of surface?",
    "qHi": "पृथ्वी का सबसे बड़ा महासागर कौन सा है?",
    "a": "Pacific Ocean (प्रशांत महासागर)",
    "alts": [
      "Atlantic Ocean",
      "Indian Ocean",
      "Arctic Ocean",
      "Southern Ocean"
    ]
  },
  {
    "q": "Who was the first President of Independent India?",
    "qHi": "स्वतंत्र भारत के प्रथम राष्ट्रपति कौन थे?",
    "a": "Dr. Rajendra Prasad",
    "alts": [
      "Dr. S. Radhakrishnan",
      "Jawaharlal Nehru",
      "Sardar Patel",
      "Lal Bahadur Shastri"
    ]
  },
  {
    "q": "Which plateau is known as the \"Roof of the World\"?",
    "qHi": "किस पठार को \"संसार की छत\" कहा जाता है?",
    "a": "Tibetan Plateau (पामीर/तिब्बत पठार)",
    "alts": [
      "Deccan Plateau",
      "Colorado Plateau",
      "Anatolian Plateau",
      "Bolivian Plateau"
    ]
  },
  {
    "q": "In which year did India adopt its Constitution (Republic Day)?",
    "qHi": "भारतीय संविधान किस वर्ष लागू हुआ था?",
    "a": "1950 (26 January)",
    "alts": [
      "1947",
      "1948",
      "1952",
      "1949"
    ]
  },
  {
    "q": "Which is the longest river in the world?",
    "qHi": "विश्व की सबसे लंबी नदी कौन सी है?",
    "a": "Nile (नील नदी)",
    "alts": [
      "Amazon",
      "Yangtze",
      "Mississippi",
      "Ganga"
    ]
  },
  {
    "q": "How many fundamental rights are guaranteed in Indian Constitution?",
    "qHi": "भारतीय संविधान में कितने मौलिक अधिकार दिए गए हैं?",
    "a": "6 Fundamental Rights",
    "alts": [
      "7 Rights",
      "5 Rights",
      "10 Rights",
      "8 Rights"
    ]
  },
  {
    "q": "Which latitude line passes through the middle of India?",
    "qHi": "भारत के मध्य से कौन सी अक्षांश रेखा गुजरती है?",
    "a": "Tropic of Cancer (कर्क रेखा)",
    "alts": [
      "Equator",
      "Tropic of Capricorn",
      "Arctic Circle",
      "Prime Meridian"
    ]
  },
  {
    "q": "Which Mughal Emperor built the Taj Mahal in Agra?",
    "qHi": "आगरा का ताजमहल किस मुगल शासक ने बनवाया था?",
    "a": "Shah Jahan",
    "alts": [
      "Akbar",
      "Jahangir",
      "Babur",
      "Aurangzeb"
    ]
  },
  {
    "q": "Which is the smallest continent by land area?",
    "qHi": "क्षेत्रफल की दृष्टि से सबसे छोटा महाद्वीप कौन सा है?",
    "a": "Australia",
    "alts": [
      "Europe",
      "Antarctica",
      "South America",
      "Africa"
    ]
  },
  {
    "q": "What is the highest mountain peak in the world?",
    "qHi": "विश्व की सर्वोच्च पर्वत चोटी कौन सी है?",
    "a": "Mount Everest (8,848.86 m)",
    "alts": [
      "K2 (Godwin Austen)",
      "Kanchenjunga",
      "Makalu",
      "Lhotse"
    ]
  },
  {
    "q": "Who gave the slogan \"Swaraj is my birthright and I shall have it\"?",
    "qHi": "\"स्वराज मेरा जन्मसिद्ध अधिकार है...\" नारा किसने दिया?",
    "a": "Bal Gangadhar Tilak",
    "alts": [
      "Subhash Chandra Bose",
      "Bhagat Singh",
      "Mahatma Gandhi",
      "Lala Lajpat Rai"
    ]
  },
  {
    "q": "Which state in India has the longest coastline?",
    "qHi": "भारत में सबसे लंबी तटरेखा वाला राज्य कौन सा है?",
    "a": "Gujarat",
    "alts": [
      "Tamil Nadu",
      "Maharashtra",
      "Andhra Pradesh",
      "Kerala"
    ]
  },
  {
    "q": "What is the currency of the United Kingdom?",
    "qHi": "यूनाइटेड किंगडम (UK) की मुद्रा क्या है?",
    "a": "Pound Sterling (£)",
    "alts": [
      "Euro (€)",
      "Dollar ($)",
      "Franc",
      "Yen (¥)"
    ]
  },
  {
    "q": "Which desert is the largest hot desert in the world?",
    "qHi": "विश्व का सबसे बड़ा गर्म मरुस्थल कौन सा है?",
    "a": "Sahara Desert (सहारा मरुस्थल)",
    "alts": [
      "Thar Desert",
      "Gobi Desert",
      "Kalahari Desert",
      "Atacama Desert"
    ]
  },
  {
    "q": "In which state are the historic Ajanta and Ellora caves located?",
    "qHi": "अजंता और एलोरा की गुफाएं किस राज्य में स्थित हैं?",
    "a": "Maharashtra",
    "alts": [
      "Madhya Pradesh",
      "Rajasthan",
      "Karnataka",
      "Odisha"
    ]
  },
  {
    "q": "Who wrote the National Anthem of India \"Jana Gana Mana\"?",
    "qHi": "भारत का राष्ट्रगान \"जन गण मन\" किसने लिखा था?",
    "a": "Rabindranath Tagore",
    "alts": [
      "Bankim Chandra Chattopadhyay",
      "Sarojini Naidu",
      "Kavi Pradeep",
      "Sri Aurobindo"
    ]
  },
  {
    "q": "Which imaginary line represents 0° Longitude?",
    "qHi": "0° देशांतर रेखा को क्या कहा जाता है?",
    "a": "Prime Meridian (ग्रीनविच रेखा)",
    "alts": [
      "Equator",
      "International Date Line",
      "Tropic of Cancer",
      "North Pole"
    ]
  },
  {
    "q": "Which gas layer in atmosphere shields Earth from harmful UV rays?",
    "qHi": "पराबैंगनी किरणों से हमारी रक्षा कौन सी गैस परत करती है?",
    "a": "Ozone Layer (O₃)",
    "alts": [
      "Nitrogen Layer",
      "Carbon Layer",
      "Methane Layer",
      "Hydrogen Layer"
    ]
  },
  {
    "q": "Which planet is closest to the Sun?",
    "qHi": "सूर्य के सबसे निकट कौन सा ग्रह है?",
    "a": "Mercury (बुध)",
    "alts": [
      "Venus",
      "Earth",
      "Mars",
      "Jupiter"
    ]
  }
];

export const computerQuestions: RawQuestion[] = [
  {
    "q": "What does \"CPU\" stand for in computing?",
    "qHi": "CPU का पूरा नाम क्या होता है?",
    "a": "Central Processing Unit",
    "alts": [
      "Central Program Unit",
      "Control Process Unit",
      "Compute Power Unit",
      "Core Processing Utility"
    ]
  },
  {
    "q": "Which keyboard shortcut is used to \"Undo\" the last action in Windows?",
    "qHi": "अंतिम क्रिया पूर्ववत (Undo) करने का शॉर्टकट क्या है?",
    "a": "Ctrl + Z",
    "alts": [
      "Ctrl + Y",
      "Ctrl + U",
      "Ctrl + X",
      "Ctrl + W"
    ]
  },
  {
    "q": "What is the primary function of RAM in a computer system?",
    "qHi": "कंप्यूटर में RAM का मुख्य कार्य क्या है?",
    "a": "Temporary fast working memory",
    "alts": [
      "Permanent data storage",
      "Displaying graphics",
      "Cooling processor",
      "Printing pages"
    ]
  },
  {
    "q": "What does \"URL\" stand for on the World Wide Web?",
    "qHi": "वेबसाइट पते में URL का पूरा नाम क्या है?",
    "a": "Uniform Resource Locator",
    "alts": [
      "Universal Radio Link",
      "Unified Resource Line",
      "Universal Routing Link",
      "User Reference Locator"
    ]
  },
  {
    "q": "How many bits are in one single Byte?",
    "qHi": "1 बाइट (Byte) में कितने बिट्स (Bits) होते हैं?",
    "a": "8 bits",
    "alts": [
      "4 bits",
      "16 bits",
      "32 bits",
      "64 bits"
    ]
  },
  {
    "q": "Which company developed the Android mobile operating system?",
    "qHi": "Android ऑपरेटिंग सिस्टम किस कंपनी द्वारा विकसित किया गया?",
    "a": "Google",
    "alts": [
      "Apple",
      "Microsoft",
      "Samsung",
      "IBM"
    ]
  },
  {
    "q": "What does \"HTTP\" stand for in web communication?",
    "qHi": "वेबसाइट प्रोटोकॉल HTTP का पूरा नाम क्या है?",
    "a": "HyperText Transfer Protocol",
    "alts": [
      "High Text Telecom Protocol",
      "Hyperlink Transmission Path",
      "Host Text Transport Process",
      "Home Terminal Transfer Portal"
    ]
  },
  {
    "q": "Which of the following is an open-source operating system?",
    "qHi": "ओपन-सोर्स ऑपरेटिंग सिस्टम कौन सा है?",
    "a": "Linux",
    "alts": [
      "Windows 11",
      "macOS",
      "iOS",
      "MS-DOS"
    ]
  },
  {
    "q": "Which device is used to connect multiple computers to the Internet?",
    "qHi": "कंप्यूटरों को इंटरनेट से जोड़ने वाला मुख्य उपकरण:",
    "a": "Router / Modem",
    "alts": [
      "Monitor",
      "Keyboard",
      "Webcam",
      "Sound Card"
    ]
  },
  {
    "q": "What does \"AI\" stand for in modern technology?",
    "qHi": "आधुनिक तकनीक में AI का पूरा रूप क्या है?",
    "a": "Artificial Intelligence",
    "alts": [
      "Automated Internet",
      "Advanced Interface",
      "Active Integration",
      "Array Intelligence"
    ]
  },
  {
    "q": "Which key is used to refresh the active web browser window?",
    "qHi": "वेब ब्राउज़र रिफ्रेश करने की शॉर्टकट कुंजी:",
    "a": "F5",
    "alts": [
      "F1",
      "F2",
      "F7",
      "F11"
    ]
  },
  {
    "q": "What is the standard permanent non-volatile storage drive in laptops?",
    "qHi": "लैपटॉप में स्थायी डेटा स्टोर करने वाली आधुनिक ड्राइव:",
    "a": "SSD (Solid State Drive)",
    "alts": [
      "RAM",
      "Cache",
      "ROM",
      "Register"
    ]
  },
  {
    "q": "Which programming language is known for web page interaction & logic?",
    "qHi": "वेबसाइट में इंटरैक्शन जोड़ने वाली मुख्य भाषा:",
    "a": "JavaScript",
    "alts": [
      "HTML",
      "CSS",
      "SQL",
      "Assembly"
    ]
  },
  {
    "q": "What does \"PDF\" stand for in document files?",
    "qHi": "दस्तावेज़ प्रारूप PDF का पूरा नाम क्या है?",
    "a": "Portable Document Format",
    "alts": [
      "Public Data File",
      "Printable Document Form",
      "Personal Data File",
      "Protected Document Format"
    ]
  },
  {
    "q": "Which of the following is considered an Input device?",
    "qHi": "इनमें से इनपुट डिवाइस (Input Device) कौन सा है?",
    "a": "Microphone / Mouse",
    "alts": [
      "Speaker",
      "Printer",
      "Monitor",
      "Projector"
    ]
  },
  {
    "q": "What does \"IP\" address stand for in computer networks?",
    "qHi": "नेटवर्क में IP का पूरा नाम क्या है?",
    "a": "Internet Protocol",
    "alts": [
      "Internal Process",
      "Integrated Program",
      "Internet Platform",
      "Interconnect Port"
    ]
  },
  {
    "q": "Which shortcut is used to select all text or files in a folder?",
    "qHi": "सभी फाइलों/टेक्स्ट को एक साथ सेलेक्ट करने का शॉर्टकट:",
    "a": "Ctrl + A",
    "alts": [
      "Ctrl + S",
      "Ctrl + C",
      "Ctrl + F",
      "Ctrl + Shift"
    ]
  },
  {
    "q": "What does \"GUI\" stand for in operating systems?",
    "qHi": "GUI का पूरा नाम क्या है?",
    "a": "Graphical User Interface",
    "alts": [
      "General User Index",
      "Global Utility Integration",
      "Graphic Universal Instruction",
      "Grid User Interface"
    ]
  },
  {
    "q": "1 Terabyte (TB) equals how many Gigabytes (GB)?",
    "qHi": "1 TB में कितने GB होते हैं?",
    "a": "1024 GB",
    "alts": [
      "1000 GB",
      "512 GB",
      "2048 GB",
      "100 GB"
    ]
  },
  {
    "q": "Which software is designed to protect systems from viruses and malware?",
    "qHi": "वायरस और मैलवेयर से कंप्यूटर को बचाने वाला सॉफ्टवेयर:",
    "a": "Antivirus",
    "alts": [
      "Spreadsheet",
      "Compiler",
      "Debugger",
      "Audio Player"
    ]
  }
];

export function generateMathQuestion(classLevel: number, difficulty: string): Question {
  const id = `math_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const count = difficulty === 'normal' ? 3 : difficulty === 'medium' ? 4 : 5;

  if (classLevel <= 3) {
    const type = Math.floor(Math.random() * 3);
    if (type === 0) {
      const a = Math.floor(Math.random() * 20) + 2;
      const b = Math.floor(Math.random() * 15) + 1;
      const sum = a + b;
      const opts = new Set<number>([sum]);
      while (opts.size < count) {
        opts.add(Math.max(1, sum + (Math.floor(Math.random() * 9) - 4)));
      }
      return {
        id,
        subject: 'mathematics',
        classLevel,
        difficulty,
        question: `Calculate: ${a} + ${b} = ?`,
        questionHindi: `जोड़िए: ${a} + ${b} का मान क्या होगा?`,
        options: Array.from(opts).map(String).sort(() => Math.random() - 0.5),
        correctAnswer: String(sum)
      };
    }
    if (type === 1) {
      const a = Math.floor(Math.random() * 25) + 10;
      const b = Math.floor(Math.random() * a) + 1;
      const diff = a - b;
      const opts = new Set<number>([diff]);
      while (opts.size < count) {
        opts.add(Math.max(0, diff + (Math.floor(Math.random() * 9) - 4)));
      }
      return {
        id,
        subject: 'mathematics',
        classLevel,
        difficulty,
        question: `Subtract: ${a} - ${b} = ?`,
        questionHindi: `घटाइए: ${a} में से ${b} गए तो कितने बचे?`,
        options: Array.from(opts).map(String).sort(() => Math.random() - 0.5),
        correctAnswer: String(diff)
      };
    }
    const n = Math.floor(Math.random() * 10) + 1;
    const dbl = n * 2;
    const opts = new Set<number>([dbl, dbl + 2, Math.max(1, dbl - 2), dbl + 4, dbl - 4]);
    return {
      id,
      subject: 'mathematics',
      classLevel,
      difficulty,
      question: `What is double of ${n} (${n} × 2)?`,
      questionHindi: `${n} का दोगुना (${n} × 2) कितना होता है?`,
      options: Array.from(opts).slice(0, count).map(String).sort(() => Math.random() - 0.5),
      correctAnswer: String(dbl)
    };
  }

  if (classLevel <= 6) {
    const type = Math.floor(Math.random() * 4);
    if (type === 0) {
      const a = Math.floor(Math.random() * 12) + 4;
      const b = Math.floor(Math.random() * 11) + 3;
      const prod = a * b;
      const opts = new Set<number>([prod, prod + a, prod - b, prod + 10, prod - 10]);
      return {
        id,
        subject: 'mathematics',
        classLevel,
        difficulty,
        question: `Multiply: ${a} × ${b} = ?`,
        questionHindi: `गुणा कीजिए: ${a} × ${b} का मान क्या है?`,
        options: Array.from(opts).slice(0, count).map(String).sort(() => Math.random() - 0.5),
        correctAnswer: String(prod)
      };
    }
    if (type === 1) {
      const divisor = Math.floor(Math.random() * 8) + 3;
      const quotient = Math.floor(Math.random() * 12) + 2;
      const dividend = divisor * quotient;
      const opts = new Set<number>([quotient, quotient + 1, Math.max(1, quotient - 1), quotient + 2, quotient + 3]);
      return {
        id,
        subject: 'mathematics',
        classLevel,
        difficulty,
        question: `Divide: ${dividend} ÷ ${divisor} = ?`,
        questionHindi: `भाग दीजिए: ${dividend} ÷ ${divisor} = ?`,
        options: Array.from(opts).slice(0, count).map(String).sort(() => Math.random() - 0.5),
        correctAnswer: String(quotient)
      };
    }
    if (type === 2) {
      const side = Math.floor(Math.random() * 12) + 3;
      const perimeter = side * 4;
      const opts = new Set<string>([`${perimeter} cm`, `${side * side} cm²`, `${side * 2} cm`, `${perimeter + 4} cm`, `${perimeter - 4} cm`]);
      return {
        id,
        subject: 'mathematics',
        classLevel,
        difficulty,
        question: `Perimeter of square with side ${side} cm = ?`,
        questionHindi: `${side} सेमी भुजा वाले वर्ग का परिमाप क्या होगा?`,
        options: Array.from(opts).slice(0, count).sort(() => Math.random() - 0.5),
        correctAnswer: `${perimeter} cm`
      };
    }
    const percent = [10, 20, 25, 50][Math.floor(Math.random() * 4)];
    const total = [100, 200, 300, 400, 500][Math.floor(Math.random() * 5)];
    const val = (percent / 100) * total;
    const opts = new Set<string>([String(val), String(val + 10), String(Math.max(5, val - 10)), String(val * 2), String(val + 25)]);
    return {
      id,
      subject: 'mathematics',
      classLevel,
      difficulty,
      question: `What is ${percent}% of ${total}?`,
      questionHindi: `${total} का ${percent}% कितना होगा?`,
      options: Array.from(opts).slice(0, count).sort(() => Math.random() - 0.5),
      correctAnswer: String(val)
    };
  }

  // Classes 7-10
  const type = Math.floor(Math.random() * 4);
  if (type === 0) {
    const num = Math.floor(Math.random() * 15) + 6;
    const sq = num * num;
    const opts = new Set<number>([sq, sq + num, (num - 1) * (num - 1), (num + 1) * (num + 1), sq + 15]);
    return {
      id,
      subject: 'mathematics',
      classLevel,
      difficulty,
      question: `What is the value of ${num}² (Square of ${num})?`,
      questionHindi: `${num} का वर्ग (${num}²) कितना होता है?`,
      options: Array.from(opts).slice(0, count).map(String).sort(() => Math.random() - 0.5),
      correctAnswer: String(sq)
    };
  }
  if (type === 1) {
    const a = Math.floor(Math.random() * 5) + 2;
    const x = Math.floor(Math.random() * 9) + 2;
    const c = Math.floor(Math.random() * 15) + 3;
    const rhs = a * x + c;
    const opts = new Set<number>([x, x + 1, Math.max(1, x - 1), x + 2, x + 3]);
    return {
      id,
      subject: 'mathematics',
      classLevel,
      difficulty,
      question: `Solve for x: ${a}x + ${c} = ${rhs}`,
      questionHindi: `हल करें: यदि ${a}x + ${c} = ${rhs} है, तो x = ?`,
      options: Array.from(opts).slice(0, count).map(String).sort(() => Math.random() - 0.5),
      correctAnswer: String(x)
    };
  }
  if (type === 2) {
    const r = [7, 14, 21][Math.floor(Math.random() * 3)];
    const circ = (22 / 7) * 2 * r;
    const opts = new Set<string>([`${circ} cm`, `${circ + 14} cm`, `${circ - 14} cm`, `${(22 / 7) * r * r} cm²`, `${circ * 2} cm`]);
    return {
      id,
      subject: 'mathematics',
      classLevel,
      difficulty,
      question: `Circumference of circle with radius ${r} cm (2πr) = ?`,
      questionHindi: `${r} सेमी त्रिज्या वाले वृत्त की परिधि क्या होगी?`,
      options: Array.from(opts).slice(0, count).sort(() => Math.random() - 0.5),
      correctAnswer: `${circ} cm`
    };
  }
  const pythSets = [
    { q: 'Hypotenuse for sides 3 & 4', ans: '5', alts: ['6', '7', '4.5', '8'] },
    { q: 'Hypotenuse for sides 6 & 8', ans: '10', alts: ['12', '14', '9', '11'] },
    { q: 'Hypotenuse for sides 5 & 12', ans: '13', alts: ['15', '14', '17', '11'] }
  ];
  const chosen = pythSets[Math.floor(Math.random() * pythSets.length)];
  return {
    id,
    subject: 'mathematics',
    classLevel,
    difficulty,
    question: `${chosen.q} = ?`,
    questionHindi: `पाइथागोरस प्रमेय: ${chosen.q} = ?`,
    options: [chosen.ans, ...chosen.alts].slice(0, count).sort(() => Math.random() - 0.5),
    correctAnswer: chosen.ans
  };
}

export function generateQuestions(
  subject: string,
  classLevel: number,
  difficulty: string,
  count = 20
): Question[] {
  const optCount = difficulty === 'normal' ? 3 : difficulty === 'medium' ? 4 : 5;
  const questions: Question[] = [];

  if (subject === 'mathematics') {
    for (let i = 0; i < count; i++) {
      questions.push(generateMathQuestion(classLevel, difficulty));
    }
  } else {
    let pool: RawQuestion[] = scienceQuestions;
    if (subject === 'english') pool = englishQuestions;
    else if (subject === 'hindi') pool = hindiQuestions;
    else if (subject === 'social_studies') pool = socialQuestions;
    else if (subject === 'computer') pool = computerQuestions;

    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, count);
    shuffled.forEach((q, idx) => {
      const opts = [q.a, ...[...q.alts].sort(() => Math.random() - 0.5)].slice(0, optCount);
      questions.push({
        id: `${subject}_${Date.now()}_${idx}_${Math.random().toString(36).substring(2, 6)}`,
        subject,
        classLevel,
        difficulty,
        question: q.q,
        questionHindi: q.qHi,
        options: opts.sort(() => Math.random() - 0.5),
        correctAnswer: q.a
      });
    });

    while (questions.length < count) {
      questions.push(generateMathQuestion(classLevel, difficulty));
    }
  }

  return questions.slice(0, count);
}
