import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const cropData = {
  'North India': [
    { crop: 'Wheat', season: 'Rabi', sowing: 'October-November', harvesting: 'April-May', duration: '150-160 days', soil: 'Loamy, well-drained' },
    { crop: 'Rice', season: 'Kharif', sowing: 'June-July', harvesting: 'October-November', duration: '120-130 days', soil: 'Clay loam' },
    { crop: 'Maize', season: 'Kharif', sowing: 'June-July', harvesting: 'September-October', duration: '90-100 days', soil: 'Well-drained loam' },
    { crop: 'Pulses', season: 'Zaid', sowing: 'March-April', harvesting: 'June-July', duration: '60-70 days', soil: 'Light loam' },
    { crop: 'Mustard', season: 'Rabi', sowing: 'October-November', harvesting: 'February-March', duration: '110-120 days', soil: 'Loamy soil' },
    { crop: 'Sugarcane', season: 'Annual', sowing: 'February-March', harvesting: 'October-December', duration: '10-12 months', soil: 'Well-drained loam' }
  ],
  'South India': [
    { crop: 'Rice', season: 'Kharif', sowing: 'June-July', harvesting: 'October-November', duration: '120-130 days', soil: 'Clay loam' },
    { crop: 'Millets', season: 'Kharif', sowing: 'June-July', harvesting: 'September-October', duration: '80-90 days', soil: 'Red soil' },
    { crop: 'Cotton', season: 'Kharif', sowing: 'April-May', harvesting: 'October-December', duration: '180-200 days', soil: 'Black soil' },
    { crop: 'Groundnut', season: 'Kharif', sowing: 'June-July', harvesting: 'October-November', duration: '90-110 days', soil: 'Sandy loam' },
    { crop: 'Turmeric', season: 'Kharif', sowing: 'June-July', harvesting: 'December-January', duration: '7-9 months', soil: 'Well-drained loam' },
    { crop: 'Sugarcane', season: 'Annual', sowing: 'January-February', harvesting: 'December-January', duration: '12-14 months', soil: 'Well-drained loam' }
  ],
  'East India': [
    { crop: 'Rice', season: 'Kharif', sowing: 'June-July', harvesting: 'October-December', duration: '120-140 days', soil: 'Alluvial soil' },
    { crop: 'Jute', season: 'Kharif', sowing: 'April-May', harvesting: 'July-August', duration: '100-120 days', soil: 'Sandy loam' },
    { crop: 'Maize', season: 'Rabi', sowing: 'October-November', harvesting: 'February-March', duration: '90-100 days', soil: 'Well-drained loam' },
    { crop: 'Pulses', season: 'Rabi', sowing: 'October-November', harvesting: 'February-March', duration: '70-80 days', soil: 'Light loam' },
    { crop: 'Mustard', season: 'Rabi', sowing: 'October-November', harvesting: 'February-March', duration: '110-120 days', soil: 'Loamy soil' },
    { crop: 'Sugarcane', season: 'Annual', sowing: 'September-October', harvesting: 'October-December', duration: '12-15 months', soil: 'Alluvial soil' }
  ],
  'West India': [
    { crop: 'Cotton', season: 'Kharif', sowing: 'April-May', harvesting: 'October-December', duration: '180-200 days', soil: 'Black soil' },
    { crop: 'Wheat', season: 'Rabi', sowing: 'November-December', harvesting: 'March-April', duration: '120-130 days', soil: 'Medium black soil' },
    { crop: 'Millets', season: 'Kharif', sowing: 'June-July', harvesting: 'September-October', duration: '70-80 days', soil: 'Black soil' },
    { crop: 'Groundnut', season: 'Kharif', sowing: 'June-July', harvesting: 'October-November', duration: '90-110 days', soil: 'Sandy loam' },
    { crop: 'Sugarcane', season: 'Annual', sowing: 'October-December', harvesting: 'October-December', duration: '12-14 months', soil: 'Black soil' },
    { crop: 'Pulses', season: 'Rabi', sowing: 'October-November', harvesting: 'February-March', duration: '60-70 days', soil: 'Medium soil' }
  ]
};

const seasonInfo = {
  'Kharif': {
    period: 'June to October',
    description: 'Monsoon season crops that require abundant water. Sown with the onset of monsoon and harvested at the end of monsoon.',
    examples: 'Rice, Maize, Cotton, Groundnut, Jute'
  },
  'Rabi': {
    period: 'October to March',
    description: 'Winter season crops that require less water. Sown in winter and harvested in spring.',
    examples: 'Wheat, Mustard, Pulses, Barley, Gram'
  },
  'Zaid': {
    period: 'March to June',
    description: 'Summer season crops grown between Rabi and Kharif. These are short-duration crops requiring irrigation.',
    examples: 'Watermelon, Cucumber, Muskmelon, Vegetables, Pulses'
  }
};

