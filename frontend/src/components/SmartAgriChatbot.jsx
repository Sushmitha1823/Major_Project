import React, { useState, useEffect, useRef } from 'react';
import cropDiseaseData from '../data/cropDiseaseData.json';

const SmartAgriChatbot = () => {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const recognitionRef = useRef(null);
  const voicesRef = useRef([]);
  const chatEndRef = useRef(null);

  // Supported crops with multilingual names
  const supportedCrops = [
    { en: 'Rice', hi: 'चावल', te: 'వరి' },
    { en: 'Cotton', hi: 'कपास', te: 'పండ్ల' },
    { en: 'Turmeric', hi: 'हल्दी', te: 'పసుపు' },
    { en: 'Sugarcane', hi: 'गन्ना', te: 'చెరకు' },
    { en: 'Wheat', hi: 'गेहूँ', te: 'గోధుమలు' },
    { en: 'Grape', hi: 'अंगूर', te: 'ద్రాక్ష' },
    { en: 'Apple', hi: 'सेब', te: 'ఆపిల్' },
    { en: 'Orange', hi: 'संतरा', te: 'నారింజ' },
    { en: 'Cherry', hi: 'चेरी', te: 'చెర్రీ' },
    { en: 'Mango', hi: 'आम', te: 'మామిడి' },
    { en: 'Tomato', hi: 'टमाटर', te: 'టమాటో' },
    { en: 'Potato', hi: 'आलू', te: 'బంగాళదుంప' },
    { en: 'Corn', hi: 'मक्का', te: 'మొక్కజొన్న' },
    { en: 'Onion', hi: 'प्याज', te: 'ఉల్లి' },
    { en: 'Cabbage', hi: 'पत्ता गोभी', te: 'క్యాబేజీ' }
  ];

  // Translation function
  const getTranslation = (key) => {
    const translations = {
      en: {
        typing: 'Bot is typing...',
        placeholder: 'Ask about crop diseases, fertilizers, pesticides...',
        listening: 'Listening...',
        speaking: 'Speaking...',
        welcome: 'Welcome to Smart Agriculture Assistant!',
        noCropDetected: 'Please mention a crop name (Rice, Wheat, Cotton, etc.)',
        noCropInfo: 'Sorry, I don\'t have information about',
        tryAnotherCrop: 'Please try another crop',
        unclearQuery: 'Please describe the problem clearly',
        wantFertilizer: 'Do you want fertilizer info?',
        wantPesticide: 'Need pesticide suggestions?',
        watchVideo: 'Watch Video',
        buyNow: 'Buy Now',
        tip1: '🌱 Ask specific questions about your crop',
        tip2: '🎤 Use voice input for convenience'
      },
      hi: {
        typing: 'बॉट टाइप कर रहा है...',
        placeholder: 'फसल रोग, उर्वरक, कीटनाशकों के बारे में पूछें...',
        listening: 'सुन रहा है...',
        speaking: 'बोल रहा है...',
        welcome: 'स्मार्ट कृषि सहायक में आपका स्वागत है!',
        noCropDetected: 'कृपया फसल का नाम बताएं (चावल, गेहूँ, कपास, आदि)',
        noCropInfo: 'क्षमा करें, मेरे पास जानकारी नहीं है',
        tryAnotherCrop: 'कृपया दूसरी फसल आजमाएं',
        unclearQuery: 'कृपया समस्या को स्पष्ट रूप से वर्णन करें',
        wantFertilizer: 'क्या आप उर्वरक की जानकारी चाहते हैं?',
        wantPesticide: 'कीटनाशक के सुझाव चाहिए?',
        watchVideo: 'वीडियो देखें',
        buyNow: 'अभी खरीदें',
        tip1: '🌱 अपनी फसल के बारे में विशिष्ट प्रश्न पूछें',
        tip2: '🎤 सुविधा के लिए वॉइस इनपुट का उपयोग करें'
      },
      te: {
        typing: 'బాట్ టైప్ చేస్తున్నాం...',
        placeholder: 'పంట రోగాలు, ఎరువులు, కీటకాల గురించి అడగండి...',
        listening: 'వింటోంది...',
        speaking: 'మాట్లాడుతోంది...',
        welcome: 'స్మార్ట్ వ్యవసాయ సహాయకులో స్వాగతం!',
        noCropDetected: 'దయచేసి పంట పేరు చెప్పండి (వరి, గోధుమలు, పండ్ల, మొదలైనవి)',
        noCropInfo: 'క్షమించండి, నాకు సమాచారం లేదు',
        tryAnotherCrop: 'దయచేసి మరో పంట ప్రయత్నించండి',
        unclearQuery: 'దయచేసి సమస్యను స్పష్టంగా వివరించండి',
        wantFertilizer: 'మీరు ఎరువుల సమాచారం కావాలా?',
        wantPesticide: 'కీటకనాశకాల సలహాలు కావాలా?',
        watchVideo: 'వీడియో చూడండి',
        buyNow: 'ఇప్పుడు కొనండి',
        tip1: '🌱 మీ పంట గురించి నిర్దిష్ట ప్రశ్నలు అడగండి',
        tip2: '🎤 సౌలభ్యం కోసం వాయిస్ ఇన్పుట్ ఉపయోగించండి'
      }
    };
    return translations[selectedLanguage][key] || translations.en[key];
  };

  // Get crop name in selected language
  const getCropName = (crop) => {
    if (!crop) return '';
    return crop[selectedLanguage] || crop.en || '';
  };

  // Initialize speech recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = selectedLanguage === 'hi' ? 'hi-IN' : selectedLanguage === 'te' ? 'te-IN' : 'en-US';

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInputText(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }

    // Initialize voices array and load voices properly
    let voices = [];
    
    const loadVoices = () => {
      voices = speechSynthesis.getVoices();
      voicesRef.current = voices;
      console.log('=== VOICES LOADED ===');
      console.log('Total voices available:', voices.length);
      
      // Check for specific language voices
      const enVoices = voices.filter(v => {
        const lang = v.lang.toLowerCase();
        return lang.includes('en') || lang.includes('us') || lang.includes('gb') || lang.includes('au');
      });
      const hiVoices = voices.filter(v => {
        const lang = v.lang.toLowerCase();
        return lang.includes('hi') || (lang.includes('in') && lang.includes('hi'));
      });
      const teVoices = voices.filter(v => {
        const lang = v.lang.toLowerCase();
        return lang.includes('te') || (lang.includes('in') && lang.includes('te'));
      });
      
      console.log('English voices found:', enVoices.length);
      console.log('Hindi voices found:', hiVoices.length);
      console.log('Telugu voices found:', teVoices.length);
      
      if (enVoices.length > 0) {
        console.log('English voices:', enVoices.slice(0, 3).map(v => `${v.name} (${v.lang})`));
      }
      if (hiVoices.length > 0) {
        console.log('Hindi voices:', hiVoices.slice(0, 3).map(v => `${v.name} (${v.lang})`));
      }
      if (teVoices.length > 0) {
        console.log('Telugu voices:', teVoices.slice(0, 3).map(v => `${v.name} (${v.lang})`));
      }
    };

    // Load voices immediately and also set up listener for voice changes
    loadVoices();
    
    if (speechSynthesis.onvoiceschanged !== undefined) {
      speechSynthesis.onvoiceschanged = loadVoices;
    }
    
    // Also reload voices periodically to ensure they're loaded
    const voiceLoadInterval = setInterval(() => {
      const currentVoices = speechSynthesis.getVoices();
      if (currentVoices.length > 0 && voices.length === 0) {
        loadVoices();
        clearInterval(voiceLoadInterval);
      }
    }, 100);

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      clearInterval(voiceLoadInterval);
    };
  }, []);

  // Initialize with welcome message
  useEffect(() => {
    const welcomeSuggestions = selectedLanguage === 'en'
      ? ['Select a crop from dropdown', 'Rice diseases', 'Wheat fertilizers', 'Cotton pests', 'Tomato care tips', 'Organic farming']
      : selectedLanguage === 'hi'
      ? ['ड्रॉपडाउन से फसल चुनें', 'चावल के रोग', 'गेहूँ के उर्वरक', 'कपास के कीट', 'टमाटर देखभाल', 'जैविक खेती']
      : ['డ్రాప్‌డౌన్ నుండి పంట ఎంచుకోండి', 'వరి వ్యాధులు', 'గోధుమల ఎరువులు', 'పండ్ల కీటకాలు', 'టమాటో సంరక్షణ', 'జైవిక వ్యవసాయం'];
    
    const welcomeText = selectedLanguage === 'en'
      ? '🌱 Welcome! Please select a crop from the dropdown above to get personalized advice, or ask any farming question.'
      : selectedLanguage === 'hi'
      ? '🌱 स्वागत! कृपया व्यक्तिगत सलाह प्राप्त करने के लिए ऊपर ड्रॉपडाउन से एक फसल चुनें, या कोई भी खेती प्रश्न पूछें।'
      : '🌱 స్వాగతం! వ్యక్తిగత సలహా పొందడానికి దయచేసి పైన డ్రాప్‌డౌన్ నుండి ఒక పంట ఎంచుకోండి, లేదా ఏదైనా వ్యవసాయ ప్రశ్న అడగండి।';
    
    const welcomeMessage = {
      text: welcomeText,
      sender: 'bot',
      timestamp: new Date(),
      suggestions: welcomeSuggestions
    };
    setMessages([welcomeMessage]);
  }, [selectedLanguage]);

  // Auto-scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Update recognition language when selected language changes
  useEffect(() => {
    if (recognitionRef.current) {
      recognitionRef.current.lang = selectedLanguage === 'hi' ? 'hi-IN' : selectedLanguage === 'te' ? 'te-IN' : 'en-US';
    }
  }, [selectedLanguage]);

  // Helper functions
  const detectCrop = (text) => {
    const lowerText = text.toLowerCase();
    return supportedCrops.find(crop => 
      crop.en.toLowerCase().includes(lowerText) ||
      crop.hi.toLowerCase().includes(lowerText) ||
      crop.te.toLowerCase().includes(lowerText)
    );
  };

  const detectIntent = (text) => {
    const lowerText = text.toLowerCase();
    if (lowerText.includes('disease') || lowerText.includes('sick') || lowerText.includes('problem') || 
        lowerText.includes('रोग') || lowerText.includes('बीमार') || lowerText.includes('వ్యాధి') || lowerText.includes('సమస్య')) {
      return 'disease';
    }
    if (lowerText.includes('fertilizer') || lowerText.includes('nutrient') || 
        lowerText.includes('उर्वरक') || lowerText.includes('पोषक') || lowerText.includes('ఎరువు') || lowerText.includes('పోషక')) {
      return 'fertilizer';
    }
    if (lowerText.includes('pesticide') || lowerText.includes('insect') || lowerText.includes('pest') || 
        lowerText.includes('कीटनाशक') || lowerText.includes('कीट') || lowerText.includes('కీటకాలు') || lowerText.includes('పెస్ట్')) {
      return 'pesticide';
    }
    return 'general';
  };

  const getDiseaseInfo = (cropName, symptoms) => {
    const cropData = cropDiseaseData[cropName];
    if (!cropData || !cropData.diseases) return null;
    
    return cropData.diseases.find(disease => 
      disease.symptoms.en.toLowerCase().includes(symptoms.toLowerCase()) ||
      disease.symptoms.hi.toLowerCase().includes(symptoms.toLowerCase()) ||
      disease.symptoms.te.toLowerCase().includes(symptoms.toLowerCase())
    );
  };

  // Generate response based on intent and crop
  const generateResponse = (inputText, intent, crop) => {
    if (!crop) {
      const cropSuggestions = supportedCrops.slice(0, 5).map(c => c[selectedLanguage]);
      const generalSuggestions = selectedLanguage === 'en'
        ? ['Rice diseases', 'Wheat fertilizers', 'Cotton pests', 'Tomato care tips', 'General farming advice']
        : selectedLanguage === 'hi'
        ? ['चावल के रोग', 'गेहूँ के उर्वरक', 'कपास के कीट', 'टमाटर देखभाल', 'सामान्य खेती सलाह']
        : ['వరి వ్యాధులు', 'గోధుమల ఎరువులు', 'పండ్ల కీటకాలు', 'టమాటో సంరక్షణ', 'సాధారణ వ్యవసాయ సలహా'];
      
      return {
        text: getTranslation('noCropDetected'),
        suggestions: [...cropSuggestions, ...generalSuggestions]
      };
    }

    const cropData = cropDiseaseData[crop.en];
    if (!cropData) {
      const cropName = getCropName(crop);
      return {
        text: `${getTranslation('noCropInfo')} ${cropName}. ${getTranslation('tryAnotherCrop')}`,
        suggestions: []
      };
    }

    const cropNameLocalized = getCropName(crop);

    switch (intent) {
      case 'disease':
        const symptoms = inputText.toLowerCase();
        const disease = getDiseaseInfo(crop.en, symptoms);
        
        if (disease) {
          const diseaseName = disease.name[selectedLanguage] || disease.name.en;
          const diseaseDescription = disease.description[selectedLanguage] || disease.description.en;
          const diseaseSymptoms = disease.symptoms[selectedLanguage] || disease.symptoms.en;
          const diseaseCauses = disease.causes[selectedLanguage] || disease.causes.en;
          const diseaseTreatment = (disease.treatment[selectedLanguage] || disease.treatment.en).join(', ');
          const diseasePrevention = (disease.prevention[selectedLanguage] || disease.prevention.en).join(', ');
          
          const responseText = selectedLanguage === 'en' 
            ? `Based on your description, your ${cropNameLocalized} may have **${diseaseName}**.\n\n**Description:** ${diseaseDescription}\n\n**Symptoms:** ${diseaseSymptoms}\n\n**Causes:** ${diseaseCauses}\n\n**Treatment:** ${diseaseTreatment}\n\n**Prevention:** ${diseasePrevention}`
            : selectedLanguage === 'hi'
            ? `आपके विवरण के आधार पर, आपके ${cropNameLocalized} में **${diseaseName}** हो सकता है।\n\n**विवरण:** ${diseaseDescription}\n\n**लक्षण:** ${diseaseSymptoms}\n\n**कारण:** ${diseaseCauses}\n\n**इलाज:** ${diseaseTreatment}\n\n**रोकथाम:** ${diseasePrevention}`
            : `మీ వివరణ ఆధారంగా, మీ ${cropNameLocalized}లో **${diseaseName}** ఉండవచ్చు।\n\n**వివరణ:** ${diseaseDescription}\n\n**లక్షణాలు:** ${diseaseSymptoms}\n\n**కారణాలు:** ${diseaseCauses}\n\n**చికిత్స:** ${diseaseTreatment}\n\n**నిరోధకం:** ${diseasePrevention}`;
          
          return {
            text: responseText,
            followUp: getTranslation('wantFertilizer'),
            products: disease.fertilizers.slice(0, 2),
            videos: disease.videos || []
          };
        }
        
        const diseaseNames = cropData.diseases.slice(0, 3).map(d => d.name[selectedLanguage] || d.name.en);
        const symptomSuggestions = selectedLanguage === 'en'
          ? ['Yellow leaves', 'Brown spots', 'Wilting plants', 'White patches', 'Root rot', 'Leaf curling']
          : selectedLanguage === 'hi'
          ? ['पीले पत्ते', 'भूरे धब्बे', 'मुरझाई पौधे', 'सफेद पैच', 'जड़ सड़न', 'पत्ती मुड़ना']
          : ['పసుపు ఆకులు', 'గోధుమ రంగు మచ్చలు', 'వాడిన మొక్కలు', 'తెల్లని ప్యాచీలు', 'వేర్లు చచ్చడం', 'ఆకులు చుట్టడం'];
        
        const suggestText = selectedLanguage === 'en'
          ? `For ${cropNameLocalized}, common issues include: ${diseaseNames.join(', ')}. Can you describe the symptoms?`
          : selectedLanguage === 'hi'
          ? `${cropNameLocalized} के लिए, सामान्य समस्याएं हैं: ${diseaseNames.join(', ')}. क्या आप लक्षणों का वर्णन कर सकते हैं?`
          : `${cropNameLocalized} కోసం, సాధారణ సమస్యలు: ${diseaseNames.join(', ')}. మీరు లక్షణాలను వివరించగలరా?`;
        
        return {
          text: suggestText,
          suggestions: [...diseaseNames, ...symptomSuggestions]
        };

      case 'fertilizer':
        const fertilizerList = cropData.fertilizers.slice(0, 4).join(', ');
        const fertilizerSuggestions = selectedLanguage === 'en'
          ? ['NPK fertilizers', 'Organic compost', 'Urea application', 'DAP fertilizer', 'Micronutrients', 'Soil testing']
          : selectedLanguage === 'hi'
          ? ['एनपीके उर्वरक', 'जैविक कम्पोस्ट', 'यूरिया उपयोग', 'डीएपी उर्वरक', 'सूक्ष्म पोषक', 'मिट्टी परीक्षण']
          : ['ఎన్పీకే ఎరువులు', 'జైవిక కంపోస్ట్', 'యూరియా వాడకం', 'డీఏపీ ఎరువు', 'సూక్ష్మ పోషకాలు', 'నేల పరీక్ష'];
        
        const fertilizerText = selectedLanguage === 'en'
          ? `For ${cropNameLocalized}, recommended fertilizers are:\n\n${fertilizerList}\n\nApply during growing season for best results.`
          : selectedLanguage === 'hi'
          ? `${cropNameLocalized} के लिए, अनुशंसित उर्वरक हैं:\n\n${fertilizerList}\n\nबेहतर परिणामों के लिए बढ़ते मौसम में लगाएं।`
          : `${cropNameLocalized} కోసం, సిఫార్సు చేసిన ఎరువులు:\n\n${fertilizerList}\n\nమంచి ఫలితాల కోసం పెరుగుదల సమయంలో వాడండి.`;
        
        return {
          text: fertilizerText,
          followUp: getTranslation('wantPesticide'),
          products: cropData.fertilizers.slice(0, 2),
          suggestions: fertilizerSuggestions
        };

      case 'pesticide':
        const pesticideList = cropData.pesticides.slice(0, 3).join(', ');
        const pesticideSuggestions = selectedLanguage === 'en'
          ? ['Insecticides', 'Fungicides', 'Herbicides', 'Biopesticides', 'Neem oil spray', 'Integrated pest management']
          : selectedLanguage === 'hi'
          ? ['कीटनाशक', 'फफूंदनाशक', 'खरपतवार नाशक', 'जैव-कीटनाशक', 'नीम तेल स्प्रे', 'समग्र कीट प्रबंधन']
          : ['కీటనాశకాలు', 'శిలీంధ్ర నాశకాలు', 'కలుప నాశకాలు', 'జీవ-కీటనాశకాలు', 'వేపు నూనె స్ప్రే', 'సమగ్ర కీట నియంత్రణ'];
        
        const pesticideText = selectedLanguage === 'en'
          ? `For ${cropNameLocalized}, common pests and solutions:\n\n${pesticideList}\n\nUse as directed and follow safety precautions.`
          : selectedLanguage === 'hi'
          ? `${cropNameLocalized} के लिए, सामान्य कीट और समाधान:\n\n${pesticideList}\n\nनिर्देशानुसार उपयोग करें और सुरक्षा एहतियात बरतें।`
          : `${cropNameLocalized} కోసం, సాధారణ కీటకాలు మరియు పరిష్కారాలు:\n\n${pesticideList}\n\nసూచనల మేరకు ఉపయోగించండి మరియు భద్రతా జాగ్రత్తలు పాటించండి.`;
        
        return {
          text: pesticideText,
          followUp: getTranslation('wantFertilizer'),
          products: cropData.pesticides.slice(0, 2),
          suggestions: pesticideSuggestions
        };

      default:
        const generalCare = cropData.general_care;
        const careText = typeof generalCare === 'object' ? 
          generalCare[selectedLanguage] || generalCare.en : 
          generalCare;
        
        const generalSuggestions = selectedLanguage === 'en'
          ? ['Planting time', 'Irrigation schedule', 'Soil preparation', 'Crop rotation', 'Harvesting techniques', 'Storage methods']
          : selectedLanguage === 'hi'
          ? ['रोपण समय', 'सिंचाई कार्यक्रम', 'मिट्टी तैयारी', 'फसल चक्र', 'कटाई तकनीक', 'भंडारण विधियां']
          : ['నాటడం సమయం', 'నీటిపాయుల షెడ్యూల్', 'నేల సిద్ధం', 'పంట మార్పుడు', 'పంట కోయడం పద్ధతులు', 'ిల్వ పద్ధతులు'];
        
        const careResponse = selectedLanguage === 'en'
          ? `${cropNameLocalized} care tips:\n\n• Plant in well-drained soil\n• Water regularly but don't overwater\n• Monitor for pests and diseases\n• Use appropriate fertilizers\n• Harvest at the right time`
          : selectedLanguage === 'hi'
          ? `${cropNameLocalized} देखभाल टिप्स:\n\n• अच्छी जल निकासी वाली मिट्टी में लगाएं\n• नियमित रूप से पानी दें लेकिन अधिक नहीं\n• कीटों और रोगों की निगरानी करें\n• उचित उर्वरक का उपयोग करें\n• सही समय पर कटाई करें`
          : `${cropNameLocalized} సంరక్షణ చిట్కాలు:\n\n• మంచి నీటి పారుదల ఉన్న నేలలో నాటండి\n• క్రమం తప్పకుండా నీరు ఇవ్వండి కానీ అధికంగా కాకు\n• కీటకాలు మరియు వ్యాధులపై పర్యవేక్షణ చేయండి\n• సరైన ఎరువులు ఉపయోగించండి\n• సరైన సమయంలో పంట కోయండి`;
        
        return {
          text: careResponse,
          followUp: getTranslation('wantFertilizer'),
          suggestions: generalSuggestions
        };
    }
  };

  // Handle message sending
  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage = { text: inputText, sender: 'user', timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    
    const detectedCrop = detectCrop(inputText);
    const intent = detectIntent(inputText);
    
    setInputText('');
    setIsTyping(true);

    // Simulate bot thinking time
    await new Promise(resolve => setTimeout(resolve, 1500));

    const response = generateResponse(inputText, intent, detectedCrop);
    const botMessage = {
      text: response.text,
      sender: 'bot',
      timestamp: new Date(),
      followUp: response.followUp,
      products: response.products,
      videos: response.videos,
      suggestions: response.suggestions
    };

    setMessages(prev => [...prev, botMessage]);
    setIsTyping(false);

    // Auto-speak response in selected language
    speakText(response.text);
  };

  // Handle quick action buttons
  const handleQuickAction = (action) => {
    if (!selectedCrop) {
      const noCropMessage = selectedLanguage === 'en'
        ? 'Please select a crop first from the dropdown above'
        : selectedLanguage === 'hi'
        ? 'कृपया पहले ड्रॉपडाउन से एक फसल चुनें'
        : 'దయచేసి ముందుగా డ్రాప్‌డౌన్ నుండి ఒక పంట ఎంచుకోండి';
      
      const botMessage = {
        text: noCropMessage,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
      return;
    }

    const cropName = getCropName(supportedCrops.find(c => c.en === selectedCrop));
    const queries = {
      disease: `My ${cropName} has yellow leaves and spots`,
      fertilizer: `What fertilizers should I use for ${cropName}?`,
      pesticide: `What pesticides work for ${cropName}?`,
      tips: `How should I take care of ${cropName}?`
    };

    setInputText(queries[action]);
  };

  // Voice input handling
  const startListening = () => {
    if (recognitionRef.current) {
      setIsListening(true);
      recognitionRef.current.start();
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  // Text-to-speech with proper language support
  const speakText = (text) => {
    console.log('=== SPEAK TEXT CALLED ===');
    console.log('Text to speak:', text);
    console.log('Selected language:', selectedLanguage);
    
    if ('speechSynthesis' in window) {
      // Cancel any ongoing speech
      speechSynthesis.cancel();
      
      // Wait a moment for voices to be available
      setTimeout(() => {
        const utterance = new SpeechSynthesisUtterance(text);
        
        // Set language based on selected language
        const langCode = selectedLanguage === 'hi' ? 'hi-IN' : selectedLanguage === 'te' ? 'te-IN' : 'en-US';
        utterance.lang = langCode;
        
        // Get current voices
        const voices = speechSynthesis.getVoices();
        console.log('Total voices available:', voices.length);
        
        // Check for specific language voices with more flexible matching
        const enVoices = voices.filter(v => {
          const lang = v.lang.toLowerCase();
          return lang.includes('en') || lang.includes('us') || lang.includes('gb') || lang.includes('au');
        });
        const hiVoices = voices.filter(v => {
          const lang = v.lang.toLowerCase();
          return lang.includes('hi') || (lang.includes('in') && lang.includes('hi'));
        });
        const teVoices = voices.filter(v => {
          const lang = v.lang.toLowerCase();
          return lang.includes('te') || (lang.includes('in') && lang.includes('te'));
        });
        
        console.log('English voices found:', enVoices.length);
        console.log('Hindi voices found:', hiVoices.length);
        console.log('Telugu voices found:', teVoices.length);
        
        let selectedVoice = null;
        let voiceMessage = '';
        
        // Priority 1: Exact language match
        if (selectedLanguage === 'en' && enVoices.length > 0) {
          selectedVoice = enVoices[0];
          voiceMessage = `Using English voice: ${selectedVoice.name} (${selectedVoice.lang})`;
        } else if (selectedLanguage === 'hi' && hiVoices.length > 0) {
          selectedVoice = hiVoices[0];
          voiceMessage = `Using Hindi voice: ${selectedVoice.name} (${selectedVoice.lang})`;
        } else if (selectedLanguage === 'te' && teVoices.length > 0) {
          selectedVoice = teVoices[0];
          voiceMessage = `Using Telugu voice: ${selectedVoice.name} (${selectedVoice.lang})`;
        }
        // Priority 2: Fallback to Hindi if Telugu not available
        else if (selectedLanguage === 'te' && hiVoices.length > 0) {
          selectedVoice = hiVoices[0];
          voiceMessage = `Telugu voice not found, using Hindi fallback: ${selectedVoice.name} (${selectedVoice.lang})`;
        }
        // Priority 3: Fallback to English if others not available
        else if (enVoices.length > 0) {
          selectedVoice = enVoices[0];
          voiceMessage = `Native voice not found, using English fallback: ${selectedVoice.name} (${selectedVoice.lang})`;
        }
        // Priority 4: Any available voice
        else if (voices.length > 0) {
          selectedVoice = voices[0];
          voiceMessage = `Using default voice: ${selectedVoice.name} (${selectedVoice.lang})`;
        }
        
        if (selectedVoice) {
          utterance.voice = selectedVoice;
          console.log(voiceMessage);
        } else {
          console.warn('No voices available at all!');
          // Show fallback message to user
          if (messages.length > 0) {
            const fallbackMessage = selectedLanguage === 'hi' 
              ? 'आवाज़ उपलब्ध नहीं है, अंग्रेज़ी में उपयोग करने का प्रयास करें'
              : selectedLanguage === 'te'
              ? 'వాయిస్ అందుబడలేదు, ఆంగ్లీష్‌లో ఉపయోగించడం దయచుకోండి'
              : 'Voice not supported, please use Google Chrome browser';
            
            const botMessage = {
              text: fallbackMessage,
              sender: 'bot',
              timestamp: new Date()
            };
            setMessages(prev => [...prev, botMessage]);
            return;
          }
        }
        
        // Set speech parameters for better quality
        utterance.rate = 0.9; // Slightly slower for clarity
        utterance.pitch = 1.0; // Normal pitch
        utterance.volume = 1.0; // Full volume
        
        utterance.onstart = () => {
          setIsSpeaking(true);
          console.log(`🎤 STARTED speaking in ${selectedLanguage}`);
        };
        
        utterance.onend = () => {
          setIsSpeaking(false);
          console.log(`🔇 FINISHED speaking in ${selectedLanguage}`);
        };
        
        utterance.onerror = (event) => {
          console.error('❌ Speech synthesis error:', event.error);
          setIsSpeaking(false);
          
          // Show error message to user
          const errorMessage = selectedLanguage === 'hi' 
            ? 'वाचने में त्रुटि हुई। कृपया बाद में प्रयास करें।'
            : selectedLanguage === 'te'
            ? 'విండింగ్‌లో లోపం. దయచేసి మళ్ళి ప్రయత్నించండి.'
            : 'Voice error occurred. Please try again.';
            
          const botMessage = {
            text: errorMessage,
            sender: 'bot',
            timestamp: new Date()
          };
          setMessages(prev => [...prev, botMessage]);
        };
        
        console.log(`🗣️ SPEAKING: "${text.substring(0, 50)}${text.length > 50 ? '...' : ''}" in ${selectedLanguage}`);
        speechSynthesis.speak(utterance);
        
      }, 100); // Small delay to ensure voices are loaded
      
    } else {
      console.warn('❌ Speech synthesis not supported in this browser');
      const notSupportedMessage = selectedLanguage === 'hi' 
        ? 'आपके ब्राउज़र में वाचन समर्थित नहीं है। कृपया Google Chrome का उपयोग करें।'
        : selectedLanguage === 'te'
        ? 'మీ బ్రౌజర్‌లో వాయిస్ మద్దలేదు. దయచేసి Google Chrome ఉపయోగించండి.'
        : 'Voice not supported in this browser. Please use Google Chrome.';
      
      const botMessage = {
        text: notSupportedMessage,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
    }
  };

  // Product Card Component
  const ProductCard = ({ product }) => (
    <div className="bg-white border border-green-200 rounded-lg p-3 mb-2">
      <div className="flex justify-between items-center">
        <div>
          <h4 className="font-semibold text-green-700">{product}</h4>
          <p className="text-xs text-gray-600">Recommended for your crop</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-orange-500 text-white px-3 py-1 rounded text-xs hover:bg-orange-600">
            Amazon
          </button>
          <button className="bg-blue-500 text-white px-3 py-1 rounded text-xs hover:bg-blue-600">
            Flipkart
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-t-2xl shadow-lg p-6 border-b border-green-200">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white text-xl">🤖</span>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">Smart Agriculture Assistant</h2>
                <p className="text-sm text-gray-600">Get expert advice for your crops</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <select 
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="en">English</option>
                <option value="hi">हिन्दी</option>
                <option value="te">తెలుగు</option>
              </select>
            </div>
          </div>

          {/* Crop Selection Dropdown */}
          <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
            <label className="text-sm font-semibold text-gray-700">
              {selectedLanguage === 'en' ? 'Select Crop:' : 
               selectedLanguage === 'hi' ? 'फसल चुनें:' : 
               'పంట ఎంచుకోండి:'}
            </label>
            <select 
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
            >
              <option value="">
                {selectedLanguage === 'en' ? 'Choose a crop...' : 
                 selectedLanguage === 'hi' ? 'फसल चुनें...' : 
                 'పంట ఎంచుకోండి...'}
              </option>
              {supportedCrops.map((crop, index) => (
                <option key={index} value={crop.en}>
                  {getCropName(crop)}
                </option>
              ))}
            </select>
            <button
              onClick={() => {
                if (selectedCrop) {
                  const cropName = getCropName(supportedCrops.find(c => c.en === selectedCrop));
                  setInputText(`Tell me about ${cropName}`);
                }
              }}
              disabled={!selectedCrop}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
            >
              {selectedLanguage === 'en' ? 'Ask About Crop' : 
               selectedLanguage === 'hi' ? 'फसल के बारे में पूछें' : 
               'పంట గురించి అడగండి'}
            </button>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="flex flex-wrap gap-2 justify-center">
            <button
              onClick={() => handleQuickAction('disease')}
              className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm font-medium"
            >
              🦠 {selectedLanguage === 'en' ? 'Disease Help' : 
                   selectedLanguage === 'hi' ? 'रोग सहायता' : 
                   'వ్యాధి సహాయం'}
            </button>
            <button
              onClick={() => handleQuickAction('fertilizer')}
              className="px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors text-sm font-medium"
            >
              🌾 {selectedLanguage === 'en' ? 'Fertilizer Info' : 
                   selectedLanguage === 'hi' ? 'उर्वरक जानकारी' : 
                   'ఎరువుల సమాచారం'}
            </button>
            <button
              onClick={() => handleQuickAction('pesticide')}
              className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm font-medium"
            >
              🐛 {selectedLanguage === 'en' ? 'Pesticide Help' : 
                   selectedLanguage === 'hi' ? 'कीटनाशक सहायता' : 
                   'కీటనాశకాల సహాయం'}
            </button>
            <button
              onClick={() => handleQuickAction('tips')}
              className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors text-sm font-medium"
            >
              💡 {selectedLanguage === 'en' ? 'Care Tips' : 
                   selectedLanguage === 'hi' ? 'देखभाल टिप्स' : 
                   'సంరక్షణ చిట్కాలు'}
            </button>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="bg-gray-50 p-4 h-96 overflow-y-auto">
          {messages.length === 0 && (
            <div className="text-center text-gray-500 mt-8">
              <div className="text-4xl mb-4">🌱</div>
              <p className="text-lg font-semibold">{getTranslation('welcome')}</p>
              <p className="text-sm mt-2">Ask me about crop diseases, fertilizers, and pesticides</p>
            </div>
          )}

          {messages.map((message, index) => (
            <div key={index} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} mb-4`}>
              <div className={`max-w-xs ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
                <div className={`px-4 py-3 rounded-2xl ${
                  message.sender === 'user' 
                    ? 'bg-green-600 text-white' 
                    : 'bg-white text-gray-800 shadow-md'
                }`}>
                  <p className="text-sm whitespace-pre-line">{message.text}</p>

                  {/* Product Recommendations */}
                  {message.products && (
                    <div className="mt-3">
                      {message.products.map((product, idx) => (
                        <ProductCard key={idx} product={product} />
                      ))}
                    </div>
                  )}

                  {/* Video Links */}
                  {message.videos && message.videos.length > 0 && (
                    <div className="mt-3">
                      {message.videos.map((video, idx) => (
                        <a
                          key={idx}
                          href={video.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-red-600 text-white px-3 py-1 rounded text-xs hover:bg-red-700 mr-2 mb-2"
                        >
                          📺 {getTranslation('watchVideo')}
                        </a>
                      ))}
                    </div>
                  )}

                  {/* Suggestions */}
                  {message.suggestions && (
                    <div className="mt-3">
                      <p className="text-xs font-semibold mb-2">Try asking about:</p>
                      <div className="flex flex-wrap gap-1">
                        {message.suggestions.map((suggestion, idx) => (
                          <button
                            key={idx}
                            onClick={() => setInputText(suggestion)}
                            className="bg-gray-200 text-gray-700 px-2 py-1 rounded text-xs hover:bg-gray-300"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Follow-up Questions */}
                  {message.followUp && (
                    <div className="mt-3">
                      <button
                        onClick={() => setInputText(message.followUp)}
                        className="bg-green-100 text-green-700 px-3 py-1 rounded text-xs hover:bg-green-200"
                      >
                        {message.followUp}
                      </button>
                    </div>
                  )}

                  <div className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString()}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-100 text-gray-800 px-4 py-3 rounded-2xl">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                  <span className="text-sm">{getTranslation('typing')}</span>
                </div>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t border-gray-200 p-4">
          <div className="flex gap-2">
            {/* Microphone Button */}
            <button
              onClick={isListening ? stopListening : startListening}
              className={`p-3 rounded-lg transition-colors ${
                isListening
                  ? 'bg-red-500 text-white animate-pulse'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
              disabled={!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)}
            >
              {isListening ? '🔴' : '🎤'}
            </button>

            {/* Text Input */}
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder={getTranslation('placeholder')}
              className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            {/* Speaker Button */}
            <button
              onClick={() => messages.length > 0 && speakText(messages[messages.length - 1].text)}
              className={`p-3 rounded-lg transition-colors ${
                isSpeaking
                  ? 'bg-blue-500 text-white animate-pulse'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
              disabled={!('speechSynthesis' in window)}
            >
              🔊
            </button>

            {/* Send Button */}
            <button
              onClick={handleSendMessage}
              disabled={!inputText.trim() || isTyping}
              className="bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              ➤
            </button>
          </div>

          {/* Voice Status */}
          {(isListening || isSpeaking) && (
            <div className="mt-2 text-center text-sm text-gray-600">
              {isListening && `🎤 ${getTranslation('listening')}`}
              {isSpeaking && `🔊 ${getTranslation('speaking')}`}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-white rounded-b-2xl shadow-lg p-4 border-t border-green-200">
          <div className="flex justify-between items-center text-sm text-gray-600">
            <div>{getTranslation('tip1')}</div>
            <div>{getTranslation('tip2')}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartAgriChatbot;
