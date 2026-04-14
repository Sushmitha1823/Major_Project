import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

// Import crop disease data
import cropDiseaseData from '../data/cropDiseaseData.json';

const SmartAgriChatbot = () => {
  const { t, i18n } = useTranslation();
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const chatEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const voicesRef = useRef([]);

  // Supported crops with multilingual names
  const supportedCrops = [
    { en: 'Rice', hi: 'चावल', te: 'బియ్యం' },
    { en: 'Cotton', hi: 'कपास', te: 'పత్తి' },
    { en: 'Turmeric', hi: 'हल्दी', te: 'పసుపు' },
    { en: 'Sugarcane', hi: 'गन्ना', te: 'చెరకు' },
    { en: 'Wheat', hi: 'गेहूं', te: 'గోధుమ' },
    { en: 'Grape', hi: 'अंगूर', te: 'ద్రాక్ష' },
    { en: 'Apple', hi: 'सेब', te: 'ఆపిల్' },
    { en: 'Orange', hi: 'संतरा', te: 'నారింజ' },
    { en: 'Cherry', hi: 'चेरी', te: 'చెర్రీ' },
    { en: 'Mango', hi: 'आम', te: 'మామిడి' },
    { en: 'Tomato', hi: 'टमाटर', te: 'టమాటో' },
    { en: 'Potato', hi: 'आलू', te: 'బంగాళీదుండ' },
    { en: 'Corn (Maize)', hi: 'मक्का', te: 'మొక్కజొన్న' },
    { en: 'Onion', hi: 'प्याज', te: 'ఉల్లి' },
    { en: 'Cabbage', hi: 'पत्तागोभी', te: 'క్యాబేజీ' }
  ];

  // Language translations
  const translations = {
    en: {
      title: 'Smart Agriculture Assistant',
      placeholder: 'Ask about crop diseases, fertilizers, pesticides...',
      checkDisease: 'Check Disease',
      fertilizerInfo: 'Fertilizer Info',
      pesticideInfo: 'Pesticide Info',
      cropTips: 'Crop Tips',
      selectCrop: 'Select Crop',
      listening: 'Listening...',
      speaking: 'Speaking...',
      typing: 'Bot is typing...',
      noCropDetected: 'Please specify a crop name',
      noCropInfo: "I don't have specific information about",
      tryAnotherCrop: "Please try another crop",
      unclearQuery: 'Please describe the problem clearly',
      wantFertilizer: 'Do you want fertilizer info?',
      wantPesticide: 'Need pesticide suggestions?',
      watchVideo: 'Watch Video',
      buyNow: 'Buy Now',
      welcome: 'Welcome to Smart Agriculture Assistant!',
      welcomeDesc: 'Ask me about crop diseases, fertilizers, pesticides, or farming tips',
      tip1: '💡 Tip: You can speak or type your questions',
      tip2: '🌾 Supporting 15 crops with expert advice'
    },
    hi: {
      title: 'स्मार्ट कृषि सहायक',
      placeholder: 'फसल रोग, उर्वरक, कीटनाशक के बारे में पूछें...',
      checkDisease: 'रोग जांचें',
      fertilizerInfo: 'उर्वरक जानकारी',
      pesticideInfo: 'कीटनाशक जानकारी',
      cropTips: 'फसल टिप्स',
      selectCrop: 'फसल चुनें',
      listening: 'सुन रहे हैं...',
      speaking: 'बोल रहे हैं...',
      typing: 'बॉट टाइप कर रहा है...',
      noCropDetected: 'कृपया फसल का नाम बताएं',
      noCropInfo: "मेरे पास विशिष्ट जानकारी नहीं है",
      tryAnotherCrop: "कृपया दूसरी फसल आज़माएं",
      unclearQuery: 'कृपया समस्या को स्पष्ट रूप से वर्णन करें',
      wantFertilizer: 'क्या आप उर्वरक जानकारी चाहते हैं?',
      wantPesticide: 'क्या आप कीटनाशक सुझाव चाहते हैं?',
      watchVideo: 'वीडियो देखें',
      buyNow: 'अभी खरीदें',
      welcome: 'स्मार्ट कृषि सहायक में आपका स्वागत है!',
      welcomeDesc: 'फसल रोग, उर्वरक, कीटनाशक, या खेती टिप्स के बारे में पूछें',
      tip1: '💡 टिप: आप बोल या टाइप करके प्रश्न पूछ सकते हैं',
      tip2: '🌾 15 फसलों के लिए विशेषज्ञ सलाहा'
    },
    te: {
      title: 'స్మార్ట్ వ్యవసాయ సహాయకుడు',
      placeholder: 'పంట రోగాలు, ఎరువులు, కీటకాల గురించి అడగండి...',
      checkDisease: 'రోగాన్ని తనిఖీ చేయండి',
      fertilizerInfo: 'ఎరువు సమాచారం',
      pesticideInfo: 'కీటకాల సమాచారం',
      cropTips: 'పంట చిట్కాలు',
      selectCrop: 'పంటను ఎంచుకోండి',
      listening: 'వింటున్నాం...',
      speaking: 'మాట్లాడుతున్నాం...',
      typing: 'బాట్ టైప్ చేస్తున్నాం...',
      noCropDetected: 'దయచేసి పంట పేరును తెలియజేయండి',
      noCropInfo: "నాకు నిర్దిష్ట సమాచారం లేదు",
      tryAnotherCrop: "దయచేసి మరో పంటను ప్రయత్నించండి",
      unclearQuery: 'దయచేసి సమస్యను స్పష్టంగా వివరించండి',
      wantFertilizer: 'మీకు ఎరువు సమాచారం కావాలా?',
      wantPesticide: 'మీకు కీటకాల సూచనలు కావాలా?',
      watchVideo: 'వీడియో చూడండి',
      buyNow: 'ఇప్పుడే కొనండి',
      welcome: 'స్మార్ట్ వ్యవసాయ సహాయకుడుకు స్వాగతం!',
      welcomeDesc: 'పంట రోగాలు, ఎరువులు, కీటకాలు, లేదా వ్యవసాయ చిట్కాల గురించి అడగండి',
      tip1: '💡 చిట్కా: మీరు మాట్లాడి లేదా టైప్ చేసి ప్రశ్నలు అడగవచ్చు',
      tip2: '🌾 15 పంటలకు నిపుణుల సలహా'
    }
  };

  // Initialize speech recognition and synthesis
  useEffect(() => {
    // Initialize speech recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      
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
      const enVoices = voices.filter(v => v.lang.toLowerCase().includes('en'));
      const hiVoices = voices.filter(v => v.lang.toLowerCase().includes('hi'));
      const teVoices = voices.filter(v => v.lang.toLowerCase().includes('te'));
      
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

  // Update speech recognition language when selected language changes
  useEffect(() => {
    if (recognitionRef.current) {
      recognitionRef.current.lang = selectedLanguage === 'hi' ? 'hi-IN' : selectedLanguage === 'te' ? 'te-IN' : 'en-US';
    }
    console.log('Language changed to:', selectedLanguage);
  }, [selectedLanguage]);

  // Auto scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Get translation for current language
  const getTranslation = (key) => {
    return translations[selectedLanguage][key] || key;
  };

  // Get crop name in selected language
  const getCropName = (cropName) => {
    if (typeof cropName === 'object') {
      return cropName[selectedLanguage] || cropName.en;
    }
    const crop = supportedCrops.find(c => c.en === cropName);
    return crop ? crop[selectedLanguage] : cropName;
  };

  // Detect crop from user message
  const detectCrop = (message) => {
    const lowerMessage = message.toLowerCase();
    
    for (const crop of supportedCrops) {
      // Check in all languages
      if (lowerMessage.includes(crop.en.toLowerCase()) ||
          lowerMessage.includes(crop.hi.toLowerCase()) ||
          lowerMessage.includes(crop.te.toLowerCase())) {
        return crop.en; // Return English key for data lookup
      }
    }
    
    // Check selected crop
    if (selectedCrop) {
      const selectedCropData = supportedCrops.find(c => c.en === selectedCrop);
      if (selectedCropData) {
        const cropName = selectedCropData[selectedLanguage];
        if (lowerMessage.includes(cropName.toLowerCase())) {
          return selectedCrop;
        }
      }
    }
    
    return selectedCrop || '';
  };

  // Detect user intent
  const detectIntent = (message) => {
    const lowerMessage = message.toLowerCase();
    
    // Disease keywords in all languages
    const diseaseKeywords = [
      'disease', 'sick', 'symptom', 'yellow', 'spots', 'wilting', 'dying', 'dead', 'white', 'black', 'red',
      'रोग', 'बीमार', 'लक्षण', 'पीला', 'धब्बा', 'मुरझाना', 'मरना', 'सफेद', 'काला', 'लाल',
      'రోగం', 'చాలా', 'లక్షణాలు', 'పసుపు', 'మచ్చలు', 'వాడిపోవడం', 'చనిపిపోవడం', 'తెలుపు', 'నల్లా', 'ఎరుపు'
    ];
    
    // Fertilizer keywords
    const fertilizerKeywords = [
      'fertilizer', 'nutrient', 'growth', 'उर्वरक', 'पोषक', 'विकास',
      'ఎరువు', 'పోషకాలు', 'ఎదుగుదల'
    ];
    
    // Pesticide keywords
    const pesticideKeywords = [
      'pesticide', 'insect', 'bugs', 'कीटनाशक', 'कीट', 'बग',
      'కీటకాలు', 'పురుగులు', 'బగ్స్'
    ];
    
    if (diseaseKeywords.some(keyword => lowerMessage.includes(keyword))) {
      return 'disease';
    }
    if (fertilizerKeywords.some(keyword => lowerMessage.includes(keyword))) {
      return 'fertilizer';
    }
    if (pesticideKeywords.some(keyword => lowerMessage.includes(keyword))) {
      return 'pesticide';
    }
    return 'general';
  };

  // Get disease information from dataset
  const getDiseaseInfo = (crop, symptoms) => {
    const cropData = cropDiseaseData[crop];
    if (!cropData) return null;

    // Simple symptom matching
    for (const disease of cropData.diseases) {
      const diseaseName = disease.name[selectedLanguage] || disease.name.en;
      const diseaseSymptoms = disease.symptoms[selectedLanguage] || disease.symptoms.en;
      const diseaseDescription = disease.description[selectedLanguage] || disease.description.en;
      
      if (symptoms.some(symptom => 
        diseaseSymptoms.toLowerCase().includes(symptom.toLowerCase()) ||
        diseaseName.toLowerCase().includes(symptom.toLowerCase()) ||
        diseaseDescription.toLowerCase().includes(symptom.toLowerCase())
      )) {
        return disease;
      }
    }

    // Return first disease if no match
    return cropData.diseases[0];
  };

  // Generate response based on intent and crop
  const generateResponse = (message, intent, crop) => {
    const t = getTranslation;
    
    if (!crop) {
      const cropSuggestions = supportedCrops.slice(0, 5).map(c => c[selectedLanguage]);
      return {
        text: t('noCropDetected'),
        suggestions: cropSuggestions
      };
    }

    const cropData = cropDiseaseData[crop];
    if (!cropData) {
      const cropName = getCropName({ en: crop });
      return {
        text: `${t('noCropInfo')} ${cropName}. ${t('tryAnotherCrop')}`,
        suggestions: []
      };
    }

    const cropNameLocalized = getCropName(cropData.name);

    switch (intent) {
      case 'disease':
        const symptoms = message.toLowerCase().match(/\b(yellow|brown|spots|wilting|dying|dead|white|black|red|पीला|भूरा|मुरझाया|मरा|सफेद|काला|लाल|పసుపు|బ్రౌన్|మచ్చలు|వాడి|చని|తెలుపు|నల్లా|ఎరుపు)\b/g) || [];
        const disease = getDiseaseInfo(crop, symptoms);
        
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
: `మీ ${cropNameLocalized} వివరణ ఆధారంగా, మీ ${cropNameLocalized}లో **${diseaseName}** ఉండవచ్చు.\n\n**వివరణ:** ${diseaseDescription}\n\n**లక్షణాలు:** ${diseaseSymptoms}\n\n**కారణాలు:** ${diseaseCauses}\n\n**చికిత్స:** ${diseaseTreatment}\n\n**నిరోధకం:** ${diseasePrevention}`;
          
return {
text: responseText,
followUp: t('wantFertilizer'),
products: disease.fertilizers.slice(0, 2),
videos: disease.videos || []
};
}
        
const diseaseNames = cropData.diseases.slice(0, 3).map(d => d.name[selectedLanguage] || d.name.en);
const suggestText = selectedLanguage === 'en'
? `For ${cropNameLocalized}, common issues include: ${diseaseNames.join(', ')}. Can you describe the symptoms?`
: selectedLanguage === 'hi'
? `${cropNameLocalized} के लिए, सामान्य समस्याएं हैं: ${diseaseNames.join(', ')}. क्या आप लक्षणों का वर्णन कर सकते हैं?`
: `${cropNameLocalized} కోసం, సాధారణ సమస్యలు: ${diseaseNames.join(', ')}. మీరు లక్షణాలను వివరించగలరా?`;
        
return {
text: suggestText,
suggestions: diseaseNames
};
        return {
          text: suggestText,
          suggestions: diseaseNames
        };

      case 'fertilizer':
        const fertilizerList = cropData.fertilizers.slice(0, 4).join(', ');
        const fertilizerText = selectedLanguage === 'en'
          ? `For ${cropNameLocalized}, recommended fertilizers are:\n\n${fertilizerList}\n\nApply during growing season for best results.`
          : selectedLanguage === 'hi'
          ? `${cropNameLocalized} के लिए, अनुशंसित उर्वरक हैं:\n\n${fertilizerList}\n\nबेहतर परिणामों के लिए बढ़ते मौसम में लगाएं।`
          : `${cropNameLocalized} కోసం, సిఫార్సు చేసిన ఎరువులు:\n\n${fertilizerList}\n\nమంచి ఫలితాల కోసం పెరుగుదల సమయంలో వాడండి.`;
        
        return {
          text: fertilizerText,
          followUp: t('wantPesticide'),
          products: cropData.fertilizers.slice(0, 2)
        };

      case 'pesticide':
        const pesticideList = cropData.pesticides.slice(0, 3).join(', ');
        const pesticideText = selectedLanguage === 'en'
          ? `For ${cropNameLocalized}, common pests and solutions:\n\n${pesticideList}\n\nUse as directed and follow safety precautions.`
          : selectedLanguage === 'hi'
          ? `${cropNameLocalized} के लिए, सामान्य कीट और समाधान:\n\n${pesticideList}\n\nनिर्देशानुसार उपयोग करें और सुरक्षा एहतियात बरतें।`
          : `${cropNameLocalized} కోసం, సాధారణ కీటకాలు మరియు పరిష్కారాలు:\n\n${pesticideList}\n\nసూచనల మేరకు ఉపయోగించండి మరియు భద్రతా జాగ్రత్తలు పాటించండి.`;
        
        return {
          text: pesticideText,
          followUp: t('wantFertilizer'),
          products: cropData.pesticides.slice(0, 2)
        };

      default:
        const generalCare = cropData.general_care;
        const careText = typeof generalCare === 'object' ? 
          generalCare[selectedLanguage] || generalCare.en : 
          generalCare;
        
        const careResponse = selectedLanguage === 'en'
          ? `${cropNameLocalized} care tips:\n\n• Plant in well-drained soil\n• Water regularly but don't overwater\n• Monitor for pests and diseases\n• Use appropriate fertilizers\n• Harvest at the right time`
          : selectedLanguage === 'hi'
          ? `${cropNameLocalized} देखभाल टिप्स:\n\n• अच्छी जल निकासी वाली मिट्टी में लगाएं\n• नियमित रूप से पानी दें लेकिन अधिक नहीं\n• कीटों और रोगों की निगरानी करें\n• उचित उर्वरक का उपयोग करें\n• सही समय पर कटाई करें`
          : `${cropNameLocalized} సంరక్షణ చిట్కాలు:\n\n• మంచి నీటి పారుదల ఉన్న నేలలో నాటండి\n• క్రమం తప్పకుండా నీరు ఇవ్వండి కానీ అధికంగా కాకు\n• కీటకాలు మరియు వ్యాధులపై పర్యవేక్షణ చేయండి\n• సరైన ఎరువులు ఉపయోగించండి\n• సరైన సమయంలో పంట కోయండి`;
        
        return {
          text: careResponse,
          followUp: t('wantFertilizer')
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
    const queries = {
      disease: `My ${getCropName(supportedCrops.find(c => c.en === selectedCrop))} has yellow leaves and spots`,
      fertilizer: `What fertilizers should I use for ${getCropName(supportedCrops.find(c => c.en === selectedCrop))}?`,
      pesticide: `What pesticides work for ${getCropName(supportedCrops.find(c => c.en === selectedCrop))}?`,
      tips: `How should I take care of ${getCropName(supportedCrops.find(c => c.en === selectedCrop))}?`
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
      
      return {
            text: responseText,
            followUp: t('wantFertilizer'),
            products: disease.fertilizers.slice(0, 2),
            videos: disease.videos || []
          };
    }
    
    const diseaseNames = cropData.diseases.slice(0, 3).map(d => d.name[selectedLanguage] || d.name.en);
    const suggestText = selectedLanguage === 'en'
      ? `For ${cropNameLocalized}, common issues include: ${diseaseNames.join(', ')}. Can you describe the symptoms?`
      : selectedLanguage === 'hi'
      ? `${cropNameLocalized} के लिए, अनुशंसित उर्वरक हैं:\n\n${fertilizerList}\n\nबेहतर परिणामों के लिए बढ़ते मौसम में लगाएं।`
      : `${cropNameLocalized} కోసం, సిఫార్సు చేసిన ఎరువులు:\n\n${fertilizerList}\n\nమంచి ఫలితాల కోసం పెరుగుదల సమయంలో వాడండి.`;
    
    return {
      text: fertilizerText,
      followUp: t('wantPesticide'),
      products: cropData.fertilizers.slice(0, 2)
    };
  }

  case 'pesticide':
    const pesticideList = cropData.pesticides.slice(0, 3).join(', ');
    const pesticideText = selectedLanguage === 'en'
      ? `For ${cropNameLocalized}, common pests and solutions:\n\n${pesticideList}\n\nUse as directed and follow safety precautions.`
      : selectedLanguage === 'hi'
      ? `${cropNameLocalized} के लिए, सामान्य कीट और समाधान:\n\n${pesticideList}\n\nनिर्देशानुसार उपयोग करें और सुरक्षा एहतियात बरतें।`
      : `${cropNameLocalized} కోసం, సాధారణ కీటకాలు మరియు పరిష్కారాలు:\n\n${pesticideList}\n\nసూచనల మేరకు ఉపయోగించండి మరియు భద్రతా జాగ్రత్తలు పాటించండి.`;
    
    return {
      text: pesticideText,
      followUp: t('wantFertilizer'),
      products: cropData.pesticides.slice(0, 2)
    };

  default:
    const generalCare = cropData.general_care;
    const careText = typeof generalCare === 'object' ? 
      generalCare[selectedLanguage] || generalCare.en : 
      generalCare;
    
    const careResponse = selectedLanguage === 'en'
      ? `${cropNameLocalized} care tips:\n\n• Plant in well-drained soil\n• Water regularly but don't overwater\n• Monitor for pests and diseases\n• Use appropriate fertilizers\n• Harvest at the right time`
      : selectedLanguage === 'hi'
      ? `${cropNameLocalized} देखभाल टिप्स:\n\n• अच्छी जल निकासी वाली मिट्टी में लगाएं\n• नियमित रूप से पानी दें लेकिन अधिक नहीं\n• कीटों और रोगों की निगरानी करें\n• उचित उर्वरक का उपयोग करें\n• सही समय पर कटाई करें`
      : `${cropNameLocalized} సంరక్షణ చిట్కాలు:\n\n• మంచి నీటి పారుదల ఉన్న నేలలో నాటండి\n• క్రమం తప్పకుండా నీరు ఇవ్వండి కానీ అధికంగా కాకు\n• కీటకాలు మరియు వ్యాధులపై పర్యవేక్షణ చేయండి\n• సరైన ఎరువులు ఉపయోగించండి\n• సరైన సమయంలో పంట కోయండి`;
    
    return {
      text: careResponse,
      followUp: t('wantFertilizer')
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
const queries = {
  disease: `My ${getCropName(supportedCrops.find(c => c.en === selectedCrop))} has yellow leaves and spots`,
  fertilizer: `What fertilizers should I use for ${getCropName(supportedCrops.find(c => c.en === selectedCrop))}?`,
  pesticide: `What pesticides work for ${getCropName(supportedCrops.find(c => c.en === selectedCrop))}?`,
  tips: `How should I take care of ${getCropName(supportedCrops.find(c => c.en === selectedCrop))}?`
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

  // Language change handler
  const changeLanguage = (lang) => {
    setSelectedLanguage(lang);
    i18n.changeLanguage(lang);
    console.log('Language changed to:', lang);
  };

  // Product recommendation component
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
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white text-xl">🤖</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">{getTranslation('title')}</h1>
                <p className="text-sm text-gray-600">Your farming assistant</p>
              </div>
            </div>
            
            {/* Language Selector */}
            <div className="flex gap-2">
              {['en', 'hi', 'te'].map(lang => (
                <button
                  key={lang}
                  onClick={() => changeLanguage(lang)}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                    selectedLanguage === lang 
                      ? 'bg-green-600 text-white' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Crop Selector */}
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {getTranslation('selectCrop')} (Optional)
            </label>
            <select
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">Select a crop for focused assistance</option>
              {supportedCrops.map(crop => (
                <option key={crop.en} value={crop.en}>
                  {crop[selectedLanguage]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Chat Window */}
        <div className="bg-white shadow-lg" style={{ height: '500px' }}>
          <div className="h-full flex flex-col">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 && (
                <div className="text-center py-8">
                  <div className="text-6xl mb-4">🌾</div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">
                    {getTranslation('welcome')}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {getTranslation('welcomeDesc')}
                  </p>
                  <div className="flex justify-center gap-2 flex-wrap">
                    <button
                      onClick={() => handleQuickAction('disease')}
                      className="bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 transition-colors"
                    >
                      🌿 {getTranslation('checkDisease')}
                    </button>
                    <button
                      onClick={() => handleQuickAction('fertilizer')}
                      className="bg-green-100 text-green-700 px-4 py-2 rounded-lg hover:bg-green-200 transition-colors"
                    >
                      🌾 {getTranslation('fertilizerInfo')}
                    </button>
                    <button
                      onClick={() => handleQuickAction('pesticide')}
                      className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-200 transition-colors"
                    >
                      🐛 {getTranslation('pesticideInfo')}
                    </button>
                    <button
                      onClick={() => handleQuickAction('tips')}
                      className="bg-purple-100 text-purple-700 px-4 py-2 rounded-lg hover:bg-purple-200 transition-colors"
                    >
                      🌱 {getTranslation('cropTips')}
                    </button>
                  </div>
                </div>
              )}

              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                      message.sender === 'user'
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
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
          </div>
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
