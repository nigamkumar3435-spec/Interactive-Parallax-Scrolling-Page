"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Stars, Float, Icosahedron, Torus, Box } from "@react-three/drei";
import * as THREE from "three";

export default function Environment() {
  const pointsRef = useRef<THREE.Points>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.05;
    }
    if (coreRef.current) {
      coreRef.current.rotation.x += delta * 0.2;
      coreRef.current.rotation.y += delta * 0.3;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x -= delta * 0.1;
      ringRef.current.rotation.y -= delta * 0.15;
    }
  });

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} color="#4FF3FF" />
      <directionalLight position={[-10, -10, -5]} intensity={1.0} color="#3B6EFF" />
      <pointLight position={[0, 0, -15]} intensity={2} color="#00FFB2" distance={20} />
      <pointLight position={[0, 0, -35]} intensity={2} color="#FF9B54" distance={20} />

      {/* Deep Background Stars covering the entire scroll depth */}
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      {/* Fog for depth perception */}
      <fog attach="fog" args={["#05070D", 5, 25]} />

      {/* Interactive Particles Field (Foreground) */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={1000}
            array={new Float32Array(3000).map(() => (Math.random() - 0.5) * 40)}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.05} color="#4FF3FF" transparent opacity={0.6} sizeAttenuation />
      </points>

      {/* --- SCROLL WAYPOINTS --- */}
      
      {/* Z: -10 (About/WhyCA area) - AI Core */}
      <Float position={[3, 0, -10]} speed={2} rotationIntensity={1} floatIntensity={2}>
        <Icosahedron ref={coreRef} args={[1.5, 0]}>
          <meshStandardMaterial color="#0C1324" wireframe />
        </Icosahedron>
        <Torus ref={ringRef} args={[2.5, 0.05, 16, 100]}>
          <meshBasicMaterial color="#4FF3FF" transparent opacity={0.3} />
        </Torus>
      </Float>

      {/* Z: -25 (Responsibilities/Rewards area) - Floating Nodes */}
      <Float position={[-4, 2, -25]} speed={1.5} rotationIntensity={2} floatIntensity={1.5}>
        <Box args={[1, 1, 1]}>
          <meshStandardMaterial color="#FF9B54" wireframe />
        </Box>
      </Float>
      <Float position={[4, -3, -28]} speed={3} rotationIntensity={1.5} floatIntensity={2}>
        <Box args={[1.5, 1.5, 1.5]}>
          <meshStandardMaterial color="#00FFB2" wireframe opacity={0.5} transparent />
        </Box>
      </Float>
      
      {/* Z: -45 (Footer area) - Core Grid/Globe representation */}
      <Float position={[0, -2, -45]} speed={1} rotationIntensity={0.5} floatIntensity={1}>
        <Icosahedron args={[4, 2]}>
          <meshStandardMaterial color="#3B6EFF" wireframe transparent opacity={0.2} />
        </Icosahedron>
      </Float>
    </>
  );
}
