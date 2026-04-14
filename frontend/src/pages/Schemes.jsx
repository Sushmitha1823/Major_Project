import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const schemes = [
  {
    id: 1,
    name: 'PM-KISAN',
    fullName: 'Pradhan Mantri Kisan Samman Nidhi',
    icon: '💰',
    color: 'green',
    description: 'Direct income support of ₹6,000 per year to all farmer families in three equal installments of ₹2,000 each every four months.',
    eligibility: 'All farmer families with cultivable land as per land records. Excludes institutional landholders and families with government jobs.',
    benefits: '₹6,000/year direct bank transfer. Three installments of ₹2,000 each. No intermediaries — direct to bank account.',
    tags: ['Income Support', 'All Farmers'],
    link: 'https://pmkisan.gov.in'
  },
  {
    id: 2,
    name: 'PMFBY',
    fullName: 'Pradhan Mantri Fasal Bima Yojana',
    icon: '🛡️',
    color: 'blue',
    description: 'Comprehensive crop insurance scheme providing financial support to farmers suffering from crop loss or damage due to unforeseen events.',
    eligibility: 'All farmers including sharecroppers and tenant farmers growing notified crops. Mandatory for loanee farmers.',
    benefits: 'Premium as low as 1.5% (Rabi), 2% (Kharif), 5% for commercial crops. Full sum insured with government subsidy.',
    tags: ['Crop Insurance', 'Risk Protection'],
    link: 'https://pmfby.gov.in'
  },
  {
    id: 3,
    name: 'Soil Health Card',
    fullName: 'Soil Health Card Scheme',
    icon: '🧪',
    color: 'amber',
    description: 'Provides farmers with crop-wise recommendations on fertilizer dosage and soil health parameters to improve productivity.',
    eligibility: 'All farmers across India. Free soil testing and health card issued once every 2 years per farm holding.',
    benefits: 'Free soil testing. Detailed nutrient status report. Crop-specific fertilizer recommendations. Improves productivity by 10-15%.',
    tags: ['Free Service', 'Soil Testing'],
    link: 'https://soilhealth.dac.gov.in'
  },
  {
    id: 4,
    name: 'PMKSY',
    fullName: 'Pradhan Mantri Krishi Sinchayee Yojana',
    icon: '💧',
    color: 'cyan',
    description: 'Extends irrigation coverage to increase cultivated area under assured irrigation and achieve "Har Khet Ko Pani, More Crop Per Drop".',
    eligibility: 'Farmers with registered landholding, especially those in rain-fed or drought-prone areas.',
    benefits: 'Subsidy on micro-irrigation systems (drip, sprinkler): up to 55% for small farmers, 45% for others.',
    tags: ['Irrigation', 'Water Conservation'],
    link: 'https://pmksy.gov.in'
  },
  {
    id: 5,
    name: 'KCC',
    fullName: 'Kisan Credit Card',
    icon: '💳',
    color: 'purple',
    description: 'Provides short-term credit requirements of farmers for crop cultivation and allied activities at reduced interest rates.',
    eligibility: 'All farmers — individual, joint borrowers, tenant farmers, oral lessees, share croppers, and SHGs.',
    benefits: 'Credit up to ₹3 lakh at 7% interest. 3% additional subvention making it effectively 4% p.a. for timely repayment.',
    tags: ['Credit', 'Low Interest'],
    link: 'https://www.nabard.org/kisan-credit-card'
  },
  {
    id: 6,
    name: 'eNAM',
    fullName: 'National Agriculture Market',
    icon: '🏪',
    color: 'orange',
    description: 'Online trading platform for agricultural commodities to create unified national market and ensure better price discovery.',
    eligibility: 'All farmers. Must be registered on eNAM portal with Aadhaar and bank account details.',
    benefits: 'Access to pan-India buyers. Better price discovery. Transparent auction. Direct bank payment within 48 hours.',
    tags: ['Market Access', 'Better Prices'],
    link: 'https://enam.gov.in'
  }
];

