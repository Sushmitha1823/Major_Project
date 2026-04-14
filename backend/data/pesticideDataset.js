// Pesticide Dataset - Converted from Excel
// Generated on: 4/5/2026

const pesticideDataset = {
  'insecticides': {
    pesticides: [
      {
        name: 'Imidacloprid',
        description: 'Systemic insecticide for sucking pests and soil insects',
        type: 'Neonicotinoid',
        target: ['aphids', 'whiteflies', 'thrips', 'jassids', 'soil insects'],
        application: '0.5ml/L spray or 200-400g/ha soil application',
        crops: ['cotton', 'rice', 'vegetables', 'fruits', 'cereals'],
        price: '₹800-₹1000 per 500ml',
        organic: false,
        waitingPeriod: '7 days for vegetables, 21 days for cereals',
        benefits: ['Systemic action', 'Long-lasting control', 'Effective at low doses', 'Soil and foliar application'],
        modeOfAction: 'Acts on nervous system of insects',
        resistanceManagement: 'Rotate with different mode of action insecticides'
      },
      {
        name: 'Chlorpyrifos',
        description: 'Broad-spectrum organophosphate insecticide',
        type: 'Organophosphate',
        target: ['borer', 'armyworm', 'cutworm', 'soil insects'],
        application: '2-3ml/L spray or 1-2kg/ha soil application',
        crops: ['rice', 'cotton', 'sugarcane', 'vegetables'],
        price: '₹600-₹800 per 500ml',
        organic: false,
        waitingPeriod: '15-21 days depending on crop',
        benefits: ['Broad spectrum', 'Contact and stomach action', 'Soil application possible'],
        modeOfAction: 'Acetylcholinesterase inhibitor',
        resistanceManagement: 'Use judiciously to avoid resistance'
      }
    ]
  },
  'fungicides': {
    pesticides: [
      {
        name: 'Copper Oxychloride',
        description: 'Broad-spectrum protectant fungicide for bacterial and fungal diseases',
        type: 'Copper-based',
        target: ['leaf blight', 'spot diseases', 'blights', 'bacterial diseases'],
        application: '2.5g/L spray, weekly application during disease pressure',
        crops: ['rice', 'wheat', 'vegetables', 'fruits', 'pulses'],
        price: '₹150-₹200 per 500g',
        organic: true,
        waitingPeriod: '3 days',
        benefits: ['Broad spectrum activity', 'Low resistance risk', 'Organic approved', 'Multi-site action'],
        modeOfAction: 'Multi-site contact action on pathogens',
        resistanceManagement: 'Low resistance development risk'
      },
      {
        name: 'Propiconazole',
        description: 'Systemic triazole fungicide for wide range of fungal diseases',
        type: 'Triazole',
        target: ['rusts', 'leaf spots', 'blights', 'powdery mildew'],
        application: '1ml/L spray, 2-3 applications at 15-day interval',
        crops: ['wheat', 'rice', 'cotton', 'vegetables', 'fruits'],
        price: '₹1200-₹1500 per 500ml',
        organic: false,
        waitingPeriod: '7-10 days',
        benefits: ['Systemic action', 'Long-lasting protection', 'Curative and protectant', 'Broad spectrum'],
        modeOfAction: 'Inhibits sterol biosynthesis in fungi',
        resistanceManagement: 'Rotate with non-triazole fungicides'
      }
    ]
  },
  'herbicides': {
    pesticides: [
      {
        name: 'Glyphosate',
        description: 'Non-selective systemic herbicide for weed control',
        type: 'Organophosphonate',
        target: ['broadleaf weeds', 'grasses', 'sedges'],
        application: '2-3ml/L spray before crop emergence',
        crops: ['pre-planting for all crops', 'directed spray in established crops'],
        price: '₹300-₹400 per 500ml',
        organic: false,
        waitingPeriod: 'Pre-planting only',
        benefits: ['Broad spectrum weed control', 'Systemic action', 'Effective on perennial weeds'],
        modeOfAction: 'Inhibits EPSP synthase enzyme',
        resistanceManagement: 'Use integrated weed management'
      }
    ]
  },
  'biopesticides': {
    pesticides: [
      {
        name: 'Bacillus thuringiensis (Bt)',
        description: 'Bio-insecticide for lepidopteran pests',
        type: 'Biopesticide',
        target: ['borer', 'armyworm', 'leaf roller', 'fruit borer'],
        application: '1-2g/L spray, apply in evening hours',
        crops: ['vegetables', 'fruits', 'cotton', 'cereals'],
        price: '₹500-₹700 per 500g',
        organic: true,
        waitingPeriod: '0 days (can be applied up to harvest)',
        benefits: ['Target specific', 'Safe for beneficial insects', 'No residue issues', 'Organic certified'],
        modeOfAction: 'Toxin crystals affect insect gut',
        resistanceManagement: 'Use as part of IPM program'
      },
      {
        name: 'Neem Oil',
        description: 'Botanical insecticide with multiple modes of action',
        type: 'Botanical',
        target: ['aphids', 'whiteflies', 'mites', 'small insects'],
        application: '5ml/L spray with soap solution, weekly application',
        crops: ['vegetables', 'fruits', 'flowers', 'herbs'],
        price: '₹300-₹400 per liter',
        organic: true,
        waitingPeriod: '1-2 days',
        benefits: ['Multiple modes of action', 'Anti-feedant', 'Repellent', 'Growth regulator'],
        modeOfAction: 'Multiple effects on insect physiology',
        resistanceManagement: 'Low resistance development'
      }
    ]
  }
};

module.exports = pesticideDataset;
