/**
 * 🌌 Advanced Black Hole Physics Engine
 * Comprehensive calculations for black hole properties, simulations, and visualizations
 */

const math = require('mathjs');

class BlackHolePhysics {
    constructor() {
        // Physical constants (in SI units)
        this.constants = {
            G: 6.67430e-11,           // Gravitational constant (m³/kg⋅s²)
            c: 299792458,             // Speed of light (m/s)
            h: 6.62607015e-34,        // Planck constant (J⋅s)
            hbar: 1.054571817e-34,    // Reduced Planck constant (J⋅s)
            k_B: 1.380649e-23,        // Boltzmann constant (J/K)
            sigma: 5.670374419e-8,    // Stefan-Boltzmann constant (W⋅m⁻²⋅K⁻⁴)
            M_sun: 1.98847e30,        // Solar mass (kg)
            R_sun: 6.96e8,            // Solar radius (m)
            au: 1.495978707e11,       // Astronomical unit (m)
            ly: 9.4607304725808e15,   // Light year (m)
            pc: 3.0857e16,            // Parsec (m)
            year: 31557600            // Year in seconds
        };
        
        // Conversion factors
        this.conversions = {
            solar_masses_to_kg: this.constants.M_sun,
            kg_to_solar_masses: 1 / this.constants.M_sun,
            meters_to_km: 1e-3,
            km_to_meters: 1e3,
            meters_to_au: 1 / this.constants.au,
            au_to_meters: this.constants.au
        };
        
        // Famous black holes database
        this.famousBlackHoles = {
            'sagittarius_a*': { mass: 4.154e6, unit: 'solar_masses', name: 'Sagittarius A*', type: 'supermassive' },
            'sgr_a*': { mass: 4.154e6, unit: 'solar_masses', name: 'Sagittarius A*', type: 'supermassive' },
            'm87*': { mass: 6.5e9, unit: 'solar_masses', name: 'M87*', type: 'supermassive' },
            'cygnus_x1': { mass: 21.2, unit: 'solar_masses', name: 'Cygnus X-1', type: 'stellar' },
            'gw150914_primary': { mass: 36, unit: 'solar_masses', name: 'GW150914 Primary', type: 'stellar' },
            'gw150914_secondary': { mass: 29, unit: 'solar_masses', name: 'GW150914 Secondary', type: 'stellar' },
            'ton_618': { mass: 6.6e10, unit: 'solar_masses', name: 'TON 618', type: 'ultramassive' },
            'phoenix_a': { mass: 2e10, unit: 'solar_masses', name: 'Phoenix A', type: 'supermassive' }
        };
    }

    /**
     * Convert mass to standard units (kg)
     */
    convertMassToKg(mass, unit) {
        switch (unit.toLowerCase()) {
            case 'kg':
                return mass;
            case 'solar_masses':
            case 'solar_mass':
            case 'm_sun':
                return mass * this.constants.M_sun;
            case 'earth_masses':
            case 'earth_mass':
                return mass * 5.972e24;
            case 'jupiter_masses':
            case 'jupiter_mass':
                return mass * 1.898e27;
            default:
                throw new Error(`Unknown mass unit: ${unit}`);
        }
    }

    /**
     * Calculate Schwarzschild radius
     */
    schwarzschildRadius(mass_kg) {
        return (2 * this.constants.G * mass_kg) / (this.constants.c ** 2);
    }

    /**
     * Calculate Hawking temperature
     */
    hawkingTemperature(mass_kg) {
        return (this.constants.hbar * this.constants.c ** 3) / 
               (8 * Math.PI * this.constants.k_B * this.constants.G * mass_kg);
    }

    /**
     * Calculate black hole lifetime due to Hawking radiation
     */
    hawkingLifetime(mass_kg) {
        const coeff = (5120 * Math.PI * this.constants.G ** 2) / 
                     (this.constants.hbar * this.constants.c ** 4);
        return coeff * (mass_kg ** 3);
    }

