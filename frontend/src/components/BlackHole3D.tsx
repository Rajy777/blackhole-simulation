import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { BlackHoleData } from '../App';

interface BlackHole3DProps {
  data: BlackHoleData | null;
  className?: string;
}

// Event Horizon Component
function EventHorizon({ radius, glowColor }: { radius: number; glowColor: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
    }
  });

  return (
    <>
      <mesh ref={meshRef}>
        <sphereGeometry args={[radius * 0.8, 32, 32]} />
        <meshBasicMaterial color={0x000000} />
      </mesh>
      
      <mesh>
        <sphereGeometry args={[radius, 32, 32]} />
        <meshBasicMaterial 
          color={glowColor} 
          transparent 
          opacity={0.3}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </>
  );
}

// Accretion Disk Component
function AccretionDisk({ 
  innerRadius, 
  outerRadius, 
  temperature 
}: { 
  innerRadius: number; 
  outerRadius: number; 
  temperature: number; 
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.z += 0.01;
    }
  });

  const diskColor = useMemo(() => {
    if (temperature > 5000) return '#FFD700';
    if (temperature > 1000) return '#FF4500';
    if (temperature > 100) return '#FF6B6B';
    return '#45B7D1';
  }, [temperature]);

  return (
    <mesh ref={meshRef}>
      <ringGeometry args={[innerRadius, outerRadius, 64]} />
      <meshBasicMaterial 
        color={diskColor}
        transparent 
        opacity={0.6}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

// Photon Sphere
function PhotonSphere({ radius }: { radius: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y -= 0.02;
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[radius, 32, 32]} />
      <meshBasicMaterial 
        color={0x45B7D1} 
        transparent 
        opacity={0.1} 
        wireframe
      />
    </mesh>
  );
}

// Main Scene
function BlackHoleScene({ data }: { data: BlackHoleData }) {
  const { visualization_data } = data;
  
  const scale = 5 / Math.max(visualization_data.event_horizon_radius, 1e10);
  const eventHorizonRadius = visualization_data.event_horizon_radius * scale;
  const photonSphereRadius = visualization_data.photon_sphere_radius * scale;
  const accretionInner = visualization_data.accretion_disk.inner_radius * scale;
  const accretionOuter = visualization_data.accretion_disk.outer_radius * scale;

  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={0.5} />
      
      <Stars 
        radius={300} 
        depth={60} 
        count={8000} 
        factor={7} 
        saturation={0.3} 
        fade 
      />
      
      <group>
        <EventHorizon 
          radius={eventHorizonRadius} 
          glowColor={visualization_data.glow_color} 
        />
        <PhotonSphere radius={photonSphereRadius} />
        <AccretionDisk 
          innerRadius={accretionInner}
          outerRadius={accretionOuter}
          temperature={visualization_data.accretion_disk.temperature}
        />
      </group>
      
      <OrbitControls 
        enablePan={false} 
        enableZoom={true} 
        enableRotate={true}
        minDistance={eventHorizonRadius * 3}
        maxDistance={accretionOuter * 3}
      />
    </>
  );
}

const BlackHole3D: React.FC<BlackHole3DProps> = ({ data, className }) => {
  return (
    <div className={className}>
      <Canvas
        camera={{ position: [0, 5, 10], fov: 60 }}
        style={{ background: 'transparent' }}
      >
        {data ? (
          <BlackHoleScene data={data} />
        ) : (
          <>
            <ambientLight intensity={0.1} />
            <Stars 
              radius={300} 
              depth={60} 
              count={5000} 
              factor={4} 
              saturation={0.2} 
              fade 
            />
            <OrbitControls enablePan={false} autoRotate autoRotateSpeed={0.2} />
          </>
        )}
      </Canvas>
    </div>
  );
};

export default BlackHole3D;