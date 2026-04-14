#!/usr/bin/env python3
"""
Quick Start Script for Crop Disease Detection
This script helps you set up and test the ML pipeline quickly.
"""

import os
import sys
import subprocess
import json
from pathlib import Path

def print_header(title):
    """Print formatted header"""
    print(f"\n{'='*60}")
    print(f"🌾 {title}")
    print(f"{'='*60}")

def check_python_version():
    """Check Python version"""
    version = sys.version_info
    if version.major < 3 or (version.major == 3 and version.minor < 7):
        print("❌ Python 3.7+ is required")
        print(f"   Current version: {version.major}.{version.minor}.{version.micro}")
        return False
    print(f"✅ Python version: {version.major}.{version.minor}.{version.micro}")
    return True

def check_dependencies():
    """Check if required packages are installed"""
    print("\n🔍 Checking dependencies...")
    
    required_packages = [
        'tensorflow', 'keras', 'flask', 'flask_cors',
        'PIL', 'numpy', 'matplotlib', 'sklearn'
    ]
    
    missing_packages = []
    
    for package in required_packages:
        try:
            if package == 'PIL':
                import PIL
            elif package == 'flask_cors':
                import flask_cors
            elif package == 'sklearn':
                import sklearn
            else:
                __import__(package)
            print(f"   ✅ {package}")
        except ImportError:
            print(f"   ❌ {package} - MISSING")
            missing_packages.append(package)
    
    if missing_packages:
        print(f"\n❌ Missing packages: {', '.join(missing_packages)}")
        print("Install with: pip install -r requirements.txt")
        return False
    
    print("✅ All dependencies installed!")
    return True

def create_sample_dataset():
    """Create sample dataset structure for testing"""
    print("\n📁 Creating sample dataset structure...")
    
    # Sample diseases for testing
    sample_diseases = [
        "rice_healthy",
        "rice_bacterial_leaf_blight", 
        "wheat_healthy",
        "wheat_leaf_rust",
        "tomato_healthy",
        "tomato_early_blight"
    ]
    
    dataset_dir = Path("dataset")
    dataset_dir.mkdir(exist_ok=True)
    
    for disease in sample_diseases:
        disease_dir = dataset_dir / disease
        disease_dir.mkdir(exist_ok=True)
        print(f"   📂 Created: {disease}")
    
    # Create placeholder images info
    info_file = dataset_dir / "README.txt"
    with open(info_file, 'w') as f:
        f.write("""
CROP DISEASE DATASET
=====================

Add your disease images to the respective folders:

Folder Structure:
- crop_disease (e.g., rice_bacterial_leaf_blight)
- crop_healthy (e.g., rice_healthy)

Requirements:
- Minimum 50 images per class
- JPG/PNG format
- Clear, focused images of affected plant parts
- Various lighting conditions
- Different angles and perspectives

Image Guidelines:
- File names: any (will be processed automatically)
- Resolution: 224x224 (will be resized automatically)
- Quality: Clear and focused
- Background: Natural field conditions

Example:
dataset/
├── rice_healthy/
│   ├── rice_001.jpg
│   ├── rice_002.jpg
│   └── ...
├── rice_bacterial_leaf_blight/
│   ├── rice_blight_001.jpg
│   ├── rice_blight_002.jpg
│   └── ...
└── ...
""")
    
    print("✅ Sample dataset structure created!")
    print("📝 Please add your disease images to the respective folders")
    return True

def check_model_files():
    """Check if model files exist"""
    print("\n🔍 Checking model files...")
    
    model_file = Path("crop_disease_model.h5")
    classes_file = Path("class_names.json")
    
    if model_file.exists():
        print("✅ Model file exists: crop_disease_model.h5")
    else:
        print("❌ Model file missing: crop_disease_model.h5")
    
    if classes_file.exists():
        print("✅ Classes file exists: class_names.json")
        with open(classes_file, 'r') as f:
            classes = json.load(f)
        print(f"   📊 Classes: {len(classes)}")
        print(f"   📋 {', '.join(classes)}")
    else:
        print("❌ Classes file missing: class_names.json")
    
    return model_file.exists() and classes_file.exists()

