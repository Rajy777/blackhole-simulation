/**
 * 🌌 Advanced Black Hole Simulation Engine
 * Real-time particle trajectories, orbital mechanics, and gravitational effects
 */

const math = require('mathjs');

class SimulationEngine {
    constructor() {
        this.constants = {
            G: 6.67430e-11,
            c: 299792458,
            M_sun: 1.98847e30
        };
        
        this.activeSimulations = new Map();
        this.updateCallbacks = new Map();
        this.updateIntervals = new Map();
    }

    /**
     * Create a new simulation
     */
    async createSimulation(data) {
        const simulationId = `sim_${Date.now()}_${Math.random()}`;
        
        const simulation = {
            id: simulationId,
            blackHole: this.parseBlackHoleData(data.blackHole),
            particles: data.particles || this.generateDefaultParticles(data.blackHole),
            timeStep: data.timeStep || 0.01,
            totalTime: data.totalTime || 100,
            currentTime: 0,
            status: 'initialized',
            settings: {
                includeRelativisticEffects: data.includeRelativisticEffects || true,
                includeRadiation: data.includeRadiation || false,
                particleInteractions: data.particleInteractions || false
            },
            results: {
                trajectories: [],
                energyLoss: [],
                angularMomentum: [],
                timeEvolution: []
            }
        };

        this.activeSimulations.set(simulationId, simulation);
        return simulation;
    }

    /**
     * Parse black hole data
     */
    parseBlackHoleData(data) {
        let mass_kg;
        
        if (typeof data === 'string') {
            // Parse mass from string (e.g., "10 solar masses")
            const match = data.match(/(\d+\.?\d*)\s*(solar\s*mass|kg|earth\s*mass)/i);
            if (match) {
                mass_kg = this.convertToKg(parseFloat(match[1]), match[2]);
            } else {
                mass_kg = 10 * this.constants.M_sun; // Default
            }
        } else {
            mass_kg = this.convertToKg(data.mass, data.unit || 'solar_masses');
        }

        return {
            mass: mass_kg,
            radius: this.schwarzschildRadius(mass_kg),
            name: data.name || 'Simulation Black Hole'
        };
    }

    /**
     * Convert mass to kg
     */
    convertToKg(mass, unit) {
        switch (unit.toLowerCase().replace(/\s+/g, '_')) {
            case 'kg':
                return mass;
            case 'solar_mass':
            case 'solar_masses':
                return mass * this.constants.M_sun;
            case 'earth_mass':
            case 'earth_masses':
                return mass * 5.972e24;
            default:
                return mass * this.constants.M_sun;
        }
    }

    /**
     * Calculate Schwarzschild radius
     */
    schwarzschildRadius(mass_kg) {
        return (2 * this.constants.G * mass_kg) / (this.constants.c ** 2);
    }

    /**
     * Generate default particles for simulation
     */
    generateDefaultParticles(blackHoleData) {
        const particles = [];
        const numParticles = 20;
        const mass_kg = this.convertToKg(blackHoleData.mass, blackHoleData.unit || 'solar_masses');
        const rs = this.schwarzschildRadius(mass_kg);
        
        for (let i = 0; i < numParticles; i++) {
            const distance = rs * (3 + Math.random() * 10); // Start between 3Rs and 13Rs
            const angle = Math.random() * 2 * Math.PI;
            const velocity = Math.sqrt(this.constants.G * mass_kg / distance) * (0.8 + Math.random() * 0.4);
            
            particles.push({
                id: `particle_${i}`,
                mass: 1.67e-27, // Proton mass
                position: {
                    x: distance * Math.cos(angle),
                    y: distance * Math.sin(angle),
                    z: (Math.random() - 0.5) * distance * 0.1
                },
                velocity: {
                    x: -velocity * Math.sin(angle),
                    y: velocity * Math.cos(angle),
                    z: (Math.random() - 0.5) * velocity * 0.1
                },
                energy: 0,
                angularMomentum: 0,
                proper_time: 0,
                status: 'active'
            });
        }
        
        return particles;
    }