const colorMap = {
  green: { bg: 'bg-green-50', border: 'border-green-200', tag: 'bg-green-100 text-green-700', icon: 'bg-green-100', btn: 'bg-green-700 hover:bg-green-600' },
  blue: { bg: 'bg-blue-50', border: 'border-blue-200', tag: 'bg-blue-100 text-blue-700', icon: 'bg-blue-100', btn: 'bg-blue-700 hover:bg-blue-600' },
  amber: { bg: 'bg-amber-50', border: 'border-amber-200', tag: 'bg-amber-100 text-amber-700', icon: 'bg-amber-100', btn: 'bg-amber-700 hover:bg-amber-600' },
  cyan: { bg: 'bg-cyan-50', border: 'border-cyan-200', tag: 'bg-cyan-100 text-cyan-700', icon: 'bg-cyan-100', btn: 'bg-cyan-700 hover:bg-cyan-600' },
  purple: { bg: 'bg-purple-50', border: 'border-purple-200', tag: 'bg-purple-100 text-purple-700', icon: 'bg-purple-100', btn: 'bg-purple-700 hover:bg-purple-600' },
  orange: { bg: 'bg-orange-50', border: 'border-orange-200', tag: 'bg-orange-100 text-orange-700', icon: 'bg-orange-100', btn: 'bg-orange-700 hover:bg-orange-600' }
};

export default function Schemes() {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState(null);

  const filtered = schemes.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.fullName.toLowerCase().includes(search.toLowerCase()) ||
    s.description.toLowerCase().includes(search.toLowerCase()) ||
    s.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-800 flex items-center justify-center gap-3 mb-2">
            <span className="text-4xl">🏛️</span> {t('govSchemes')}
          </h1>
          <p className="text-gray-500">Government benefits and subsidies for Indian farmers</p>
        </div>

        {/* Search */}
        <div className="max-w-xl mx-auto mb-8">
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={t('searchSchemes')}
              className="w-full border border-gray-200 rounded-2xl pl-11 pr-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-green-400 shadow-sm text-sm"
            />
          </div>
          {search && (
            <p className="text-center text-sm text-gray-400 mt-2">
              {filtered.length} scheme{filtered.length !== 1 ? 's' : ''} found
            </p>
          )}
        </div>

        {/* Scheme Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(scheme => {
            const c = colorMap[scheme.color];
            const isExpanded = expanded === scheme.id;
            return (
              <div
                key={scheme.id}
                className={`${c.bg} border ${c.border} rounded-2xl p-5 flex flex-col gap-3 transition-all duration-300 hover:shadow-md`}
              >
                <div className="flex items-start gap-3">
                  <div className={`${c.icon} w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0`}>
                    {scheme.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-800 text-base">{scheme.name}</h3>
                    <p className="text-xs text-gray-500 leading-tight mt-0.5">{scheme.fullName}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {scheme.tags.map(tag => (
                    <span key={tag} className={`${c.tag} text-xs px-2.5 py-0.5 rounded-full font-medium`}>{tag}</span>
                  ))}
                </div>

                <p className="text-gray-600 text-sm leading-relaxed">{scheme.description}</p>

                {isExpanded && (
                  <div className="space-y-3 pt-2 border-t border-gray-200">
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">✅ {t('eligibility')}</p>
                      <p className="text-sm text-gray-600 leading-relaxed">{scheme.eligibility}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">🎁 {t('benefits')}</p>
                      <p className="text-sm text-gray-600 leading-relaxed">{scheme.benefits}</p>
                    </div>
                  </div>
                )}

                <div className="flex gap-2 mt-auto pt-2">
                  <button
                    onClick={() => setExpanded(isExpanded ? null : scheme.id)}
                    className="flex-1 border-2 border-current text-gray-600 hover:bg-gray-100 font-medium py-2 px-3 rounded-xl text-sm transition-colors"
                  >
                    {isExpanded ? 'Show Less ▲' : `${t('learnMore')} ▼`}
                  </button>
                  <a
                    href={scheme.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${c.btn} text-white font-medium py-2 px-3 rounded-xl text-sm transition-colors flex items-center gap-1`}
                  >
                    Apply →
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <div className="text-5xl mb-3">🔍</div>
            <p className="text-lg font-medium">No schemes found</p>
            <p className="text-sm mt-1">Try different search keywords</p>
          </div>
        )}

        {/* Help Banner */}
        <div className="mt-10 bg-green-800 text-white rounded-2xl p-6 text-center">
          <h3 className="text-xl font-bold mb-2">📞 Need Help Applying?</h3>
          <p className="text-green-200 text-sm mb-4">Contact your local Kisan Seva Kendra or visit the Common Service Centre (CSC)</p>
          <div className="flex justify-center gap-4 flex-wrap">
            <a href="https://kisansuvidha.gov.in" target="_blank" rel="noopener noreferrer" className="bg-white text-green-800 font-semibold px-5 py-2.5 rounded-xl text-sm hover:bg-green-50 transition-colors">
              Kisan Suvidha Portal
            </a>
            <a href="https://agricoop.nic.in" target="_blank" rel="noopener noreferrer" className="border-2 border-white text-white font-semibold px-5 py-2.5 rounded-xl text-sm hover:bg-green-700 transition-colors">
              Ministry of Agriculture
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
