from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image
import numpy as np
import json
import os
from PIL import Image
import io
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Global variables for model and classes
model = None
class_names = []
img_size = (224, 224)

def load_model_and_classes():
    """Load the trained model and class names"""
    global model, class_names
    
    try:
        # Load model
        if os.path.exists('crop_disease_model.h5'):
            model = load_model('crop_disease_model.h5')
            logger.info("✅ Model loaded successfully")
        else:
            logger.error("❌ Model file 'crop_disease_model.h5' not found!")
            return False
        
        # Load class names
        if os.path.exists('class_names.json'):
            with open('class_names.json', 'r') as f:
                class_names = json.load(f)
            logger.info(f"✅ Class names loaded: {len(class_names)} classes")
        else:
            logger.error("❌ Class names file 'class_names.json' not found!")
            return False
        
        return True
        
    except Exception as e:
        logger.error(f"❌ Error loading model: {str(e)}")
        return False

def preprocess_image(img_path):
    """Preprocess image for prediction"""
    try:
        # Load and resize image
        img = image.load_img(img_path, target_size=img_size)
        
        # Convert to array and preprocess
        img_array = image.img_to_array(img)
        img_array = np.expand_dims(img_array, axis=0)
        img_array = img_array / 255.0  # Normalize
        
        return img_array
        
    except Exception as e:
        logger.error(f"❌ Error preprocessing image: {str(e)}")
        return None

def predict_disease(image_array):
    """Make prediction on preprocessed image"""
    try:
        # Make prediction
        predictions = model.predict(image_array)
        
        # Get top prediction
        predicted_class_idx = np.argmax(predictions[0])
        confidence = float(np.max(predictions[0]))
        
        predicted_class = class_names[predicted_class_idx]
        
        # Get top 3 predictions with confidence
        top_3_idx = np.argsort(predictions[0])[-3:][::-1]
        top_3_predictions = []
        
        for idx in top_3_idx:
            class_name = class_names[idx]
            confidence_score = float(predictions[0][idx])
            top_3_predictions.append({
                'class': class_name,
                'confidence': confidence_score
            })
        
        return {
            'predicted_class': predicted_class,
            'confidence': confidence,
            'top_3_predictions': top_3_predictions
        }
        
    except Exception as e:
        logger.error(f"❌ Error making prediction: {str(e)}")
        return None

def get_disease_info(predicted_class):
    """Get disease information from the existing dataset"""
    try:
        # Load the existing disease dataset
        with open('../backend/data/diseaseDataset.js', 'r') as f:
            content = f.read()
            
        # Extract the JSON part (remove JavaScript code)
        start = content.find('const diseaseDataset = {') + len('const diseaseDataset = {')
        end = content.rfind('};')
        json_content = '{' + content[start:end] + '}'
        
        disease_data = json.loads(json_content)
        
        # Parse the predicted class name
        crop_disease = predicted_class.replace('_', ' ').title()
        
        # Try to find matching disease in dataset
        for crop_name, crop_data in disease_data.items():
            for disease in crop_data.get('diseases', []):
                if disease['name'].lower().replace(' ', '_') == predicted_class.lower():
                    return {
                        'name': disease['name'],
                        'description': disease['description'],
                        'fertilizer': disease['fertilizer'],
                        'pesticide': disease['pesticide'],
                        'prevention': disease['prevention'],
                        'budget': disease['budget']
                    }
        
        # Return default info if not found
        return {
            'name': crop_disease,
            'description': f'Detected disease: {crop_disease}. Please consult with agricultural expert for specific treatment recommendations.',
            'fertilizer': 'Apply balanced NPK fertilizer as per crop requirements.',
            'pesticide': 'Consult local agricultural extension for appropriate pesticide recommendations.',
            'prevention': ['Monitor crops regularly', 'Maintain proper field hygiene', 'Use resistant varieties'],
            'budget': {
                'low': {'product': 'General fungicide', 'price': '₹200', 'link': 'https://www.flipkart.com/search?q=fungicide'},
                'medium': {'product': 'Branded fungicide', 'price': '₹500', 'link': 'https://www.amazon.in/s?k=branded+fungicide'},
                'high': {'product': 'Premium treatment', 'price': '₹1200', 'link': 'https://www.amazon.in/s?k=premium+fungicide'}
            }
        }
        
    except Exception as e:
        logger.error(f"❌ Error getting disease info: {str(e)}")
        return None

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'model_loaded': model is not None,
        'classes_loaded': len(class_names) > 0
    })

@app.route('/predict', methods=['POST'])
def predict():
    """Main prediction endpoint"""
    try:
        # Check if model is loaded
        if model is None:
            return jsonify({'error': 'Model not loaded'}), 500
        
        # Check if image file is in request
        if 'image' not in request.files:
            return jsonify({'error': 'No image file provided'}), 400
        
        file = request.files['image']
        
        if file.filename == '':
            return jsonify({'error': 'No image file selected'}), 400
        
        # Check file extension
        allowed_extensions = {'png', 'jpg', 'jpeg'}
        if not ('.' in file.filename and 
                file.filename.rsplit('.', 1)[1].lower() in allowed_extensions):
            return jsonify({'error': 'Invalid file type. Allowed: png, jpg, jpeg'}), 400
        
        # Read and preprocess image
        img_bytes = file.read()
        img = Image.open(io.BytesIO(img_bytes))
        
        # Convert to RGB if necessary
        if img.mode != 'RGB':
            img = img.convert('RGB')
        
        # Resize image
        img = img.resize(img_size)
        
        # Convert to array and preprocess
        img_array = image.img_to_array(img)
        img_array = np.expand_dims(img_array, axis=0)
        img_array = img_array / 255.0
        
        # Make prediction
        prediction_result = predict_disease(img_array)
        
        if prediction_result is None:
            return jsonify({'error': 'Prediction failed'}), 500
        
        # Get disease information
        disease_info = get_disease_info(prediction_result['predicted_class'])
        
        # Combine results
        result = {
            'success': True,
            'prediction': prediction_result,
            'disease_info': disease_info
        }
        
        logger.info(f"✅ Prediction made: {prediction_result['predicted_class']} (confidence: {prediction_result['confidence']:.2f})")
        
        return jsonify(result)
        
    except Exception as e:
        logger.error(f"❌ Error in prediction endpoint: {str(e)}")
        return jsonify({'error': f'Prediction failed: {str(e)}'}), 500

@app.route('/classes', methods=['GET'])
def get_classes():
    """Get available classes"""
    return jsonify({
        'success': True,
        'classes': class_names,
        'num_classes': len(class_names)
    })

@app.route('/model_info', methods=['GET'])
def model_info():
    """Get model information"""
    return jsonify({
        'success': True,
        'model_loaded': model is not None,
        'input_shape': model.input_shape if model else None,
        'output_shape': model.output_shape if model else None,
        'classes': class_names,
        'num_classes': len(class_names),
        'image_size': img_size
    })

if __name__ == '__main__':
    # Load model and classes at startup
    if load_model_and_classes():
        logger.info("🚀 Starting Flask API server...")
        logger.info("📡 Server running on http://localhost:5001")
        app.run(host='0.0.0.0', port=5001, debug=False)
    else:
        logger.error("❌ Failed to load model. Server not started.")