    /**
     * Calculate surface gravity
     */
    surfaceGravity(mass_kg) {
        const rs = this.schwarzschildRadius(mass_kg);
        return (this.constants.G * mass_kg) / (rs ** 2);
    }

    /**
     * Calculate photon sphere radius (where photons can orbit)
     */
    photonSphereRadius(mass_kg) {
        return 1.5 * this.schwarzschildRadius(mass_kg);
    }

    /**
     * Calculate innermost stable circular orbit (ISCO)
     */
    iscoRadius(mass_kg, spin = 0) {
        const rs = this.schwarzschildRadius(mass_kg);
        if (spin === 0) {
            return 3 * rs; // Schwarzschild case
        } else {
            // Kerr case (simplified)
            const a = spin; // normalized spin parameter
            const Z1 = 1 + Math.pow((1 - a*a), 1/3) * (Math.pow(1 + a, 1/3) + Math.pow(1 - a, 1/3));
            const Z2 = Math.sqrt(3*a*a + Z1*Z1);
            return rs * (3 + Z2 - Math.sqrt((3 - Z1) * (3 + Z1 + 2*Z2)));
        }
    }

    /**
     * Calculate escape velocity at distance r
     */
    escapeVelocity(mass_kg, distance_m) {
        return Math.sqrt((2 * this.constants.G * mass_kg) / distance_m);
    }

    /**
     * Calculate orbital velocity at distance r
     */
    orbitalVelocity(mass_kg, distance_m) {
        return Math.sqrt((this.constants.G * mass_kg) / distance_m);
    }

    /**
     * Calculate tidal acceleration (stretching effect)
     */
    tidalAcceleration(mass_kg, distance_m, object_height = 2) {
        return (2 * this.constants.G * mass_kg * object_height) / (distance_m ** 3);
    }

    /**
     * Calculate gravitational redshift
     */
    gravitationalRedshift(mass_kg, distance_m) {
        const rs = this.schwarzschildRadius(mass_kg);
        return 1 / Math.sqrt(1 - rs / distance_m) - 1;
    }

    /**
     * Calculate time dilation factor
     */
    timeDilation(mass_kg, distance_m) {
        const rs = this.schwarzschildRadius(mass_kg);
        return 1 / Math.sqrt(1 - rs / distance_m);
    }

    /**
     * Calculate luminosity from accretion
     */
    accretionLuminosity(mass_kg, accretionRate_kg_s, efficiency = 0.1) {
        return efficiency * accretionRate_kg_s * this.constants.c ** 2;
    }

    /**
     * Calculate jet power (for spinning black holes)
     */
    jetPower(mass_kg, spin, magneticField_T, accretionRate_kg_s) {
        const rs = this.schwarzschildRadius(mass_kg);
        const area = 4 * Math.PI * rs ** 2;
        return 0.1 * spin ** 2 * magneticField_T ** 2 * area * this.constants.c;
    }

