import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';

const cropNames = {
  wheat: { en: "Wheat", hi: "गेहूं", te: "గోధుమ" },
  rice: { en: "Rice", hi: "चावल", te: "బియ్యం" },
  cotton: { en: "Cotton", hi: "कपास", te: "పత్తి" },
  sugarcane: { en: "Sugarcane", hi: "गन्ना", te: "చెరకు" },
  maize: { en: "Maize", hi: "मक्का", te: "మొక్కజొన్న" },
  pulses: { en: "Pulses", hi: "दालें", te: "పపులు" },
  vegetables: { en: "Vegetables", hi: "सब्जियां", te: "కూరగాయలు" }
};

export default function Chatbot() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: "Hello! I'm AgriBot 🌾. Ask me anything about farming!" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState('');
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const generateComprehensiveResponse = (message, crop, lang) => {
  const responses = {
    en: {
      disease: `For ${cropText}, common diseases include fungal infections and pest attacks. 
      
🌿 **Treatment Steps:**
1. Remove infected plants immediately
2. Apply organic fungicide (neem oil spray)
3. Improve air circulation
4. Use disease-resistant varieties

🌱 **Prevention:**
- Crop rotation every season
- Proper drainage
- Regular monitoring

💧 **Fertilizer Recommendations:**
- Organic compost: 2-3 tons/hectare
- NPK 10-26-26: 50 kg/hectare
- Bio-fertilizers: 5 kg/hectare

🛡️ **Pesticide Recommendations:**
- Neem oil spray: 5ml/liter water
- Organic pesticides: as per label
- Eco-friendly sprays recommended`,

      fertilizer: `For ${cropText}, here's the complete fertilizer guide:

🌾 **Organic Options:**
- Farmyard manure: 10-15 tons/hectare
- Vermicompost: 2-3 tons/hectare
- Green manure: 5-6 tons/hectare

🧪 **Chemical Fertilizers:**
- NPK ratio: Based on soil test
- Urea: 40-60 kg/hectare
- DAP: 100-150 kg/hectare
- MOP: 40-60 kg/hectare

🌱 **Bio-fertilizers:**
- Azotobacter: 5 kg/hectare
- PSB: 5 kg/hectare
- Rhizobium: 5 kg/hectare

⏰ **Application Schedule:**
- Basal dose: Before sowing
- Top dressing: 30-45 days after sowing`,

      pesticide: `For ${cropText}, here are safe pesticide options:

🌿 **Organic Pesticides:**
- Neem oil: 5ml/liter water
- Garlic extract: 10ml/liter water
- Tobacco extract: 5ml/liter water

🛡️ **Chemical Options (Use Carefully):**
- Follow recommended dosage
- Apply during evening hours
- Use protective equipment

🌱 **Integrated Pest Management:**
- Monitor pest population
- Use biological controls
- Practice crop rotation

⚠️ **Safety Precautions:**
- Wear protective gear
- Follow waiting period
- Store properly`,

      general: `For ${cropText}, I can help with:

🌾 **Disease Management** - Type "Disease Help"
💧 **Fertilizer Guide** - Type "Fertilizer Info"  
🛡️ **Pesticide Options** - Type "Pesticide Help"
🌱 **Farming Tips** - Type "Care Tips"

What specific information would you like about ${cropText}?`
    },

    hi: {
      disease: `${cropText} के लिए, सामान्य बीमारियों में फंगल संक्रमण और कीट हमले शामिल हैं।
      
🌿 **उपचार कदम:**
1. संक्रमित पौधे तुरंत हटाएं
2. जैविक कवकनाशक लगाएं (नीम तेल स्प्रे)
3. हवा का परिसंचरण बेहतर करें
4. रोग-प्रतिरोधी किस्मों का उपयोग करें

🌱 **रोकथाम:**
- हर सीजन में फसल रोटेशन
- उचित जल निकासी
- नियमित निगरानी

💧 **उर्वरक सिफारिशें:**
- जैविक कंपोस्ट: 2-3 टन/हेक्टेयर
- NPK 10-26-26: 50 किग्रा/हेक्टेयर
- बायो-उर्वरक: 5 किग्रा/हेक्टेयर

🛡️ **कीटनाशक सिफारिशें:**
- नीम तेल स्प्रे: 5ml/लीटर पानी
- जैविक कीटनाशक: लेबल के अनुसार
- पर्यावरण-अनुकूल स्प्रे अनुशंसित`,

      fertilizer: `${cropText} के लिए, पूर्ण उर्वरक मार्गदर्शन:

🌾 **जैविक विकल्प:**
- गोबर खाद: 10-15 टन/हेक्टेयर
- वर्मीकंपोस्ट: 2-3 टन/हेक्टेयर
- हरी खाद: 5-6 टन/हेक्टेयर

🧪 **रासायनिक उर्वरक:**
- NPK अनुपात: मृदा परीक्षण के आधार पर
- यूरिया: 40-60 किग्रा/हेक्टेयर
- DAP: 100-150 किग्रा/हेक्टेयर
- MOP: 40-60 किग्रा/हेक्टेयर

🌱 **बायो-उर्वरक:**
- एजोटोबैक्टर: 5 किग्रा/हेक्टेयर
- PSB: 5 किग्रा/हेक्टेयर
- राइजोबियम: 5 किग्रा/हेक्टेयर

⏰ **आवेदन समय:**
- आधार खुराक: बोने से पहले
- टॉप ड्रेसिंग: बोने के 30-45 दिन बाद`,

      pesticide: `${cropText} के लिए, सुरक्षित कीटनाशक विकल्प:

🌿 **जैविक कीटनाशक:**
- नीम तेल: 5ml/लीटर पानी
- लहसुन अर्क: 10ml/लीटर पानी
- तंबाकू अर्क: 5ml/लीटर पानी

🛡️ **रासायनिक विकल्प (सावधानी से उपयोग):**
- अनुशंसित खुराक का पालन करें
- शाम के समय लगाएं
- सुरक्षात्मक उपकरण का उपयोग करें

🌱 **एकीकृत कीट प्रबंधन:**
- कीट जनसंख्या की निगरानी करें
- जैविक नियंत्रण का उपयोग करें
- फसल रोटेशन का अभ्यास करें

⚠️ **सुरक्षा एहतियात:**
- सुरक्षात्मक गियर पहनें
- प्रतीक्षा अवधि का पालन करें
- उचित भंडारण करें`,

      general: `${cropText} के लिए, मैं मदद कर सकता हूं:

🌾 **रोग प्रबंधन** - "Disease Help" टाइप करें
💧 **उर्वरक गाइड** - "Fertilizer Info" टाइप करें  
🛡️ **कीटनाशक विकल्प** - "Pesticide Help" टाइप करें
🌱 **खेती टिप्स** - "Care Tips" टाइप करें

आप ${cropText} के बारे में क्या जानकारी चाहते हैं?`
    },

    te: {
      disease: `${cropText} కోసం, సాధారణ వ్యాధులలో ఫంగల్ ఇన్ఫెక్షన్లు మరియు పురుగు దాడులు ఉన్నాయి।
      
🌿 **చికిత్స దశలు:**
1. సంక్రమిత మొక్కలను వెంటనే తీసివేయండి
2. జీవాణు ఫంగసైడ్ వాడండి (నీం ఆయిల్ స్ప్రే)
3. గాలి ప్రసరణను మెరుగుపరచండి
4. వ్యాధి-నిరోధక రకాలను ఉపయోగించండి

🌱 **నివారణ:**
- ప్రతి సీజన్‌లో పంట రొటేషన్
- సరైన నీటి పారుదల
- క్రమ పర్యవేక్షణ

💧 **ఎరువుల సిఫార్సులు:**
- జీవాణు కంపోస్ట్: 2-3 టన్నులు/హెక్టారు
- NPK 10-26-26: 50 కిగ్రా/హెక్టారు
- బయో-ఎరువులు: 5 కిగ్రా/హెక్టారు

🛡️ **పురుగుమందుల సిఫార్సులు:**
- నీం ఆయిల్ స్ప్రే: 5ml/లీటర్ నీరు
- జీవాణు పురుగుమందులు: లేబుల్ ప్రకారం
- పర్యావరణ-అనుకూల స్ప్రేలు సిఫార్సు`,

      fertilizer: `${cropText} కోసం, పూర్తి ఎరువుల మార్గదర్శని:

🌾 **జీవాణు ఎంపికలు:**
- గొబ్బురు ఎరువు: 10-15 టన్నులు/హెక్టారు
- వర్మీకంపోస్ట్: 2-3 టన్నులు/హెక్టారు
- ఆకుపచ్చ ఎరువు: 5-6 టన్నులు/హెక్టారు

🧪 **రసాయన ఎరువులు:**
- NPK నిష్పత్తి: నేల పరీక్ష ఆధారంగా
- యూరియా: 40-60 కిగ్రా/హెక్టారు
- DAP: 100-150 కిగ్రా/హెక్టారు
- MOP: 40-60 కిగ్రా/హెక్టారు

🌱 **బయో-ఎరువులు:**
- అజోటోబాక్టర్: 5 కిగ్రా/హెక్టారు
- PSB: 5 కిగ్రా/హెక్టారు
- రైజోబియం: 5 కిగ్రా/హెక్టారు

⏰ **వర్తింపు షెడ్యూల్:**
- బేసల్ డోస్: నాటే ముందు
- టాప్ డ్రెస్సింగ్: నాటిన 30-45 రోజుల తర్వాత`,

      pesticide: `${cropText} కోసం, సురక్షిత పురుగుమందుల ఎంపికలు:

🌿 **జీవాణు పురుగుమందులు:**
- నీం ఆయిల్: 5ml/లీటర్ నీరు
- వెల్లుల సారం: 10ml/లీటర్ నీరు
- పొగాకు సారం: 5ml/లీటర్ నీరు

🛡️ **రసాయన ఎంపికలు (జాగ్రత్తగా ఉపయోగించండి):**
- సిఫార్సు చేసిన డోస్ పాటించండి
- సాయంత్రిక సమయంలో వాడండి
- రక్షణ పరికరాలు ఉపయోగించండి

🌱 **సమీకృత పురుగు నిర్వహణ:**
- పురుగు జనాభాను పర్యవేక్షించండి
- జీవాణు నియంత్రణలను ఉపయోగించండి
- పంట రొటేషన్ అభ్యాసం చేయండి

⚠️ **రక్షణ జాగ్రత్తలు:**
- రక్షణ గియర్ ధరించండి
- వేచి ఉండే కాలం పాటించండి
- సరైన నిల్వ ఉంచండి`,

      general: `${cropText} కోసం, నేను సహాయం చేయగలను:

🌾 **వ్యాధి నిర్వహణ** - "Disease Help" టైప్ చేయండి
💧 **ఎరువుల గైడ్** - "Fertilizer Info" టైప్ చేయండి  
🛡️ **పురుగుమందుల ఎంపికలు** - "Pesticide Help" టైప్ చేయండి
🌱 **పొలం టిప్స్** - "Care Tips" టైప్ చేయండి

మీరు ${cropText} గురించి ఏ సమాచారం కావాలి?`
    }
  };

  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('disease') || lowerMessage.includes('बीमारी') || lowerMessage.includes('వ్యాధి')) {
    return responses[lang].disease;
  } else if (lowerMessage.includes('fertilizer') || lowerMessage.includes('उर्वरक') || lowerMessage.includes('ఎరువు')) {
    return responses[lang].fertilizer;
  } else if (lowerMessage.includes('pesticide') || lowerMessage.includes('कीटनाशक') || lowerMessage.includes('పురుగుమందు')) {
    return responses[lang].pesticide;
  } else {
    return responses[lang].general;
  }
};