    /**
     * Calculate particle trajectory using Runge-Kutta method
     */
    async calculateParticleTrajectory(blackHoleMass, particleData, timeSteps) {
        try {
            const mass_kg = this.convertToKg(blackHoleMass.mass, blackHoleMass.unit || 'solar_masses');
            const rs = this.schwarzschildRadius(mass_kg);
            const trajectory = [];
            
            let particle = {
                position: { ...particleData.position },
                velocity: { ...particleData.velocity }
            };
            
            const dt = particleData.timeStep || 0.01;
            
            for (let step = 0; step < timeSteps; step++) {
                // Calculate current distance from black hole
                const r = Math.sqrt(
                    particle.position.x ** 2 + 
                    particle.position.y ** 2 + 
                    particle.position.z ** 2
                );
                
                // Check if particle has crossed event horizon
                if (r <= rs) {
                    particle.status = 'captured';
                    break;
                }
                
                // Calculate gravitational acceleration
                const acceleration = this.calculateGravitationalAcceleration(mass_kg, particle.position);
                
                // Apply relativistic corrections if enabled
                if (particleData.relativistic !== false) {
                    this.applyRelativisticCorrections(acceleration, particle, mass_kg);
                }
                
                // Runge-Kutta 4th order integration
                const k1 = this.calculateDerivatives(particle, acceleration);
                const k2 = this.calculateDerivatives(
                    this.addScaled(particle, k1, dt/2),
                    acceleration
                );
                const k3 = this.calculateDerivatives(
                    this.addScaled(particle, k2, dt/2),
                    acceleration
                );
                const k4 = this.calculateDerivatives(
                    this.addScaled(particle, k3, dt),
                    acceleration
                );
                
                // Update particle state
                particle = this.updateParticleState(particle, k1, k2, k3, k4, dt);
                
                // Calculate physical quantities
                const energy = this.calculateEnergy(particle, mass_kg);
                const angularMomentum = this.calculateAngularMomentum(particle);
                const redshift = this.calculateRedshift(r, mass_kg);
                
                trajectory.push({
                    time: step * dt,
                    position: { ...particle.position },
                    velocity: { ...particle.velocity },
                    distance: r,
                    energy,
                    angularMomentum,
                    redshift,
                    status: particle.status || 'active'
                });
                
                // Break if particle escaped to infinity
                if (r > rs * 1000) {
                    particle.status = 'escaped';
                    break;
                }
            }
            
            return trajectory;
        } catch (error) {
            throw new Error(`Trajectory calculation failed: ${error.message}`);
        }
    }

    /**
     * Calculate gravitational acceleration
     */
    calculateGravitationalAcceleration(mass_kg, position) {
        const r_squared = position.x ** 2 + position.y ** 2 + position.z ** 2;
        const r = Math.sqrt(r_squared);
        const r_cubed = r_squared * r;
        
        const acceleration_magnitude = this.constants.G * mass_kg / r_squared;
        
        return {
            x: -acceleration_magnitude * position.x / r,
            y: -acceleration_magnitude * position.y / r,
            z: -acceleration_magnitude * position.z / r
        };
    }

    /**
     * Apply relativistic corrections
     */
    applyRelativisticCorrections(acceleration, particle, mass_kg) {
        const r = Math.sqrt(
            particle.position.x ** 2 + 
            particle.position.y ** 2 + 
            particle.position.z ** 2
        );
        const rs = this.schwarzschildRadius(mass_kg);
        
        // Time dilation factor
        const gamma = 1 / Math.sqrt(1 - rs / r);
        
        // Apply correction to acceleration
        acceleration.x *= gamma;
        acceleration.y *= gamma;
        acceleration.z *= gamma;
    }

    /**
     * Calculate derivatives for Runge-Kutta integration
     */
    calculateDerivatives(particle, acceleration) {
        return {
            position: { ...particle.velocity },
            velocity: { ...acceleration }
        };
    }

    /**
     * Add scaled vectors for Runge-Kutta steps
     */
    addScaled(particle, derivatives, scale) {
        return {
            position: {
                x: particle.position.x + derivatives.position.x * scale,
                y: particle.position.y + derivatives.position.y * scale,
                z: particle.position.z + derivatives.position.z * scale
            },
            velocity: {
                x: particle.velocity.x + derivatives.velocity.x * scale,
                y: particle.velocity.y + derivatives.velocity.y * scale,
                z: particle.velocity.z + derivatives.velocity.z * scale
            }
        };
    }

    /**
     * Update particle state using Runge-Kutta results
     */
    updateParticleState(particle, k1, k2, k3, k4, dt) {
        return {
            position: {
                x: particle.position.x + (dt/6) * (k1.position.x + 2*k2.position.x + 2*k3.position.x + k4.position.x),
                y: particle.position.y + (dt/6) * (k1.position.y + 2*k2.position.y + 2*k3.position.y + k4.position.y),
                z: particle.position.z + (dt/6) * (k1.position.z + 2*k2.position.z + 2*k3.position.z + k4.position.z)
            },
            velocity: {
                x: particle.velocity.x + (dt/6) * (k1.velocity.x + 2*k2.velocity.x + 2*k3.velocity.x + k4.velocity.x),
                y: particle.velocity.y + (dt/6) * (k1.velocity.y + 2*k2.velocity.y + 2*k3.velocity.y + k4.velocity.y),
                z: particle.velocity.z + (dt/6) * (k1.velocity.z + 2*k2.velocity.z + 2*k3.velocity.z + k4.velocity.z)
            }
        };
    }