    /**
     * Calculate comprehensive black hole properties
     */
    calculateComprehensiveProperties(blackHoleData) {
        try {
            let mass_kg;
            let name = blackHoleData.name || 'Unknown Black Hole';
            
            if (typeof blackHoleData === 'string') {
                // Look up famous black hole
                const lookup = blackHoleData.toLowerCase().replace(/\s+/g, '_');
                if (this.famousBlackHoles[lookup]) {
                    const bh = this.famousBlackHoles[lookup];
                    mass_kg = this.convertMassToKg(bh.mass, bh.unit);
                    name = bh.name;
                } else {
                    throw new Error(`Unknown black hole: ${blackHoleData}`);
                }
            } else {
                mass_kg = this.convertMassToKg(blackHoleData.mass, blackHoleData.unit || 'solar_masses');
                name = blackHoleData.name || name;
            }

            const rs = this.schwarzschildRadius(mass_kg);
            const temp = this.hawkingTemperature(mass_kg);
            const lifetime = this.hawkingLifetime(mass_kg);
            const gravity = this.surfaceGravity(mass_kg);
            const photonSphere = this.photonSphereRadius(mass_kg);
            const isco = this.iscoRadius(mass_kg);

            // Classification
            const mass_solar = mass_kg / this.constants.M_sun;
            let type;
            if (mass_solar < 100) type = 'stellar';
            else if (mass_solar < 1e5) type = 'intermediate';
            else if (mass_solar < 1e10) type = 'supermassive';
            else type = 'ultramassive';

            return {
                name,
                type,
                mass: {
                    kg: mass_kg,
                    solar_masses: mass_solar,
                    earth_masses: mass_kg / 5.972e24
                },
                geometry: {
                    schwarzschild_radius: {
                        meters: rs,
                        km: rs * 1e-3,
                        solar_radii: rs / this.constants.R_sun,
                        au: rs / this.constants.au
                    },
                    photon_sphere_radius: {
                        meters: photonSphere,
                        km: photonSphere * 1e-3,
                        schwarzschild_radii: 1.5
                    },
                    isco_radius: {
                        meters: isco,
                        km: isco * 1e-3,
                        schwarzschild_radii: 3
                    },
                    surface_area: {
                        m2: 4 * Math.PI * rs ** 2,
                        earth_areas: (4 * Math.PI * rs ** 2) / (4 * Math.PI * (6.371e6) ** 2)
                    }
                },
                thermodynamics: {
                    hawking_temperature: {
                        kelvin: temp,
                        celsius: temp - 273.15,
                        nano_kelvin: temp * 1e9
                    },
                    lifetime: {
                        seconds: lifetime,
                        years: lifetime / this.constants.year,
                        universe_ages: lifetime / (13.8e9 * this.constants.year)
                    },
                    entropy: {
                        joules_per_kelvin: (this.constants.k_B * Math.PI * rs ** 2) / this.constants.hbar,
                        bits: (Math.PI * rs ** 2) / (4 * Math.log(2) * (this.constants.hbar / this.constants.k_B))
                    }
                },
                dynamics: {
                    surface_gravity: {
                        m_s2: gravity,
                        earth_g: gravity / 9.81
                    },
                    escape_velocity_at_photon_sphere: {
                        m_s: this.escapeVelocity(mass_kg, photonSphere),
                        c: this.escapeVelocity(mass_kg, photonSphere) / this.constants.c
                    },
                    orbital_velocity_at_isco: {
                        m_s: this.orbitalVelocity(mass_kg, isco),
                        c: this.orbitalVelocity(mass_kg, isco) / this.constants.c
                    }
                },
                relativistic_effects: {
                    time_dilation_at_photon_sphere: this.timeDilation(mass_kg, photonSphere),
                    gravitational_redshift_at_photon_sphere: this.gravitationalRedshift(mass_kg, photonSphere),
                    tidal_acceleration_at_event_horizon: this.tidalAcceleration(mass_kg, rs)
                },
                comparison: {
                    vs_sagittarius_a_star: {
                        mass_ratio: mass_solar / 4.154e6,
                        radius_ratio: rs / this.schwarzschildRadius(4.154e6 * this.constants.M_sun)
                    },
                    vs_earth: {
                        mass_ratio: mass_kg / 5.972e24,
                        would_fit_earth_orbits: rs < 1.5e11 // Earth's orbital radius
                    }
                },
                calculatedAt: new Date().toISOString()
            };
        } catch (error) {
            throw new Error(`Physics calculation failed: ${error.message}`);
        }
    }

