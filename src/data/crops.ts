export type Season = "rabi" | "kharif" | "perennial";

export type Crop = {
  id: string;
  name: { en: string; mr: string };
  sowing: { en: string; mr: string };
  harvest: { en: string; mr: string };
  water: { en: string; mr: string };
  soil: { en: string; mr: string };
  tips: { en: string[]; mr: string[] };
  recommendedProducts: string[]; // product ids
  emoji: string;
};

export const seasons: { id: Season; name: { en: string; mr: string }; desc: { en: string; mr: string }; emoji: string }[] = [
  {
    id: "kharif",
    name: { en: "Kharif (Monsoon)", mr: "खरीप (पावसाळी)" },
    desc: { en: "Sown June–July with monsoon, harvested Sep–Oct.", mr: "जून–जुलैमध्ये पावसासोबत पेरणी, सप्टें–ऑक्टों कापणी." },
    emoji: "🌧️",
  },
  {
    id: "rabi",
    name: { en: "Rabi (Winter)", mr: "रब्बी (हिवाळी)" },
    desc: { en: "Sown Oct–Nov in cool weather, harvested Mar–Apr.", mr: "ऑक्टों–नोव्हेंमध्ये थंड हवामानात पेरणी, मार्च–एप्रिल कापणी." },
    emoji: "❄️",
  },
  {
    id: "perennial",
    name: { en: "Perennial / Cash Crops", mr: "बहुवार्षिक / नगदी पिके" },
    desc: { en: "Long-duration cash crops grown year-round.", mr: "वर्षभर घेतली जाणारी दीर्घकालीन नगदी पिके." },
    emoji: "🌳",
  },
];

