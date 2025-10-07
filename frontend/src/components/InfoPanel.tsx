import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BlackHoleData } from '../App';

interface InfoPanelProps {
  data: BlackHoleData;
  className?: string;
}

const InfoPanel: React.FC<InfoPanelProps> = ({ data, className }) => {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [speakingExplanation, setSpeakingExplanation] = useState(false);

  const formatNumber = (num: number): string => {
    if (num === 0) return '0';
    if (num < 0.001) return num.toExponential(2);
    if (num >= 1e6) return num.toExponential(2);
    return num.toLocaleString(undefined, { maximumFractionDigits: 3 });
  };

  const handleSpeak = () => {
    if ('speechSynthesis' in window && data.ai_explanation) {
      setSpeakingExplanation(true);
      const utterance = new SpeechSynthesisUtterance(data.ai_explanation);
      utterance.rate = 0.8;
      utterance.pitch = 1.0;
      utterance.volume = 0.8;
      
      utterance.onend = () => setSpeakingExplanation(false);
      utterance.onerror = () => setSpeakingExplanation(false);
      
      speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    speechSynthesis.cancel();
    setSpeakingExplanation(false);
  };

  const basicProperties = [
    { label: 'Name', value: data.name, unit: '' },
    { label: 'Mass', value: formatNumber(data.physics.mass_solar), unit: 'M☉' },
    { label: 'Classification', value: data.physics.classification, unit: '' },
    { label: 'Schwarzschild Radius', value: formatNumber(data.physics.schwarzschild_radius_km), unit: 'km' },
    { label: 'Hawking Temperature', value: formatNumber(data.physics.hawking_temperature_K), unit: 'K' },
    { label: 'Evaporation Time', value: formatNumber(data.physics.evaporation_time_years), unit: 'years' }
  ];

  const advancedProperties = [
    { label: 'Surface Gravity', value: formatNumber(data.physics.surface_gravity), unit: 'm/s²' },
    { label: 'Photon Sphere', value: formatNumber(data.physics.photon_sphere_radius_km), unit: 'km' },
    { label: 'ISCO Radius', value: formatNumber(data.physics.isco_radius_km), unit: 'km' },
    { label: 'Event Horizon Area', value: formatNumber(data.physics.mass_kg * 4 * Math.PI), unit: 'm²' }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`${className} p-6 bg-cosmic-black/40 backdrop-blur-sm`}
    >
      <h2 className="text-2xl font-cosmic font-bold text-primary mb-6">
        🔍 Black Hole Data
      </h2>

      {/* Basic Properties */}
      <div className="space-y-3 mb-6">
        {basicProperties.map((prop, index) => (
          <motion.div
            key={prop.label}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex justify-between items-center py-2 px-3 bg-cosmic-purple/30 rounded border border-primary/20"
          >
            <span className="text-sm font-space text-cosmic-silver">{prop.label}:</span>
            <span className="text-sm font-cosmic text-white font-bold">
              {prop.value} {prop.unit}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Advanced Toggle */}
      <button
        onClick={() => setShowAdvanced(!showAdvanced)}
        className="w-full mb-4 px-4 py-2 bg-secondary/20 hover:bg-secondary/30 
                   border border-secondary/50 hover:border-secondary 
                   rounded text-secondary font-space text-sm
                   transition-all duration-300"
      >
        {showAdvanced ? '▼ Hide Advanced' : '▶ Show Advanced Properties'}
      </button>

      {/* Advanced Properties */}
      {showAdvanced && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="space-y-3 mb-6"
        >
          {advancedProperties.map((prop, index) => (
            <motion.div
              key={prop.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex justify-between items-center py-2 px-3 bg-cosmic-cyan/20 rounded border border-secondary/20"
            >
              <span className="text-sm font-space text-cosmic-silver">{prop.label}:</span>
              <span className="text-sm font-cosmic text-white font-bold">
                {prop.value} {prop.unit}
              </span>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* AI Explanation */}
      {data.ai_explanation && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent/30"
        >
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-cosmic text-accent">🤖 AI Explanation</h3>
            <div className="flex space-x-2">
              {!speakingExplanation ? (
                <button
                  onClick={handleSpeak}
                  className="px-3 py-1 bg-accent/20 hover:bg-accent/30 
                             border border-accent/50 rounded text-accent text-sm
                             transition-all duration-200"
                >
                  🔊 Speak
                </button>
              ) : (
                <button
                  onClick={stopSpeaking}
                  className="px-3 py-1 bg-warning/20 hover:bg-warning/30 
                             border border-warning/50 rounded text-warning text-sm
                             transition-all duration-200"
                >
                  ⏹️ Stop
                </button>
              )}
            </div>
          </div>
          <p className="text-sm font-space text-cosmic-silver/90 leading-relaxed">
            {data.ai_explanation}
          </p>
        </motion.div>
      )}

      {/* Visualization Controls */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-6 p-4 bg-primary/10 rounded-lg border border-primary/30"
      >
        <h3 className="text-lg font-cosmic text-primary mb-3">🎛️ Visualization</h3>
        <div className="grid grid-cols-2 gap-4 text-xs font-space text-cosmic-silver">
          <div>
            <span className="text-primary">●</span> Event Horizon
          </div>
          <div>
            <span className="text-secondary">●</span> Photon Sphere
          </div>
          <div>
            <span className="text-accent">●</span> Accretion Disk
          </div>
          <div>
            <span className="text-white">✦</span> Background Stars
          </div>
        </div>
        
        <div className="mt-3 text-xs font-space text-cosmic-silver/70">
          💡 Use mouse to rotate, scroll to zoom
        </div>
      </motion.div>
    </motion.div>
  );
};

export default InfoPanel;