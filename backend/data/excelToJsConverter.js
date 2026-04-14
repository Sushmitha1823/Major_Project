// Excel to JavaScript Dataset Converter
// Run this script to convert your Excel data to JavaScript format

const fs = require('fs');
const path = require('path');

// Example template for fertilizer dataset
const fertilizerDatasetTemplate = {
  'nitrogen': {
    fertilizers: [
      {
        name: 'Urea',
        description: 'High nitrogen fertilizer for rapid growth',
        npk: '46-0-0',
        application: 'Apply 50-100kg/ha based on soil test',
        crops: ['rice', 'wheat', 'cotton', 'sugarcane'],
        price: '₹250-₹300 per 50kg bag',
        organic: false,
        benefits: ['Quick nitrogen availability', 'Cost-effective', 'Widely available']
      }
    ]
  },
  'phosphorus': {
    fertilizers: [
      {
        name: 'DAP (Diammonium Phosphate)',
        description: 'High phosphorus fertilizer with nitrogen',
        npk: '18-46-0',
        application: 'Apply 100-150kg/ha at planting',
        crops: ['rice', 'wheat', 'cotton', 'vegetables'],
        price: '₹1200-₹1400 per 50kg bag',
        organic: false,
        benefits: ['Promotes root development', 'Early growth', 'Flowering']
      }
    ]
  }
};

// Example template for pesticide dataset
const pesticideDatasetTemplate = {
  'insecticides': {
    pesticides: [
      {
        name: 'Imidacloprid',
        description: 'Systemic insecticide for sucking pests',
        type: 'Neonicotinoid',
        target: ['aphids', 'whiteflies', 'thrips'],
        application: '0.5ml/L spray, 2-3 applications',
        crops: ['cotton', 'rice', 'vegetables'],
        price: '₹800-₹1000 per 500ml',
        organic: false,
        waitingPeriod: '7 days',
        benefits: ['Systemic action', 'Long-lasting', 'Effective at low doses']
      }
    ]
  },
  'fungicides': {
    pesticides: [
      {
        name: 'Copper Oxychloride',
        description: 'Broad-spectrum fungicide for bacterial and fungal diseases',
        type: 'Copper-based',
        target: ['leaf blight', 'spot diseases', 'blights'],
        application: '2.5g/L spray, weekly application',
        crops: ['rice', 'wheat', 'vegetables', 'fruits'],
        price: '₹150-₹200 per 500g',
        organic: true,
        waitingPeriod: '3 days',
        benefits: ['Broad spectrum', 'Low resistance risk', 'Organic approved']
      }
    ]
  }
};

// Function to save datasets
function saveDatasets() {
  try {
    // Save fertilizer dataset
    fs.writeFileSync(
      path.join(__dirname, 'fertilizerDataset.js'),
      `// Fertilizer Dataset - Converted from Excel\nconst fertilizerDataset = ${JSON.stringify(fertilizerDatasetTemplate, null, 2)};\n\nmodule.exports = fertilizerDataset;`,
      'utf8'
    );

    // Save pesticide dataset
    fs.writeFileSync(
      path.join(__dirname, 'pesticideDataset.js'),
      `// Pesticide Dataset - Converted from Excel\nconst pesticideDataset = ${JSON.stringify(pesticideDatasetTemplate, null, 2)};\n\nmodule.exports = pesticideDataset;`,
      'utf8'
    );

    console.log('✅ Datasets saved successfully!');
    console.log('📁 Files created: fertilizerDataset.js, pesticideDataset.js');
    
  } catch (error) {
    console.error('❌ Error saving datasets:', error);
  }
}

// Instructions for manual Excel conversion
console.log(`
📊 MANUAL EXCEL CONVERSION GUIDE:

1️⃣ OPEN YOUR EXCEL FILES
   - Disease dataset Excel
   - Fertilizer dataset Excel  
   - Pesticide dataset Excel

2️⃣ IDENTIFY COLUMNS:
   For Disease Dataset:
   - Crop Type, Disease Name, Description, Symptoms, Treatment, Prevention
   
   For Fertilizer Dataset:
   - Fertilizer Name, NPK Ratio, Application Rate, Target Crops, Price, Organic
   
   For Pesticide Dataset:
   - Pesticide Name, Type, Target Pests, Application Rate, Crops, Price, Organic

3️⃣ FOLLOW THIS PATTERN:
   const datasetName = {
     'category': {
       items: [
         {
           name: 'Item Name',
           description: 'Detailed description',
           // Add other fields based on your Excel columns
         }
       ]
     }
   };

4️⃣ SAVE AS .JS FILES:
   - fertilizerDataset.js
   - pesticideDataset.js
   - (if needed) combinedDataset.js

5️⃣ PLACE IN: /backend/data/

⚡ QUICK START:
Run 'node excelToJsConverter.js' to create template files
`);

// Uncomment to generate template files
// saveDatasets();

module.exports = {
  fertilizerDatasetTemplate,
  pesticideDatasetTemplate
};
