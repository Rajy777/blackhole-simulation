# 🌌 Cosmic Black Hole Simulator

**AI-Powered 3D Universe Explorer**

A scientifically accurate, visually stunning black hole simulation with AI-powered explanations and real-time 3D visualization.

![Black Hole Simulator Preview](https://img.shields.io/badge/Status-Complete-green)
![Backend](https://img.shields.io/badge/Backend-Flask-blue)
![Frontend](https://img.shields.io/badge/Frontend-React%20%2B%20Three.js-blue)
![Physics](https://img.shields.io/badge/Physics-Scientifically%20Accurate-green)
![AI](https://img.shields.io/badge/AI-OpenRouter%20Integrated-purple)

## ✨ Features

### 🔬 Scientific Accuracy
- **Real Physics**: Schwarzschild radius, Hawking temperature, evaporation time
- **Astronomical Data**: Integration with SIMBAD and NASA ADS databases
- **Known Black Holes**: Sagittarius A*, M87*, TON 618, Cygnus X-1, and more
- **Mass Range**: From stellar mass (3 M☉) to ultramassive (100B+ M☉)

### 🎨 3D Visualization
- **Interactive 3D Scene**: Powered by React Three Fiber
- **Event Horizon**: Realistic black sphere with gravitational effects
- **Accretion Disk**: Temperature-based coloring and rotation
- **Photon Sphere**: Wireframe visualization of light orbit
- **Cosmic Background**: Animated starfield with parallax
- **Real-time Controls**: Mouse orbit, zoom, and rotation

### 🤖 AI Integration
- **Natural Language Queries**: "Simulate Sagittarius A*" or "black hole with 10 solar masses"
- **AI Explanations**: Educational descriptions powered by OpenRouter AI
- **Voice Commands**: Speech recognition for hands-free interaction
- **Text-to-Speech**: AI explanations read aloud
- **Smart Comparisons**: AI-powered analysis of multiple black holes

### 📊 Data Visualization
- **Interactive Graphs**: Mass vs radius, temperature, lifetime
- **Real-time Updates**: Graphs adapt to current simulation
- **Scientific Plots**: Logarithmic scales for wide ranges
- **Reference Points**: Known black holes highlighted

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- Git

### Backend Setup

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run Flask server
python app.py
```

Backend will start on `http://localhost:5000`

### Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

Frontend will start on `http://localhost:3000`

### Optional: AI Features

For AI-powered explanations, set up OpenRouter API:

```bash
# Set environment variable
export OPENROUTER_API_KEY="your_api_key_here"
```

Get a free API key at [OpenRouter.ai](https://openrouter.ai)

## 🎮 Usage

### Basic Queries
- **Famous Black Holes**: "Sagittarius A*", "M87*", "TON 618"
- **Mass-based**: "black hole with 10 solar masses"
- **Scientific Notation**: "1e6 solar masses"
- **Gravitational Waves**: "GW150914", "GW190521"

### Voice Commands
1. Click the 🎤 microphone button
2. Speak your query clearly
3. Watch the simulation update automatically

### 3D Interaction
- **Rotate**: Click and drag
- **Zoom**: Mouse wheel or pinch
- **Reset**: Double-click

## 🏗️ Architecture

### Backend (Python/Flask)
```
backend/
├── app.py              # Main Flask application
├── physics.py          # Black hole physics calculations
├── simulate.py         # Query processing and coordination
├── ai_helper.py        # AI integration and TTS
├── plotter.py          # Graph generation
└── requirements.txt    # Python dependencies
```

### Frontend (React/TypeScript)
```
frontend/
├── src/
│   ├── components/
│   │   ├── BlackHole3D.tsx     # 3D visualization
│   │   ├── InputPanel.tsx      # Query interface
│   │   ├── InfoPanel.tsx       # Data display
│   │   ├── GraphPanel.tsx      # Physics graphs
│   │   ├── VoiceControls.tsx   # Speech recognition
│   │   └── LoadingSpinner.tsx  # Loading animation
│   ├── App.tsx         # Main application
│   └── index.css       # Cosmic styling
└── package.json        # Node dependencies
```

## 🔬 Physics Implementation

### Core Formulas
- **Schwarzschild Radius**: `r_s = 2GM/c²`
- **Hawking Temperature**: `T_H = ℏc³/(8πGMk_B)`
- **Evaporation Time**: `t = (5120πG²M³)/(ℏc⁴)`
- **Surface Gravity**: `κ = c⁴/(4GM)`
- **Photon Sphere**: `r_ph = 3GM/c²`
- **ISCO**: `r_ISCO = 6GM/c²`

---

**Built with ❤️ for science education and cosmic exploration** 🌌
