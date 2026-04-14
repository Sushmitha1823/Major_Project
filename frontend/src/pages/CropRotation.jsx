import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CROPS } from '../data/crops';

const rotationData = {
  'wheat': {
    benefits: [
      'Improves soil fertility through nitrogen fixation',
      'Breaks pest and disease cycles',
      'Reduces soil erosion',
      'Increases overall crop yield',
      'Balances nutrient demands'
    ],
    pattern: [
      { year: 1, crop: 'Wheat', season: 'Rabi (Oct-Nov)' },
      { year: 2, crop: 'Tomato', season: 'Rabi (Sep-Oct)' },
      { year: 3, crop: 'Cotton', season: 'Kharif (Jun-Jul)' }
    ],
    explanation: 'Wheat (Rabi) followed by Tomato (different root system) improves soil structure, then Cotton (Kharif) utilizes the enriched soil effectively.'
  },
  'sugarcane': {
    benefits: [
      'Enhances soil structure and fertility',
      'Controls weed growth naturally',
      'Provides diverse income streams',
      'Reduces dependency on chemical fertilizers',
      'Improves water retention capacity'
    ],
    pattern: [
      { year: 1, crop: 'Sugarcane', season: 'Annual (Feb-Mar)' },
      { year: 2, crop: 'Wheat', season: 'Rabi (Oct-Nov)' },
      { year: 3, crop: 'Onion', season: 'Rabi (Oct-Nov)' }
    ],
    explanation: 'Sugarcane being a 12-14 month crop is followed by Wheat which uses residual nutrients, then Onion which improves soil health and provides additional income.'
  },
  'rice': {
    benefits: [
      'Improves soil structure and drainage',
      'Reduces pest and disease pressure',
      'Enhances nutrient availability',
      'Provides year-round soil coverage',
      'Increases overall farm productivity'
    ],
    pattern: [
      { year: 1, crop: 'Rice', season: 'Kharif (Jun-Jul)' },
      { year: 2, crop: 'Potato', season: 'Rabi (Oct-Nov)' },
      { year: 3, crop: 'Tomato', season: 'Rabi (Sep-Oct)' }
    ],
    explanation: 'Rice requires flooded conditions, followed by Potato which breaks soil hardpan, then Tomato which has different nutrient needs and prepares soil for next rice crop.'
  },
  'cotton': {
    benefits: [
      'Breaks pest and disease cycles',
      'Improves soil structure',
      'Reduces soil-borne diseases',
      'Enhances nutrient cycling',
      'Provides diversified income'
    ],
    pattern: [
      { year: 1, crop: 'Cotton', season: 'Kharif (Apr-May)' },
      { year: 2, crop: 'Wheat', season: 'Rabi (Oct-Nov)' },
      { year: 3, crop: 'Corn (Maize)', season: 'Kharif (Jun-Jul)' }
    ],
    explanation: 'Cotton depletes soil nutrients, followed by Wheat which has different nutrient requirements, then Corn which has deep roots and breaks pest cycles.'
  },
  'turmeric': {
    benefits: [
      'Improves soil health and structure',
      'Reduces disease buildup',
      'Enhances nutrient cycling',
      'Provides economic diversity',
      'Maintains soil fertility'
    ],
    pattern: [
      { year: 1, crop: 'Turmeric', season: 'Kharif (Jun-Jul)' },
      { year: 2, crop: 'Onion', season: 'Rabi (Oct-Nov)' },
      { year: 3, crop: 'Tomato', season: 'Rabi (Sep-Oct)' }
    ],
    explanation: 'Turmeric is a 7-9 month crop, followed by Onion which has different root depth, then Tomato which improves soil structure and nutrient cycling.'
  },
  'grape': {
    benefits: [
      'Improves soil structure and fertility',
      'Reduces pest pressure',
      'Enhances nutrient cycling',
      'Provides long-term sustainability',
      'Maintains vineyard health'
    ],
    pattern: [
      { year: 1, crop: 'Grape', season: 'Perennial' },
      { year: 2, crop: 'Tomato', season: 'Rabi (Sep-Oct)' },
      { year: 3, crop: 'Cabbage', season: 'Rabi (Sep-Oct)' }
    ],
    explanation: 'Grape vines benefit from Tomato as an intercrop that improves soil, followed by Cabbage which has different nutrient needs and breaks pest cycles.'
  },
  'apple': {
    benefits: [
      'Improves orchard soil health',
      'Reduces pest and disease cycles',
      'Enhances nutrient availability',
      'Provides ground cover benefits',
      'Maintains tree health'
    ],
    pattern: [
      { year: 1, crop: 'Apple', season: 'Perennial' },
      { year: 2, crop: 'Tomato', season: 'Rabi (Sep-Oct)' },
      { year: 3, crop: 'Onion', season: 'Rabi (Oct-Nov)' }
    ],
    explanation: 'Apple orchards benefit from Tomato which improves soil structure, followed by Onion which has different root depth and nutrient requirements.'
  },
  'orange': {
    benefits: [
      'Improves citrus orchard soil health',
      'Reduces pest pressure',
      'Enhances nutrient cycling',
      'Provides weed control',
      'Maintains tree vitality'
    ],
    pattern: [
      { year: 1, crop: 'Orange', season: 'Perennial' },
      { year: 2, crop: 'Tomato', season: 'Rabi (Sep-Oct)' },
      { year: 3, crop: 'Potato', season: 'Rabi (Oct-Nov)' }
    ],
    explanation: 'Orange trees benefit from Tomato which adds organic matter, followed by Potato which breaks soil compaction and improves soil structure.'
  },
  'cherry': {
    benefits: [
      'Improves orchard soil structure',
      'Reduces disease pressure',
      'Enhances nutrient availability',
      'Provides beneficial ground cover',
      'Maintains fruit quality'
    ],
    pattern: [
      { year: 1, crop: 'Cherry', season: 'Perennial' },
      { year: 2, crop: 'Tomato', season: 'Rabi (Sep-Oct)' },
      { year: 3, crop: 'Cabbage', season: 'Rabi (Sep-Oct)' }
    ],
    explanation: 'Cherry orchards benefit from Tomato which prevents erosion and improves soil, followed by Cabbage which has different nutrient needs.'
  },
  'mango': {
    benefits: [
      'Improves mango orchard soil health',
      'Reduces pest and disease cycles',
      'Enhances nutrient availability',
      'Provides sustainable ground cover',
      'Maintains tree productivity'
    ],
    pattern: [
      { year: 1, crop: 'Mango', season: 'Perennial' },
      { year: 2, crop: 'Tomato', season: 'Rabi (Sep-Oct)' },
      { year: 3, crop: 'Onion', season: 'Rabi (Oct-Nov)' }
    ],
    explanation: 'Mango trees benefit from Tomato which adds biomass and improves soil, followed by Onion which continues soil enhancement.'
  },
  'tomato': {
    benefits: [
      'Reduces soil-borne diseases',
      'Improves soil structure',
      'Enhances nutrient availability',
      'Breaks pest cycles',
      'Increases yield potential'
    ],
    pattern: [
      { year: 1, crop: 'Tomato', season: 'Rabi (Sep-Oct)' },
      { year: 2, crop: 'Cabbage', season: 'Rabi (Sep-Oct)' },
      { year: 3, crop: 'Onion', season: 'Rabi (Oct-Nov)' }
    ],
    explanation: 'Tomato is susceptible to soil-borne diseases, followed by Cabbage which has different nutrient needs, then Onion which has different root depth and breaks disease cycles.'
  },
  'potato': {
    benefits: [
      'Reduces soil-borne diseases',
      'Improves soil structure',
      'Enhances nutrient cycling',
      'Breaks pest cycles',
      'Maintains tuber quality'
    ],
    pattern: [
      { year: 1, crop: 'Potato', season: 'Rabi (Oct-Nov)' },
      { year: 2, crop: 'Tomato', season: 'Rabi (Sep-Oct)' },
      { year: 3, crop: 'Corn (Maize)', season: 'Kharif (Jun-Jul)' }
    ],
    explanation: 'Potato benefits from rotation with Tomato which improves soil structure, followed by Corn which has deep roots and breaks pest cycles.'
  },
  'corn-(maize)': {
    benefits: [
      'Improves soil structure',
      'Reduces pest pressure',
      'Enhances nutrient cycling',
      'Breaks disease cycles',
      'Increases overall productivity'
    ],
    pattern: [
      { year: 1, crop: 'Corn (Maize)', season: 'Kharif (Jun-Jul)' },
      { year: 2, crop: 'Tomato', season: 'Rabi (Sep-Oct)' },
      { year: 3, crop: 'Wheat', season: 'Rabi (Oct-Nov)' }
    ],
    explanation: 'Corn is a heavy feeder that benefits from following Tomato which improves soil structure, then Wheat which utilizes the enriched soil efficiently.'
  },
  'onion': {
    benefits: [
      'Reduces soil-borne diseases',
      'Improves soil structure',
      'Enhances nutrient availability',
      'Breaks pest cycles',
      'Maintains bulb quality'
    ],
    pattern: [
      { year: 1, crop: 'Onion', season: 'Rabi (Oct-Nov)' },
      { year: 2, crop: 'Tomato', season: 'Rabi (Sep-Oct)' },
      { year: 3, crop: 'Cabbage', season: 'Rabi (Sep-Oct)' }
    ],
    explanation: 'Onion benefits from rotation with Tomato which has similar growing conditions but different pest profile, then Cabbage which has different nutrient needs.'
  },
  'cabbage': {
    benefits: [
      'Reduces soil-borne diseases',
      'Improves soil health',
      'Enhances nutrient cycling',
      'Breaks pest cycles',
      'Increases yield potential'
    ],
    pattern: [
      { year: 1, crop: 'Cabbage', season: 'Rabi (Sep-Oct)' },
      { year: 2, crop: 'Tomato', season: 'Rabi (Sep-Oct)' },
      { year: 3, crop: 'Onion', season: 'Rabi (Oct-Nov)' }
    ],
    explanation: 'Cabbage benefits from rotation with Tomato (different pest profile), then Onion which breaks soil compaction and has different nutrient needs.'
  },
  default: {
    benefits: [
      'Improves soil fertility and structure',
      'Controls pest and weed pressure',
      'Balances nutrient requirements',
      'Reduces disease buildup',
      'Enhances biodiversity'
    ],
    pattern: [
      { year: 1, crop: 'Current Crop', season: 'Current Season' },
      { year: 2, crop: 'Tomato', season: 'Rabi (Sep-Oct)' },
      { year: 3, crop: 'Wheat', season: 'Rabi (Oct-Nov)' }
    ],
    explanation: 'A general rotation pattern that includes crops with different nutrient requirements and root structures to maintain soil health and reduce pest pressure.'
  }
};