export default function CropCalendar() {
  const { t } = useTranslation();
  const [selectedRegion, setSelectedRegion] = useState('North India');
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const currentCrops = cropData[selectedRegion];

  const handleSearch = () => {
    if (!searchTerm.trim()) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const results = [];
    const searchLower = searchTerm.toLowerCase();

    // Search across all regions and crops
    Object.entries(cropData).forEach(([region, crops]) => {
      crops.forEach(crop => {
        // Check if search term matches any crop field
        const matches = 
          crop.crop.toLowerCase().includes(searchLower) ||
          crop.season.toLowerCase().includes(searchLower) ||
          crop.sowing.toLowerCase().includes(searchLower) ||
          crop.harvesting.toLowerCase().includes(searchLower) ||
          crop.soil.toLowerCase().includes(searchLower) ||
          region.toLowerCase().includes(searchLower);

        if (matches) {
          results.push({
            ...crop,
            region: region
          });
        }
      });
    });

    setSearchResults(results);
  };

  const clearSearch = () => {
    setSearchTerm('');
    setSearchResults([]);
    setIsSearching(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Crop Calendar</h1>
          <p className="text-gray-600">Plan your farming schedule with regional crop information</p>
        </div>

        {/* Region Selector */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Select Region</h3>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="North India">North India</option>
              <option value="South India">South India</option>
              <option value="East India">East India</option>
              <option value="West India">West India</option>
            </select>
          </div>
        </div>

        {/* Crop Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-8">
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Crop Information for {selectedRegion}</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Crop</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Season</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Sowing Time</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Harvesting Time</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Duration</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Best Soil</th>
                  </tr>
                </thead>
                <tbody>
                  {currentCrops.map((crop, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium text-gray-800">{crop.crop}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          crop.season === 'Kharif' ? 'bg-green-100 text-green-800' :
                          crop.season === 'Rabi' ? 'bg-blue-100 text-blue-800' :
                          'bg-orange-100 text-orange-800'
                        }`}>
                          {crop.season}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-600 text-sm">{crop.sowing}</td>
                      <td className="py-3 px-4 text-gray-600 text-sm">{crop.harvesting}</td>
                      <td className="py-3 px-4 text-gray-600 text-sm">{crop.duration}</td>
                      <td className="py-3 px-4 text-gray-600 text-sm">{crop.soil}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Season Information */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {Object.entries(seasonInfo).map(([season, info]) => (
            <div key={season} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  season === 'Kharif' ? 'bg-green-100' :
                  season === 'Rabi' ? 'bg-blue-100' :
                  'bg-orange-100'
                }`}>
                  <span className={`text-2xl ${
                    season === 'Kharif' ? 'text-green-600' :
                    season === 'Rabi' ? 'text-blue-600' :
                    'text-orange-600'
                  }`}>
                    {season === 'Kharif' ? '🌧️' : season === 'Rabi' ? '❄️' : '☀️'}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{season}</h3>
                  <p className="text-sm text-gray-600">{info.period}</p>
                </div>
              </div>
              <p className="text-gray-700 text-sm mb-3">{info.description}</p>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs font-semibold text-gray-600 mb-1">Examples:</p>
                <p className="text-xs text-gray-700">{info.examples}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="Search for crops, seasons, or regions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <button 
              onClick={handleSearch}
              className="px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
            >
              Search
            </button>
            {isSearching && (
              <button 
                onClick={clearSearch}
                className="px-4 py-3 bg-gray-500 text-white font-medium rounded-lg hover:bg-gray-600 transition-colors"
              >
                Clear
              </button>
            )}
          </div>
          
          {/* Search Results */}
          {isSearching && searchResults.length > 0 && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Search Results ({searchResults.length})</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Crop</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Region</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Season</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Sowing Time</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Harvesting Time</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Duration</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Best Soil</th>
                    </tr>
                  </thead>
                  <tbody>
                    {searchResults.map((crop, index) => (
                      <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 font-medium text-gray-800">{crop.crop}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-medium">
                            {crop.region}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            crop.season === 'Kharif' ? 'bg-green-100 text-green-800' :
                            crop.season === 'Rabi' ? 'bg-blue-100 text-blue-800' :
                            'bg-orange-100 text-orange-800'
                          }`}>
                            {crop.season}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-gray-600 text-sm">{crop.sowing}</td>
                        <td className="py-3 px-4 text-gray-600 text-sm">{crop.harvesting}</td>
                        <td className="py-3 px-4 text-gray-600 text-sm">{crop.duration}</td>
                        <td className="py-3 px-4 text-gray-600 text-sm">{crop.soil}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          
          {isSearching && searchResults.length === 0 && (
            <div className="mt-6 text-center py-8">
              <div className="text-gray-500 text-lg">No results found for "{searchTerm}"</div>
              <p className="text-gray-400 text-sm mt-2">Try searching for crops, seasons (Kharif, Rabi, Zaid), or regions (North India, South India, East India, West India)</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
