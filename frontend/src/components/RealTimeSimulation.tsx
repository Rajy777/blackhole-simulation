/**
 * 🔬 Real-time Simulation
 * Live particle dynamics with WebSocket updates
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import io from 'socket.io-client';


interface Particle {
  id: string;
  position: { x: number; y: number; z: number };
  velocity: { x: number; y: number; z: number };
  status: 'active' | 'captured' | 'escaped';
  energy: number;
}

interface SimulationState {
  simulationId: string;
  currentTime: number;
  particles: Particle[];
  status: 'running' | 'paused' | 'stopped';
}

const RealTimeParticles: React.FC<{ particles: Particle[] }> = ({ particles }) => {
  const particleRefs = useRef<THREE.Mesh[]>([]);

  useFrame(() => {
    particleRefs.current.forEach((mesh, index) => {
      if (mesh && particles[index]) {
        const particle = particles[index];
        mesh.position.set(particle.position.x / 1000, particle.position.y / 1000, particle.position.z / 1000);
        
        // Color based on status
        if (particle.status === 'captured') {
          (mesh.material as THREE.MeshBasicMaterial).color.setRGB(1, 0, 0);
        } else if (particle.status === 'escaped') {
          (mesh.material as THREE.MeshBasicMaterial).color.setRGB(0, 1, 0);
        } else {
          (mesh.material as THREE.MeshBasicMaterial).color.setRGB(1, 1, 1);
        }
      }
    });
  });

  return (
    <>
      {particles.map((particle, index) => (
        <mesh
          key={particle.id}
          ref={(ref) => {
            if (ref) particleRefs.current[index] = ref;
          }}
          position={[particle.position.x / 1000, particle.position.y / 1000, particle.position.z / 1000]}
        >
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshBasicMaterial color={particle.status === 'active' ? 'white' : particle.status === 'captured' ? 'red' : 'green'} />
        </mesh>
      ))}
    </>
  );
};

const BlackHoleVisualization: React.FC<{ radius: number }> = ({ radius }) => {
  return (
    <>
      {/* Event Horizon */}
      <mesh>
        <sphereGeometry args={[radius / 1000, 32, 32]} />
        <meshBasicMaterial color="black" transparent opacity={0.8} />
      </mesh>
      
      {/* Photon Sphere */}
      <mesh>
        <sphereGeometry args={[radius * 1.5 / 1000, 32, 32]} />
        <meshBasicMaterial color="yellow" transparent opacity={0.1} wireframe />
      </mesh>
      
      {/* ISCO */}
      <mesh>
        <sphereGeometry args={[radius * 3 / 1000, 32, 32]} />
        <meshBasicMaterial color="cyan" transparent opacity={0.05} wireframe />
      </mesh>
    </>
  );
};

