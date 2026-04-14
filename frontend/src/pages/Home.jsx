import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Droplets, Cloud, MapPin, RefreshCw, Calendar, Bot, Microscope, TrendingUp, Sprout, Leaf, Sun } from 'lucide-react';

const features = [
  { icon: <Droplets className="w-8 h-8 text-white" />, key: 'waterIrrigation', titleKey: 'waterIrrigationTitle', descKey: 'waterIrrigationDesc', btnKey: 'manageIrrigation', path: '/irrigation', color: 'blue' },
  { icon: <MapPin className="w-8 h-8 text-white" />, key: 'landInfo', titleKey: 'landInfoTitle', descKey: 'landInfoDesc', btnKey: 'manageLand', path: '/land-info', color: 'brown' },
  { icon: <Cloud className="w-8 h-8 text-white" />, key: 'weather', titleKey: 'weather', descKey: 'weatherDesc', btnKey: 'viewWeather', path: '/weather', color: 'lightblue' },
  { icon: <Sprout className="w-8 h-8 text-white" />, key: 'landPrep', titleKey: 'landPrepTitle', descKey: 'landPrepDesc', btnKey: 'prepareLand', path: '/land-prep', color: 'green' },
  { icon: <Microscope className="w-8 h-8 text-white" />, key: 'disease', titleKey: 'diseaseTitle', descKey: 'diseaseDesc', btnKey: 'detectDisease', path: '/disease', color: 'red' },
  { icon: <Bot className="w-8 h-8 text-white" />, key: 'chatbot', titleKey: 'smartChatbot', descKey: 'smartChatbotDesc', btnKey: 'chatWithBot', path: '/chatbot', color: 'purple' },
  { icon: <RefreshCw className="w-8 h-8 text-white" />, key: 'cropRotation', titleKey: 'cropRotation', descKey: 'cropRotationDesc', btnKey: 'planRotation', path: '/crop-rotation', color: 'orange' },
  { icon: <Calendar className="w-8 h-8 text-white" />, key: 'cropCalendar', titleKey: 'cropCalendar', descKey: 'cropCalendarDesc', btnKey: 'viewCalendar', path: '/crop-calendar', color: 'purple' },
  { icon: <TrendingUp className="w-8 h-8 text-white" />, key: 'schemes', titleKey: 'schemesTitle', descKey: 'schemesDesc', btnKey: 'viewSchemes', path: '/schemes', color: 'purple' },
];

const colorMap = {
  blue: 'bg-blue-50 border-blue-100 hover:border-blue-300',
  brown: 'bg-amber-50 border-amber-200 hover:border-amber-400',
  lightblue: 'bg-sky-50 border-sky-100 hover:border-sky-300',
  green: 'bg-green-50 border-green-100 hover:border-green-300',
  red: 'bg-red-50 border-red-100 hover:border-red-300',
  orange: 'bg-orange-50 border-orange-100 hover:border-orange-300',
  purple: 'bg-purple-50 border-purple-100 hover:border-purple-300',
};

const iconColorMap = {
  blue: 'bg-blue-500',
  brown: 'bg-amber-600',
  lightblue: 'bg-sky-500',
  green: 'bg-green-500',
  red: 'bg-red-500',
  orange: 'bg-orange-500',
  purple: 'bg-purple-500',
};

const btnColorMap = {
  blue: 'border-blue-500 text-blue-600 hover:bg-blue-500 hover:text-white',
  brown: 'border-amber-600 text-amber-700 hover:bg-amber-600 hover:text-white',
  lightblue: 'border-sky-500 text-sky-600 hover:bg-sky-500 hover:text-white',
  green: 'border-green-500 text-green-600 hover:bg-green-500 hover:text-white',
  red: 'border-red-500 text-red-600 hover:bg-red-500 hover:text-white',
  orange: 'border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white',
  purple: 'border-purple-500 text-purple-600 hover:bg-purple-500 hover:text-white',
};

