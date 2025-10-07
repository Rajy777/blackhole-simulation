/**
 * 🌌 Advanced Black Hole Simulator Dashboard
 * Main navigation hub with access to all features
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import BlackHole3D from './BlackHole3D';
import InputPanel from './InputPanel';
import InfoPanel from './InfoPanel';
import GraphPanel from './GraphPanel';
import VoiceControls from './VoiceControls';
import ComparisonPanel from './ComparisonPanel';
import EducationPanel from './EducationPanel';
import RealTimeSimulation from './RealTimeSimulation';
import LoadingSpinner from './LoadingSpinner';

interface DashboardProps {}

type ViewMode = 'dashboard' | '3d-visualization' | 'physics-graphs' | 'information' | 'comparison' | 'education' | 'simulation' | 'research';

const Dashboard: React.FC<DashboardProps> = () => {
  const [currentView, setCurrentView] = useState<ViewMode>('dashboard');
  const [simulationData, setSimulationData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'connected' | 'disconnected' | 'connecting'>('connecting');

  // Test backend connection on mount
  useEffect(() => {
    testBackendConnection();
  }, []);

  const testBackendConnection = async () => {
    try {
      const response = await fetch('http://localhost:5000');
      if (response.ok) {
        setConnectionStatus('connected');
      } else {
        setConnectionStatus('disconnected');
      }
    } catch (error) {
      setConnectionStatus('disconnected');
    }
  };

  const navigationItems = [
    {
      id: 'dashboard' as ViewMode,
      title: 'Dashboard',
      description: 'Main control center',
      icon: '🏠',
      color: 'from-blue-600 to-purple-600'
    },
    {
      id: '3d-visualization' as ViewMode,
      title: '3D Visualization',
      description: 'Interactive black hole visualization',
      icon: '🌌',
      color: 'from-purple-600 to-pink-600'
    },
    {
      id: 'physics-graphs' as ViewMode,
      title: 'Physics Graphs',
      description: 'Mathematical analysis and charts',
      icon: '📊',
      color: 'from-green-600 to-blue-600'
    },
    {
      id: 'information' as ViewMode,
      title: 'Information Hub',
      description: 'Detailed properties and explanations',
      icon: '📖',
      color: 'from-yellow-600 to-orange-600'
    },
    {
      id: 'comparison' as ViewMode,
      title: 'Comparison Tool',
      description: 'Compare multiple black holes',
      icon: '⚖️',
      color: 'from-red-600 to-pink-600'
    },
    {
      id: 'education' as ViewMode,
      title: 'Education Center',
      description: 'Learn about black hole physics',
      icon: '🎓',
      color: 'from-indigo-600 to-purple-600'
    },
    {
      id: 'simulation' as ViewMode,
      title: 'Real-time Simulation',
      description: 'Live particle dynamics',
      icon: '🔬',
      color: 'from-cyan-600 to-blue-600'
    },
    {
      id: 'research' as ViewMode,
      title: 'Research Portal',
      description: 'Latest discoveries and papers',
      icon: '🔭',
      color: 'from-orange-600 to-red-600'
    }
  ];

  const renderCurrentView = () => {
    if (isLoading) {
      return (
        <div className="flex items-center justify-center h-full">
          <LoadingSpinner />
        </div>
      );
    }

    switch (currentView) {
      case 'dashboard':
        return renderDashboardHome();
      case '3d-visualization':
        return (
          <div className="flex h-full">
            <div className="w-1/3 p-4 space-y-4">
              <InputPanel onResult={setSimulationData} onError={(error) => console.error(error)} onLoading={setIsLoading} />
              <VoiceControls />
            </div>
            <div className="flex-1">
              <BlackHole3D data={simulationData} />
            </div>
          </div>
        );
      case 'physics-graphs':
        return (
          <div className="flex h-full">
            <div className="w-1/4 p-4">
              <InputPanel onResult={setSimulationData} onError={(error) => console.error(error)} onLoading={setIsLoading} />
            </div>
            <div className="flex-1">
              <GraphPanel data={simulationData} />
            </div>
          </div>
        );
      case 'information':
        return (
          <div className="flex h-full">
            <div className="w-1/3 p-4">
              <InputPanel onResult={setSimulationData} onError={(error) => console.error(error)} onLoading={setIsLoading} />
            </div>
            <div className="flex-1">
              <InfoPanel data={simulationData} />
            </div>
          </div>
        );
      case 'comparison':
        return <ComparisonPanel />;
      case 'education':
        return <EducationPanel />;
      case 'simulation':
        return <RealTimeSimulation />;
      case 'research':
        return renderResearchPortal();
      default:
        return renderDashboardHome();
    }
  };

  const renderDashboardHome = () => (
    <div className="p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-4">
          Cosmic Black Hole Simulator
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Advanced 3D visualization, AI-powered explanations, real-time simulations, 
          and comprehensive physics analysis of black holes across the universe.
        </p>
        <div className="flex items-center justify-center mt-4 space-x-4">
          <div className={`flex items-center px-3 py-1 rounded-full text-sm ${
            connectionStatus === 'connected' ? 'bg-green-600' : 
            connectionStatus === 'connecting' ? 'bg-yellow-600' : 'bg-red-600'
          }`}>
            <div className={`w-2 h-2 rounded-full mr-2 ${
              connectionStatus === 'connected' ? 'bg-green-300' : 
              connectionStatus === 'connecting' ? 'bg-yellow-300' : 'bg-red-300'
            }`} />
            Backend {connectionStatus}
          </div>
          <div className="flex items-center px-3 py-1 bg-purple-600 rounded-full text-sm">
            <div className="w-2 h-2 bg-purple-300 rounded-full mr-2" />
            AI Ready
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {navigationItems.slice(1).map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className={`bg-gradient-to-br ${item.color} p-6 rounded-2xl cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl`}
            onClick={() => setCurrentView(item.id)}
          >
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
            <p className="text-white/80 text-sm">{item.description}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="bg-black/40 backdrop-blur-sm rounded-3xl p-8 border border-white/10"
      >
        <h2 className="text-3xl font-bold text-white mb-6 text-center">Quick Start</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🔍</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Explore</h3>
            <p className="text-gray-300 text-sm">
              Search for famous black holes like Sagittarius A* or M87*
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Analyze</h3>
            <p className="text-gray-300 text-sm">
              Generate physics graphs and compare different black holes
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🎤</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Interact</h3>
            <p className="text-gray-300 text-sm">
              Use voice commands and AI explanations for deeper understanding
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mt-8 text-center"
      >
        <button
          onClick={() => setCurrentView('3d-visualization')}
          className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
        >
          Start Exploring Black Holes 🚀
        </button>
      </motion.div>
    </div>
  );

  const renderResearchPortal = () => (
    <div className="p-8">
      <h2 className="text-4xl font-bold text-white mb-8">Research Portal</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
          <h3 className="text-2xl font-bold text-white mb-4">Latest Discoveries</h3>
          <div className="space-y-4">
            <div className="border-l-4 border-blue-500 pl-4">
              <h4 className="text-lg font-semibold text-blue-400">Event Horizon Telescope Updates</h4>
              <p className="text-gray-300 text-sm">New images from Sagittarius A* reveal magnetic field structures</p>
            </div>
            <div className="border-l-4 border-purple-500 pl-4">
              <h4 className="text-lg font-semibold text-purple-400">Gravitational Wave Detection</h4>
              <p className="text-gray-300 text-sm">LIGO-Virgo collaboration announces new black hole merger</p>
            </div>
          </div>
        </div>
        <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
          <h3 className="text-2xl font-bold text-white mb-4">Research Topics</h3>
          <div className="space-y-2">
            {[
              'Information Paradox',
              'Hawking Radiation',
              'Quantum Gravity',
              'Wormhole Physics',
              'Dark Matter Interactions'
            ].map((topic) => (
              <div key={topic} className="bg-white/5 p-3 rounded-lg hover:bg-white/10 cursor-pointer transition-colors">
                <span className="text-white">{topic}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900 cosmic-bg">
      {/* Navigation Header */}
      <header className="bg-black/50 backdrop-blur-sm border-b border-white/10 p-4">
        <div className="flex items-center justify-between">
          <motion.button
            onClick={() => setCurrentView('dashboard')}
            className="flex items-center space-x-2 text-white hover:text-blue-400 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-2xl">🌌</span>
            <span className="text-xl font-bold">Black Hole Simulator</span>
          </motion.button>
          
          <nav className="hidden md:flex space-x-6">
            {navigationItems.slice(1, 5).map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`px-3 py-2 rounded-lg transition-colors ${
                  currentView === item.id
                    ? 'bg-white/20 text-white'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.title}
              </button>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <button
              onClick={testBackendConnection}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
              title="Test connection"
            >
              🔄
            </button>
            <div className={`w-3 h-3 rounded-full ${
              connectionStatus === 'connected' ? 'bg-green-500' : 
              connectionStatus === 'connecting' ? 'bg-yellow-500 animate-pulse' : 'bg-red-500'
            }`} />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="h-[calc(100vh-80px)]">
        <motion.div
          key={currentView}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="h-full"
        >
          {renderCurrentView()}
        </motion.div>
      </main>

      {/* Footer */}
      {currentView === 'dashboard' && (
        <footer className="bg-black/50 backdrop-blur-sm border-t border-white/10 p-4 text-center text-gray-400 text-sm">
          <p>Advanced Cosmic Black Hole Simulator v2.0 | Powered by Node.js, React, Three.js & AI</p>
        </footer>
      )}
    </div>
  );
};

export default Dashboard;