const RealTimeSimulation: React.FC = () => {
  const [simulation, setSimulation] = useState<SimulationState | null>(null);
  const [socket, setSocket] = useState<any>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [blackHoleMass, setBlackHoleMass] = useState(10);
  const [particleCount, setParticleCount] = useState(20);
  const [timeStep, setTimeStep] = useState(0.01);

  useEffect(() => {
    const newSocket = io('http://localhost:5000');
    setSocket(newSocket);

    newSocket.on('connect', () => {
      setIsConnected(true);
      console.log('Connected to simulation server');
    });

    newSocket.on('disconnect', () => {
      setIsConnected(false);
      console.log('Disconnected from simulation server');
    });

    newSocket.on('simulation-started', (data: any) => {
      console.log('Simulation started:', data.simulationId);
      setSimulation({
        simulationId: data.simulationId,
        currentTime: 0,
        particles: data.simulation.particles,
        status: 'running'
      });
    });

    newSocket.on('simulation-update', (update: any) => {
      setSimulation(prev => prev ? {
        ...prev,
        currentTime: update.currentTime,
        particles: update.particles,
        status: update.status
      } : null);
    });

    newSocket.on('simulation-error', (error: any) => {
      console.error('Simulation error:', error);
    });

    return () => {
      newSocket.close();
    };
  }, []);

  const startSimulation = () => {
    if (socket && isConnected) {
      const simulationConfig = {
        blackHole: {
          mass: blackHoleMass,
          unit: 'solar_masses'
        },
        particleCount,
        timeStep,
        totalTime: 1000,
        includeRelativisticEffects: true
      };

      socket.emit('start-simulation', simulationConfig);
    }
  };

  const stopSimulation = () => {
    if (simulation) {
      setSimulation(null);
    }
  };

  const updateParameters = () => {
    if (socket && simulation) {
      socket.emit('update-simulation-params', {
        simulationId: simulation.simulationId,
        params: { timeStep }
      });
    }
  };

  const schwarzschildRadius = (mass: number) => {
    const G = 6.67430e-11;
    const c = 299792458;
    const M_sun = 1.98847e30;
    return (2 * G * mass * M_sun) / (c * c);
  };

  const getParticleStats = () => {
    if (!simulation) return { active: 0, captured: 0, escaped: 0 };
    
    return simulation.particles.reduce((stats, particle) => {
      stats[particle.status]++;
      return stats;
    }, { active: 0, captured: 0, escaped: 0 });
  };

  const particleStats = getParticleStats();

  return (
    <div className="p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h2 className="text-4xl font-bold text-white mb-4">Real-time Simulation</h2>
        <p className="text-xl text-gray-300">Live particle dynamics around black holes</p>
        <div className={`inline-flex items-center mt-4 px-3 py-1 rounded-full text-sm ${
          isConnected ? 'bg-green-600' : 'bg-red-600'
        }`}>
          <div className={`w-2 h-2 rounded-full mr-2 ${
            isConnected ? 'bg-green-300' : 'bg-red-300'
          }`} />
          {isConnected ? 'Connected to simulation server' : 'Disconnected'}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Controls */}
        <div className="lg:col-span-1">
          <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-6 border border-white/10 space-y-6">
            <h3 className="text-2xl font-bold text-white mb-4">Controls</h3>
            
            <div>
              <label className="block text-white font-semibold mb-2">Black Hole Mass</label>
              <input
                type="number"
                value={blackHoleMass}
                onChange={(e) => setBlackHoleMass(Number(e.target.value))}
                className="w-full bg-white/10 border border-white/20 rounded-lg p-3 text-white"
                min="1"
                max="1000"
              />
              <span className="text-gray-400 text-sm">Solar masses</span>
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">Particle Count</label>
              <input
                type="number"
                value={particleCount}
                onChange={(e) => setParticleCount(Number(e.target.value))}
                className="w-full bg-white/10 border border-white/20 rounded-lg p-3 text-white"
                min="1"
                max="100"
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">Time Step</label>
              <input
                type="number"
                step="0.001"
                value={timeStep}
                onChange={(e) => setTimeStep(Number(e.target.value))}
                className="w-full bg-white/10 border border-white/20 rounded-lg p-3 text-white"
                min="0.001"
                max="0.1"
              />
            </div>

            <div className="space-y-3">
              <button
                onClick={startSimulation}
                disabled={!isConnected || !!simulation}
                className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white p-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
              >
                Start Simulation
              </button>
              
              <button
                onClick={stopSimulation}
                disabled={!simulation}
                className="w-full bg-gradient-to-r from-red-600 to-pink-600 text-white p-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
              >
                Stop Simulation
              </button>
              
              <button
                onClick={updateParameters}
                disabled={!simulation}
                className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
              >
                Update Parameters
              </button>
            </div>

            {/* Stats */}
            {simulation && (
              <div className="border-t border-white/10 pt-4">
                <h4 className="text-white font-semibold mb-3">Statistics</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-white">
                    <span>Time:</span>
                    <span>{simulation.currentTime.toFixed(2)}s</span>
                  </div>
                  <div className="flex justify-between text-green-400">
                    <span>Active:</span>
                    <span>{particleStats.active}</span>
                  </div>
                  <div className="flex justify-between text-red-400">
                    <span>Captured:</span>
                    <span>{particleStats.captured}</span>
                  </div>
                  <div className="flex justify-between text-blue-400">
                    <span>Escaped:</span>
                    <span>{particleStats.escaped}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 3D Visualization */}
        <div className="lg:col-span-3">
          <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-6 border border-white/10" style={{ height: '600px' }}>
            <Canvas camera={{ position: [50, 50, 50], fov: 60 }}>
              <ambientLight intensity={0.2} />
              <pointLight position={[100, 100, 100]} intensity={0.8} />
              
              {/* Background stars */}
              {/* <stars radius={1000} depth={50} count={5000} factor={4} saturation={0.5} fade /> */}
              
              {/* Black hole visualization */}
              <BlackHoleVisualization radius={schwarzschildRadius(blackHoleMass)} />
              
              {/* Particles */}
              {simulation && (
                <RealTimeParticles particles={simulation.particles} />
              )}
              
              {/* Controls */}
              <OrbitControls enablePan enableZoom enableRotate />
            </Canvas>
            
            {!simulation && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-2xl">
                <div className="text-center">
                  <div className="text-6xl mb-4">🔬</div>
                  <h3 className="text-2xl font-bold text-white mb-2">Start a Simulation</h3>
                  <p className="text-gray-300">Configure parameters and click "Start Simulation"</p>
                </div>
              </div>
            )}
          </div>
          
          {/* Legend */}
          <div className="mt-4 flex justify-center space-x-8 text-sm">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-white rounded-full mr-2"></div>
              <span className="text-white">Active Particles</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
              <span className="text-white">Captured</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              <span className="text-white">Escaped</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2 opacity-50"></div>
              <span className="text-white">Photon Sphere</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-cyan-500 rounded-full mr-2 opacity-30"></div>
              <span className="text-white">ISCO</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RealTimeSimulation;