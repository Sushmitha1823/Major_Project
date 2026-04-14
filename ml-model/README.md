# Crop Disease Detection ML Model

## 🌾 Overview
This directory contains the machine learning model for crop disease detection using Convolutional Neural Networks (CNN).

## 📁 Files Structure
```
ml-model/
├── train_model.py          # Training script
├── predict_api.py           # Flask API for predictions
├── requirements.txt         # Python dependencies
├── README.md              # This file
├── dataset/               # Your training images (create this)
├── crop_disease_model.h5  # Trained model (generated)
├── class_names.json       # Class labels (generated)
└── training_history.png   # Training plots (generated)
```

## 🚀 Setup Instructions

### 1. Create Dataset Structure
Create a `dataset/` folder with subfolders for each disease:

```
dataset/
├── rice_healthy/
│   ├── image1.jpg
│   ├── image2.jpg
│   └── ...
├── rice_bacterial_leaf_blight/
│   ├── image1.jpg
│   ├── image2.jpg
│   └── ...
├── wheat_healthy/
├── wheat_leaf_rust/
└── ... (one folder per disease)
```

**Naming Convention:**
- Use format: `{crop}_{status/disease}`
- Examples: `rice_healthy`, `rice_bacterial_leaf_blight`, `wheat_leaf_rust`
- Use lowercase with underscores

### 2. Install Dependencies
```bash
cd ml-model
pip install -r requirements.txt
```

### 3. Train the Model
```bash
python train_model.py
```

This will:
- Analyze your dataset
- Build and train a CNN model
- Save the trained model as `crop_disease_model.h5`
- Save class names as `class_names.json`
- Generate training plots

### 4. Start Prediction API
```bash
python predict_api.py
```

The API will start on `http://localhost:5001`

## 🔗 API Endpoints

### POST /predict
Upload an image for disease prediction.

**Request:**
```bash
curl -X POST -F "image=@path/to/image.jpg" http://localhost:5001/predict
```

**Response:**
```json
{
  "success": true,
  "prediction": {
    "predicted_class": "rice_bacterial_leaf_blight",
    "confidence": 0.89,
    "top_3_predictions": [
      {"class": "rice_bacterial_leaf_blight", "confidence": 0.89},
      {"class": "rice_brown_spot", "confidence": 0.07},
      {"class": "rice_healthy", "confidence": 0.04}
    ]
  },
  "disease_info": {
    "name": "Bacterial Leaf Blight",
    "description": "Xanthomonas oryzae causes yellow lesions...",
    "fertilizer": "Apply balanced NPK 20:20:20...",
    "pesticide": "Streptomycin sulfate 100 ppm...",
    "prevention": ["Use resistant varieties", "Remove infected plants"],
    "budget": {
      "low": {"product": "Copper Oxychloride 500g", "price": "₹150"},
      "medium": {"product": "Streptomycin 100ml", "price": "₹450"},
      "high": {"product": "Kasugamycin 20% SL", "price": "₹1200"}
    }
  }
}
```

### GET /health
Check if the API is running and model is loaded.

### GET /classes
Get list of available disease classes.

### GET /model_info
Get model information including input shape and classes.

## 🧠 Model Architecture

The CNN model consists of:
- 4 Convolutional blocks with Batch Normalization
- Max Pooling layers
- Dropout for regularization
- Dense layers for classification
- Softmax output for multi-class prediction

**Input:** 224x224 RGB images
**Output:** Probability distribution over all disease classes

## 📊 Training Details

- **Optimizer:** Adam (learning rate: 0.001)
- **Loss:** Categorical Crossentropy
- **Metrics:** Accuracy
- **Data Augmentation:** Rotation, shift, zoom, flip
- **Validation Split:** 20%
- **Early Stopping:** Patience 10 epochs
- **Model Checkpointing:** Save best model

## 🔧 Integration with Main System

The ML API integrates with the main Node.js backend:

1. **Frontend** uploads image to Node.js backend (`/api/disease/analyze`)
2. **Node.js** forwards image to Python ML API (`http://localhost:5001/predict`)
3. **Python** returns prediction with confidence
4. **Node.js** combines ML results with existing disease dataset
5. **Frontend** displays results with AI confidence indicators

## 🎯 Minimum Dataset Requirements

For good results, aim for:
- **At least 50 images per class**
- **More is better** (100+ images per class ideal)
- **Balanced dataset** (similar number of images per class)
- **Variety of conditions** (different lighting, angles, backgrounds)

## 🐛 Troubleshooting

### Model Not Loading
- Check if `crop_disease_model.h5` exists
- Verify `class_names.json` exists
- Run training script first to generate these files

### Poor Accuracy
- Increase dataset size and variety
- Check data quality and labeling
- Adjust training hyperparameters
- Try different model architecture

### API Not Responding
- Check if Flask server is running on port 5001
- Verify Python dependencies are installed
- Check for error messages in terminal

### Integration Issues
- Ensure both Node.js and Flask servers are running
- Check network connectivity between services
- Verify API endpoints are accessible

## 📈 Performance Monitoring

The system provides:
- **Training accuracy/loss plots**
- **Classification reports** with precision, recall, F1-score
- **Confidence scores** for each prediction
- **Top-K predictions** for uncertainty analysis

## 🔒 Security Notes

- The Flask API accepts image uploads
- File type validation is implemented
- Consider adding authentication for production
- Input validation and sanitization are included

## 🚀 Production Deployment

For production:
1. Train model on large, diverse dataset
2. Use GPU for faster training/inference
3. Implement model versioning
4. Add monitoring and logging
5. Consider containerization (Docker)
6. Set up load balancing for scalability
