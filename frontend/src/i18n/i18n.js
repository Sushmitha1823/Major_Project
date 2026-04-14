import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      // Navbar
      home: 'Home', waterIrrigation: 'Water Irrigation', landInfo: 'Land Info',
      landPrep: 'Land Prep', diseaseDetection: 'Disease Detection', schemes: 'Schemes',
      login: 'Login', logout: 'Logout', signup: 'Sign Up', profile: 'Profile',
      // Home
      heroTitle: 'AgriSmart', heroSubtitle: 'Comprehensive Farm Management Platform',
      heroDesc: 'Manage your farmland, monitor weather, detect plant diseases, track finances, and make smart decisions all in one place.',
      exploreFeatures: 'Explore Features', platformFeatures: 'Platform Features',
      featuresSubtitle: 'Everything you need to manage your farm efficiently',
      // Features
      waterIrrigationTitle: 'Water Irrigation', waterIrrigationDesc: 'Smart irrigation scheduling and water management for optimal crop growth.',
      landInfoTitle: 'Land Information', landInfoDesc: 'Track and manage your farmland details and current crop status.',
      landPrepTitle: 'Land Preparation', landPrepDesc: 'Get step-by-step land preparation guides based on soil and crop.',
      diseaseTitle: 'Disease Detection', diseaseDesc: 'Upload plant images to detect diseases using AI and get treatment recommendations.',
      schemesTitle: 'Government Schemes', schemesDesc: 'Browse and search agricultural government schemes and subsidies for farmers.',
      manageIrrigation: 'Manage Irrigation', manageLand: 'Manage Land',
      prepareLand: 'Prepare Land', detectDisease: 'Detect Disease', viewSchemes: 'View Schemes',
      // Land Info
      landName: 'Land Name', location: 'Location', area: 'Area (acres)',
      soilType: 'Soil Type', currentCrop: 'Current Crop', addLand: 'Add Land',
      myLands: 'My Lands', noLands: 'No lands added yet.', deleteLand: 'Delete',
      // Land Prep
      landPrepGuide: 'Land Preparation Guide', selectSoil: 'Select Soil Type',
      selectCrop: 'Select Target Crop', generateGuide: 'Generate Guide',
      prepSteps: 'Preparation Steps',
      // Disease
      uploadImage: 'Upload Plant Image', selectCrop: 'Select Crop',
      analyze: 'Analyze Image', detectionResults: 'Detection Results',
      diseaseName: 'Disease Name', description: 'Description',
      fertilizerRec: 'Recommended Fertilizer', pesticideRec: 'Recommended Pesticide',
      preventionTips: 'Prevention Tips', budgetRec: 'Budget-Based Recommendations',
      watchVideo: 'Watch Treatment Video', lowBudget: 'Low Budget',
      mediumBudget: 'Medium Budget', highBudget: 'High Budget',
      // Schemes
      govSchemes: 'Government Agricultural Schemes', searchSchemes: 'Search schemes...',
      eligibility: 'Eligibility', benefits: 'Benefits', learnMore: 'Learn More',
      // Chatbot
      chatPlaceholder: 'Ask about farming...', send: 'Send', listening: 'Listening...',
      selectCrop: 'Select crop...',
      // Auth
      emailAddress: 'Email Address', password: 'Password', fullName: 'Full Name',
      signupTitle: 'Create Account', loginTitle: 'Welcome Back',
      alreadyAccount: 'Already have an account?', noAccount: "Don't have an account?",
      // Irrigation
      comingSoon: 'Coming Soon', irrigationDesc: 'Smart Irrigation System with IoT integration is under development.',
      // Weather
      weather: 'Weather', weatherDesc: 'Get current weather and 5-day forecast for your location',
      enterCity: 'Enter Indian city name (e.g., Mumbai, Delhi, Bangalore)',
      getWeather: 'Get Weather', cityNotFound: 'City not found. Please try a different Indian city.',
      weatherConfigError: 'Weather service is not configured. Please contact administrator.',
      weatherFetchError: 'Failed to fetch weather data. Please try again.',
      humidity: 'Humidity', windSpeed: 'Wind Speed', fiveDayForecast: '5-Day Forecast',
      today: 'Today', tomorrow: 'Tomorrow', day2: 'Day 2', day3: 'Day 3', day4: 'Day 4',
      // Crop Rotation
      cropRotation: 'Crop Rotation', cropRotationDesc: 'Plan sustainable crop rotation patterns to improve soil health and yields',
      planRotation: 'Plan Rotation',
      // Crop Calendar
      cropCalendar: 'Crop Calendar', cropCalendarDesc: 'View seasonal crop schedules and optimal planting times for your region',
      viewCalendar: 'View Calendar',
      // Smart Chatbot
      smartChatbot: 'Smart Chatbot', smartChatbotDesc: 'Multilingual voice-enabled agricultural assistant providing expert farming guidance and crop care advice',
      chatWithBot: 'Chat with Bot',
      irrigationExtendedDesc: "We're building a powerful IoT-based irrigation management system to help you save water and maximize crop yield.",
      smartIrrigationSystem: 'Smart Irrigation System',
      underDevelopment: 'Under Development',
      developmentProgress: 'Development Progress',
      enterEmailEarlyAccess: 'Enter email for early access...',
      notifyMe: 'Notify Me',
      iotSoilSensors: 'IoT Soil Sensors',
      iotSoilSensorsDesc: 'Real-time soil moisture and temperature monitoring via wireless sensors.',
      aiScheduling: 'AI Scheduling',
      aiSchedulingDesc: 'ML-based irrigation schedules adapted to weather forecasts and crop stage.',
      remoteControl: 'Remote Control',
      remoteControlDesc: 'Control irrigation pumps and valves from your smartphone anywhere.',
      waterAnalytics: 'Water Analytics',
      waterAnalyticsDesc: 'Track water usage, efficiency metrics, and conservation insights.',
      weatherIntegration: 'Weather Integration',
      weatherIntegrationDesc: 'Auto-skip irrigation when rain is forecast. Save up to 40% water.',
      smartAlerts: 'Smart Alerts',
      smartAlertsDesc: 'Instant alerts for leaks, low pressure, or sensor failures.',
      plannedFeatures: 'Planned Features',
      // Common
      loading: 'Loading...', error: 'Error', success: 'Success', cancel: 'Cancel',
      // Validation
      allFieldsRequired: 'All fields are required.',
      invalidEmail: 'Invalid email format.',
      passwordMinLength: 'Password must be at least 6 characters.',
      passwordsNotMatch: 'Passwords do not match.',
      loginFailed: 'Login failed. Please try again.',
      registrationFailed: 'Registration failed. Please try again.',
      // Placeholders
      emailPlaceholder: 'you@example.com',
      passwordPlaceholder: '••••••••',
      namePlaceholder: 'John Doe',
      passwordMinPlaceholder: 'Min 6 characters',
      confirmPassword: 'Confirm Password',
      confirmPasswordPlaceholder: 'Repeat password',
      // Platform
      smartAgriculturePlatform: 'Smart Agriculture Platform'
    }
  },
  hi: {
    translation: {
      // Navbar
      home: 'होम', waterIrrigation: 'जल सिंचाई', landInfo: 'भूमि जानकारी',
      landPrep: 'भूमि तैयारी', diseaseDetection: 'रोग पहचान', schemes: 'योजनाएं',
      login: 'लॉगिन', logout: 'लॉगआउट', signup: 'साइन अप', profile: 'प्रोफाइल',
      // Home
      heroTitle: 'AgriSmart', heroSubtitle: 'व्यापक कृषि प्रबंधन मंच',
      heroDesc: 'अपनी कृषि भूमि प्रबंधित करें, मौसम की निगरानी करें, पौधों के रोग पहचानें, वित्त ट्रैक करें, और एक ही स्थान पर स्मार्ट निर्णय लें।',
      exploreFeatures: 'विशेषताएं देखें', platformFeatures: 'प्लेटफॉर्म विशेषताएं',
      featuresSubtitle: 'अपने खेत को कुशलतापूर्वक प्रबंधित करने के लिए सब कुछ',
      // Features
      waterIrrigationTitle: 'जल सिंचाई', waterIrrigationDesc: 'इष्टतम फसल वृद्धि के लिए स्मार्ट सिंचाई अनुसूची और जल प्रबंधन।',
      landInfoTitle: 'भूमि जानकारी', landInfoDesc: 'अपनी कृषि भूमि का विवरण और वर्तमान फसल की स्थिति ट्रैक करें और प्रबंधित करें।',
      landPrepTitle: 'भूमि तैयारी', landPrepDesc: 'मिट्टी और फसल के आधार पर चरण-दर-चरण भूमि तैयारी मार्गदर्शिका प्राप्त करें।',
      diseaseTitle: 'रोग पहचान', diseaseDesc: 'AI का उपयोग करके रोगों का पता लगाने के लिए पौधे की छवियां अपलोड करें और उपचार की सिफारिशें प्राप्त करें।',
      schemesTitle: 'सरकारी योजनाएं', schemesDesc: 'कृषकों के लिए कृषि सरकारी योजनाओं और सब्सिडी को ब्राउज़ और खोजें।',
      manageIrrigation: 'सिंचाई प्रबंधन', manageLand: 'भूमि प्रबंधन',
      prepareLand: 'भूमि तैयार करें', detectDisease: 'रोग पहचानें', viewSchemes: 'योजनाएं देखें',
      // Land Info
      landName: 'भूमि का नाम', location: 'स्थान', area: 'क्षेत्र (एकड़)',
      soilType: 'मिट्टी का प्रकार', currentCrop: 'वर्तमान फसल', addLand: 'भूमि जोड़ें',
      myLands: 'मेरी भूमि', noLands: 'अभी तक कोई भूमि नहीं जोड़ी गई।', deleteLand: 'हटाएं',
      // Land Prep
      landPrepGuide: 'भूमि तैयारी मार्गदर्शिका', selectSoil: 'मिट्टी का प्रकार चुनें',
      selectCrop: 'लक्ष्य फसल चुनें', generateGuide: 'मार्गदर्शिका बनाएं', prepSteps: 'तैयारी के चरण',
      // Disease
      uploadImage: 'पौधे की छवि अपलोड करें', selectCropType: 'फसल चुनें',
      analyze: 'छवि विश्लेषण करें', detectionResults: 'पहचान परिणाम',
      diseaseName: 'रोग का नाम', description: 'विवरण',
      fertilizerRec: 'अनुशंसित उर्वरक', pesticideRec: 'अनुशंसित कीटनाशक',
      preventionTips: 'रोकथाम के सुझाव', budgetRec: 'बजट-आधारित सिफारिशें',
      watchVideo: 'उपचार वीडियो देखें', lowBudget: 'कम बजट',
      mediumBudget: 'मध्यम बजट', highBudget: 'उच्च बजट',
      // Schemes
      govSchemes: 'सरकारी कृषि योजनाएं', searchSchemes: 'योजनाएं खोजें...',
      eligibility: 'पात्रता', benefits: 'लाभ', learnMore: 'अधिक जानें',
      // Chatbot
      chatPlaceholder: 'खेती के बारे में पूछें...', send: 'भेजें', listening: 'सुन रहा हूं...',
      selectCrop: 'फसल चुनें...',
      // Auth
      emailAddress: 'ईमेल पता', password: 'पासवर्ड', fullName: 'पूरा नाम',
      signup: 'खाता बनाएं', login: 'स्वागत है',
      alreadyAccount: 'पहले से खाता है?', noAccount: 'खाता नहीं है?',
      // Irrigation
      comingSoon: 'जल्द आ रहा है', irrigationDesc: 'IoT एकीकरण के साथ स्मार्ट सिंचाई प्रणाली विकास में है।',
      // Weather
      weather: 'मौसम', weatherDesc: 'अपने स्थान के लिए वर्तमान मौसम और 5-दिन का पूर्वानुमान प्राप्त करें',
      enterCity: 'भारतीय शहर का नाम दर्ज करें (जैसे, मुंबई, दिल्ली, बैंगलोर)',
      getWeather: 'मौसम प्राप्त करें', cityNotFound: 'शहर नहीं मिला। कृपया एक अलग भारतीय शहर आजमाएं।',
      weatherConfigError: 'मौसम सेवा कॉन्फ़िगर नहीं है। कृपया व्यवस्थापक से संपर्क करें।',
      weatherFetchError: 'मौसम डेटा प्राप्त करने में विफल। कृपया फिर से प्रयास करें।',
      humidity: 'आर्द्रता', windSpeed: 'हवा की गति', fiveDayForecast: '5-दिन का पूर्वानुमान',
      today: 'आज', tomorrow: 'कल', day2: 'दिन 2', day3: 'दिन 3', day4: 'दिन 4',
      // Crop Rotation
      cropRotation: 'फसल चक्र', cropRotationDesc: 'मिट्टी के स्वास्थ्य और पैदावार में सुधार के लिए स्थायी फसल चक्र पैटर्न की योजना बनाएं',
      planRotation: 'चक्र योजना बनाएं',
      // Crop Calendar
      cropCalendar: 'फसल कैलेंडर', cropCalendarDesc: 'अपने क्षेत्र के लिए मौसमी फसल अनुसूची और इष्टतम रोपण समय देखें',
      viewCalendar: 'कैलेंडर देखें',
      // Smart Chatbot
      smartChatbot: 'स्मार्ट चैटबॉट', smartChatbotDesc: 'बहुभाषी आवाज-सक्षम कृषि सहायक जो विशेष खेती मार्गदर्शन और फसल देखभाल सलाह प्रदान करता है',
      chatWithBot: 'बॉट के साथ चैट करें',
      // Common
      loading: 'लोड हो रहा है...', error: 'त्रुटि', success: 'सफल', cancel: 'रद्द करें',
      pleaseEnterCity: 'कृपया शहर का नाम दर्ज करें',
      // Validation
      allFieldsRequired: 'सभी फ़ील्ड अनिवार्य हैं।',
      invalidEmail: 'अमान्य ईमेल प्रारूप।',
      passwordMinLength: 'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।',
      passwordsNotMatch: 'पासवर्ड मेल नहीं खाते।',
      loginFailed: 'लॉगिन विफल। कृपया फिर से कोशिश करें।',
      registrationFailed: 'पंजीकरण विफल। कृपया फिर से कोशिश करें।',
      // Placeholders
      emailPlaceholder: 'आप@उदाहरण.कॉम',
      passwordPlaceholder: '••••••••',
      namePlaceholder: 'रमेश कुमार',
      passwordMinPlaceholder: 'न्यूनतम 6 अक्षर',
      confirmPassword: 'पासवर्ड की पुष्टि करें',
      confirmPasswordPlaceholder: 'पासवर्ड दोहराएं',
      // Platform
      smartAgriculturePlatform: 'स्मार्ट कृषि मंच'
    }
  },
  te: {
    translation: {
      // Navbar
      home: 'హోమ్', waterIrrigation: 'నీటిపారుదల', landInfo: 'భూమి సమాచారం',
      landPrep: 'భూమి సంసిద్ధత', diseaseDetection: 'వ్యాధి గుర్తింపు', schemes: 'పథకాలు',
      login: 'లాగిన్', logout: 'లాగవుట్', signup: 'సైన్ అప్', profile: 'ప్రొఫైల్',
      // Home
      heroTitle: 'AgriSmart', heroSubtitle: 'సమగ్ర వ్యవసాయ నిర్వహణ వేదిక',
      heroDesc: 'మీ వ్యవసాయ భూమిని నిర్వహించండి, వాతావరణాన్ని పర్యవేక్షించండి, మొక్కల వ్యాధులను గుర్తించండి, ఆర్థికాన్ని ట్రాక్ చేయండి, మరియు ఒకే ప్రదేశంలో స్మార్ట్ నిర్ణయాలు తీసుకోండి.',
      exploreFeatures: 'లక్షణాలు అన్వేషించండి', platformFeatures: 'ప్లాట్‌ఫారమ్ లక్షణాలు',
      featuresSubtitle: 'మీ పొలాన్ని సమర్థవంతంగా నిర్వహించడానికి అవసరమైన అన్నీ',
      // Features
      waterIrrigationTitle: 'నీటిపారుదల', waterIrrigationDesc: 'అత్యుత్తమ పంట ఎదుగుదల కోసం స్మార్ట్ నీటిపారుదల షెడ్యూలింగ్ మరియు నీటి నిర్వహణ.',
      landInfoTitle: 'భూమి సమాచారం', landInfoDesc: 'మీ వ్యవసాయ భూమి వివరాలు మరియు ప్రస్తుత పంట స్థితిని ట్రాక్ చేయండి మరియు నిర్వహించండి.',
      landPrepTitle: 'భూమి సంసిద్ధత', landPrepDesc: 'మట్టి మరియు పంట ఆధారంగా దశ-దశ-భూమి సంసిద్ధత మార్గదర్శకాలను పొందండి.',
      diseaseTitle: 'వ్యాధి గుర్తింపు', diseaseDesc: 'AI ఉపయోగించి వ్యాధులను గుర్తించడానికి మొక్కల చిత్రాలను అప్‌లోడ్ చేయండి మరియు చికిత్స సిఫార్సులను పొందండి.',
      schemesTitle: 'ప్రభుత్వ పథకాలు', schemesDesc: 'రైతుల కోసం వ్యవసాయ ప్రభుత్వ పథకాలు మరియు సబ్సిడీలను బ్రౌజ్ చేయండి మరియు శోధించండి.',
      manageIrrigation: 'నీటిపారుదల నిర్వహణ', manageLand: 'భూమి నిర్వహణ',
      prepareLand: 'భూమి సిద్ధం చేయండి', detectDisease: 'వ్యాధి గుర్తించండి', viewSchemes: 'పథకాలు చూడండి',
      // Land Info
      landName: 'భూమి పేరు', location: 'స్థానం', area: 'విస్తీర్ణం (ఎకరాలు)',
      soilType: 'మట్టి రకం', currentCrop: 'ప్రస్తుత పంట', addLand: 'భూమి జోడించు',
      myLands: 'నా భూములు', noLands: 'ఇంకా భూమి జోడించబడలేదు.', deleteLand: 'తొలగించు',
      // Land Prep
      landPrepGuide: 'భూమి సంసిద్ధత మార్గదర్శకం', selectSoil: 'మట్టి రకం ఎంచుకోండి',
      selectCrop: 'లక్ష్య పంట ఎంచుకోండి', generateGuide: 'మార్గదర్శకం రూపొందించండి', prepSteps: 'సంసిద్ధత దశలు',
      // Disease
      uploadImage: 'మొక్క చిత్రం అప్లోడ్ చేయండి', selectCropType: 'పంట ఎంచుకోండి',
      analyze: 'చిత్రం విశ్లేషించండి', detectionResults: 'గుర్తింపు ఫలితాలు',
      diseaseName: 'వ్యాధి పేరు', description: 'వివరణ',
      fertilizerRec: 'సిఫార్సు చేసిన ఎరువు', pesticideRec: 'సిఫార్సు చేసిన పురుగుమందు',
      preventionTips: 'నివారణ చిట్కాలు', budgetRec: 'బడ్జెట్-ఆధారిత సిఫార్సులు',
      watchVideo: 'చికిత్స వీడియో చూడండి', lowBudget: 'తక్కువ బడ్జెట్',
      mediumBudget: 'మధ్యమ బడ్జెట్', highBudget: 'అధిక బడ్జెట్',
      // Schemes
      govSchemes: 'ప్రభుత్వ వ్యవసాయ పథకాలు', searchSchemes: 'పథకాలు శోధించండి...',
      eligibility: 'అర్హత', benefits: 'ప్రయోజనాలు', learnMore: 'మరింత తెలుసుకోండి',
      // Chatbot
      chatPlaceholder: 'వ్యవసాయం గురించి అడగండి...', send: 'పంపు', listening: 'వింటున్నాను...',
      selectCrop: 'పంటను ఎంచుకోండి...',
      // Auth
      emailAddress: 'ఇమెయిల్ చిరునామా', password: 'పాస్‌వర్డ్', fullName: 'పూర్తి పేరు',
      signupTitle: 'ఖాతా సృష్టించండి', loginTitle: 'స్వాగతం',
      alreadyAccount: 'ఇప్పటికే ఖాతా ఉందా?', noAccount: 'ఖాతా లేదా?',
      // Irrigation
      comingSoon: 'త్వరలో వస్తుంది', irrigationDesc: 'IoT ఏకీకరణతో స్మార్ట్ నీటిపారుదల వ్యవస్థ అభివృద్ధిలో ఉంది.',
      // Weather
      weather: 'వాతావరణం', weatherDesc: 'మీ స్థానం కోసం ప్రస్తుత వాతావరణం మరియు 5-రోజుల అంచనా పొందండి',
      enterCity: 'భారతీయ నగరం పేరు నమోదు చేయండి (ఉదా., ముంబై, ఢిల్లీ, బెంగళూరు)',
      getWeather: 'వాతావరణం పొందండి', cityNotFound: 'నగరం కనుగొనబడలేదు. దయచేసి వేరొక భారతీయ నగరాన్ని ప్రయత్నించండి.',
      weatherConfigError: 'వాతావరణ సేవ కూర్చబడలేదు. దయచేసి నిర్వాహకుడిని సంప్రదించండి.',
      weatherFetchError: 'వాతావరణ డేటాను పొందడంలో విఫలమైంది. దయచేసి మళ్ళీ ప్రయత్నించండి.',
      humidity: 'ఆర్ద్రత', windSpeed: 'గాలి వేగం', fiveDayForecast: '5-రోజుల అంచనా',
      today: 'ఈరోజు', tomorrow: 'రేపు', day2: 'రోజు 2', day3: 'రోజు 3', day4: 'రోజు 4',
      // Crop Rotation
      cropRotation: 'పంట మార్పిడి', cropRotationDesc: 'మట్టి ఆరోగ్యం మరియు దిగుబడిని మెరుగుపరచడానికి స్థిరమైన పంట మార్పిడి నమూనాలను ప్రణాళిక చేయండి',
      planRotation: 'మార్పిడి ప్రణాళిక చేయండి',
      // Crop Calendar
      cropCalendar: 'పంట క్యాలెండర్', cropCalendarDesc: 'మీ ప్రాంతం కోసం సీజనల్ పంట షెడ్యూల్‌లు మరియు అత్యుత్తమ నాటడం సమయాలను చూడండి',
      viewCalendar: 'క్యాలెండర్ చూడండి',
      // Smart Chatbot
      smartChatbot: 'స్మార్ట్ చాట్‌బాట్', smartChatbotDesc: 'బహుభాషా వాయిస్-ఎనేబుల్ వ్యవసాయ సహాయకుడు నైపుణ్యం వ్యవసాయ మార్గదర్శకం మరియు పంట సంరక్షణ సలహా అందిస్తుంది',
      chatWithBot: 'బాట్‌తో చాట్ చేయండి',
      // Common
      loading: 'లోడవుతోంది...', error: 'లోపం', success: 'విజయవంతం', cancel: 'రద్దు చేయి',
      pleaseEnterCity: 'దయచేసి నగరం పేరు నమోదు చేయండి',
      // Validation
      allFieldsRequired: 'అన్ని ఫీల్డ్‌లు అవసరం.',
      invalidEmail: 'చెల్లని ఇమెయిల్ ఫార్మాట్.',
      passwordMinLength: 'పాస్‌వర్డ్ కనీసి 6 అక్షరాలు ఉండాలి.',
      passwordsNotMatch: 'పాస్‌వర్డ్‌లు సరిపోలడం లేదు.',
      loginFailed: 'లాగిన్ విఫలమైంది. దయచేసి మళ్ళీ ప్రయత్నించండి.',
      registrationFailed: 'నమోదు విఫలమైంది. దయచేసి మళ్ళీ ప్రయత్నించండి.',
      // Placeholders
      emailPlaceholder: 'మీ@ఉదాహరణ.కామ్',
      passwordPlaceholder: '••••••••',
      namePlaceholder: 'రమేష్ కుమార్',
      passwordMinPlaceholder: 'కనీసి 6 అక్షరాలు',
      confirmPassword: 'పాస్‌వర్డ్ నిర్ధారించండి',
      confirmPasswordPlaceholder: 'పాస్‌వర్డ్ పునరావృతం చేయండి',
      // Platform
      smartAgriculturePlatform: 'స్మార్ట్ వ్యవసాయ వేదిక'
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: true,
    detection: { order: ['localStorage', 'navigator'], caches: ['localStorage'] },
    interpolation: { escapeValue: false }
  });

export default i18n;