    /**
     * Generate visualization data for 3D rendering
     */
    generateVisualizationData(physicsData) {
        const rs = physicsData.geometry.schwarzschild_radius.meters;
        const photonSphere = physicsData.geometry.photon_sphere_radius.meters;
        const isco = physicsData.geometry.isco_radius.meters;

        return {
            eventHorizon: {
                radius: rs,
                color: '#000000',
                opacity: 1.0,
                glow: {
                    color: '#ff6b35',
                    intensity: 0.5,
                    falloff: 2.0
                }
            },
            photonSphere: {
                radius: photonSphere,
                color: '#ffff00',
                opacity: 0.2,
                wireframe: true
            },
            isco: {
                radius: isco,
                color: '#00ffff',
                opacity: 0.1,
                wireframe: true
            },
            accretionDisk: {
                innerRadius: isco,
                outerRadius: isco * 10,
                thickness: isco * 0.1,
                temperature: {
                    inner: 1e7, // Kelvin
                    outer: 1e5
                },
                rotation: {
                    velocity: this.orbitalVelocity(physicsData.mass.kg, isco),
                    direction: 'counterclockwise'
                }
            },
            jets: {
                enabled: physicsData.mass.solar_masses > 1000,
                length: rs * 1000,
                width: rs * 10,
                velocity: 0.99 * this.constants.c
            },
            gravitationalLensing: {
                enabled: true,
                criticalRadius: photonSphere,
                deflectionStrength: physicsData.mass.kg * this.constants.G / (this.constants.c ** 2)
            },
            particleEffects: {
                hawkingRadiation: {
                    enabled: physicsData.mass.solar_masses < 1000,
                    particleCount: Math.max(10, Math.min(1000, 1000 / physicsData.mass.solar_masses)),
                    temperature: physicsData.thermodynamics.hawking_temperature.kelvin
                },
                accretionParticles: {
                    count: 5000,
                    velocityRange: [0.1, 0.9],
                    temperatureRange: [1e5, 1e7]
                }
            },
            scale: {
                visualRadius: Math.max(rs, 1000), // Minimum visual size
                cameraDistance: Math.max(rs * 20, 50000),
                units: 'meters'
            }
        };
    }

    /**
     * Generate comparison data between multiple black holes
     */
    async generateAdvancedComparison(blackHoles, metrics) {
        try {
            const comparisons = [];
            
            for (let bh of blackHoles) {
                const physics = this.calculateComprehensiveProperties(bh);
                comparisons.push({
                    name: physics.name,
                    data: physics,
                    normalizedMetrics: {}
                });
            }

            // Find min/max for normalization
            const ranges = {};
            metrics.forEach(metric => {
                const values = comparisons.map(c => this.getNestedValue(c.data, metric));
                ranges[metric] = {
                    min: Math.min(...values),
                    max: Math.max(...values),
                    values
                };
            });

            // Normalize values
            comparisons.forEach((comp, i) => {
                metrics.forEach(metric => {
                    const value = this.getNestedValue(comp.data, metric);
                    const range = ranges[metric];
                    comp.normalizedMetrics[metric] = {
                        raw: value,
                        normalized: (value - range.min) / (range.max - range.min),
                        percentile: this.calculatePercentile(value, range.values)
                    };
                });
            });

            return {
                blackHoles: comparisons,
                metrics,
                ranges,
                insights: this.generateComparisonInsights(comparisons, metrics),
                chartData: this.generateComparisonChartData(comparisons, metrics)
            };
        } catch (error) {
            throw new Error(`Comparison generation failed: ${error.message}`);
        }
    }

    /**
     * Helper function to get nested object values
     */
    getNestedValue(obj, path) {
        return path.split('.').reduce((current, key) => {
            if (current && current[key] !== undefined) {
                return current[key];
            }
            return 0;
        }, obj);
    }

    /**
     * Calculate percentile ranking
     */
    calculatePercentile(value, values) {
        const sorted = [...values].sort((a, b) => a - b);
        const index = sorted.indexOf(value);
        return (index / (sorted.length - 1)) * 100;
    }

    /**
     * Generate insights from comparison
     */
    generateComparisonInsights(comparisons, metrics) {
        const insights = [];
        
        // Find extremes
        metrics.forEach(metric => {
            const values = comparisons.map(c => ({
                name: c.name,
                value: c.normalizedMetrics[metric].raw
            }));
            
            const max = values.reduce((prev, current) => 
                prev.value > current.value ? prev : current
            );
            const min = values.reduce((prev, current) => 
                prev.value < current.value ? prev : current
            );
            
            insights.push({
                type: 'extreme',
                metric,
                largest: max,
                smallest: min,
                ratio: max.value / min.value
            });
        });

        return insights;
    }

