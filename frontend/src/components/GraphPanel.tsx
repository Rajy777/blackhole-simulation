import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BlackHoleData } from '../App';

interface GraphPanelProps {
  data: BlackHoleData | null;
  className?: string;
}

const GraphPanel: React.FC<GraphPanelProps> = ({ data, className }) => {
  const [selectedGraph, setSelectedGraph] = useState<string>('mass_radius');
  const [loading, setLoading] = useState(false);
  
  const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  const graphTypes = [
    { id: 'mass_radius', label: 'Mass vs Radius', description: 'Event horizon size vs black hole mass' },
    { id: 'mass_temperature', label: 'Mass vs Temperature', description: 'Hawking temperature vs mass' },
    { id: 'mass_lifetime', label: 'Mass vs Lifetime', description: 'Evaporation time vs mass' }
  ];

  const getGraphUrl = (graphType: string): string => {
    let params = 'mass_range=1,1000';
    
    if (data) {
      const mass = data.physics.mass_solar;
      const logMass = Math.log10(mass);
      const minMass = Math.max(0.1, Math.pow(10, logMass - 2));
      const maxMass = Math.pow(10, logMass + 2);
      params = `mass_range=${minMass},${maxMass}`;
    }

    return `${API_BASE_URL}/api/graph/${graphType}?${params}`;
  };

  const handleGraphChange = (graphId: string) => {
    setSelectedGraph(graphId);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`${className} p-6 bg-cosmic-black/40 backdrop-blur-sm overflow-y-auto`}
    >
      <h2 className="text-2xl font-cosmic font-bold text-primary mb-6">
        📊 Physics Graphs
      </h2>

      {/* Graph Type Selector */}
      <div className="mb-6 space-y-2">
        {graphTypes.map((graph) => (
          <motion.button
            key={graph.id}
            onClick={() => handleGraphChange(graph.id)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full p-3 rounded-lg border transition-all duration-300 text-left ${
              selectedGraph === graph.id
                ? 'bg-primary/20 border-primary/50 text-primary'
                : 'bg-cosmic-purple/30 border-cosmic-purple/50 text-cosmic-silver hover:bg-cosmic-purple/50'
            }`}
          >
            <div className="font-cosmic font-bold text-sm">{graph.label}</div>
            <div className="font-space text-xs opacity-80 mt-1">{graph.description}</div>
          </motion.button>
        ))}
      </div>

      {/* Graph Display */}
      <motion.div 
        key={selectedGraph}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-cosmic-purple/20 rounded-lg border border-primary/30 overflow-hidden"
      >
        <div className="p-4 border-b border-primary/20">
          <h3 className="font-cosmic text-primary text-lg">
            {graphTypes.find(g => g.id === selectedGraph)?.label}
          </h3>
        </div>
        
        <div className="relative">
          <img
            src={getGraphUrl(selectedGraph)}
            alt={`${selectedGraph} graph`}
            className="w-full h-auto"
            onLoad={() => setLoading(false)}
            onLoadStart={() => setLoading(true)}
            onError={(e) => {
              console.error('Graph loading error:', e);
              setLoading(false);
            }}
          />
          
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-cosmic-black/60">
              <div className="flex flex-col items-center space-y-2">
                <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full"></div>
                <span className="text-primary font-space text-sm">Loading graph...</span>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Graph Info */}
      {data && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-4 p-4 bg-accent/10 rounded-lg border border-accent/30"
        >
          <h4 className="font-cosmic text-accent text-sm mb-2">📍 Current Black Hole</h4>
          <div className="font-space text-xs text-cosmic-silver">
            <div>Name: <span className="text-white">{data.name}</span></div>
            <div>Mass: <span className="text-white">{data.physics.mass_solar.toExponential(2)} M☉</span></div>
            <div>Classification: <span className="text-white">{data.physics.classification}</span></div>
          </div>
        </motion.div>
      )}

      {/* Instructions */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-4 p-4 bg-cosmic-blue/20 rounded-lg border border-cosmic-accent/30"
      >
        <h4 className="font-cosmic text-cosmic-accent text-sm mb-2">💡 Graph Features</h4>
        <ul className="font-space text-xs text-cosmic-silver space-y-1">
          <li>• Logarithmic scales for wide mass ranges</li>
          <li>• Reference points for known black holes</li>
          <li>• Interactive comparison lines</li>
          <li>• Real-time updates based on current simulation</li>
        </ul>
      </motion.div>

      {/* Error fallback */}
      {!data && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-8 text-center text-cosmic-silver/60"
        >
          <div className="text-4xl mb-4">📊</div>
          <p className="font-space text-sm">
            Simulate a black hole to see personalized graphs
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default GraphPanel;