-- =============================================
-- SAMS (Smart Agriculture Management System)
-- MySQL Database Schema
-- Run this in phpMyAdmin or MySQL CLI
-- =============================================

CREATE DATABASE IF NOT EXISTS sams_db;
USE sams_db;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Lands table
CREATE TABLE IF NOT EXISTS lands (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  land_name VARCHAR(100) NOT NULL,
  location VARCHAR(200) NOT NULL,
  area DECIMAL(10, 2) NOT NULL,
  soil_type VARCHAR(100) NOT NULL,
  current_crop VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Disease logs table
CREATE TABLE IF NOT EXISTS disease_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  crop VARCHAR(100),
  disease_name VARCHAR(150),
  image_path VARCHAR(300),
  soil_type VARCHAR(100),
  location VARCHAR(200),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Sample test user (password: test123)
-- INSERT INTO users (name, email, password) VALUES ('Test Farmer', 'test@sams.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lihO');
