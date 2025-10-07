/**
 * 📊 Advanced Graph Service
 * Generate physics visualizations and interactive charts
 */

const fs = require('fs');
const path = require('path');
const { ChartJSNodeCanvas } = require('chartjs-node-canvas');

class GraphService {
    constructor() {
        this.graphsDir = path.join(__dirname, '..', 'graphs');
        this.chartJSNodeCanvas = new ChartJSNodeCanvas({
            width: 800,
            height: 600,
            backgroundColour: 'rgba(0, 0, 0, 0.9)',
            chartCallback: (ChartJS) => {
                ChartJS.defaults.color = '#ffffff';
                ChartJS.defaults.borderColor = 'rgba(255, 255, 255, 0.1)';
            }
        });
        
        // Ensure graphs directory exists
        if (!fs.existsSync(this.graphsDir)) {
            fs.mkdirSync(this.graphsDir, { recursive: true });
        }
    }

    /**
     * Generate advanced graph
     */
    async generateAdvancedGraph(type, data, options = {}) {
        try {
            const graphFunction = this.getGraphFunction(type);
            if (!graphFunction) {
                throw new Error(`Unknown graph type: ${type}`);
            }

            const chartConfig = await graphFunction(data, options);
            const imageBuffer = await this.chartJSNodeCanvas.renderToBuffer(chartConfig);
            
            const filename = `graph_${type}_${Date.now()}.png`;
            const filePath = path.join(this.graphsDir, filename);
            
            fs.writeFileSync(filePath, imageBuffer);
            
            return {
                type,
                imageUrl: `/graphs/${filename}`,
                filename,
                config: chartConfig,
                generatedAt: new Date().toISOString()
            };
        } catch (error) {
            throw new Error(`Graph generation failed: ${error.message}`);
        }
    }

    /**
     * Get graph function by type
     */
    getGraphFunction(type) {
        const functions = {
            'mass_vs_radius': this.generateMassVsRadius.bind(this),
            'hawking_temperature': this.generateHawkingTemperature.bind(this),
            'lifetime_analysis': this.generateLifetimeAnalysis.bind(this),
            'comparison_chart': this.generateComparisonChart.bind(this),
            'particle_trajectory': this.generateParticleTrajectory.bind(this),
            'energy_evolution': this.generateEnergyEvolution.bind(this),
            'phase_diagram': this.generatePhaseDiagram.bind(this),
            'spectral_analysis': this.generateSpectralAnalysis.bind(this)
        };
        
        return functions[type];
    }