    /**
     * Generate chart data for visualization
     */
    generateComparisonChartData(comparisons, metrics) {
        return {
            labels: comparisons.map(c => c.name),
            datasets: metrics.map(metric => ({
                label: metric.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
                data: comparisons.map(c => c.normalizedMetrics[metric].raw),
                normalized: comparisons.map(c => c.normalizedMetrics[metric].normalized)
            }))
        };
    }

    /**
     * Get educational topics
     */
    getEducationalTopics() {
        return [
            {
                id: 'event_horizon',
                title: 'Event Horizon',
                description: 'The boundary around a black hole beyond which nothing can escape',
                difficulty: 'beginner'
            },
            {
                id: 'hawking_radiation',
                title: 'Hawking Radiation',
                description: 'The theoretical radiation emitted by black holes due to quantum effects',
                difficulty: 'intermediate'
            },
            {
                id: 'gravitational_lensing',
                title: 'Gravitational Lensing',
                description: 'How black holes bend light and distort space-time',
                difficulty: 'intermediate'
            },
            {
                id: 'accretion_disk',
                title: 'Accretion Disk',
                description: 'The rotating disk of matter spiraling into a black hole',
                difficulty: 'beginner'
            },
            {
                id: 'kerr_geometry',
                title: 'Kerr Black Holes',
                description: 'Rotating black holes and their unique properties',
                difficulty: 'advanced'
            },
            {
                id: 'information_paradox',
                title: 'Information Paradox',
                description: 'The fundamental question of what happens to information in black holes',
                difficulty: 'advanced'
            }
        ];
    }

    /**
     * Calculate gravitational lensing effects
     */
    calculateGravitationalLensing(blackHoleMass, observerPosition, sourcePosition) {
        const mass_kg = this.convertMassToKg(blackHoleMass.mass, blackHoleMass.unit || 'solar_masses');
        const rs = this.schwarzschildRadius(mass_kg);
        
        // Einstein ring radius
        const einsteinRadius = Math.sqrt((4 * this.constants.G * mass_kg * sourcePosition.distance) / 
                                        (this.constants.c ** 2 * observerPosition.distance));
        
        // Deflection angle (simplified)
        const deflectionAngle = (4 * this.constants.G * mass_kg) / 
                               (this.constants.c ** 2 * observerPosition.distance);
        
        return {
            einsteinRadius: {
                meters: einsteinRadius,
                arcseconds: (einsteinRadius / observerPosition.distance) * (180 * 3600 / Math.PI)
            },
            deflectionAngle: {
                radians: deflectionAngle,
                arcseconds: deflectionAngle * (180 * 3600 / Math.PI)
            },
            magnification: Math.abs(1 / (1 - (einsteinRadius / sourcePosition.distance) ** 2)),
            criticalCurves: this.generateCriticalCurves(mass_kg, observerPosition.distance),
            causticLines: this.generateCausticLines(mass_kg, observerPosition.distance)
        };
    }

    /**
     * Generate critical curves for lensing
     */
    generateCriticalCurves(mass_kg, distance) {
        const rs = this.schwarzschildRadius(mass_kg);
        const points = [];
        
        for (let theta = 0; theta < 2 * Math.PI; theta += 0.1) {
            const r = Math.sqrt((4 * this.constants.G * mass_kg * distance) / this.constants.c ** 2);
            points.push({
                x: r * Math.cos(theta),
                y: r * Math.sin(theta),
                z: 0
            });
        }
        
        return points;
    }

    /**
     * Generate caustic lines for lensing
     */
    generateCausticLines(mass_kg, distance) {
        // Simplified caustic calculation
        const points = [];
        const numPoints = 100;
        
        for (let i = 0; i < numPoints; i++) {
            const t = (i / numPoints) * 2 * Math.PI;
            const r = distance * 0.1; // Simplified
            points.push({
                x: r * Math.cos(t),
                y: r * Math.sin(t),
                z: 0
            });
        }
        
        return points;
    }
}

module.exports = BlackHolePhysics;