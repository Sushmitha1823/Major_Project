import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './i18n/i18n';
import { AuthProvider } from './hooks/useAuth';
import Navbar from './components/Navbar';
import Chatbot from './components/Chatbot';
import SmartAgriChatbot from './components/SmartAgriChatbot';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import LandInfo from './pages/LandInfo';
import LandPrep from './pages/LandPrep';
import CropDisease from './components/CropDisease';
import Schemes from './pages/Schemes';
import Irrigation from './pages/Irrigation';
import Weather from './pages/Weather';
import CropRotation from './pages/CropRotation';
import CropCalendar from './pages/CropCalendar';

// Initialize language from localStorage
const savedLanguage = localStorage.getItem('language');
if (savedLanguage && ['en', 'hi', 'te'].includes(savedLanguage)) {
  import('./i18n/i18n').then(i18n => {
    i18n.default.changeLanguage(savedLanguage);
  });
}

function Layout({ children }) {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>{children}</main>
      <Chatbot />
      <footer className="bg-green-900 text-green-200 text-center py-4 text-sm mt-auto">
        <p>🌾 AgriSmart — {t('smartAgriculturePlatform')} © 2024</p>
        <p className="text-xs text-green-400 mt-1">Empowering Farmers with Technology</p>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/" element={
            <ProtectedRoute>
              <Layout><Home /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/irrigation" element={
            <ProtectedRoute>
              <Layout><Irrigation /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/land-info" element={
            <ProtectedRoute>
              <Layout><LandInfo /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/land-prep" element={
            <ProtectedRoute>
              <Layout><LandPrep /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/disease" element={
            <ProtectedRoute>
              <Layout><CropDisease /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/chatbot" element={
            <ProtectedRoute>
              <Layout><SmartAgriChatbot /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/schemes" element={
            <ProtectedRoute>
              <Layout><Schemes /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/weather" element={
            <ProtectedRoute>
              <Layout><Weather /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/crop-rotation" element={
            <ProtectedRoute>
              <Layout><CropRotation /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/crop-calendar" element={
            <ProtectedRoute>
              <Layout><CropCalendar /></Layout>
            </ProtectedRoute>
          } />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
