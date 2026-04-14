import os
import numpy as np
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Conv2D, MaxPooling2D, Flatten, Dense, Dropout, BatchNormalization
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras.optimizers import Adam
from tensorflow.keras.callbacks import ModelCheckpoint, EarlyStopping
import matplotlib.pyplot as plt
import json
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, confusion_matrix
import seaborn as sns
import cv2
from pathlib import Path

class CropDiseaseClassifier:
    def __init__(self, dataset_path="dataset", img_size=(224, 224), batch_size=32):
        self.dataset_path = dataset_path
        self.img_size = img_size
        self.batch_size = batch_size
        self.model = None
        self.class_names = []
        self.num_classes = 0
        
    def analyze_dataset(self):
        """Analyze dataset structure and classes"""
        print("🔍 Analyzing dataset structure...")
        
        if not os.path.exists(self.dataset_path):
            print(f"❌ Dataset path '{self.dataset_path}' not found!")
            print("Please create a dataset folder with subfolders for each disease:")
            print("dataset/")
            print("  ├── rice_healthy/")
            print("  ├── rice_bacterial_leaf_blight/")
            print("  ├── wheat_healthy/")
            print("  ├── wheat_leaf_rust/")
            print("  └── ...")
            return False
            
        # Find all class directories
        class_dirs = [d for d in os.listdir(self.dataset_path) 
                     if os.path.isdir(os.path.join(self.dataset_path, d))]
        
        if not class_dirs:
            print("❌ No class directories found in dataset!")
            return False
            
        self.class_names = sorted(class_dirs)
        self.num_classes = len(self.class_names)
        
        print(f"✅ Found {self.num_classes} classes:")
        for i, class_name in enumerate(self.class_names):
            class_path = os.path.join(self.dataset_path, class_name)
            num_images = len([f for f in os.listdir(class_path) 
                            if f.lower().endswith(('.jpg', '.jpeg', '.png'))])
            print(f"   {i+1}. {class_name}: {num_images} images")
        
        return True
    
    def create_data_generators(self, validation_split=0.2):
        """Create data generators for training and validation"""
        print("🔄 Creating data generators...")
        
        # Data augmentation for training
        train_datagen = ImageDataGenerator(
            rescale=1./255,
            rotation_range=20,
            width_shift_range=0.2,
            height_shift_range=0.2,
            shear_range=0.2,
            zoom_range=0.2,
            horizontal_flip=True,
            fill_mode='nearest',
            validation_split=validation_split
        )
        
        # Only rescaling for validation
        val_datagen = ImageDataGenerator(
            rescale=1./255,
            validation_split=validation_split
        )
        
        # Training generator
        self.train_generator = train_datagen.flow_from_directory(
            self.dataset_path,
            target_size=self.img_size,
            batch_size=self.batch_size,
            class_mode='categorical',
            subset='training',
            shuffle=True
        )
        
        # Validation generator
        self.validation_generator = val_datagen.flow_from_directory(
            self.dataset_path,
            target_size=self.img_size,
            batch_size=self.batch_size,
            class_mode='categorical',
            subset='validation',
            shuffle=False
        )
        
        # Update class names from generator
        self.class_names = list(self.train_generator.class_indices.keys())
        self.num_classes = len(self.class_names)
        
        print(f"✅ Training samples: {self.train_generator.samples}")
        print(f"✅ Validation samples: {self.validation_generator.samples}")
        print(f"✅ Classes: {self.class_names}")
        
        return True
    
    def build_model(self):
        """Build CNN model for crop disease classification"""
        print("🏗️ Building CNN model...")
        
        model = Sequential([
            # First Convolutional Block
            Conv2D(32, (3, 3), activation='relu', input_shape=(*self.img_size, 3)),
            BatchNormalization(),
            MaxPooling2D((2, 2)),
            Dropout(0.25),
            
            # Second Convolutional Block
            Conv2D(64, (3, 3), activation='relu'),
            BatchNormalization(),
            MaxPooling2D((2, 2)),
            Dropout(0.25),
            
            # Third Convolutional Block
            Conv2D(128, (3, 3), activation='relu'),
            BatchNormalization(),
            MaxPooling2D((2, 2)),
            Dropout(0.25),
            
            # Fourth Convolutional Block
            Conv2D(256, (3, 3), activation='relu'),
            BatchNormalization(),
            MaxPooling2D((2, 2)),
            Dropout(0.25),
            
            # Flatten and Dense layers
            Flatten(),
            Dense(512, activation='relu'),
            BatchNormalization(),
            Dropout(0.5),
            Dense(self.num_classes, activation='softmax')
        ])
        
        # Compile model
        model.compile(
            optimizer=Adam(learning_rate=0.001),
            loss='categorical_crossentropy',
            metrics=['accuracy']
        )
        
        self.model = model
        print("✅ Model built successfully!")
        model.summary()
        
        return model
    
    def train_model(self, epochs=50):
        """Train the model"""
        print("🚀 Starting model training...")
        
        # Callbacks
        checkpoint = ModelCheckpoint(
            'best_model.h5',
            monitor='val_accuracy',
            save_best_only=True,
            mode='max',
            verbose=1
        )
        
        early_stopping = EarlyStopping(
            monitor='val_accuracy',
            patience=10,
            restore_best_weights=True,
            verbose=1
        )
        
        # Train model
        history = self.model.fit(
            self.train_generator,
            steps_per_epoch=self.train_generator.samples // self.batch_size,
            validation_data=self.validation_generator,
            validation_steps=self.validation_generator.samples // self.batch_size,
            epochs=epochs,
            callbacks=[checkpoint, early_stopping],
            verbose=1
        )
        
        # Save final model
        self.model.save('crop_disease_model.h5')
        print("✅ Model saved as 'crop_disease_model.h5'")
        
        # Save class names
        with open('class_names.json', 'w') as f:
            json.dump(self.class_names, f, indent=2)
        print("✅ Class names saved as 'class_names.json'")
        
        # Plot training history
        self.plot_training_history(history)
        
        return history
    
    def plot_training_history(self, history):
        """Plot training and validation accuracy/loss"""
        fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 4))
        
        # Accuracy plot
        ax1.plot(history.history['accuracy'], label='Training Accuracy')
        ax1.plot(history.history['val_accuracy'], label='Validation Accuracy')
        ax1.set_title('Model Accuracy')
        ax1.set_xlabel('Epoch')
        ax1.set_ylabel('Accuracy')
        ax1.legend()
        ax1.grid(True)
        
        # Loss plot
        ax2.plot(history.history['loss'], label='Training Loss')
        ax2.plot(history.history['val_loss'], label='Validation Loss')
        ax2.set_title('Model Loss')
        ax2.set_xlabel('Epoch')
        ax2.set_ylabel('Loss')
        ax2.legend()
        ax2.grid(True)
        
        plt.tight_layout()
        plt.savefig('training_history.png')
        plt.show()
        print("✅ Training history plot saved as 'training_history.png'")
    
    def evaluate_model(self):
        """Evaluate model performance"""
        print("📊 Evaluating model...")
        
        # Get predictions on validation set
        Y_pred = self.model.predict(self.validation_generator)
        y_pred = np.argmax(Y_pred, axis=1)
        y_true = self.validation_generator.classes
        
        # Classification report
        report = classification_report(
            y_true, y_pred, 
            target_names=self.class_names,
            output_dict=True
        )
        
        print("\n📋 Classification Report:")
        print(classification_report(y_true, y_pred, target_names=self.class_names))
        
        # Save report
        with open('classification_report.json', 'w') as f:
            json.dump(report, f, indent=2)
        
        return report

