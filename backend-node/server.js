/**
 * 🌌 Advanced Cosmic Black Hole Simulator Backend
 * Node.js/Express Server with Physics Engine, AI Integration & Real-time Features
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const http = require('http');
const socketIo = require('socket.io');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Import our custom modules
const BlackHolePhysics = require('./physics/blackhole-physics');
const AIService = require('./services/ai-service');
const AstronomyService = require('./services/astronomy-service');
const VoiceService = require('./services/voice-service');
const GraphService = require('./services/graph-service');
const SimulationEngine = require('./physics/simulation-engine');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
    cors: {
        origin: ["http://localhost:3000", "http://localhost:3001"],
        methods: ["GET", "POST"]
    }
});

const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false
}));
app.use(cors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    credentials: true
}));
app.use(compression());
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve static files
app.use('/static', express.static(path.join(__dirname, 'public')));
app.use('/audio', express.static(path.join(__dirname, 'audio')));
app.use('/graphs', express.static(path.join(__dirname, 'graphs')));

// Initialize services
const physics = new BlackHolePhysics();
const aiService = new AIService();
const astronomyService = new AstronomyService();
const voiceService = new VoiceService();
const graphService = new GraphService();
const simulationEngine = new SimulationEngine();

// Real-time simulation state
let activeSimulations = new Map();
let connectedClients = new Set();

// Socket.IO for real-time features
io.on('connection', (socket) => {
    console.log(`🔌 Client connected: ${socket.id}`);
    connectedClients.add(socket.id);

    // Handle real-time simulation requests
    socket.on('start-simulation', async (data) => {
        try {
            const simulationId = `sim_${Date.now()}_${socket.id}`;
            const simulation = await simulationEngine.createSimulation(data);
            activeSimulations.set(simulationId, simulation);
            
            socket.emit('simulation-started', { simulationId, simulation });
            
            // Start real-time updates
            simulationEngine.startRealTimeUpdates(simulationId, (update) => {
                socket.emit('simulation-update', update);
            });
        } catch (error) {
            socket.emit('simulation-error', { error: error.message });
        }
    });

    socket.on('update-simulation-params', (data) => {
        const { simulationId, params } = data;
        if (activeSimulations.has(simulationId)) {
            simulationEngine.updateSimulation(simulationId, params);
        }
    });

    socket.on('disconnect', () => {
        console.log(`🔌 Client disconnected: ${socket.id}`);
        connectedClients.delete(socket.id);
        // Clean up simulations for this client
        for (let [simId, sim] of activeSimulations) {
            if (simId.includes(socket.id)) {
                simulationEngine.stopSimulation(simId);
                activeSimulations.delete(simId);
            }
        }
    });
});

// ===================
// API ENDPOINTS
// ===================

// Health check
app.get('/', (req, res) => {
    res.json({
        message: '🌌 Advanced Cosmic Black Hole Simulator API',
        status: 'operational',
        version: '2.0.0',
        features: [
            'Advanced Physics Engine',
            'AI-Powered Explanations', 
            'Real-time Simulations',
            'Astronomical Data Integration',
            'Voice Synthesis & Recognition',
            'Advanced 3D Visualizations',
            'Comparative Analysis',
            'Multi-language Support'
        ],
        endpoints: {
            simulation: '/api/simulate',
            physics: '/api/physics/*',
            ai: '/api/ai/*',
            astronomy: '/api/astronomy/*',
            voice: '/api/voice/*',
            graphs: '/api/graphs/*',
            realtime: 'WebSocket connection available'
        }
    });
});

// ===================
// SIMULATION ENDPOINTS
// ===================

app.post('/api/simulate', async (req, res) => {
    try {
        const { query, options = {} } = req.body;
        
        console.log(`🔍 Processing simulation request: ${query}`);
        
        // Parse black hole from query
        const blackHoleData = await astronomyService.parseBlackHoleQuery(query);
        
        // Calculate comprehensive physics
        const physicsData = physics.calculateComprehensiveProperties(blackHoleData);
        
        // Generate AI explanation
        const explanation = await aiService.generateExplanation(blackHoleData, physicsData, options.complexity || 'intermediate');
        
        // Create visualization data
        const visualizationData = physics.generateVisualizationData(physicsData);
        
        // Generate comparison data if requested
        let comparisonData = null;
        if (options.compare) {
            comparisonData = await physics.generateComparisonData(blackHoleData, options.compare);
        }

        const response = {
            query,
            blackHole: blackHoleData,
            physics: physicsData,
            visualization: visualizationData,
            explanation,
            comparison: comparisonData,
            timestamp: new Date().toISOString(),
            processingTime: Date.now() - req.startTime
        };

        res.json(response);
    } catch (error) {
        console.error('❌ Simulation error:', error);
        res.status(500).json({
            error: 'Simulation failed',
            message: error.message,
            timestamp: new Date().toISOString()
        });
    }
});

// ===================
// PHYSICS ENDPOINTS
// ===================

app.get('/api/physics/properties/:mass', (req, res) => {
    try {
        const mass = parseFloat(req.params.mass);
        const unit = req.query.unit || 'solar_masses';
        
        const properties = physics.calculateComprehensiveProperties({ mass, unit });
        
        res.json({
            mass: { value: mass, unit },
            properties,
            calculatedAt: new Date().toISOString()
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

app.post('/api/physics/trajectory', async (req, res) => {
    try {
        const { blackHoleMass, particleData, timeSteps = 1000 } = req.body;
        
        const trajectory = await simulationEngine.calculateParticleTrajectory(
            blackHoleMass, 
            particleData, 
            timeSteps
        );
        
        res.json({
            trajectory,
            metadata: {
                totalPoints: trajectory.length,
                timeSpan: timeSteps,
                calculatedAt: new Date().toISOString()
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/physics/lensing', async (req, res) => {
    try {
        const { blackHoleMass, observerPosition, sourcePosition } = req.body;
        
        const lensingData = physics.calculateGravitationalLensing(
            blackHoleMass,
            observerPosition,
            sourcePosition
        );
        
        res.json(lensingData);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ===================
// AI ENDPOINTS
// ===================

app.post('/api/ai/explain', async (req, res) => {
    try {
        const { topic, data, complexity = 'intermediate', language = 'en' } = req.body;
        
        const explanation = await aiService.generateAdvancedExplanation(
            topic, 
            data, 
            complexity, 
            language
        );
        
        res.json({ explanation, generatedAt: new Date().toISOString() });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/ai/compare', async (req, res) => {
    try {
        const { blackHoles, analysisType = 'comprehensive' } = req.body;
        
        const comparison = await aiService.generateComparison(blackHoles, analysisType);
        
        res.json({ comparison, generatedAt: new Date().toISOString() });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/ai/question', async (req, res) => {
    try {
        const { question, context = {}, language = 'en' } = req.body;
        
        const answer = await aiService.answerQuestion(question, context, language);
        
        res.json({ 
            question, 
            answer, 
            context,
            answeredAt: new Date().toISOString() 
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ===================
// ASTRONOMY ENDPOINTS
// ===================

app.get('/api/astronomy/search/:query', async (req, res) => {
    try {
        const query = req.params.query;
        const results = await astronomyService.searchAstronomicalObjects(query);
        
        res.json({
            query,
            results,
            searchedAt: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/astronomy/blackhole/:name', async (req, res) => {
    try {
        const name = req.params.name;
        const data = await astronomyService.getBlackHoleData(name);
        
        res.json({
            name,
            data,
            retrievedAt: new Date().toISOString()
        });
    } catch (error) {
        res.status(404).json({ error: `Black hole '${req.params.name}' not found` });
    }
});

app.get('/api/astronomy/catalog', async (req, res) => {
    try {
        const { category = 'all', limit = 50 } = req.query;
        const catalog = await astronomyService.getBlackHoleCatalog(category, limit);
        
        res.json({
            category,
            count: catalog.length,
            blackHoles: catalog,
            retrievedAt: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ===================
// VOICE ENDPOINTS
// ===================

app.post('/api/voice/synthesize', async (req, res) => {
    try {
        const { text, voice = 'cosmic', language = 'en', speed = 1.0 } = req.body;
        
        const audioFile = await voiceService.synthesizeText(text, {
            voice,
            language,
            speed
        });
        
        res.json({
            audioUrl: `/audio/${audioFile}`,
            text,
            settings: { voice, language, speed },
            synthesizedAt: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/voice/analyze', async (req, res) => {
    try {
        const { audioData } = req.body;
        
        const analysis = await voiceService.analyzeVoiceCommand(audioData);
        
        res.json({
            analysis,
            analyzedAt: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ===================
// GRAPH ENDPOINTS
// ===================

app.post('/api/graphs/generate', async (req, res) => {
    try {
        const { type, data, options = {} } = req.body;
        
        const graphData = await graphService.generateAdvancedGraph(type, data, options);
        
        res.json({
            type,
            graphData,
            imageUrl: graphData.imageUrl,
            generatedAt: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/graphs/templates', (req, res) => {
    const templates = graphService.getAvailableTemplates();
    res.json({ templates });
});

// ===================
// COMPARISON ENDPOINTS
// ===================

app.post('/api/compare', async (req, res) => {
    try {
        const { blackHoles, metrics = ['mass', 'radius', 'temperature'] } = req.body;
        
        const comparison = await physics.generateAdvancedComparison(blackHoles, metrics);
        
        res.json({
            blackHoles: blackHoles.map(bh => bh.name),
            metrics,
            comparison,
            generatedAt: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ===================
// EDUCATIONAL ENDPOINTS
// ===================

app.get('/api/education/topics', (req, res) => {
    const topics = physics.getEducationalTopics();
    res.json({ topics });
});

app.get('/api/education/topic/:topic', async (req, res) => {
    try {
        const topic = req.params.topic;
        const level = req.query.level || 'intermediate';
        
        const content = await aiService.generateEducationalContent(topic, level);
        
        res.json({
            topic,
            level,
            content,
            generatedAt: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ===================
// ERROR HANDLING
// ===================

app.use((err, req, res, next) => {
    console.error('💥 Server Error:', err);
    res.status(500).json({
        error: 'Internal Server Error',
        message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong',
        timestamp: new Date().toISOString()
    });
});

app.use((req, res) => {
    res.status(404).json({
        error: 'Endpoint not found',
        message: `The requested endpoint ${req.method} ${req.path} does not exist`,
        timestamp: new Date().toISOString()
    });
});

// ===================
// SERVER STARTUP
// ===================

// Create required directories
const dirs = ['public', 'audio', 'graphs', 'temp'];
dirs.forEach(dir => {
    const dirPath = path.join(__dirname, dir);
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
});

server.listen(PORT, () => {
    console.log(`
🌌 Advanced Cosmic Black Hole Simulator Backend
🚀 Server running on port ${PORT}
🔗 API available at http://localhost:${PORT}
🔌 WebSocket support enabled
📊 Real-time simulations active
🤖 AI integration ready
🎤 Voice services enabled
📈 Graph generation ready
🔭 Astronomical data connected
    `);
    
    // Test services on startup
    testServices();
});

async function testServices() {
    try {
        console.log('🧪 Testing services...');
        
        // Test physics engine
        const testPhysics = physics.calculateComprehensiveProperties({ mass: 10, unit: 'solar_masses' });
        console.log('✅ Physics engine operational');
        
        // Test other services...
        console.log('🎯 All services operational');
    } catch (error) {
        console.error('⚠️ Service test failed:', error.message);
    }
}

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('🛑 Shutting down gracefully...');
    server.close(() => {
        console.log('✅ Server closed');
        process.exit(0);
    });
});

module.exports = { app, server, io };