export default function CropRotation() {
  const { t } = useTranslation();
  const [selectedCrop, setSelectedCrop] = useState('');
  const [showRotation, setShowRotation] = useState(false);
  const currentRotation = showRotation && selectedCrop ? (rotationData[selectedCrop] || rotationData.default) : null;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Crop Rotation Planner</h1>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-3xl mx-auto">
            <h2 className="text-lg font-semibold text-blue-900 mb-2">What is Crop Rotation?</h2>
            <p className="text-blue-800 text-sm leading-relaxed">
              Crop rotation is the practice of growing different crops in sequence on the same land to improve soil health, 
              control pests, and optimize nutrient cycling. It's a sustainable farming practice that enhances productivity 
              while reducing environmental impact.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Section - Crop Selection */}
          <div className="space-y-6">
            {/* Select Current Crop */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Select Current Crop</h3>
              <select
                value={selectedCrop}
                onChange={(e) => {
                  setSelectedCrop(e.target.value);
                  setShowRotation(false);
                }}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent mb-4"
              >
                <option value="">-- Select a Crop --</option>
                {CROPS.map(crop => (
                  <option key={crop.toLowerCase().replace(/\s+/g, '-')} value={crop.toLowerCase().replace(/\s+/g, '-')}>
                    {crop}
                  </option>
                ))}
              </select>
              
              <button
                onClick={() => setShowRotation(true)}
                disabled={!selectedCrop}
                className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <span>🔄</span>
                Generate Rotation Plan
              </button>
            </div>

            {/* Benefits of Rotation - Only show after generating plan */}
            {showRotation && currentRotation && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Benefits of Rotation</h3>
                <ul className="space-y-3">
                  {currentRotation.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-green-600 mt-1">✓</span>
                      <span className="text-gray-700 text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Section - Rotation Pattern */}
          <div className="space-y-6">
            {/* Recommended Rotation Pattern - Only show after generating plan */}
            {showRotation && currentRotation && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-6">Recommended Rotation Pattern</h3>
                <div className="space-y-4">
                  {currentRotation.pattern.map((year, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                        <span className="text-green-600 font-bold">Y{year.year}</span>
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-800">{year.crop}</div>
                        <div className="text-sm text-gray-600">{year.season}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Explanation - Only show after generating plan */}
            {showRotation && currentRotation && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">How This Rotation Works</h3>
                <p className="text-gray-700 leading-relaxed">{currentRotation.explanation}</p>
              </div>
            )}

            {/* Initial State - Show before generating plan */}
            {!showRotation && (
              <div className="bg-white rounded-xl shadow-sm p-8 text-center">
                <div className="text-6xl mb-4">🌱</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Ready to Plan Your Crop Rotation</h3>
                <p className="text-gray-600 text-sm">Select a crop and click "Generate Rotation Plan" to see personalized recommendations for sustainable farming.</p>
              </div>
            )}
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-8 bg-green-50 border border-green-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-green-900 mb-3">🌱 Best Practices</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <p className="text-green-800 text-sm">• Maintain proper field records</p>
              <p className="text-green-800 text-sm">• Test soil before each season</p>
              <p className="text-green-800 text-sm">• Choose varieties adapted to your region</p>
            </div>
            <div className="space-y-2">
              <p className="text-green-800 text-sm">• Follow recommended planting dates</p>
              <p className="text-green-800 text-sm">• Monitor pest and disease trends</p>
              <p className="text-green-800 text-sm">• Adjust rotation based on results</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