const sendMessage = async (text) => {
    if (!text.trim()) return;
    const userMsg = { from: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    // Debug logging
    console.log('Selected Crop:', selectedCrop);
    console.log('Selected Language:', i18n.language?.slice(0, 2) || 'en');

    const lang = i18n.language?.slice(0, 2) || 'en';
  const cropText = selectedCrop 
    ? cropNames[selectedCrop][lang] || cropNames[selectedCrop].en 
    : "crop";

    // Check if crop is selected or typed manually
    if (!selectedCrop && !text.toLowerCase().includes('rice') && !text.toLowerCase().includes('wheat') && !text.toLowerCase().includes('cotton') && !text.toLowerCase().includes('sugarcane') && !text.toLowerCase().includes('maize') && !text.toLowerCase().includes('pulses') && !text.toLowerCase().includes('vegetables')) {
      const cropWarning = lang === 'hi' 
        ? 'कृपया ड्रॉपडाउन से फसल चुनें।' 
        : lang === 'te' 
        ? 'దయచేసి డ్రాప్‌డౌన్ నుండి పంటను ఎంచుకోండి।'
        : 'Please select a crop from the dropdown.';
      
      setMessages(prev => [...prev, { from: 'bot', text: cropWarning }]);
      speak(cropWarning);
      setLoading(false);
      return;
    }

    try {
      const res = await axios.post('/api/chatbot', { 
        message: text, 
        language: lang,
        crop: selectedCrop 
      });
      const botMsg = { from: 'bot', text: res.data.reply };
      setMessages(prev => [...prev, botMsg]);
      speak(res.data.reply);
    } catch {
      // Fallback to comprehensive response if API fails
      const fallbackResponse = generateComprehensiveResponse(text, selectedCrop, lang);
      setMessages(prev => [...prev, { from: 'bot', text: fallbackResponse }]);
      speak(fallbackResponse);
    }
    setLoading(false);
  };

  const speak = (text) => {
    if (!window.speechSynthesis) return;
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    const lang = i18n.language?.slice(0, 2) || 'en';
    
    // Set language for speech synthesis
    const getVoice = () => {
      if (lang === 'hi') {
        return voices.find(v => v.lang.includes('hi')) || voices[0];
      } else if (lang === 'te') {
        return voices.find(v => v.lang.includes('te') || v.name.toLowerCase().includes('telugu')) || voices[0];
      } else {
        return voices.find(v => v.lang.includes('en')) || voices[0];
      }
    };
    
    // Load voices if not already loaded
    let voices = speechSynthesis.getVoices();
    if (voices.length === 0) {
      // Voices might not be loaded yet, wait for them
      speechSynthesis.onvoiceschanged = () => {
        voices = speechSynthesis.getVoices();
        const voice = getVoice();
        utterance.voice = voice;
        utterance.rate = 0.9;
        utterance.pitch = 1;
        utterance.volume = 1;
        window.speechSynthesis.speak(utterance);
        setVoiceAndSpeak(utterance, voices, lang);
      };
      // Trigger voice loading
      speechSynthesis.getVoices();
    } else {
      setVoiceAndSpeak(utterance, voices, lang);
    }
  };

  const setVoiceAndSpeak = (utterance, voices, lang) => {
    // Find appropriate voice for the language
    const voice = voices.find(v => 
      v.lang.toLowerCase().includes(lang)
    );
    
    if (voice) {
      utterance.voice = voice;
    }
    
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;
    
    window.speechSynthesis.speak(utterance);
  };

  const startListening = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Speech recognition not supported in this browser.');
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognitionRef.current = new SpeechRecognition();
    const lang = i18n.language?.slice(0, 2) || 'en';
    recognitionRef.current.lang =
  lang === 'hi' ? 'hi-IN' :
  lang === 'te' ? 'te-IN' :
  'en-IN';
    recognitionRef.current.continuous = false;
    recognitionRef.current.interimResults = false;

    recognitionRef.current.onstart = () => setListening(true);
    recognitionRef.current.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      setInput(transcript);
      setListening(false);
    };
    recognitionRef.current.onerror = () => setListening(false);
    recognitionRef.current.onend = () => setListening(false);
    recognitionRef.current.start();
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-700 hover:bg-green-600 text-white rounded-full shadow-2xl flex items-center justify-center text-2xl z-50 transition-all duration-300 hover:scale-110"
        title="AgriBot Assistant"
      >
        {open ? '✕' : '🤖'}
      </button>

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-24 right-6 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-green-100 flex flex-col z-50 overflow-hidden" style={{ height: '480px' }}>
          {/* Header */}
          <div className="bg-green-700 text-white px-4 py-3 flex items-center gap-3">
            <div className="w-9 h-9 bg-green-500 rounded-full flex items-center justify-center text-lg">🌾</div>
            <div className="flex-1">
              <p className="font-semibold text-sm">AgriBot</p>
              <p className="text-xs text-green-200">Agriculture Assistant</p>
              {/* Crop Selector */}
              <div className="mt-2">
                <select
                  value={selectedCrop}
                  onChange={(e) => setSelectedCrop(e.target.value)}
                  className="w-full px-2 py-1 text-xs bg-green-600 text-white rounded border border-green-500 focus:outline-none focus:ring-2 focus:ring-green-400"
                >
                  <option value="">{t('selectCrop')}</option>
                  <option value="wheat">{cropNames.wheat[i18n.language?.slice(0,2)]}</option>
                  <option value="rice">{cropNames.rice[i18n.language?.slice(0,2)]}</option>
                  <option value="cotton">{cropNames.cotton[i18n.language?.slice(0,2)]}</option>
                  <option value="sugarcane">{cropNames.sugarcane[i18n.language?.slice(0,2)]}</option>
                  <option value="maize">{cropNames.maize[i18n.language?.slice(0,2)]}</option>
                  <option value="pulses">{cropNames.pulses[i18n.language?.slice(0,2)]}</option>
                  <option value="vegetables">{cropNames.vegetables[i18n.language?.slice(0,2)]}</option>
                </select>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="ml-auto text-green-200 hover:text-white text-lg">✕</button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[75%] px-3 py-2 rounded-2xl text-sm leading-relaxed ${
                    msg.from === 'user'
                      ? 'bg-green-700 text-white rounded-tr-sm'
                      : 'bg-white text-gray-700 border border-gray-200 shadow-sm rounded-tl-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 px-4 py-2 rounded-2xl rounded-tl-sm">
                  <span className="text-sm text-gray-400 animate-pulse">Thinking...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t border-gray-100">
            {listening && (
              <div className="text-center text-xs text-red-500 font-medium mb-2 animate-pulse">
                🔴 {t('listening')}
              </div>
            )}
            <div className="flex gap-2">
              <button
                onClick={startListening}
                disabled={listening}
                className={`p-2 rounded-lg transition-colors ${listening ? 'bg-red-100 text-red-500' : 'bg-green-100 text-green-700 hover:bg-green-200'}`}
                title="Voice input"
              >
                🎤
              </button>
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
                placeholder={t('chatPlaceholder')}
                className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-400"
              />
              <button
                onClick={() => sendMessage(input)}
                disabled={!input.trim() || loading}
                className="px-3 py-2 bg-green-700 hover:bg-green-600 disabled:opacity-50 text-white rounded-lg text-sm font-medium transition-colors"
              >
                {t('send')}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
