/**
 * ⚖️ Black Hole Comparison Panel
 * Compare multiple black holes side by side
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface BlackHole {
  name: string;
  mass: number;
  unit: string;
  type: string;
}

const ComparisonPanel: React.FC = () => {
  const [selectedBlackHoles, setSelectedBlackHoles] = useState<BlackHole[]>([]);
  const [comparisonData, setComparisonData] = useState<any>(null);

  const famousBlackHoles = [
    { name: 'Sagittarius A*', mass: 4.154e6, unit: 'solar_masses', type: 'supermassive' },
    { name: 'M87*', mass: 6.5e9, unit: 'solar_masses', type: 'supermassive' },
    { name: 'Cygnus X-1', mass: 21.2, unit: 'solar_masses', type: 'stellar' },
    { name: 'TON 618', mass: 6.6e10, unit: 'solar_masses', type: 'ultramassive' },
  ];

  const addBlackHole = (blackHole: BlackHole) => {
    if (selectedBlackHoles.length < 4 && !selectedBlackHoles.find(bh => bh.name === blackHole.name)) {
      setSelectedBlackHoles([...selectedBlackHoles, blackHole]);
    }
  };

  const removeBlackHole = (name: string) => {
    setSelectedBlackHoles(selectedBlackHoles.filter(bh => bh.name !== name));
  };

  const generateComparison = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/compare', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          blackHoles: selectedBlackHoles,
          metrics: ['mass.solar_masses', 'geometry.schwarzschild_radius.km', 'thermodynamics.hawking_temperature.kelvin']
        })
      });
      const data = await response.json();
      setComparisonData(data);
    } catch (error) {
      console.error('Comparison failed:', error);
    }
  };

  return (
    <div className="p-8 space-y-8">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-white text-center"
      >
        Black Hole Comparison Tool
      </motion.h2>

      {/* Selection Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
          <h3 className="text-2xl font-bold text-white mb-4">Available Black Holes</h3>
          <div className="space-y-3">
            {famousBlackHoles.map((bh) => (
              <motion.div
                key={bh.name}
                whileHover={{ scale: 1.02 }}
                className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 cursor-pointer"
                onClick={() => addBlackHole(bh)}
              >
                <div>
                  <h4 className="text-white font-semibold">{bh.name}</h4>
                  <p className="text-gray-400 text-sm">{bh.mass.toExponential(2)} solar masses</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  bh.type === 'stellar' ? 'bg-blue-600' :
                  bh.type === 'supermassive' ? 'bg-purple-600' : 'bg-red-600'
                } text-white`}>
                  {bh.type}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
          <h3 className="text-2xl font-bold text-white mb-4">Selected for Comparison</h3>
          {selectedBlackHoles.length === 0 ? (
            <p className="text-gray-400 text-center py-8">Select black holes to compare</p>
          ) : (
            <div className="space-y-3">
              {selectedBlackHoles.map((bh) => (
                <motion.div
                  key={bh.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center justify-between p-4 bg-blue-600/20 rounded-lg"
                >
                  <span className="text-white font-semibold">{bh.name}</span>
                  <button
                    onClick={() => removeBlackHole(bh.name)}
                    className="text-red-400 hover:text-red-300 font-bold"
                  >
                    ✕
                  </button>
                </motion.div>
              ))}
              <button
                onClick={generateComparison}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                Generate Comparison
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Comparison Results */}
      {comparisonData && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-black/40 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
        >
          <h3 className="text-2xl font-bold text-white mb-6">Comparison Results</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-white">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="text-left p-3">Black Hole</th>
                  <th className="text-left p-3">Mass (Solar Masses)</th>
                  <th className="text-left p-3">Radius (km)</th>
                  <th className="text-left p-3">Temperature (K)</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.blackHoles?.map((bh: any, index: number) => (
                  <tr key={bh.name} className="border-b border-white/10">
                    <td className="p-3 font-semibold">{bh.name}</td>
                    <td className="p-3">{bh.data.mass.solar_masses.toExponential(2)}</td>
                    <td className="p-3">{bh.data.geometry.schwarzschild_radius.km.toFixed(0)}</td>
                    <td className="p-3">{bh.data.thermodynamics.hawking_temperature.kelvin.toExponential(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ComparisonPanel;