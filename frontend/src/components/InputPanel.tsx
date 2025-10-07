import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { BlackHoleData } from '../App';

interface InputPanelProps {
  onResult: (data: BlackHoleData) => void;
  onError: (error: string) => void;
  onLoading: (loading: boolean) => void;
}

const InputPanel: React.FC<InputPanelProps> = ({ onResult, onError, onLoading }) => {
  const [query, setQuery] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!query.trim()) {
      onError('Please enter a query');
      return;
    }

    setIsProcessing(true);
    onLoading(true);

    try {
      const response = await axios.post(`${API_BASE_URL}/api/simulate`, {
        query: query.trim()
      });

      if (response.data.success) {
        onResult(response.data);
      } else {
        onError(response.data.error || 'Simulation failed');
      }
    } catch (error: any) {
      console.error('Simulation error:', error);
      if (error.response?.data?.error) {
        onError(error.response.data.error);
      } else if (error.code === 'ECONNREFUSED') {
        onError('Backend server is not running. Please start the Flask server on port 5000.');
      } else {
        onError('Failed to simulate black hole. Please try again.');
      }
    } finally {
      setIsProcessing(false);
      onLoading(false);
    }
  };

  const handleExampleClick = (exampleQuery: string) => {
    setQuery(exampleQuery);
  };

  const examples = [
    'Sagittarius A*',
    'M87*',
    'TON 618',
    'Cygnus X-1',
    'black hole with 10 solar masses',
    'black hole with 1 billion solar masses',
    'GW150914',
    'V404 Cygni'
  ];

  return (
    <div className="p-6 bg-cosmic-black/60 backdrop-blur-sm">
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl font-cosmic font-bold text-primary mb-6"
      >
        🌌 Black Hole Query
      </motion.h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label 
            htmlFor="query" 
            className="block text-sm font-space text-cosmic-silver mb-2"
          >
            Enter black hole name or mass:
          </label>
          <div className="relative">
            <input
              id="query"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g., Sagittarius A* or black hole with 5 solar masses"
              disabled={isProcessing}
              className="w-full px-4 py-3 bg-cosmic-purple/50 border border-primary/30 rounded-lg 
                         text-white placeholder-cosmic-silver/60 font-space text-sm
                         focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20
                         disabled:opacity-50 disabled:cursor-not-allowed
                         transition-all duration-300"
            />
            {isProcessing && (
              <div className="absolute right-3 top-3">
                <div className="animate-spin h-5 w-5 border-2 border-primary border-t-transparent rounded-full"></div>
              </div>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={isProcessing || !query.trim()}
          className="w-full px-6 py-3 bg-primary/20 hover:bg-primary/30 
                     border border-primary/50 hover:border-primary 
                     rounded-lg text-primary font-space font-bold
                     disabled:opacity-50 disabled:cursor-not-allowed
                     transition-all duration-300 transform hover:scale-105
                     focus:outline-none focus:ring-2 focus:ring-primary/50"
        >
          {isProcessing ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Simulating...
            </span>
          ) : (
            '🚀 Simulate Black Hole'
          )}
        </button>
      </form>

      {/* Examples Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-8"
      >
        <h3 className="text-lg font-cosmic text-secondary mb-4">
          ✨ Example Queries:
        </h3>
        <div className="grid grid-cols-1 gap-2">
          {examples.map((example, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              onClick={() => handleExampleClick(example)}
              disabled={isProcessing}
              className="text-left px-3 py-2 bg-cosmic-blue/30 hover:bg-cosmic-blue/50 
                         border border-cosmic-accent/30 hover:border-cosmic-accent 
                         rounded text-cosmic-silver hover:text-white text-sm font-space
                         disabled:opacity-50 disabled:cursor-not-allowed
                         transition-all duration-200"
            >
              {example}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Quick Info */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 p-4 bg-cosmic-purple/30 rounded-lg border border-primary/20"
      >
        <h4 className="text-sm font-cosmic text-accent mb-2">💡 Tips:</h4>
        <ul className="text-xs font-space text-cosmic-silver/80 space-y-1">
          <li>• Try famous black holes like "Sagittarius A*" or "M87*"</li>
          <li>• Specify mass: "black hole with 10 solar masses"</li>
          <li>• Use scientific notation: "1e6 solar masses"</li>
          <li>• Query gravitational wave events: "GW150914"</li>
        </ul>
      </motion.div>
    </div>
  );
};

export default InputPanel;