def create_sample_dataset():
    """Create a sample dataset structure for testing"""
    print("📁 Creating sample dataset structure...")
    
    diseases = [
        "rice_healthy", "rice_bacterial_leaf_blight", "rice_brown_spot", "rice_blast",
        "wheat_healthy", "wheat_leaf_rust", "wheat_powdery_mildew", "wheat_fusarium_head_blight",
        "tomato_healthy", "tomato_early_blight", "tomato_late_blight", "tomato_septoria_leaf_spot",
        "potato_healthy", "potato_early_blight", "potato_late_blight", "potato_common_scab"
    ]
    
    os.makedirs("dataset", exist_ok=True)
    
    for disease in diseases:
        disease_path = os.path.join("dataset", disease)
        os.makedirs(disease_path, exist_ok=True)
        print(f"   Created: {disease_path}")
    
    print("✅ Sample dataset structure created!")
    print("📝 Please add your disease images to the respective folders")
    print("   Each folder should contain images of the corresponding disease")

def main():
    print("🌾 Crop Disease Detection Model Training")
    print("=" * 50)
    
    # Initialize classifier
    classifier = CropDiseaseClassifier()
    
    # Check if dataset exists
    if not classifier.analyze_dataset():
        print("\n🔄 Creating sample dataset structure...")
        create_sample_dataset()
        print("\n❌ Please add your dataset images and run again!")
        return
    
    # Create data generators
    if not classifier.create_data_generators():
        return
    
    # Build model
    classifier.build_model()
    
    # Train model
    classifier.train_model(epochs=30)
    
    # Evaluate model
    classifier.evaluate_model()
    
    print("\n🎉 Training completed successfully!")
    print("📁 Files created:")
    print("   - crop_disease_model.h5 (trained model)")
    print("   - class_names.json (class labels)")
    print("   - training_history.png (training plots)")
    print("   - classification_report.json (performance metrics)")

if __name__ == "__main__":
    main()