export const crops: Record<Season, Crop[]> = {
  kharif: [
    {
      id: "cotton",
      name: { en: "Cotton", mr: "कापूस" },
      sowing: { en: "June – July", mr: "जून – जुलै" },
      harvest: { en: "October – January", mr: "ऑक्टोबर – जानेवारी" },
      water: { en: "Medium (600–800 mm)", mr: "मध्यम (६००–८०० मिमी)" },
      soil: { en: "Black cotton soil, well drained", mr: "काळी कसदार जमीन, चांगला निचरा" },
      tips: {
        en: ["Spray Grow Gold at flowering for more boll formation", "Use Aliator/Crystal for bollworm control", "Apply Humixo at sowing for better root growth"],
        mr: ["फुलोऱ्याच्या वेळी Grow Gold ची फवारणी करा - अधिक बोंडे", "बोंडअळी नियंत्रणासाठी Aliator/Crystal वापरा", "पेरणीच्या वेळी Humixo वापरा - उत्तम मुळे"],
      },
      recommendedProducts: ["grow-gold", "aliator", "crystal", "humixo"],
      emoji: "🌱",
    },
    {
      id: "soybean",
      name: { en: "Soybean", mr: "सोयाबीन" },
      sowing: { en: "June – July", mr: "जून – जुलै" },
      harvest: { en: "September – October", mr: "सप्टेंबर – ऑक्टोबर" },
      water: { en: "450–700 mm", mr: "४५०–७०० मिमी" },
      soil: { en: "Well-drained loamy soil", mr: "उत्तम निचरा होणारी पोयट्याची जमीन" },
      tips: {
        en: ["Apply A-Rich Humic at 25 DAS for vigour", "Spray Plant Booster at flowering", "Use Aliator for pod borer control"],
        mr: ["२५ दिवसांनी A-Rich Humic वापरा", "फुलोऱ्याच्या वेळी Plant Booster फवारा", "शेंग पोखरणाऱ्या अळीसाठी Aliator"],
      },
      recommendedProducts: ["a-rich-humic", "plant-booster", "aliator"],
      emoji: "🫘",
    },
    {
      id: "maize",
      name: { en: "Maize", mr: "मका" },
      sowing: { en: "June – July", mr: "जून – जुलै" },
      harvest: { en: "September – October", mr: "सप्टेंबर – ऑक्टोबर" },
      water: { en: "500–800 mm", mr: "५००–८०० मिमी" },
      soil: { en: "Loamy soil rich in organic matter", mr: "सेंद्रिय पदार्थांनी समृद्ध पोयट्याची जमीन" },
      tips: {
        en: ["Spray Grow Plus 25 & 45 DAS", "Apply Humixo through drip for soil health", "Use Crystal for stem borer"],
        mr: ["२५ व ४५ दिवसांनी Grow Plus फवारा", "ठिबकद्वारे Humixo वापरा", "खोडकिड्यासाठी Crystal"],
      },
      recommendedProducts: ["grow-plus", "humixo", "crystal"],
      emoji: "🌽",
    },
    {
      id: "rice",
      name: { en: "Rice / Paddy", mr: "भात" },
      sowing: { en: "June – July", mr: "जून – जुलै" },
      harvest: { en: "October – November", mr: "ऑक्टोबर – नोव्हेंबर" },
      water: { en: "High (1200+ mm) / flooded", mr: "जास्त (१२००+ मिमी) / भरलेले" },
      soil: { en: "Clay or clay-loam soil", mr: "चिकणमाती किंवा गाळयुक्त जमीन" },
      tips: {
        en: ["Use Metaxyl Gold for blast & sheath blight", "Spray Black Gold at tillering", "Add Stick Wet to every spray"],
        mr: ["करपा/शीथ ब्लाइटसाठी Metaxyl Gold", "फुटवा फुटतांना Black Gold फवारा", "प्रत्येक फवारणीत Stick Wet मिसळा"],
      },
      recommendedProducts: ["metaxyl-gold", "black-gold", "stick-wet"],
      emoji: "🌾",
    },
  ],
  rabi: [
    {
      id: "wheat",
      name: { en: "Wheat", mr: "गहू" },
      sowing: { en: "November – December", mr: "नोव्हेंबर – डिसेंबर" },
      harvest: { en: "March – April", mr: "मार्च – एप्रिल" },
      water: { en: "4–6 irrigations", mr: "४–६ पाण्याच्या पाळ्या" },
      soil: { en: "Well-drained loam, pH 6–7.5", mr: "उत्तम निचरा पोयटा, सामू ६–७.५" },
      tips: {
        en: ["Spray Grow Plus at tillering & booting", "Use Agri Sefron for rust & blight", "Apply A-Rich Humic for grain filling"],
        mr: ["फुटवा व बोंडावस्थेत Grow Plus फवारा", "तांबेरा/करपा साठी Agri Sefron", "दाणे भरण्यासाठी A-Rich Humic"],
      },
      recommendedProducts: ["grow-plus", "agri-sefron", "a-rich-humic"],
      emoji: "🌾",
    },
    {
      id: "gram",
      name: { en: "Gram / Chickpea (Harbhara)", mr: "हरभरा" },
      sowing: { en: "October – November", mr: "ऑक्टोबर – नोव्हेंबर" },
      harvest: { en: "February – March", mr: "फेब्रुवारी – मार्च" },
      water: { en: "2–3 light irrigations", mr: "२–३ हलक्या पाण्याच्या पाळ्या" },
      soil: { en: "Black soil, good drainage", mr: "काळी जमीन, चांगला निचरा" },
      tips: {
        en: ["Use Crystal for pod borer at flowering", "Spray Plant Booster for healthy pods", "Stick Wet for better spray coverage"],
        mr: ["फुलोऱ्यात घाटे अळीसाठी Crystal", "निरोगी शेंगांसाठी Plant Booster", "चांगल्या आवरणासाठी Stick Wet"],
      },
      recommendedProducts: ["crystal", "plant-booster", "stick-wet"],
      emoji: "🫛",
    },
    {
      id: "onion",
      name: { en: "Onion (Rabi)", mr: "कांदा (रब्बी)" },
      sowing: { en: "October – November (transplant)", mr: "ऑक्टोबर – नोव्हेंबर (रोपलावणी)" },
      harvest: { en: "March – April", mr: "मार्च – एप्रिल" },
      water: { en: "Drip recommended", mr: "ठिबक शिफारस केलेले" },
      soil: { en: "Sandy loam, rich in organic matter", mr: "वालुकामय पोयटा, सेंद्रिय खते" },
      tips: {
        en: ["Spray Metaxyl Gold against downy mildew", "Use Humixo through drip for bulb size", "Grow Gold during bulb formation"],
        mr: ["डाऊनी मिल्ड्यू साठी Metaxyl Gold", "कांद्याच्या आकारासाठी Humixo ठिबकद्वारे", "कांदा भरण्याच्या वेळी Grow Gold"],
      },
      recommendedProducts: ["metaxyl-gold", "humixo", "grow-gold"],
      emoji: "🧅",
    },
    {
      id: "tomato",
      name: { en: "Tomato", mr: "टोमॅटो" },
      sowing: { en: "October – November", mr: "ऑक्टोबर – नोव्हेंबर" },
      harvest: { en: "January – April", mr: "जानेवारी – एप्रिल" },
      water: { en: "Regular drip", mr: "नियमित ठिबक" },
      soil: { en: "Well-drained loam, pH 6–7", mr: "उत्तम निचरा पोयटा, सामू ६–७" },
      tips: {
        en: ["Agri Sefron for early blight", "Aliator for fruit borer", "Plant Booster every 15 days for yield"],
        mr: ["लवकर येणाऱ्या करप्यासाठी Agri Sefron", "फळ पोखरणाऱ्या अळीसाठी Aliator", "उत्पादनासाठी दर १५ दिवस Plant Booster"],
      },
      recommendedProducts: ["agri-sefron", "aliator", "plant-booster"],
      emoji: "🍅",
    },
  ],
  perennial: [
    {
      id: "grapes",
      name: { en: "Grapes", mr: "द्राक्षे" },
      sowing: { en: "Pruned April & October", mr: "एप्रिल व ऑक्टोबर छाटणी" },
      harvest: { en: "February – April", mr: "फेब्रुवारी – एप्रिल" },
      water: { en: "Drip irrigation only", mr: "फक्त ठिबक सिंचन" },
      soil: { en: "Well-drained, calcareous loam", mr: "उत्तम निचरा, चुनखडीयुक्त पोयटा" },
      tips: {
        en: ["Gibra at berry setting for size", "Metaxyl Gold for downy mildew", "Agri Sefron for powdery mildew", "Humixo drip for root activity"],
        mr: ["मणी सेटिंगच्या वेळी Gibra", "डाऊनीसाठी Metaxyl Gold", "भुरीसाठी Agri Sefron", "मुळांसाठी Humixo ठिबकद्वारे"],
      },
      recommendedProducts: ["gibra", "metaxyl-gold", "agri-sefron", "humixo"],
      emoji: "🍇",
    },
    {
      id: "sugarcane",
      name: { en: "Sugarcane", mr: "ऊस" },
      sowing: { en: "October–Nov or Feb–March", mr: "ऑक्टों–नोव्हें किंवा फेब्रु–मार्च" },
      harvest: { en: "10–14 months", mr: "१०–१४ महिने" },
      water: { en: "Heavy, year-round", mr: "जास्त, वर्षभर" },
      soil: { en: "Deep, fertile, well-drained", mr: "खोल, सुपीक, चांगला निचरा" },
      tips: {
        en: ["Gibra for internode elongation", "A-Rich Humic monthly via drip", "Crystal for stem borer", "Plant Booster spray every month"],
        mr: ["कांडीच्या वाढीसाठी Gibra", "दर महिन्याला A-Rich Humic ठिबक", "खोडकिड्यासाठी Crystal", "दरमहा Plant Booster"],
      },
      recommendedProducts: ["gibra", "a-rich-humic", "crystal", "plant-booster"],
      emoji: "🎋",
    },
    {
      id: "banana",
      name: { en: "Banana", mr: "केळी" },
      sowing: { en: "June – July (tissue culture)", mr: "जून – जुलै (टिश्यू कल्चर)" },
      harvest: { en: "11–14 months", mr: "११–१४ महिने" },
      water: { en: "Drip — daily", mr: "ठिबक — रोज" },
      soil: { en: "Rich loam, pH 6.5–7.5", mr: "समृद्ध पोयटा, सामू ६.५–७.५" },
      tips: {
        en: ["Humixo monthly for bunch weight", "Grow Plus for healthy leaves", "Agri Sefron for sigatoka leaf spot"],
        mr: ["घडाच्या वजनासाठी दरमहा Humixo", "निरोगी पानांसाठी Grow Plus", "सिगाटोका करप्यासाठी Agri Sefron"],
      },
      recommendedProducts: ["humixo", "grow-plus", "agri-sefron"],
      emoji: "🍌",
    },
    {
      id: "pomegranate",
      name: { en: "Pomegranate", mr: "डाळिंब" },
      sowing: { en: "Year-round (drip planted)", mr: "वर्षभर (ठिबकवर)" },
      harvest: { en: "5–6 months after bahar", mr: "बहारानंतर ५–६ महिने" },
      water: { en: "Drip irrigation", mr: "ठिबक सिंचन" },
      soil: { en: "Sandy loam, slightly alkaline", mr: "वालुकामय पोयटा, सौम्य क्षारीय" },
      tips: {
        en: ["Gibra at flowering for fruit set", "Agri Sefron for bacterial blight prevention", "Plant Booster for fruit colour & size"],
        mr: ["फुलोऱ्याच्या वेळी फळधारणेसाठी Gibra", "तेल्या प्रतिबंधासाठी Agri Sefron", "फळाच्या रंग व आकारासाठी Plant Booster"],
      },
      recommendedProducts: ["gibra", "agri-sefron", "plant-booster"],
      emoji: "🌰",
    },
  ],
};

export const getCrop = (season: Season, id: string) => crops[season]?.find((c) => c.id === id);
