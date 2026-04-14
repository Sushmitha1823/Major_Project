import React from 'react';
import { useTranslation } from 'react-i18next';
import { Droplets, Cpu, Smartphone, BarChart3, CloudRain, Bell, Wifi } from 'lucide-react';

export default function Irrigation() {
  const { t } = useTranslation();

  const features = [
    { icon: <Wifi className="w-8 h-8 text-blue-600" />, title: t('iotSoilSensors'), desc: t('iotSoilSensorsDesc') },
    { icon: <Cpu className="w-8 h-8 text-blue-600" />, title: t('aiScheduling'), desc: t('aiSchedulingDesc') },
    { icon: <Smartphone className="w-8 h-8 text-blue-600" />, title: t('remoteControl'), desc: t('remoteControlDesc') },
    { icon: <BarChart3 className="w-8 h-8 text-blue-600" />, title: t('waterAnalytics'), desc: t('waterAnalyticsDesc') },
    { icon: <CloudRain className="w-8 h-8 text-blue-600" />, title: t('weatherIntegration'), desc: t('weatherIntegrationDesc') },
    { icon: <Bell className="w-8 h-8 text-blue-600" />, title: t('smartAlerts'), desc: t('smartAlertsDesc') }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 py-12 px-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
          <span className="animate-pulse">🔵</span> {t('underDevelopment')}
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-blue-100 p-8 sm:p-12 mb-8">
          <div className="text-7xl mb-6"><Droplets className="w-16 h-16 text-blue-600" /></div>
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            {t('smartIrrigationSystem')}
          </h1>
          <p className="text-xl text-blue-600 font-semibold mb-4">{t('comingSoon')} 🚀</p>
          <p className="text-gray-500 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
            {t('irrigationDesc')} {t('irrigationExtendedDesc')}
          </p>

          {/* Progress Bar */}
          <div className="bg-gray-100 rounded-full h-3 max-w-md mx-auto mb-2">
            <div className="bg-blue-500 h-3 rounded-full" style={{ width: '45%' }}></div>
          </div>
          <p className="text-sm text-gray-400">{t('developmentProgress')}: 45%</p>

          {/* Notify */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder={t('enterEmailEarlyAccess')}
              className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm whitespace-nowrap">
              {t('notifyMe')} 🔔
            </button>
          </div>
        </div>

        {/* Planned Features */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">{t('plannedFeatures')}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map(f => (
              <div key={f.title} className="bg-white rounded-2xl border border-gray-100 p-5 text-left hover:shadow-md transition-shadow">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-gray-800 mb-1.5">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* IoT Diagram Placeholder */}
        <div className="mt-8 bg-white rounded-2xl border border-blue-100 p-6">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">System Architecture (Planned)</h3>
          <div className="flex items-center justify-center gap-3 flex-wrap text-sm">
            {[
              { icon: '🌱', label: 'Field Sensors' },
              { icon: '→', label: '' },
              { icon: '📡', label: 'IoT Gateway' },
              { icon: '→', label: '' },
              { icon: '☁️', label: 'Cloud Server' },
              { icon: '→', label: '' },
              { icon: '📱', label: 'Your App' }
            ].map((item, i) => (
              item.label ? (
                <div key={i} className="flex flex-col items-center gap-1 p-3 bg-blue-50 rounded-xl min-w-[80px]">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-xs text-blue-700 font-medium">{item.label}</span>
                </div>
              ) : (
                <span key={i} className="text-blue-300 text-xl font-bold">→</span>
              )
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
