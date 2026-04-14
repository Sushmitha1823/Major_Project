// Disease Image Dataset Manager
// Handles disease images for ML training and reference

const fs = require('fs');
const path = require('path');

// Disease image dataset structure
const diseaseImageDataset = {
  'rice': {
    'bacterial_leaf_blight': {
      description: 'Yellow lesions on leaf margins expanding to white-gray',
      symptoms: ['Yellow lesions', 'Leaf margins', 'White-gray centers', 'Reduced photosynthesis'],
      images: [
        {
          filename: 'rice_bacterial_blight_001.jpg',
          description: 'Early stage bacterial leaf blight on rice leaves',
          severity: 'mild',
          season: 'kharif',
          location: 'andhra_pradesh'
        },
        {
          filename: 'rice_bacterial_blight_002.jpg', 
          description: 'Severe bacterial leaf blight infection',
          severity: 'severe',
          season: 'rabi',
          location: 'punjab'
        }
      ],
      treatment: 'Apply copper oxychloride 2.5g/L spray weekly'
    },
    'brown_spot': {
      description: 'Brown circular spots with gray centers on rice leaves',
      symptoms: ['Brown circular spots', 'Gray centers', 'Leaf spots', 'Yield reduction'],
      images: [
        {
          filename: 'rice_brown_spot_001.jpg',
          description: 'Brown spot disease on rice leaf',
          severity: 'moderate',
          season: 'kharif',
          location: 'tamil_nadu'
        }
      ],
      treatment: 'Apply propiconazole 1ml/L spray'
    }
  },
  'wheat': {
    'leaf_rust': {
      description: 'Orange-brown pustules on wheat leaves',
      symptoms: ['Orange pustules', 'Leaf surface', 'Powdery spores', 'Yellowing leaves'],
      images: [
        {
          filename: 'wheat_leaf_rust_001.jpg',
          description: 'Leaf rust pustules on wheat leaves',
          severity: 'moderate',
          season: 'rabi',
          location: 'uttar_pradesh'
        }
      ],
      treatment: 'Apply sulfur spray 2g/L'
    }
  }
};

// Image directory structure
const imageDirectoryStructure = {
  base: 'disease_images',
  structure: {
    'rice': {
      'bacterial_leaf_blight': ['images'],
      'brown_spot': ['images'],
      'blast': ['images'],
      'sheath_blight': ['images']
    },
    'wheat': {
      'leaf_rust': ['images'],
      'powdery_mildew': ['images'],
      'septoria': ['images'],
      'fusarium': ['images']
    },
    'cotton': {
      'bollworm': ['images'],
      'whitefly': ['images'],
      'mealybug': ['images'],
      'aphids': ['images']
    },
    'sugarcane': {
      'red_rot': ['images'],
      'smut': ['images'],
      'leaf_scald': ['images'],
      'mosaic': ['images']
    }
  }
};

// Function to create directory structure
function createImageDirectories() {
  const basePath = path.join(__dirname, 'disease_images');
  
  try {
    // Create base directory
    if (!fs.existsSync(basePath)) {
      fs.mkdirSync(basePath, { recursive: true });
      console.log('✅ Created base directory: disease_images');
    }

    // Create crop and disease directories
    Object.entries(imageDirectoryStructure.structure).forEach(([crop, diseases]) => {
      const cropPath = path.join(basePath, crop);
      if (!fs.existsSync(cropPath)) {
        fs.mkdirSync(cropPath, { recursive: true });
        console.log(`✅ Created crop directory: ${crop}`);
      }

      Object.keys(diseases).forEach(disease => {
        const diseasePath = path.join(cropPath, disease);
        if (!fs.existsSync(diseasePath)) {
          fs.mkdirSync(diseasePath, { recursive: true });
          console.log(`✅ Created disease directory: ${crop}/${disease}`);
        }

        // Create images subdirectory
        const imagesPath = path.join(diseasePath, 'images');
        if (!fs.existsSync(imagesPath)) {
          fs.mkdirSync(imagesPath, { recursive: true });
          console.log(`✅ Created images directory: ${crop}/${disease}/images`);
        }
      });
    });

    console.log('\n🎯 Directory structure created successfully!');
    console.log('📁 Base path: backend/data/disease_images/');
    
  } catch (error) {
    console.error('❌ Error creating directories:', error);
  }
}

// Function to save image dataset
function saveImageDataset() {
  try {
    fs.writeFileSync(
      path.join(__dirname, 'diseaseImageDataset.js'),
      `// Disease Image Dataset\n// Reference for disease images and symptoms\n\nconst diseaseImageDataset = ${JSON.stringify(diseaseImageDataset, null, 2)};\n\nmodule.exports = diseaseImageDataset;`,
      'utf8'
    );

    console.log('✅ Image dataset saved: diseaseImageDataset.js');
  } catch (error) {
    console.error('❌ Error saving image dataset:', error);
  }
}

// Instructions for adding images
console.log(`
🖼️ DISEASE IMAGE SETUP GUIDE:

1️⃣ CREATE DIRECTORY STRUCTURE:
   Run: node imageDatasetManager.js
   This creates: backend/data/disease_images/

2️⃣ DIRECTORY STRUCTURE:
   disease_images/
   ├── rice/
   │   ├── bacterial_leaf_blight/
   │   │   └── images/
   │   ├── brown_spot/
   │   │   └── images/
   │   └── ...
   ├── wheat/
   │   ├── leaf_rust/
   │   │   └── images/
   │   └── ...
   ├── cotton/
   └── sugarcane/

3️⃣ ADD YOUR IMAGES:
   - Place images in: disease_images/[crop]/[disease]/images/
   - Use descriptive filenames: rice_bacterial_blight_001.jpg
   - Supported formats: .jpg, .jpeg, .png

4️⃣ UPDATE DATASET:
   - Edit diseaseImageDataset.js
   - Add image information for each disease
   - Include severity, season, location data

5️⃣ INTEGRATE WITH BACKEND:
   - Images accessible via: /data/disease_images/[path]
   - Use in ML model training
   - Reference in disease detection

📁 EXAMPLE PATHS:
   - backend/data/disease_images/rice/bacterial_leaf_blight/images/rice_bacterial_blight_001.jpg
   - backend/data/disease_images/wheat/leaf_rust/images/wheat_leaf_rust_001.jpg

🎯 NEXT STEPS:
   1. Run this script to create directories
   2. Copy your disease images to appropriate folders
   3. Update the dataset with your image information
`);

// Uncomment to execute
// createImageDirectories();
// saveImageDataset();

module.exports = {
  diseaseImageDataset,
  imageDirectoryStructure,
  createImageDirectories,
  saveImageDataset
};
