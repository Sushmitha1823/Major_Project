import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Cloud, Droplets, Wind, Sun, CloudRain, CloudSnow, Zap, Snowflake, CloudFog } from 'lucide-react';
import axios from 'axios';

// Weather icon mapping based on OpenWeatherMap conditions
const GetWeatherIcon = (condition) => {
  const iconMap = {
    'Clear': <Sun className="text-4xl" />,
    'Clouds': <Cloud className="text-4xl" />,
    'Rain': <CloudRain className="text-4xl" />,
    'Drizzle': <CloudRain className="text-4xl" />,
    'Thunderstorm': <Zap className="text-4xl" />,
    'Snow': <CloudSnow className="text-4xl" />,
    'Mist': <CloudFog className="text-4xl" />,
    'Fog': <CloudFog className="text-4xl" />,
    'Haze': <CloudFog className="text-4xl" />,
    'Dust': <CloudFog className="text-4xl" />,
    'Sand': <CloudFog className="text-4xl" />,
    'Ash': <CloudFog className="text-4xl" />,
    'Squall': <Wind className="text-4xl" />,
    'Tornado': <Wind className="text-4xl" />
  };
  return iconMap[condition] || <Sun className="text-4xl" />;
};

export default function Weather() {
  const { t } = useTranslation();
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const GetWeather = async () => {
    if (!city.trim()) {
      setError(t('pleaseEnterCity'));
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Add ",IN" to restrict to Indian locations
      const apiKey = process.env.REACT_APP_WEATHER_API_KEY;
      if (!apiKey) {
        throw new Error('Weather API key not configured');
      }

      const currentWeatherResponse = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${apiKey}&units=metric`
      );

      const forecastResponse = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city},IN&appid=${apiKey}&units=metric`
      );

      const currentData = currentWeatherResponse.data;
      const forecastData = forecastResponse.data;

      // Process current weather
      const current = {
        temp: Math.round(currentData.main.temp),
        condition: currentData.weather[0].main,
        humidity: currentData.main.humidity,
        wind: Math.round(currentData.wind.speed * 3.6), // Convert m/s to km/h
        icon: GetWeatherIcon(currentData.weather[0].main)
      };

      // Process 5-day forecast (take one reading per day)
      const forecast = [];
      const dailyData = {};
      
      forecastData.list.forEach(item => {
        const date = new Date(item.dt * 1000);
        const dayKey = date.toDateString();
        
        if (!dailyData[dayKey]) {
          dailyData[dayKey] = item;
        }
      });

      const days = Object.values(dailyData).slice(0, 5);
      const dayNames = [t('today'), t('tomorrow'), t('day2'), t('day3'), t('day4')];
      
      days.forEach((item, index) => {
        forecast.push({
          day: dayNames[index],
          temp: Math.round(item.main.temp),
          condition: item.weather[0].main,
          icon: GetWeatherIcon(item.weather[0].main)
        });
      });

      setWeather({
        city: currentData.name,
        current,
        forecast
      });

    } catch (err) {
      console.error('Weather API error:', err);
      if (err.response?.status === 404) {
        setError(t('cityNotFound'));
      } else if (err.message === 'Weather API key not configured') {
        setError(t('weatherConfigError'));
      } else {
        setError(t('weatherFetchError'));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Cloud className="text-4xl mb-6" />
            <h1 className="text-3xl font-bold text-gray-800">{t('weather')}</h1>
          </div>
          <p className="text-gray-600">{t('weatherDesc')}</p>
        </div>

        {/* Search Section */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex gap-3 max-w-md mx-auto">
            <input
              type="text"
              placeholder={t('enterCity')}
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && GetWeather()}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <button
              onClick={GetWeather}
              disabled={loading}
              className="px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? t('loading') : t('getWeather')}
            </button>
          </div>
          {error && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}
        </div>

        {weather && (
          <>
            {/* Current Weather */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-8">
              <div className="bg-blue-500 h-2"></div>
              <div className="p-8">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">{weather.city}</h2>
                  <div className="flex items-center justify-center gap-4">
                    <span className="text-6xl">{weather.current.icon}</span>
                    <div className="text-left">
                      <div className="text-4xl font-bold text-gray-800">{weather.current.temp}°C</div>
                      <div className="text-gray-600">{weather.current.condition}</div>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mt-8">
                  <div className="bg-gray-50 rounded-lg p-4 flex items-center gap-3">
                    <Droplets className="text-2xl" />
                    <div>
                      <div className="text-gray-600 text-sm">{t('humidity')}</div>
                      <div className="font-semibold text-gray-800">{weather.current.humidity}%</div>
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 flex items-center gap-3">
                    <Wind className="text-2xl" />
                    <div>
                      <div className="text-gray-600 text-sm">{t('windSpeed')}</div>
                      <div className="font-semibold text-gray-800">{weather.current.wind} km/h</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 5-Day Forecast */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="bg-green-500 h-2"></div>
              <div className="p-8">
                <h2 className="text-xl font-bold text-gray-800 mb-6">{t('fiveDayForecast')}</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {weather.forecast.map((day, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-6 text-center">
                      <div className="font-semibold text-gray-800 mb-3">{day.day}</div>
                      <div className="text-4xl mb-3">{day.icon}</div>
                      <div className="text-2xl font-bold text-gray-800 mb-2">{day.temp}°C</div>
                      <div className="text-gray-600 text-sm">{day.condition}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
