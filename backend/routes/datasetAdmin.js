const express = require('express');
const router = express.Router();
const fs = require('fs').promises;
const path = require('path');

// Get current dataset
router.get('/diseases', async (req, res) => {
  try {
    const datasetPath = path.join(__dirname, '../data/diseaseDataset.js');
    const fileContent = await fs.readFile(datasetPath, 'utf8');
    
    // Extract the dataset object (simple parsing)
    const start = fileContent.indexOf('const diseaseDataset = {') + 23;
    const end = fileContent.lastIndexOf('};') + 2;
    const datasetString = fileContent.substring(start, end);
    
    // Remove the module.exports part
    const cleanDataset = datasetString.replace(/module\.exports = diseaseDataset;?$/, '');
    
    res.json({
      success: true,
      dataset: cleanDataset,
      availableCrops: Object.keys(JSON.parse(cleanDataset))
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to read dataset', details: error.message });
  }
});

// Update dataset
router.post('/diseases', async (req, res) => {
  try {
    const { dataset } = req.body;
    
    if (!dataset) {
      return res.status(400).json({ error: 'Dataset is required' });
    }
    
    // Validate dataset structure
    const parsedDataset = typeof dataset === 'string' ? JSON.parse(dataset) : dataset;
    
    // Create the new file content
    const fileContent = `// Crop Disease Dataset
// Auto-generated on ${new Date().toISOString()}
const diseaseDataset = ${JSON.stringify(parsedDataset, null, 2)};

module.exports = diseaseDataset;`;
    
    // Write to file
    const datasetPath = path.join(__dirname, '../data/diseaseDataset.js');
    await fs.writeFile(datasetPath, fileContent, 'utf8');
    
    res.json({
      success: true,
      message: 'Dataset updated successfully',
      cropsCount: Object.keys(parsedDataset).length
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update dataset', details: error.message });
  }
});

// Add single crop disease
router.post('/diseases/:crop', async (req, res) => {
  try {
    const { crop } = req.params;
    const { disease } = req.body;
    
    if (!disease) {
      return res.status(400).json({ error: 'Disease data is required' });
    }
    
    // Read current dataset
    const datasetPath = path.join(__dirname, '../data/diseaseDataset.js');
    const fileContent = await fs.readFile(datasetPath, 'utf8');
    
    // Extract and parse current dataset
    const start = fileContent.indexOf('const diseaseDataset = {') + 23;
    const end = fileContent.lastIndexOf('};') + 2;
    const datasetString = fileContent.substring(start, end);
    const cleanDataset = datasetString.replace(/module\.exports = diseaseDataset;?$/, '');
    let currentDataset = JSON.parse(cleanDataset);
    
    // Add new disease
    const cropKey = crop.toLowerCase();
    if (!currentDataset[cropKey]) {
      currentDataset[cropKey] = { diseases: [] };
    }
    currentDataset[cropKey].diseases.push(disease);
    
    // Write updated dataset
    const newFileContent = `// Crop Disease Dataset
// Auto-generated on ${new Date().toISOString()}
const diseaseDataset = ${JSON.stringify(currentDataset, null, 2)};

module.exports = diseaseDataset;`;
    
    await fs.writeFile(datasetPath, newFileContent, 'utf8');
    
    res.json({
      success: true,
      message: `Disease added to ${crop} successfully`,
      diseaseCount: currentDataset[cropKey].diseases.length
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add disease', details: error.message });
  }
});

module.exports = router;