    /**
     * Generate mass vs radius relationship
     */
    async generateMassVsRadius(data, options) {
        const masses = [];
        const radii = [];
        
        // Generate data points
        for (let i = 1; i <= 100; i++) {
            const mass = Math.pow(10, i/10); // Logarithmic scale
            masses.push(mass);
            radii.push(this.calculateSchwarzschildRadius(mass));
        }

        return {
            type: 'line',
            data: {
                labels: masses.map(m => m.toExponential(1)),
                datasets: [{
                    label: 'Schwarzschild Radius',
                    data: radii,
                    borderColor: '#ff6b35',
                    backgroundColor: 'rgba(255, 107, 53, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                scales: {
                    x: {
                        type: 'logarithmic',
                        title: {
                            display: true,
                            text: 'Mass (Solar Masses)'
                        },
                        ticks: { color: '#ffffff' },
                        grid: { color: 'rgba(255, 255, 255, 0.1)' }
                    },
                    y: {
                        type: 'logarithmic',
                        title: {
                            display: true,
                            text: 'Radius (km)'
                        },
                        ticks: { color: '#ffffff' },
                        grid: { color: 'rgba(255, 255, 255, 0.1)' }
                    }
                },
                plugins: {
                    title: {
                        display: true,
                        text: 'Black Hole Mass vs Schwarzschild Radius',
                        color: '#ffffff',
                        font: { size: 16 }
                    },
                    legend: {
                        labels: { color: '#ffffff' }
                    }
                }
            }
        };
    }

    /**
     * Generate Hawking temperature graph
     */
    async generateHawkingTemperature(data, options) {
        const masses = [];
        const temperatures = [];
        
        for (let i = 1; i <= 100; i++) {
            const mass = Math.pow(10, i/10);
            masses.push(mass);
            temperatures.push(this.calculateHawkingTemperature(mass));
        }

        return {
            type: 'line',
            data: {
                labels: masses.map(m => m.toExponential(1)),
                datasets: [{
                    label: 'Hawking Temperature (K)',
                    data: temperatures,
                    borderColor: '#00ffff',
                    backgroundColor: 'rgba(0, 255, 255, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                scales: {
                    x: {
                        type: 'logarithmic',
                        title: {
                            display: true,
                            text: 'Mass (Solar Masses)'
                        },
                        ticks: { color: '#ffffff' },
                        grid: { color: 'rgba(255, 255, 255, 0.1)' }
                    },
                    y: {
                        type: 'logarithmic',
                        title: {
                            display: true,
                            text: 'Temperature (K)'
                        },
                        ticks: { color: '#ffffff' },
                        grid: { color: 'rgba(255, 255, 255, 0.1)' }
                    }
                },
                plugins: {
                    title: {
                        display: true,
                        text: 'Black Hole Hawking Temperature',
                        color: '#ffffff',
                        font: { size: 16 }
                    },
                    legend: {
                        labels: { color: '#ffffff' }
                    }
                }
            }
        };
    }

    /**
     * Generate lifetime analysis
     */
    async generateLifetimeAnalysis(data, options) {
        const masses = [];
        const lifetimes = [];
        
        for (let i = 1; i <= 50; i++) {
            const mass = Math.pow(10, i/10);
            masses.push(mass);
            lifetimes.push(this.calculateLifetime(mass));
        }

        return {
            type: 'line',
            data: {
                labels: masses.map(m => m.toExponential(1)),
                datasets: [{
                    label: 'Evaporation Time (years)',
                    data: lifetimes,
                    borderColor: '#ffff00',
                    backgroundColor: 'rgba(255, 255, 0, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                scales: {
                    x: {
                        type: 'logarithmic',
                        title: {
                            display: true,
                            text: 'Mass (Solar Masses)'
                        },
                        ticks: { color: '#ffffff' },
                        grid: { color: 'rgba(255, 255, 255, 0.1)' }
                    },
                    y: {
                        type: 'logarithmic',
                        title: {
                            display: true,
                            text: 'Lifetime (years)'
                        },
                        ticks: { color: '#ffffff' },
                        grid: { color: 'rgba(255, 255, 255, 0.1)' }
                    }
                },
                plugins: {
                    title: {
                        display: true,
                        text: 'Black Hole Evaporation Timescales',
                        color: '#ffffff',
                        font: { size: 16 }
                    },
                    legend: {
                        labels: { color: '#ffffff' }
                    }
                }
            }
        };
    }

    /**
     * Generate comparison chart
     */
    async generateComparisonChart(data, options) {
        const { blackHoles, metric } = data;
        
        return {
            type: 'bar',
            data: {
                labels: blackHoles.map(bh => bh.name),
                datasets: [{
                    label: metric.replace(/_/g, ' ').toUpperCase(),
                    data: blackHoles.map(bh => bh[metric]),
                    backgroundColor: [
                        'rgba(255, 107, 53, 0.8)',
                        'rgba(0, 255, 255, 0.8)',
                        'rgba(255, 255, 0, 0.8)',
                        'rgba(255, 0, 255, 0.8)',
                        'rgba(0, 255, 0, 0.8)'
                    ],
                    borderColor: [
                        '#ff6b35',
                        '#00ffff',
                        '#ffff00',
                        '#ff00ff',
                        '#00ff00'
                    ],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        type: options.logScale ? 'logarithmic' : 'linear',
                        beginAtZero: true,
                        ticks: { color: '#ffffff' },
                        grid: { color: 'rgba(255, 255, 255, 0.1)' }
                    },
                    x: {
                        ticks: { color: '#ffffff' },
                        grid: { color: 'rgba(255, 255, 255, 0.1)' }
                    }
                },
                plugins: {
                    title: {
                        display: true,
                        text: `Black Hole ${metric.replace(/_/g, ' ')} Comparison`,
                        color: '#ffffff',
                        font: { size: 16 }
                    },
                    legend: {
                        labels: { color: '#ffffff' }
                    }
                }
            }
        };
    }

    /**
     * Generate particle trajectory
     */
    async generateParticleTrajectory(data, options) {
        const trajectory = data.trajectory || [];
        
        return {
            type: 'line',
            data: {
                datasets: [{
                    label: 'Particle Trajectory',
                    data: trajectory.map(point => ({
                        x: point.position.x,
                        y: point.position.y
                    })),
                    borderColor: '#ff6b35',
                    backgroundColor: 'rgba(255, 107, 53, 0.1)',
                    fill: false,
                    tension: 0.1,
                    pointRadius: 1
                }]
            },
            options: {
                responsive: true,
                scales: {
                    x: {
                        type: 'linear',
                        title: {
                            display: true,
                            text: 'X Position (km)'
                        },
                        ticks: { color: '#ffffff' },
                        grid: { color: 'rgba(255, 255, 255, 0.1)' }
                    },
                    y: {
                        type: 'linear',
                        title: {
                            display: true,
                            text: 'Y Position (km)'
                        },
                        ticks: { color: '#ffffff' },
                        grid: { color: 'rgba(255, 255, 255, 0.1)' }
                    }
                },
                plugins: {
                    title: {
                        display: true,
                        text: 'Particle Trajectory Around Black Hole',
                        color: '#ffffff',
                        font: { size: 16 }
                    },
                    legend: {
                        labels: { color: '#ffffff' }
                    }
                }
            }
        };
    }

    /**
     * Calculate physics values for graphing
     */
    calculateSchwarzschildRadius(massInSolarMasses) {
        const G = 6.67430e-11;
        const c = 299792458;
        const M_sun = 1.98847e30;
        const mass_kg = massInSolarMasses * M_sun;
        const radius_m = (2 * G * mass_kg) / (c * c);
        return radius_m / 1000; // Convert to km
    }

    calculateHawkingTemperature(massInSolarMasses) {
        const hbar = 1.054571817e-34;
        const c = 299792458;
        const k_B = 1.380649e-23;
        const G = 6.67430e-11;
        const M_sun = 1.98847e30;
        const mass_kg = massInSolarMasses * M_sun;
        return (hbar * c * c * c) / (8 * Math.PI * k_B * G * mass_kg);
    }

    calculateLifetime(massInSolarMasses) {
        const coeff = 5120 * Math.PI * Math.pow(6.67430e-11, 2);
        const denom = 1.054571817e-34 * Math.pow(299792458, 4);
        const M_sun = 1.98847e30;
        const mass_kg = massInSolarMasses * M_sun;
        const lifetime_seconds = (coeff / denom) * Math.pow(mass_kg, 3);
        return lifetime_seconds / (365.25 * 24 * 3600); // Convert to years
    }

    /**
     * Get available graph templates
     */
    getAvailableTemplates() {
        return [
            {
                id: 'mass_vs_radius',
                name: 'Mass vs Radius',
                description: 'Relationship between black hole mass and Schwarzschild radius',
                category: 'physics'
            },
            {
                id: 'hawking_temperature',
                name: 'Hawking Temperature',
                description: 'Temperature vs mass relationship for Hawking radiation',
                category: 'thermodynamics'
            },
            {
                id: 'lifetime_analysis',
                name: 'Evaporation Timeline',
                description: 'Time required for black hole evaporation via Hawking radiation',
                category: 'evolution'
            },
            {
                id: 'comparison_chart',
                name: 'Comparison Chart',
                description: 'Compare multiple black holes across various metrics',
                category: 'comparison'
            },
            {
                id: 'particle_trajectory',
                name: 'Particle Trajectory',
                description: 'Path of particles in black hole gravitational field',
                category: 'dynamics'
            }
        ];
    }

    /**
     * Clean up old graph files
     */
    cleanupGraphFiles(maxAge = 3600000) { // 1 hour default
        try {
            const files = fs.readdirSync(this.graphsDir);
            const now = Date.now();
            
            files.forEach(file => {
                const filePath = path.join(this.graphsDir, file);
                const stats = fs.statSync(filePath);
                
                if (now - stats.mtime.getTime() > maxAge) {
                    fs.unlinkSync(filePath);
                }
            });
        } catch (error) {
            console.error('Graph cleanup failed:', error);
        }
    }
}

module.exports = GraphService;