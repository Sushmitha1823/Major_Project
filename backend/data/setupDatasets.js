// Complete Dataset Setup Script
// Converts Excel data and sets up image directories

const fs = require('fs');
const path = require('path');
const { createImageDirectories, saveImageDataset } = require('./imageDatasetManager');

// Excel column mapping templates
const excelColumnMappings = {
  diseaseDataset: {
    'Crop Type': 'crop',
    'Disease Name': 'name', 
    'Description': 'description',
    'Symptoms': 'symptoms',
    'Treatment': 'treatment',
    'Prevention': 'prevention',
    'Severity': 'severity',
    'Season': 'season',
    'Fertilizer': 'fertilizer',
    'Pesticide': 'pesticide'
  },
  fertilizerDataset: {
    'Fertilizer Name': 'name',
    'NPK Ratio': 'npk',
    'Application Rate': 'application',
    'Target Crops': 'crops',
    'Price': 'price',
    'Organic': 'organic',
    'Benefits': 'benefits',
    'Description': 'description'
  },
  pesticideDataset: {
    'Pesticide Name': 'name',
    'Type': 'type',
    'Target Pests': 'target',
    'Application Rate': 'application',
    'Target Crops': 'crops',
    'Price': 'price',
    'Organic': 'organic',
    'Waiting Period': 'waitingPeriod',
    'Benefits': 'benefits'
  }
};

// Data conversion functions
function convertExcelToJs(excelData, mappingTemplate) {
  const convertedData = {};
  
  excelData.forEach(row => {
    // Map Excel columns to JavaScript object keys
    const mappedRow = {};
    Object.entries(mappingTemplate).forEach(([excelCol, jsKey]) => {
      if (row[excelCol]) {
        mappedRow[jsKey] = row[excelCol];
      }
    });
    
    // Organize by category (crop, fertilizer type, etc.)
    const category = mappedRow.crop || mappedRow.type || 'general';
    if (!convertedData[category]) {
      convertedData[category] = { items: [] };
    }
    convertedData[category].items.push(mappedRow);
  });
  
  return convertedData;
}

// Template generators
function generateFertilizerTemplate() {
  return `// Fertilizer Dataset - Converted from Excel
// Generated on: ${new Date().toLocaleString()}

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
      }
    ]
  }
};

module.exports = fertilizerDataset;`;
}

function generatePesticideTemplate() {
  return `// Pesticide Dataset - Converted from Excel
// Generated on: ${new Date().toLocaleString()}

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

module.exports = pesticideDataset;`;
}

// Setup function
function setupCompleteDatasets() {
  console.log('🚀 STARTING COMPLETE DATASET SETUP...\n');
  
  try {
    // 1. Create template files
    console.log('📝 Creating dataset template files...');
    
    fs.writeFileSync(
      path.join(__dirname, 'fertilizerDataset.js'),
      generateFertilizerTemplate(),
      'utf8'
    );
    console.log('✅ Created: fertilizerDataset.js');
    
    fs.writeFileSync(
      path.join(__dirname, 'pesticideDataset.js'),
      generatePesticideTemplate(),
      'utf8'
    );
    console.log('✅ Created: pesticideDataset.js');
    
    // 2. Create image directories
    console.log('\n📁 Creating image directory structure...');
    createImageDirectories();
    
    // 3. Save image dataset
    console.log('\n🖼️ Setting up image dataset...');
    saveImageDataset();
    
    // 4. Create combined dataset
    console.log('\n🔗 Creating combined dataset...');
    const combinedDataset = {
      diseases: require('./diseaseDataset.js'),
      fertilizers: generateFertilizerTemplate(),
      pesticides: generatePesticideTemplate(),
      images: require('./diseaseImageDataset.js')
    };
    
    fs.writeFileSync(
      path.join(__dirname, 'combinedDataset.js'),
      `// Combined Agricultural Dataset
// Generated on: ${new Date().toLocaleString()}

const combinedDataset = ${JSON.stringify(combinedDataset, null, 2)};

module.exports = combinedDataset;`,
      'utf8'
    );
    console.log('✅ Created: combinedDataset.js');
    
    console.log('\n🎉 DATASET SETUP COMPLETED SUCCESSFULLY!');
    console.log('\n📋 FILES CREATED:');
    console.log('  📄 fertilizerDataset.js - Fertilizer data template');
    console.log('  📄 pesticideDataset.js - Pesticide data template');
    console.log('  📄 combinedDataset.js - All datasets combined');
    console.log('  📄 diseaseImageDataset.js - Image reference dataset');
    console.log('  📁 disease_images/ - Directory structure for images');
    
    console.log('\n🎯 NEXT STEPS:');
    console.log('  1. Replace template data with your Excel data');
    console.log('  2. Add your disease images to the appropriate folders');
    console.log('  3. Update the datasets with your specific information');
    console.log('  4. Test the integration with your backend');
    
  } catch (error) {
    console.error('❌ Error during setup:', error);
  }
}

// Excel conversion guide
console.log(`
📊 EXCEL TO DATASET CONVERSION GUIDE:

1️⃣ PREPARE YOUR EXCEL FILES:
   - Disease dataset.xlsx
   - Fertilizer dataset.xlsx  
   - Pesticide dataset.xlsx

2️⃣ STANDARDIZE COLUMNS:
   Disease Dataset Columns:
   - Crop Type, Disease Name, Description, Symptoms, Treatment, Prevention
   
   Fertilizer Dataset Columns:
   - Fertilizer Name, NPK Ratio, Application Rate, Target Crops, Price, Organic, Benefits
   
   Pesticide Dataset Columns:
   - Pesticide Name, Type, Target Pests, Application Rate, Crops, Price, Organic, Waiting Period

3️⃣ MANUAL CONVERSION (RECOMMENDED):
   - Open each Excel file
   - Copy data following the template structure
   - Save as .js files in /backend/data/

4️⃣ AUTOMATIC SETUP:
   Run: node setupDatasets.js
   This creates template files and directory structure

5️⃣ ADD YOUR IMAGES:
   - Copy images to: disease_images/[crop]/[disease]/images/
   - Update imageDataset.js with your image information

🎯 TEMPLATES CREATED:
   - fertilizerDataset.js (with sample data)
   - pesticideDataset.js (with sample data)
   - combinedDataset.js (all datasets together)
   - disease_images/ directory structure

📁 FINAL STRUCTURE:
   backend/data/
   ├── diseaseDataset.js (existing)
   ├── diseaseSolutions.js (existing)
   ├── fertilizerDataset.js (new)
   ├── pesticideDataset.js (new)
   ├── combinedDataset.js (new)
   ├── diseaseImageDataset.js (new)
   ├── disease_images/ (new directory)
   │   ├── rice/
   │   ├── wheat/
   │   ├── cotton/
   │   └── sugarcane/
   └── setupDatasets.js (this script)

`);

// Run setup automatically
setupCompleteDatasets();

module.exports = {
  setupCompleteDatasets,
  excelColumnMappings,
  convertExcelToJs
};
