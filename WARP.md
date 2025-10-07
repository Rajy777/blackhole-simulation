# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

**Cosmic Black Hole Simulator** - A complete, production-ready AI-powered 3D black hole simulation with scientifically accurate physics, real-time visualization, and educational AI features.

### Key Technologies
- **Backend**: Flask (Python) with scientific computing
- **Frontend**: React + TypeScript + Three.js
- **AI**: OpenRouter integration with voice features
- **Physics**: Real astrophysics calculations
- **Visualization**: 3D cosmic scenes with realistic effects

## Common Development Commands

### Backend Development (Flask)
```bash
cd backend

# Setup virtual environment
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # macOS/Linux

# Install dependencies
pip install -r requirements.txt

# Run development server
python app.py

# Run physics tests
python physics.py
python simulate.py
python ai_helper.py
python plotter.py

# Production server
gunicorn app:app
```

### Frontend Development (React)
```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start

# Run tests
npm test

# Build for production
npm run build

# Lint and fix
npm run lint
```

### Full Application Development
```bash
# Start backend (Terminal 1)
cd backend && python app.py

# Start frontend (Terminal 2)
cd frontend && npm start

# Access application at http://localhost:3000
```

## Code Architecture

### Backend Architecture
- **`app.py`**: Main Flask server with REST API endpoints
- **`physics.py`**: Core black hole physics calculations (Schwarzschild, Hawking, etc.)
- **`simulate.py`**: Query processing and astronomical data integration
- **`ai_helper.py`**: AI explanations and text-to-speech features
- **`plotter.py`**: Scientific graph generation with matplotlib

### Frontend Architecture
- **`App.tsx`**: Main React application with state management
- **`components/BlackHole3D.tsx`**: Three.js 3D visualization engine
- **`components/InputPanel.tsx`**: Query interface with voice recognition
- **`components/InfoPanel.tsx`**: Physics data display with TTS
- **`components/GraphPanel.tsx`**: Interactive scientific graphs
- **`components/VoiceControls.tsx`**: Speech recognition integration

### Physics Engine (Scientifically Accurate)
The `physics.py` module implements real black hole physics:
- Schwarzschild radius calculation
- Hawking temperature and radiation
- Evaporation times
- Photon sphere and ISCO radii
- Surface gravity and tidal forces
- Time dilation effects

### 3D Visualization Engine
The `BlackHole3D.tsx` component creates realistic black hole visualization:
- Event horizon with gravitational effects
- Temperature-based accretion disk colors
- Rotating particle systems
- Photon sphere wireframes
- Animated cosmic starfield background
- Interactive camera controls

### AI Integration
- **OpenRouter API**: Powers natural language explanations
- **Speech Recognition**: Browser-based voice commands
- **Text-to-Speech**: AI explanations read aloud
- **SIMBAD/ADS Integration**: Real astronomical database queries
- **Smart Query Processing**: Handles "Sagittarius A*" to "10 solar masses"

## Data Flow

1. **User Input**: Voice or text query ("Simulate M87*")
2. **Query Processing**: Extract black hole name or mass
3. **Data Lookup**: Check local database or query SIMBAD
4. **Physics Calculation**: Compute all black hole properties
5. **AI Generation**: Create educational explanations
6. **3D Rendering**: Update Three.js visualization
7. **Graph Updates**: Generate scientific plots
8. **TTS Output**: Optional voice narration

## Testing and Development

### Backend Testing
```bash
cd backend
pytest  # Run all tests
python physics.py  # Test physics calculations
python simulate.py  # Test simulation queries
```

### Frontend Testing
```bash
cd frontend
npm test  # Run React tests
npm run test:coverage  # Coverage report
```

### Physics Validation
The physics engine is validated against known black holes:
- Sagittarius A*: 4.1M solar masses, 12M km radius
- M87*: 6.5B solar masses, 19B km radius
- TON 618: 66B solar masses, 195B km radius

## Environment Configuration

### Required Environment Variables
```bash
# Optional: For AI features
OPENROUTER_API_KEY=your_api_key_here

# Development
FLASK_ENV=development
REACT_APP_API_URL=http://localhost:5000
```

### Dependencies
- **Backend**: Flask, NumPy, Matplotlib, Astroquery, Requests
- **Frontend**: React, Three.js, Framer Motion, Axios, Tailwind CSS
- **AI**: OpenRouter API (optional), browser speech APIs

## Production Deployment

### Backend Deployment
```bash
cd backend
pip install gunicorn
gunicorn -w 4 app:app
```

### Frontend Deployment
```bash
cd frontend
npm run build
# Deploy build/ directory to static hosting
```

## Scientific Accuracy Notes

- All physics calculations use real constants (G, c, ℏ, kB)
- Schwarzschild metric for non-rotating black holes
- Hawking radiation formulas from Hawking (1974)
- Astronomical data from SIMBAD database
- Mass ranges: 3 M☉ to 100B+ M☉
- Temperature ranges: nanokelvin to microkelvin

## Troubleshooting

### Common Issues
1. **Backend not starting**: Check Python version (3.8+) and virtual environment
2. **Frontend crashes**: Ensure Node.js 16+ and clean npm install
3. **3D visualization issues**: Check WebGL support in browser
4. **Voice not working**: Ensure HTTPS or localhost, microphone permissions
5. **Graphs not loading**: Check Flask server running on port 5000

### Performance Optimization
- Three.js LOD for large-scale visualizations
- Physics calculations cached for known objects
- Graphs generated on-demand with matplotlib
- Voice synthesis throttled to prevent abuse

This is a complete, scientifically accurate black hole simulator ready for educational use and further development.