import React from 'react';
import './App.css';
import Dashboard from './components/Dashboard';

export interface BlackHoleData {
  name: string;
  physics: {
    mass_solar: number;
    mass_kg: number;
    schwarzschild_radius_km: number;
    hawking_temperature_K: number;
    evaporation_time_years: number;
    classification: string;
    surface_gravity: number;
    photon_sphere_radius_km: number;
    isco_radius_km: number;
  };
  visualization_data: {
    event_horizon_radius: number;
    photon_sphere_radius: number;
    isco_radius: number;
    accretion_disk: {
      inner_radius: number;
      outer_radius: number;
      temperature: number;
    };
    glow_color: string;
    scale_factor: number;
    animation_speed: number;
    particle_count: number;
  };
  ai_explanation: string;
}

function App() {
  return <Dashboard />;
}

export default App;