def run_training():
    """Run the training script"""
    print("\n🚀 Starting model training...")
    print("This may take a while depending on your dataset size...")
    
    try:
        result = subprocess.run([sys.executable, 'train_model.py'], 
                              capture_output=True, text=True)
        if result.returncode == 0:
            print("✅ Training completed successfully!")
            return True
        else:
            print(f"❌ Training failed: {result.stderr}")
            return False
    except Exception as e:
        print(f"❌ Error running training: {e}")
        return False

def start_api():
    """Start the prediction API"""
    print("\n🚀 Starting prediction API...")
    print("API will be available at: http://localhost:5001")
    print("Press Ctrl+C to stop the server")
    
    try:
        subprocess.run([sys.executable, 'predict_api.py'])
    except KeyboardInterrupt:
        print("\n🛑 API server stopped")
        return True
    except Exception as e:
        print(f"❌ Error starting API: {e}")
        return False

def test_api():
    """Test the API endpoint"""
    print("\n🧪 Testing API...")
    
    try:
        import requests
        response = requests.get('http://localhost:5001/health', timeout=5)
        if response.status_code == 200:
            health = response.json()
            print("✅ API is healthy!")
            print(f"   Model loaded: {health.get('model_loaded', False)}")
            print(f"   Classes loaded: {health.get('classes_loaded', 0)}")
            return True
        else:
            print(f"❌ API responded with status: {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ Could not connect to API. Is it running?")
        return False
    except Exception as e:
        print(f"❌ Error testing API: {e}")
        return False

def main():
    """Main setup menu"""
    print_header("Crop Disease Detection - Quick Setup")
    
    # Check Python version
    if not check_python_version():
        return
    
    # Check dependencies
    if not check_dependencies():
        return
    
    while True:
        print_header("Setup Menu")
        print("1. 📁 Create sample dataset structure")
        print("2. 🧠 Train model")
        print("3. 🚀 Start prediction API")
        print("4. 🧪 Test API")
        print("5. 📊 Check model files")
        print("6. 📖 Show setup instructions")
        print("0. 🚪 Exit")
        
        choice = input("\nSelect an option (0-6): ").strip()
        
        if choice == '1':
            create_sample_dataset()
        elif choice == '2':
            if check_model_files():
                print("⚠️  Model files already exist. Overwrite? (y/N): ", end="")
                overwrite = input().strip().lower()
                if overwrite != 'y':
                    print("❌ Training cancelled")
                    continue
            run_training()
        elif choice == '3':
            if not check_model_files():
                print("❌ Model files not found. Please train the model first (option 2)")
                continue
            start_api()
        elif choice == '4':
            test_api()
        elif choice == '5':
            check_model_files()
        elif choice == '6':
            print_header("Setup Instructions")
            print("""
📋 SETUP STEPS:

1️⃣ CREATE DATASET:
   - Run option 1 to create folder structure
   - Add your disease images to respective folders
   - Use format: crop_disease (e.g., rice_bacterial_leaf_blight)

2️⃣ TRAIN MODEL:
   - Run option 2 to start training
   - Wait for training to complete
   - Model will be saved as crop_disease_model.h5

3️⃣ START API:
   - Run option 3 to start prediction server
   - API runs on http://localhost:5001
   - Keep this running while using the main app

4️⃣ INTEGRATION:
   - Start your main Node.js backend (port 5000)
   - The backend will automatically use ML predictions
   - Frontend will show AI confidence indicators

🎯 REQUIREMENTS:
- Python 3.7+
- All dependencies installed
- Dataset with disease images
- Trained model file

🔗 INTEGRATION:
The ML API integrates seamlessly with your existing system:
- Frontend → Node.js backend → Python ML API
- Automatic fallback to rule-based system if ML fails
- AI confidence indicators in results
            """)
        elif choice == '0':
            print("\n👋 Goodbye!")
            break
        else:
            print("❌ Invalid option. Please try again.")
        
        input("\nPress Enter to continue...")

if __name__ == "__main__":
    main()