    /**
     * Calculate particle energy
     */
    calculateEnergy(particle, blackHoleMass) {
        const kinetic = 0.5 * (
            particle.velocity.x ** 2 + 
            particle.velocity.y ** 2 + 
            particle.velocity.z ** 2
        );
        
        const r = Math.sqrt(
            particle.position.x ** 2 + 
            particle.position.y ** 2 + 
            particle.position.z ** 2
        );
        
        const potential = -this.constants.G * blackHoleMass / r;
        
        return kinetic + potential;
    }

    /**
     * Calculate angular momentum
     */
    calculateAngularMomentum(particle) {
        const r_cross_v = {
            x: particle.position.y * particle.velocity.z - particle.position.z * particle.velocity.y,
            y: particle.position.z * particle.velocity.x - particle.position.x * particle.velocity.z,
            z: particle.position.x * particle.velocity.y - particle.position.y * particle.velocity.x
        };
        
        return Math.sqrt(r_cross_v.x ** 2 + r_cross_v.y ** 2 + r_cross_v.z ** 2);
    }

    /**
     * Calculate gravitational redshift
     */
    calculateRedshift(distance, blackHoleMass) {
        const rs = this.schwarzschildRadius(blackHoleMass);
        return 1 / Math.sqrt(1 - rs / distance) - 1;
    }

    /**
     * Start real-time updates for a simulation
     */
    startRealTimeUpdates(simulationId, callback) {
        if (!this.activeSimulations.has(simulationId)) {
            throw new Error('Simulation not found');
        }

        this.updateCallbacks.set(simulationId, callback);
        
        const interval = setInterval(() => {
            this.updateSimulation(simulationId);
        }, 100); // Update every 100ms
        
        this.updateIntervals.set(simulationId, interval);
    }

    /**
     * Update simulation state
     */
    updateSimulation(simulationId, newParams = {}) {
        const simulation = this.activeSimulations.get(simulationId);
        if (!simulation) return;

        // Apply parameter updates
        if (newParams.timeStep) simulation.timeStep = newParams.timeStep;
        if (newParams.particles) simulation.particles = newParams.particles;

        // Advance simulation by one time step
        this.advanceSimulation(simulation);

        // Send update to callback
        const callback = this.updateCallbacks.get(simulationId);
        if (callback) {
            callback({
                simulationId,
                currentTime: simulation.currentTime,
                particles: simulation.particles,
                status: simulation.status
            });
        }
    }

    /**
     * Advance simulation by one time step
     */
    advanceSimulation(simulation) {
        const dt = simulation.timeStep;
        
        simulation.particles.forEach(particle => {
            if (particle.status !== 'active') return;

            // Calculate forces and update particle
            const r = Math.sqrt(
                particle.position.x ** 2 + 
                particle.position.y ** 2 + 
                particle.position.z ** 2
            );

            // Check capture condition
            if (r <= simulation.blackHole.radius) {
                particle.status = 'captured';
                return;
            }

            // Update position and velocity
            const acceleration = this.calculateGravitationalAcceleration(
                simulation.blackHole.mass, 
                particle.position
            );

            // Simple Euler integration for real-time
            particle.velocity.x += acceleration.x * dt;
            particle.velocity.y += acceleration.y * dt;
            particle.velocity.z += acceleration.z * dt;

            particle.position.x += particle.velocity.x * dt;
            particle.position.y += particle.velocity.y * dt;
            particle.position.z += particle.velocity.z * dt;

            // Update physical quantities
            particle.energy = this.calculateEnergy(particle, simulation.blackHole.mass);
            particle.angularMomentum = this.calculateAngularMomentum(particle);
        });

        simulation.currentTime += dt;

        // Check if simulation should stop
        if (simulation.currentTime >= simulation.totalTime) {
            simulation.status = 'completed';
        }
    }

    /**
     * Stop simulation
     */
    stopSimulation(simulationId) {
        const interval = this.updateIntervals.get(simulationId);
        if (interval) {
            clearInterval(interval);
            this.updateIntervals.delete(simulationId);
        }
        
        this.updateCallbacks.delete(simulationId);
        this.activeSimulations.delete(simulationId);
    }

    /**
     * Get simulation status
     */
    getSimulation(simulationId) {
        return this.activeSimulations.get(simulationId);
    }

    /**
     * Get all active simulations
     */
    getActiveSimulations() {
        return Array.from(this.activeSimulations.values());
    }
}

module.exports = SimulationEngine;