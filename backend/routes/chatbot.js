const express = require('express');
const router = express.Router();

const responses = {
  en: {
    greeting: "Hello! I'm AgriBot. How can I help you with farming today?",
    irrigation: "For optimal irrigation: Water crops in early morning or evening. Use drip irrigation to save 40% water. Monitor soil moisture before watering.",
    fertilizer: "Apply NPK fertilizers based on soil test. Generally: Nitrogen for leaf growth, Phosphorus for roots, Potassium for fruits. Compost improves soil health.",
    disease: "Common signs of plant disease: yellowing leaves, spots, wilting, mold. Upload an image on our Disease Detection page for detailed analysis.",
    soil: "Good soil should be dark, crumbly, and rich in organic matter. Test pH (ideal: 6.0-7.0). Add compost to improve sandy or clay soils.",
    weather: "Monitor weather forecasts before farming activities. Avoid pesticide spraying before rain. Use mulch to retain soil moisture during dry spells.",
    crop: "Choose crops based on soil type, climate, and season. Rotate crops every season to prevent disease buildup and improve soil fertility.",
    pest: "Integrated Pest Management: Use neem oil for organic control, remove infected plants, encourage beneficial insects, and use chemical pesticides only as last resort.",
    harvest: "Harvest at right maturity: Check color, size, and firmness. Harvest in cool hours. Store properly to reduce post-harvest losses.",
    scheme: "PM-KISAN gives ₹6000/year. PMFBY covers crop insurance. Soil Health Card is free. Visit your nearest agriculture office for applications.",
    default: "I can help with: irrigation, fertilizers, crop diseases, soil health, weather tips, pest control, harvest, and government schemes. What would you like to know?"
  },
  hi: {
    greeting: "नमस्ते! मैं AgriBot हूं। आज खेती में मैं आपकी कैसे मदद कर सकता हूं?",
    irrigation: "सिंचाई के लिए: सुबह या शाम को फसलों को पानी दें। ड्रिप सिंचाई से 40% पानी बचता है। पानी देने से पहले मिट्टी की नमी जांचें।",
    fertilizer: "मिट्टी परीक्षण के आधार पर NPK खाद डालें। नाइट्रोजन पत्तियों के लिए, फॉस्फोरस जड़ों के लिए, पोटेशियम फलों के लिए।",
    disease: "पौधे की बीमारी के संकेत: पीली पत्तियां, धब्बे, मुरझाना। हमारे रोग पहचान पेज पर छवि अपलोड करें।",
    soil: "अच्छी मिट्टी गहरे रंग की, भुरभुरी होनी चाहिए। pH 6.0-7.0 आदर्श है। खाद डालकर मिट्टी सुधारें।",
    weather: "खेती से पहले मौसम देखें। बारिश से पहले कीटनाशक न छिड़कें। सूखे में पलवार से नमी बचाएं।",
    crop: "मिट्टी, जलवायु और मौसम के अनुसार फसल चुनें। हर मौसम में फसल बदलें।",
    pest: "जैविक नियंत्रण के लिए नीम का तेल उपयोग करें। संक्रमित पौधे हटाएं। रासायनिक कीटनाशक अंतिम उपाय है।",
    harvest: "सही परिपक्वता पर कटाई करें: रंग, आकार और दृढ़ता जांचें। ठंडे समय में काटें।",
    scheme: "PM-KISAN से ₹6000/वर्ष मिलता है। PMFBY फसल बीमा देता है। मृदा स्वास्थ्य कार्ड मुफ्त है।",
    default: "मैं इनमें मदद कर सकता हूं: सिंचाई, खाद, फसल रोग, मिट्टी, मौसम, कीट नियंत्रण, और सरकारी योजनाएं।"
  },
  te: {
    greeting: "నమస్కారం! నేను AgriBot. వ్యవసాయంలో మీకు ఎలా సహాయపడగలను?",
    irrigation: "నీటిపారుదల కోసం: పొద్దున లేదా సాయంత్రం నీరు పోయండి. డ్రిప్ ఇరిగేషన్ 40% నీరు ఆదా చేస్తుంది।",
    fertilizer: "మట్టి పరీక్ష ఆధారంగా NPK వేయండి. నత్రజని ఆకులకు, భాస్వరం వేర్లకు, పొటాషియం పండ్లకు.",
    disease: "మొక్క వ్యాధి సంకేతాలు: పసుపు ఆకులు, మచ్చలు, వాడిపోవడం. మా రోగ నిర్ధారణ పేజీలో చిత్రాన్ని అప్లోడ్ చేయండి.",
    soil: "మంచి మట్టి ముదురు రంగులో, పొడిపొడిగా ఉండాలి. pH 6.0-7.0 అనుకూలం.",
    weather: "వ్యవసాయానికి ముందు వాతావరణం చూడండి. వర్షానికి ముందు పురుగుమందులు పిచికారీ చేయకండి.",
    crop: "మట్టి, వాతావరణం మరియు కాలానికి అనుగుణంగా పంట ఎంచుకోండి.",
    pest: "సేంద్రీయ నియంత్రణ కోసం వేప నూనె వాడండి. వ్యాధి సోకిన మొక్కలను తొలగించండి.",
    harvest: "సరైన పరిపక్వత వద్ద కోయండి. చల్లని సమయంలో కోయడం మంచిది.",
    scheme: "PM-KISAN ద్వారా ₹6000/సంవత్సరం. PMFBY పంట బీమా అందిస్తుంది. మట్టి ఆరోగ్య కార్డు ఉచితం.",
    default: "నేను ఇవి సహాయపడగలను: నీటిపారుదల, ఎరువులు, పంట వ్యాధులు, మట్టి, వాతావరణం, మరియు ప్రభుత్వ పథకాలు."
  }
};

function getResponse(message, lang = 'en') {
  const msg = message.toLowerCase();
  const langRes = responses[lang] || responses.en;

  if (msg.includes('hello') || msg.includes('hi') || msg.includes('नमस्ते') || msg.includes('నమస్కారం'))
    return langRes.greeting;
  if (msg.includes('water') || msg.includes('irrigat') || msg.includes('सिंचाई') || msg.includes('నీటిపారుదల'))
    return langRes.irrigation;
  if (msg.includes('fertil') || msg.includes('npk') || msg.includes('खाद') || msg.includes('ఎరువు'))
    return langRes.fertilizer;
  if (msg.includes('disease') || msg.includes('blight') || msg.includes('रोग') || msg.includes('వ్యాధి'))
    return langRes.disease;
  if (msg.includes('soil') || msg.includes('मिट्टी') || msg.includes('మట్టి'))
    return langRes.soil;
  if (msg.includes('weather') || msg.includes('rain') || msg.includes('मौसम') || msg.includes('వాతావరణం'))
    return langRes.weather;
  if (msg.includes('crop') || msg.includes('plant') || msg.includes('फसल') || msg.includes('పంట'))
    return langRes.crop;
  if (msg.includes('pest') || msg.includes('insect') || msg.includes('कीट') || msg.includes('పురుగు'))
    return langRes.pest;
  if (msg.includes('harvest') || msg.includes('कटाई') || msg.includes('కోత'))
    return langRes.harvest;
  if (msg.includes('scheme') || msg.includes('kisan') || msg.includes('योजना') || msg.includes('పథకం'))
    return langRes.scheme;

  return langRes.default;
}

router.post('/', (req, res) => {
  const { message, language } = req.body;
  if (!message) return res.status(400).json({ error: 'Message required' });
  const reply = getResponse(message, language || 'en');
  res.json({ reply });
});

module.exports = router;
