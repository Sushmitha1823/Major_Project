import React, { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';

const CropDisease = () => {
  const { t } = useTranslation();
  const fileRef = useRef(null);

  // State management
  const [category, setCategory] = useState('');
  const [cropType, setCropType] = useState('');
  const [soilType, setSoilType] = useState('');
  const [location, setLocation] = useState('');
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Crop categories mapping
  const cropCategories = {
    'Main Crops': ['Rice', 'Corn (Maize)', 'Cotton', 'Turmeric', 'Sugarcane'],
    'Fruits': ['Mango', 'Banana', 'Apple', 'Orange', 'Papaya'],
    'Vegetables': ['Tomato', 'Potato', 'Onion', 'Brinjal (Eggplant)', 'Carrot']
  };

  // Common diseases data
  const commonDiseases = {
    'Rice': [
      { name: 'Bacterial Leaf Blight', symptoms: 'Yellow lesions on leaves' },
      { name: 'Brown Spot', symptoms: 'Brown spots on leaves and grains' },
      { name: 'Blast', symptoms: 'Diamond-shaped lesions on leaves' },
      { name: 'Sheath Blight', symptoms: 'Lesions on leaf sheaths' },
      { name: 'Tungro', symptoms: 'Yellowing and stunting' }
    ],
    'Corn (Maize)': [
      { name: 'Northern Leaf Blight', symptoms: 'Gray-green lesions on leaves' },
      { name: 'Southern Leaf Blight', symptoms: 'Small tan lesions on leaves' },
      { name: 'Common Rust', symptoms: 'Orange-brown pustules on leaves' },
      { name: 'Gray Leaf Spot', symptoms: 'Rectangular gray lesions' },
      { name: 'Stewart\'s Wilt', symptoms: 'Leaf wilting and streaks' }
    ],
    'Cotton': [
      { name: 'Boll Rot', symptoms: 'Rotting of cotton bolls' },
      { name: 'Leaf Spot', symptoms: 'Circular spots on leaves' },
      { name: 'Verticillium Wilt', symptoms: 'Wilting and yellowing' },
      { name: 'Root Rot', symptoms: 'Root decay and stunting' },
      { name: 'Cotton Bollworm', symptoms: 'Damage to bolls and flowers' }
    ],
    'Turmeric': [
      { name: 'Leaf Blotch', symptoms: 'Brown patches on leaves' },
      { name: 'Leaf Spot', symptoms: 'Dark spots on leaves' },
      { name: 'Rhizome Rot', symptoms: 'Rotting of underground stems' },
      { name: 'Powdery Mildew', symptoms: 'White powdery coating' },
      { name: 'Tungro', symptoms: 'Yellowing and stunting' }
    ],
    'Sugarcane': [
      { name: 'Red Rot', symptoms: 'Red discoloration in stalks' },
      { name: 'Smut', symptoms: 'Black sooty masses' },
      { name: 'Leaf Scald', symptoms: 'Scorched leaf appearance' },
      { name: 'Mosaic', symptoms: 'Mottled leaf pattern' },
      { name: 'Ratoon Stunting', symptoms: 'Stunted growth' }
    ],
    'Mango': [
      { name: 'Anthracnose', symptoms: 'Dark spots on fruits and leaves' },
      { name: 'Powdery Mildew', symptoms: 'White powdery coating' },
      { name: 'Bacterial Canker', symptoms: 'Cankers on branches' },
      { name: 'Leaf Spot', symptoms: 'Circular spots on leaves' },
      { name: 'Fruit Fly', symptoms: 'Damage to fruits' }
    ],
    'Banana': [
      { name: 'Panama Disease', symptoms: 'Yellowing and wilting' },
      { name: 'Sigatoka', symptoms: 'Yellow streaks on leaves' },
      { name: 'Bunchy Top', symptoms: 'Stunted growth' },
      { name: 'Anthracnose', symptoms: 'Dark spots on fruits' },
      { name: 'Corm Rot', symptoms: 'Rotting of base' }
    ],
    'Apple': [
      { name: 'Apple Scab', symptoms: 'Olive-green spots on leaves' },
      { name: 'Fire Blight', symptoms: 'Blackened branches' },
      { name: 'Powdery Mildew', symptoms: 'White powdery coating' },
      { name: 'Cedar Apple Rust', symptoms: 'Orange spots on leaves' },
      { name: 'Bitter Rot', symptoms: 'Brown rot on fruits' }
    ],
    'Orange': [
      { name: 'Citrus Canker', symptoms: 'Raised lesions on fruits' },
      { name: 'Greening', symptoms: 'Yellowing of leaves' },
      { name: 'Melanose', symptoms: 'Raised spots on fruit' },
      { name: 'Scab', symptoms: 'Scabby lesions on fruit' },
      { name: 'Root Rot', symptoms: 'Decaying root system' }
    ],
    'Papaya': [
      { name: 'Papaya Ringspot', symptoms: 'Ring patterns on leaves' },
      { name: 'Powdery Mildew', symptoms: 'White coating on leaves' },
      { name: 'Anthracnose', symptoms: 'Dark spots on fruits' },
      { name: 'Bacterial Spot', symptoms: 'Water-soaked spots' },
      { name: 'Root Rot', symptoms: 'Wilting and yellowing' }
    ],
    'Tomato': [
      { name: 'Early Blight', symptoms: 'Dark spots on lower leaves' },
      { name: 'Late Blight', symptoms: 'Water-soaked lesions' },
      { name: 'Bacterial Spot', symptoms: 'Small dark spots' },
      { name: 'Septoria Leaf Spot', symptoms: 'Circular spots with gray centers' },
      { name: 'Tomato Spotted Wilt', symptoms: 'Ring patterns on leaves' }
    ],
    'Potato': [
      { name: 'Late Blight', symptoms: 'Water-soaked lesions on leaves' },
      { name: 'Early Blight', symptoms: 'Dark spots on lower leaves' },
      { name: 'Scab', symptoms: 'Raised lesions on tubers' },
      { name: 'Blackleg', symptoms: 'Black rot at stem base' },
      { name: 'Virus Y', symptoms: 'Mottling and necrosis' }
    ],
    'Onion': [
      { name: 'Purple Blotch', symptoms: 'Purple lesions on leaves' },
      { name: 'Downy Mildew', symptoms: 'Pale green patches' },
      { name: 'Botrytis Leaf Blight', symptoms: 'Water-soaked spots' },
      { name: 'Basal Rot', symptoms: 'Rotting at base' },
      { name: 'Thrips', symptoms: 'Silvering of leaves' }
    ],
    'Brinjal (Eggplant)': [
      { name: 'Fruit Borer', symptoms: 'Damage to fruits' },
      { name: 'Leaf Spot', symptoms: 'Circular spots on leaves' },
      { name: 'Wilt', symptoms: 'Wilting of plants' },
      { name: 'Phomopsis Blight', symptoms: 'Dark lesions on fruits' },
      { name: 'Mosaic Virus', symptoms: 'Mottled leaf pattern' }
    ],
    'Carrot': [
      { name: 'Leaf Blight', symptoms: 'Brown spots on leaves' },
      { name: 'Root Rot', symptoms: 'Rotting of carrot roots' },
      { name: 'Powdery Mildew', symptoms: 'White coating on leaves' },
      { name: 'Aster Yellows', symptoms: 'Yellowing and stunting' },
      { name: 'Bacterial Soft Rot', symptoms: 'Soft rot of roots' }
    ]
  };

  // File upload handler
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('File size must be less than 5MB');
        return;
      }
      if (!file.type.match(/image\/(jpeg|jpg|png)/)) {
        setError('Only JPG and PNG images are allowed');
        return;
      }
      
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
      setError('');
    }
  };

  // Get crops for selected category
  const getCropsForCategory = () => {
    return cropCategories[category] || [];
  };

  // Get common diseases for selected crop
  const getCommonDiseases = () => {
    return commonDiseases[cropType] || [];
  };

  // Handle disease selection
  const handleDiseaseSelect = (disease) => {
    console.log('Selected disease:', disease);
    // Could pre-fill some information or show preview
  };

  // Analyze handler
  const handleAnalyze = async () => {
    if (!image) {
      setError('Please upload an image');
      return;
    }
    if (!category || !cropType) {
      setError('Please select crop category and type');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Generate mock result based on crop type
      const diseases = getCommonDiseases();
      const selectedDisease = diseases[Math.floor(Math.random() * diseases.length)];

      const mockResult = {
        disease: selectedDisease.name,
        description: `This is a common disease affecting ${cropType} plants. It typically spreads through contaminated soil, water, or infected plant material.`,
        causes: `Poor drainage, high humidity, infected seeds, and environmental stress factors contribute to this disease development.`,
        treatment: [
          'Remove and destroy infected plant parts immediately',
          'Apply appropriate fungicide or pesticide as recommended',
          'Improve air circulation and drainage',
          'Use disease-resistant varieties for future planting',
          'Practice crop rotation to prevent recurrence'
        ],
        prevention: [
          'Use certified disease-free seeds and planting material',
          'Maintain proper spacing between plants for good air circulation',
          'Avoid overhead watering to reduce leaf wetness',
          'Monitor plants regularly for early signs of disease',
          'Apply preventive fungicides during high-risk periods'
        ],
        fertilizers: [
          'Nitrogen-rich fertilizers to promote healthy growth',
          'Balanced NPK fertilizers for overall plant health',
          'Organic compost to improve soil structure',
          'Micronutrient supplements if deficiencies detected'
        ],
        products: {
          low: [
            {
              name: 'Neem Oil Spray',
              price: '₹150-250',
              amazon: 'https://amazon.in/neem-oil',
              flipkart: 'https://flipkart.com/neem-oil',
              government: 'https://agrimart.gov.in/neem-oil'
            },
            {
              name: 'Copper Fungicide',
              price: '₹200-300',
              amazon: 'https://amazon.in/copper-fungicide',
              flipkart: 'https://flipkart.com/copper-fungicide',
              government: 'https://agrimart.gov.in/copper-fungicide'
            }
          ],
          medium: [
            {
              name: 'Systemic Fungicide',
              price: '₹500-800',
              amazon: 'https://amazon.in/systemic-fungicide',
              flipkart: 'https://flipkart.com/systemic-fungicide',
              government: 'https://agrimart.gov.in/systemic-fungicide'
            },
            {
              name: 'Bio-pesticide Kit',
              price: '₹600-900',
              amazon: 'https://amazon.in/bio-pesticide',
              flipkart: 'https://flipkart.com/bio-pesticide',
              government: 'https://agrimart.gov.in/bio-pesticide'
            }
          ],
          high: [
            {
              name: 'Professional Treatment Kit',
              price: '₹1500-2500',
              amazon: 'https://amazon.in/pro-kit',
              flipkart: 'https://flipkart.com/pro-kit',
              government: 'https://agrimart.gov.in/pro-kit'
            },
            {
              name: 'Advanced Organic Solution',
              price: '₹2000-3000',
              amazon: 'https://amazon.in/organic-solution',
              flipkart: 'https://flipkart.com/organic-solution',
              government: 'https://agrimart.gov.in/organic-solution'
            }
          ]
        },
        youtubeLinks: [
          {
            title: `${selectedDisease.name} Treatment Guide`,
            url: 'https://youtube.com/watch?v=treatment-guide'
          },
          {
            title: `Organic Solutions for ${selectedDisease.name}`,
            url: 'https://youtube.com/watch?v=organic-solution'
          }
        ]
      };

      setResult(mockResult);
    } catch (err) {
      setError('Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Reset handler
  const handleReset = () => {
    setCategory('');
    setCropType('');
    setSoilType('');
    setLocation('');
    setImage(null);
    setPreview(null);
    setResult(null);
    setError('');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <span className="text-3xl">🔬</span> Crop Disease Detection
        </h1>

        <div className="flex gap-6 h-full">
          {/* Left Panel - Input Section (35% width) */}
          <div className="w-full lg:w-1/3 space-y-4">
            {/* Image Upload */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <span className="text-xl">📸</span> Upload Image
              </h2>
              
              <div
                onClick={() => fileRef.current?.click()}
                className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center cursor-pointer hover:border-green-400 hover:bg-green-50 transition-colors"
              >
                {preview ? (
                  <div>
                    <img src={preview} alt="Preview" className="w-full h-48 object-cover rounded-lg mb-3" />
                    <p className="text-sm text-green-600 font-medium">✅ Image uploaded - click to change</p>
                  </div>
                ) : (
                  <div className="py-6">
                    <div className="text-5xl mb-3">🖼️</div>
                    <p className="text-gray-500 text-sm">Click or drag image here</p>
                    <p className="text-gray-400 text-xs mt-1">JPG, PNG — Max 5MB</p>
                  </div>
                )}
              </div>
              <input
                ref={fileRef}
                type="file"
                accept="image/jpeg,image/jpg,image/png"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>

            {/* Form Inputs */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <span className="text-xl">🌾</span> Crop Information
              </h2>

              <div className="space-y-4">
                {/* Crop Category */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Crop Category</label>
                  <select
                    value={category}
                    onChange={(e) => {
                      setCategory(e.target.value);
                      setCropType('');
                    }}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                  >
                    <option value="">Select category</option>
                    {Object.keys(cropCategories).map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                {/* Crop Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Crop Type</label>
                  <select
                    value={cropType}
                    onChange={(e) => setCropType(e.target.value)}
                    disabled={!category}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 disabled:opacity-50"
                  >
                    <option value="">Select crop</option>
                    {getCropsForCategory().map(crop => (
                      <option key={crop} value={crop}>{crop}</option>
                    ))}
                  </select>
                </div>

                {/* Soil Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Soil Type</label>
                  <select
                    value={soilType}
                    onChange={(e) => setSoilType(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                  >
                    <option value="">Select soil type</option>
                    <option value="Sandy">Sandy</option>
                    <option value="Clay">Clay</option>
                    <option value="Silty">Silty</option>
                    <option value="Red Soil">Red Soil</option>
                    <option value="Black Soil">Black Soil</option>
                  </select>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Warangal, Telangana"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                </div>

                {/* Error Message */}
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                    ⚠️ {error}
                  </div>
                )}

                {/* Analyze Button */}
                <button
                  onClick={handleAnalyze}
                  disabled={loading || !image || !category || !cropType}
                  className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <span>🔍</span> Analyze
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Common Diseases */}
            {cropType && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="text-xl">🦠</span> Common Diseases for {cropType}
                </h3>
                <div className="space-y-2">
                  {getCommonDiseases().map((disease, index) => (
                    <button
                      key={index}
                      onClick={() => handleDiseaseSelect(disease)}
                      className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors"
                    >
                      <div className="font-medium text-gray-800">{disease.name}</div>
                      <div className="text-sm text-gray-600">{disease.symptoms}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Panel - Results Section (65% width) */}
          <div className="w-full lg:w-2/3">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-full">
              {!result && !loading && (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className="text-6xl mb-4">🌿</div>
                    <h3 className="text-xl font-semibold text-gray-700 mb-2">Ready to Analyze</h3>
                    <p className="text-gray-400 text-sm">Upload an image, select crop details, and click Analyze to get disease detection results.</p>
                  </div>
                </div>
              )}

              {loading && (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mb-4"></div>
                    <p className="text-gray-500 font-medium text-lg">Analyzing plant image...</p>
                    <p className="text-gray-400 text-sm mt-2">Please wait while we process your image</p>
                  </div>
                </div>
              )}

              {result && (
                <div className="space-y-6 overflow-y-auto max-h-full">
                  {/* Disease Name */}
                  <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-xl border-l-4 border-red-500 p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-3xl">🦠</span>
                      <div>
                        <p className="text-sm text-red-500 font-semibold uppercase tracking-wide">Disease Detected</p>
                        <h2 className="text-2xl font-bold text-red-700">{result.disease}</h2>
                      </div>
                    </div>
                    <p className="text-red-600 text-sm">{result.description}</p>
                  </div>

                  {/* Description */}
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                      <span className="text-xl">📋</span> Description
                    </h3>
                    <p className="text-gray-700 text-sm leading-relaxed">{result.description}</p>
                  </div>

                  {/* Causes */}
                  <div className="bg-orange-50 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-orange-800 mb-3 flex items-center gap-2">
                      <span className="text-xl">🔍</span> Causes
                    </h3>
                    <p className="text-gray-700 text-sm leading-relaxed">{result.causes}</p>
                  </div>

                  {/* Treatment Steps */}
                  <div className="bg-blue-50 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-blue-800 mb-3 flex items-center gap-2">
                      <span className="text-xl">💊</span> Treatment Steps
                    </h3>
                    <div className="space-y-3">
                      {result.treatment.map((step, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-bold mt-0.5">
                            {index + 1}
                          </div>
                          <p className="text-gray-700 text-sm leading-relaxed">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Prevention Methods */}
                  <div className="bg-yellow-50 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-yellow-800 mb-3 flex items-center gap-2">
                      <span className="text-xl">🛡️</span> Prevention Methods
                    </h3>
                    <div className="space-y-2">
                      {result.prevention.map((method, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <span className="text-yellow-500 mt-1">•</span>
                          <p className="text-gray-700 text-sm leading-relaxed">{method}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Fertilizer Recommendations */}
                  <div className="bg-green-50 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-green-800 mb-3 flex items-center gap-2">
                      <span className="text-xl">🌱</span> Fertilizer Recommendations
                    </h3>
                    <div className="space-y-2">
                      {result.fertilizers.map((fert, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <span className="text-green-500 mt-1">•</span>
                          <p className="text-gray-700 text-sm leading-relaxed">{fert}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Budget-based Products */}
                  <div className="bg-purple-50 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-purple-800 mb-4 flex items-center gap-2">
                      <span className="text-xl">🛒</span> Budget-based Products
                    </h3>
                    
                    <div className="space-y-4">
                      {/* Low Budget */}
                      <div className="bg-white rounded-lg p-4 border border-purple-100">
                        <h4 className="font-semibold text-green-700 mb-3">💰 Low Budget</h4>
                        <div className="space-y-3">
                          {result.products.low.map((product, index) => (
                            <div key={index} className="flex items-start justify-between">
                              <div>
                                <h5 className="font-medium text-purple-700">{product.name}</h5>
                                <p className="text-sm text-gray-600">{product.price}</p>
                              </div>
                              <div className="flex gap-2">
                                <a
                                  href={product.amazon}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-xs bg-orange-500 text-white px-2 py-1 rounded hover:bg-orange-600"
                                >
                                  Amazon
                                </a>
                                <a
                                  href={product.flipkart}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-xs bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                                >
                                  Flipkart
                                </a>
                                <a
                                  href={product.government}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-xs bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                                >
                                  Gov
                                </a>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Medium Budget */}
                      <div className="bg-white rounded-lg p-4 border border-purple-100">
                        <h4 className="font-semibold text-yellow-700 mb-3">💰💰 Medium Budget</h4>
                        <div className="space-y-3">
                          {result.products.medium.map((product, index) => (
                            <div key={index} className="flex items-start justify-between">
                              <div>
                                <h5 className="font-medium text-purple-700">{product.name}</h5>
                                <p className="text-sm text-gray-600">{product.price}</p>
                              </div>
                              <div className="flex gap-2">
                                <a
                                  href={product.amazon}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-xs bg-orange-500 text-white px-2 py-1 rounded hover:bg-orange-600"
                                >
                                  Amazon
                                </a>
                                <a
                                  href={product.flipkart}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-xs bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                                >
                                  Flipkart
                                </a>
                                <a
                                  href={product.government}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-xs bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                                >
                                  Gov
                                </a>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* High Budget */}
                      <div className="bg-white rounded-lg p-4 border border-purple-100">
                        <h4 className="font-semibold text-red-700 mb-3">💰💰💰 High Budget</h4>
                        <div className="space-y-3">
                          {result.products.high.map((product, index) => (
                            <div key={index} className="flex items-start justify-between">
                              <div>
                                <h5 className="font-medium text-purple-700">{product.name}</h5>
                                <p className="text-sm text-gray-600">{product.price}</p>
                              </div>
                              <div className="flex gap-2">
                                <a
                                  href={product.amazon}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-xs bg-orange-500 text-white px-2 py-1 rounded hover:bg-orange-600"
                                >
                                  Amazon
                                </a>
                                <a
                                  href={product.flipkart}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-xs bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                                >
                                  Flipkart
                                </a>
                                <a
                                  href={product.government}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-xs bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                                >
                                  Gov
                                </a>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* YouTube Videos */}
                  <div className="bg-red-50 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-red-800 mb-4 flex items-center gap-2">
                      <span className="text-xl">📺</span> YouTube Treatment Videos
                    </h3>
                    <div className="space-y-3">
                      {result.youtubeLinks.map((video, index) => (
                        <a
                          key={index}
                          href={video.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 bg-red-600 text-white px-4 py-3 rounded-lg hover:bg-red-700 transition-colors"
                        >
                          <span>📺</span> {video.title}
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="flex gap-3">
                    <button
                      onClick={handleReset}
                      className="flex-1 bg-gray-600 text-white px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center gap-2"
                    >
                      <span>🔄</span> Try Another Image
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CropDisease;