export default function Home() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const scrollToFeatures = () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-800 to-amber-700 text-white py-20 px-4 relative overflow-hidden">
        {/* Floating Agriculture Icons */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 left-10 opacity-20 animate-pulse">
            <Leaf className="w-16 h-16 text-green-200" />
          </div>
          <div className="absolute top-20 right-20 opacity-20 animate-bounce">
            <Droplets className="w-12 h-12 text-blue-200" />
          </div>
          <div className="absolute bottom-10 left-1/4 opacity-20 animate-pulse">
            <Sun className="w-14 h-14 text-yellow-200" />
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-white bg-opacity-20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium border border-white border-opacity-30">
              <Leaf className="w-5 h-5 mr-2" /> Smart Farming Platform
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              {t('heroTitle')}
              <span className="block text-green-100 text-3xl lg:text-4xl font-normal mt-2">
                {t('heroSubtitle')}
              </span>
            </h1>
            <p className="text-green-50 text-lg leading-relaxed max-w-lg">{t('heroDesc')}</p>
            <button
              onClick={scrollToFeatures}
              className="inline-flex items-center gap-2 bg-white text-green-800 font-semibold px-8 py-4 rounded-xl hover:bg-green-50 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 transform"
            >
              {t('exploreFeatures')} <span className="ml-2">↓</span>
            </button>
          </div>
          <div className="hidden lg:flex justify-center">
            <div className="relative">
              <div className="w-80 h-80 bg-white bg-opacity-20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <div className="w-64 h-64 bg-white bg-opacity-15 rounded-full flex items-center justify-center">
                  <Leaf className="text-9xl text-green-100" />
                </div>
              </div>
              {/* Floating badges */}
              <div className="absolute top-4 right-4 bg-white bg-opacity-90 backdrop-blur-sm text-green-800 px-3 py-2 rounded-xl shadow-lg text-sm font-medium animate-bounce">
                <Bot className="w-4 h-4 mr-2 inline" /> AI Powered
              </div>
              <div className="absolute bottom-8 left-4 bg-white bg-opacity-90 backdrop-blur-sm text-green-800 px-3 py-2 rounded-xl shadow-lg text-sm font-medium animate-pulse">
                <Droplets className="w-4 h-4 mr-2 inline" /> IoT Ready
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {[['10,000+', 'Farmers'], ['6', 'Smart Features'], ['3', 'Languages'], ['24/7', 'AI Support']].map(([val, lbl]) => (
            <div key={lbl} className="group">
              <div className="text-3xl font-bold text-green-700 group-hover:scale-110 transition-transform duration-300">{val}</div>
              <div className="text-gray-500 text-sm mt-1 group-hover:text-gray-700 transition-colors duration-300">{lbl}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-16 px-4 bg-green-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-3">{t('platformFeatures')}</h2>
            <p className="text-gray-500 text-lg">{t('featuresSubtitle')}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(f => (
              <div
                key={f.key}
                className={`${colorMap[f.color]} border-2 border-gray-200 rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300 hover:shadow-xl hover:scale-105 hover:border-amber-400 cursor-pointer bg-white`}
                onClick={() => navigate(f.path)}
              >
                <div className={`w-16 h-16 ${iconColorMap[f.color]} rounded-full flex items-center justify-center shadow-md`}>
                  {f.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{f.title || t(f.titleKey)}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{f.desc || t(f.descKey)}</p>
                </div>
                <button
                  className={`mt-auto self-start border-2 ${btnColorMap[f.color]} px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-300 hover:scale-105 shadow-sm`}
                  onClick={e => { e.stopPropagation(); navigate(f.path); }}
                >
                  {t(f.btnKey)}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-gradient-to-r from-green-800 to-amber-700 text-white py-16 px-4 text-center relative overflow-hidden">
        {/* Floating elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 right-10 opacity-20 animate-pulse">
            <Leaf className="w-12 h-12 text-green-200" />
          </div>
          <div className="absolute bottom-10 left-10 opacity-20 animate-bounce">
            <Droplets className="w-10 h-10 text-blue-200" />
          </div>
        </div>
        
        <div className="max-w-3xl mx-auto relative z-10">
          <h2 className="text-3xl font-bold mb-4"><Leaf className="w-8 h-8 mr-3 inline" /> Start Smart Farming Today</h2>
          <p className="text-green-100 mb-8 text-lg">Join thousands of farmers using AI and IoT to improve yields.</p>
          <div className="flex justify-center gap-4 flex-wrap">
            <button onClick={() => navigate('/signup')} className="bg-white text-green-800 font-semibold px-8 py-3 rounded-xl hover:bg-green-50 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 transform">
              {t('signup')} Free
            </button>
            <button onClick={() => navigate('/disease')} className="border-2 border-white text-white font-semibold px-8 py-3 rounded-xl hover:bg-white hover:text-green-800 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 transform">
              Try Disease Detection
            </button>
            <button onClick={() => navigate('/chatbot')} className="bg-purple-600 text-white font-semibold px-8 py-3 rounded-xl hover:bg-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 transform">
              <Bot className="w-4 h-4 mr-2 inline" /> Try Smart Chatbot
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
