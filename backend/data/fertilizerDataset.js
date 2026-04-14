// Fertilizer Dataset - Converted from Excel
// Generated on: 4/5/2026

const fertilizerDataset = {
  'nitrogen': {
    fertilizers: [
      {
        name: 'Urea',
        description: 'High nitrogen fertilizer for rapid vegetative growth',
        npk: '46-0-0',
        application: 'Apply 50-100kg/ha based on soil test results',
        crops: ['rice', 'wheat', 'cotton', 'sugarcane', 'maize'],
        price: '₹250-₹300 per 50kg bag',
        organic: false,
        benefits: ['Quick nitrogen availability', 'Cost-effective', 'Widely available', 'High N content'],
        applicationMethod: 'Broadcast or drill into soil before planting',
        storage: 'Store in dry, cool place away from moisture'
      },
      {
        name: 'Ammonium Sulfate',
        description: 'Nitrogen fertilizer with sulfur for acidic soils',
        npk: '21-0-0-24S',
        application: 'Apply 75-125kg/ha, split applications',
        crops: ['rice', 'wheat', 'cotton', 'vegetables'],
        price: '₹400-₹450 per 50kg bag',
        organic: false,
        benefits: ['Provides sulfur', 'Acidifying effect', 'Good for alkaline soils'],
        applicationMethod: 'Top dress during active growth',
        storage: 'Keep away from moisture to prevent caking'
      }
    ]
  },
  'phosphorus': {
    fertilizers: [
      {
        name: 'DAP (Diammonium Phosphate)',
        description: 'High phosphorus fertilizer with nitrogen for root development',
        npk: '18-46-0',
        application: 'Apply 100-150kg/ha at planting time',
        crops: ['rice', 'wheat', 'cotton', 'vegetables', 'fruits'],
        price: '₹1200-₹1400 per 50kg bag',
        organic: false,
        benefits: ['Promotes root development', 'Early growth', 'Flowering and fruiting', 'High P content'],
        applicationMethod: 'Basal application before planting or transplanting',
        storage: 'Store in moisture-free environment'
      },
      {
        name: 'SSP (Single Super Phosphate)',
        description: 'Phosphorus fertilizer with calcium and sulfur',
        npk: '0-16-0-12S-21Ca',
        application: 'Apply 200-300kg/ha based on soil test',
        crops: ['legumes', 'oilseeds', 'cereals'],
        price: '₹600-₹700 per 50kg bag',
        organic: false,
        benefits: ['Provides sulfur', 'Improves soil structure', 'Good for acidic soils'],
        applicationMethod: 'Broadcast and incorporate into soil',
        storage: 'Keep dry to prevent hardening'
      }
    ]
  },
  'potassium': {
    fertilizers: [
      {
        name: 'Muriate of Potash (MOP)',
        description: 'High potassium fertilizer for fruit quality and disease resistance',
        npk: '0-0-60',
        application: 'Apply 40-80kg/ha based on soil test',
        crops: ['fruits', 'vegetables', 'sugarcane', 'potato'],
        price: '₹800-₹900 per 50kg bag',
        organic: false,
        benefits: ['Improves fruit quality', 'Disease resistance', 'Drought tolerance', 'Sugar content'],
        applicationMethod: 'Top dress or apply before planting',
        storage: 'Store in dry conditions'
      }
    ]
  },
  'organic': {
    fertilizers: [
      {
        name: 'Vermicompost',
        description: 'Nutrient-rich organic manure from earthworm activity',
        npk: '1.5-0.5-1.0',
        application: 'Apply 2-5 tonnes/ha as basal dose',
        crops: ['all crops'],
        price: '₹4000-₹5000 per tonne',
        organic: true,
        benefits: ['Improves soil structure', 'Increases microbial activity', 'Slow release nutrients', 'Environmentally friendly'],
        applicationMethod: 'Broadcast and incorporate into topsoil',
        storage: 'Keep covered to maintain moisture'
      },
      {
        name: 'Neem Cake',
        description: 'Organic fertilizer with natural pest control properties',
        npk: '4-1-2',
        application: 'Apply 200-400kg/ha before planting',
        crops: ['rice', 'cotton', 'vegetables', 'fruits'],
        price: '₹8000-₹10000 per tonne',
        organic: true,
        benefits: ['Natural pest control', 'Improves soil fertility', 'Nematicidal properties', 'Slow release'],
        applicationMethod: 'Soil application 2-3 weeks before planting',
        storage: 'Store in cool, dry place'
      },
      {
        name: 'Compost',
        description: 'Well-decomposed organic matter rich in nutrients',
        npk: '1.5-1.0-1.5',
        application: 'Apply 5-10 tonnes/ha as basal dose',
        crops: ['all crops'],
        price: '₹2000-₹3000 per tonne',
        organic: true,
        benefits: ['Improves soil structure', 'Water retention', 'Nutrient cycling', 'Disease suppression'],
        applicationMethod: 'Broadcast and incorporate into soil before planting',
        storage: 'Keep covered to maintain moisture and quality'
      }
    ]
  }
};

module.exports = fertilizerDataset;
