"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars, Sparkles, Environment, ContactShadows } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Terrain({ night }: { night: boolean }) {
  const group = useRef<THREE.Group>(null);
  const material = night ? "#34466f" : "#7186a4";
  useFrame((state, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.045;
  });
  return <group ref={group} rotation={[0.15, 0, -0.08]}>
    <mesh position={[0, -0.5, 0]} castShadow receiveShadow>
      <icosahedronGeometry args={[1.65, 5]} />
      <meshStandardMaterial color={material} roughness={0.82} metalness={0.12} flatShading />
    </mesh>
    <mesh position={[0, -0.39, 0]} scale={[1.68, 0.22, 1.68]}>
      <torusGeometry args={[1, 0.12, 8, 100]} />
      <meshStandardMaterial color="#9bb9d8" emissive="#344c80" emissiveIntensity={0.35} metalness={0.6} />
    </mesh>
    {Array.from({ length: 16 }).map((_, i) => {
      const a = (i / 16) * Math.PI * 2;
      const radius = 1.25 + (i % 3) * 0.12;
      return <group key={i} position={[Math.cos(a) * radius, -0.12 + (i % 4) * 0.13, Math.sin(a) * radius]}>
        <mesh castShadow>
          <coneGeometry args={[0.11 + (i % 3) * 0.035, 0.38 + (i % 4) * 0.12, 5]} />
          <meshStandardMaterial color={i % 2 ? "#536c8c" : "#8ea7c0"} roughness={0.9} flatShading />
        </mesh>
        <mesh position={[0, 0.2, 0]}>
          <sphereGeometry args={[0.045, 8, 8]} />
          <meshBasicMaterial color={i % 3 ? "#a9c6e8" : "#c4a8ff"} />
        </mesh>
      </group>;
    })}
    <mesh position={[0.1, 0.35, 0.05]} castShadow>
      <cylinderGeometry args={[0.13, 0.2, 0.9, 7]} />
      <meshStandardMaterial color="#c0c9d9" metalness={0.7} roughness={0.3} />
    </mesh>
    <mesh position={[0.1, 0.86, 0.05]}>
      <octahedronGeometry args={[0.24, 1]} />
      <meshStandardMaterial color="#b7c9ff" emissive="#718cff" emissiveIntensity={1.5} metalness={0.5} roughness={0.18} />
    </mesh>
  </group>;
}

function SceneContent({ night }: { night: boolean }) {
  const ring = useRef<THREE.Group>(null);
  useFrame((_, delta) => { if (ring.current) ring.current.rotation.z += delta * 0.08; });
  return <>
    <color attach="background" args={[night ? "#080d1a" : "#101b30"]} />
    <fog attach="fog" args={[night ? "#080d1a" : "#101b30", 7, 15]} />
    <ambientLight intensity={night ? 0.55 : 0.9} />
    <directionalLight position={[4, 6, 4]} intensity={night ? 2 : 3} color={night ? "#9ab6ff" : "#ffe3c0"} castShadow />
    <pointLight position={[-3, 1, -2]} intensity={2} color="#8c9eff" />
    <Stars radius={70} depth={30} count={night ? 1200 : 450} factor={3} fade speed={0.5} />
    <Sparkles count={80} scale={6} size={2.5} speed={0.25} opacity={0.65} color="#c4d6ff" />
    <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.2}>
      <Terrain night={night} />
    </Float>
    <group ref={ring} rotation={[Math.PI / 2.8, 0.15, 0]}>
      <mesh>
        <torusGeometry args={[2.25, 0.008, 8, 160]} />
        <meshBasicMaterial color="#9fbaff" transparent opacity={0.65} />
      </mesh>
      <mesh rotation={[0.2, 0.1, 0.3]}>
        <torusGeometry args={[2.65, 0.005, 8, 160]} />
        <meshBasicMaterial color="#c5aaff" transparent opacity={0.45} />
      </mesh>
    </group>
    <ContactShadows position={[0, -2.25, 0]} opacity={0.45} scale={8} blur={2.5} far={4} />
    <Environment preset="city" />
  </>;
}

export default function WorldScene({ night }: { night: boolean }) {
  return <Canvas camera={{ position: [4.4, 2.7, 5.8], fov: 37 }} dpr={[1, 1.7]} shadows gl={{ antialias: true, alpha: false }}>
    <SceneContent night={night} />
  </Canvas>;
}
