import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CROPS } from '../data/crops';

const prepGuides = {
  Clay: {
    Rice: ['Plow deeply (30-35 cm) to break hardpan layers','Add gypsum (500 kg/ha) to improve structure and drainage','Puddle the field 2-3 times with standing water (5-10 cm)','Apply green manure (Sesbania) 30 days before transplanting','Level field precisely for uniform water distribution','Maintain 2-3 cm standing water after transplanting'],
    Wheat: ['Deep plow in summer to expose and kill soil pests','Add organic compost 4-6 tonnes/ha and mix thoroughly','Apply basal dose: DAP 100 kg/ha + MOP 50 kg/ha','Create raised beds (15 cm) to prevent waterlogging','Fine tilth with rotavator for better seed-soil contact','Treat seeds with Thiram @ 2g/kg before sowing'],
    Cotton: ['Plow 45 cm deep in May to destroy stubble and pupae','Add FYM 10-12 t/ha and mix with disc harrow','Create ridges and furrows (90 cm spacing) for drainage','Apply 50 kg/ha of sulfur to correct pH if above 7.5','Pre-sowing irrigation for uniform germination','Spray pre-emergent herbicide Pendimethalin 1L/ha'],
    default: ['Deep plow to 30 cm depth to improve aeration','Add organic matter: FYM or compost 5-8 t/ha','Test soil pH and correct: lime if acidic, gypsum if alkaline','Create proper drainage channels around field borders','Apply basal NPK fertilizers as per soil test report','Ensure proper field leveling for uniform irrigation']
  },
  Sandy: {
    Rice: ['Add heavy organic matter: FYM 15-20 t/ha to improve water retention','Mix bentonite clay @ 5 t/ha to reduce percolation losses','Apply slow-release fertilizers or split application','Create small bunds to retain water','Use SRI method to reduce water requirement','Mulch between rows to conserve moisture'],
    Wheat: ['Apply 20-25 t/ha FYM and compost to boost water holding capacity','Use drip or sprinkler irrigation','Apply fertilizers in 3-4 split doses to prevent leaching','Add micro-nutrient mixture especially Zinc and Boron','Sow at slightly higher seed rate (125 kg/ha)','Apply weed control measures early as sandy soils favor weeds'],
    default: ['Incorporate heavy organic matter (15-20 t/ha) before plowing','Add clay minerals to improve water-holding capacity','Use drip irrigation system to minimize water loss','Apply fertilizers in multiple small doses','Mulch heavily to conserve soil moisture','Create windbreaks if in exposed area']
  },
  Loamy: {
    Rice: ['Standard plow at 25 cm depth — ideal for rice','Apply FYM 8-10 t/ha and incorporate with rotavator','Puddle field thoroughly with standing water','Maintain pH 5.5-6.5 (add lime if below 5.5)','Basal fertilizer: NPK 80:40:40 kg/ha','Level using laser leveler for maximum efficiency'],
    Wheat: ['Plow at 20-25 cm depth once','Add 6-8 t/ha of well-decomposed FYM','Create fine seed bed with 2-3 harrowings','Apply DAP 100 kg + Urea 130 kg/ha split (50% basal)','Ensure proper drainage — loamy soil drains well','Seed treatment with Carboxin + Thiram @ 2g/kg'],
    default: ['Single deep plow and 2 harrowings are sufficient','Add compost or FYM 6-8 t/ha','Test and adjust pH to 6.0-7.0','Prepare fine seedbed for small-seeded crops','Apply basal fertilizers before last harrowing','Excellent soil — focus on maintaining organic matter']
  },
  default: {
    default: ['Test soil pH and nutrient levels first','Deep plow (25-30 cm) to improve soil structure','Add organic matter: FYM or compost 8-10 t/ha','Correct soil pH if needed (lime or sulfur)','Apply basal NPK fertilizer as per crop requirement','Prepare fine seedbed and ensure proper drainage','Treat seeds before sowing for disease protection','Ensure field is well-leveled for uniform irrigation']
  }
};

const soilTypes = ['Clay', 'Sandy', 'Loamy', 'Silty', 'Peaty', 'Chalky', 'Black Cotton'];

function getGuide(soil, crop) {
  const soilGuide = prepGuides[soil] || prepGuides.default;
  return soilGuide[crop] || soilGuide.default || prepGuides.default.default;
}

export default function LandPrep() {
  const { t } = useTranslation();
  const [soil, setSoil] = useState('');
  const [crop, setCrop] = useState('');
  const [steps, setSteps] = useState(null);

  const handleGenerate = () => {
    if (!soil || !crop) return;
    setSteps(getGuide(soil, crop));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
            <span className="text-4xl">🌱</span> {t('landPrepGuide')}
          </h1>
          <p className="text-gray-500 mt-1">Get customized step-by-step land preparation guide</p>
        </div>

        {/* Input Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">🏔️ {t('selectSoil')}</label>
              <select
                value={soil}
                onChange={e => { setSoil(e.target.value); setSteps(null); }}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-400 bg-white text-sm"
              >
                <option value="">-- Select Soil Type --</option>
                {soilTypes.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">🌾 {t('selectCrop')}</label>
              <select
                value={crop}
                onChange={e => { setCrop(e.target.value); setSteps(null); }}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-400 bg-white text-sm"
              >
                <option value="">-- Select Target Crop --</option>
                {CROPS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <button
            onClick={handleGenerate}
            disabled={!soil || !crop}
            className="mt-6 w-full sm:w-auto bg-green-700 hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold px-8 py-3 rounded-xl transition-colors flex items-center gap-2"
          >
            📋 {t('generateGuide')}
          </button>
        </div>

        {/* Steps */}
        {steps && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-green-100 text-green-700 rounded-xl flex items-center justify-center text-lg">📋</div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">{t('prepSteps')}</h2>
                <p className="text-sm text-gray-500">
                  <span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full text-xs font-medium">{soil} soil</span>
                  {' → '}
                  <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs font-medium">{crop}</span>
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {steps.map((step, i) => (
                <div key={i} className="flex gap-4 items-start p-4 bg-gray-50 rounded-xl hover:bg-green-50 transition-colors">
                  <div className="w-8 h-8 bg-green-700 text-white rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0">
                    {i + 1}
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed pt-1">{step}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl">
              <p className="text-amber-700 text-sm flex items-start gap-2">
                <span className="text-lg">💡</span>
                <span><strong>Tip:</strong> Always conduct a soil test before applying fertilizers. Local agricultural extension offices offer free or subsidized soil testing services.</span>
              </p>
            </div>
          </div>
        )}

        {/* Quick Reference */}
        {!steps && (
          <div className="grid sm:grid-cols-3 gap-4 mt-4">
            {[
              { icon: '🌡️', title: 'Soil pH', desc: 'Ideal range: 6.0–7.0 for most crops. Test before any amendment.' },
              { icon: '🌿', title: 'Organic Matter', desc: 'Add FYM or compost to improve all soil types significantly.' },
              { icon: '💧', title: 'Drainage', desc: 'Good drainage prevents root diseases. Slope field at 0.2–0.5%.' }
            ].map(tip => (
              <div key={tip.title} className="bg-white rounded-xl border border-gray-100 p-4 text-center">
                <div className="text-3xl mb-2">{tip.icon}</div>
                <h3 className="font-semibold text-gray-800 text-sm mb-1">{tip.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
