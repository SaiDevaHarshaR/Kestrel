
"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Stars,
  Sparkles,
  OrbitControls,
  Environment,
} from "@react-three/drei";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";


function createPlanetTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  const ocean = ctx.createLinearGradient(0, 0, 0, 1024);
  ocean.addColorStop(0, "#07152e");
  ocean.addColorStop(0.5, "#123d72");
  ocean.addColorStop(1, "#07152e");
  ctx.fillStyle = ocean;
  ctx.fillRect(0, 0, 2048, 1024);

  // Procedural continent silhouettes
  const continents = [
    [[230,180],[310,125],[410,150],[470,220],[430,290],[390,380],[320,360],[270,290]],
    [[430,390],[490,430],[470,560],[420,690],[370,610],[385,490]],
    [[850,170],[970,140],[1050,200],[1090,300],[1030,380],[970,350],[920,270]],
    [[940,380],[1030,390],[1070,520],[1010,690],[940,610],[900,480]],
    [[1150,170],[1320,120],[1490,180],[1600,280],[1530,390],[1400,380],[1320,300],[1210,340]],
    [[1510,540],[1600,500],[1670,590],[1620,700],[1530,670]],
  ];

  continents.forEach((points) => {
    ctx.beginPath();
    points.forEach(([x, y], i) => {
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    const land = ctx.createLinearGradient(0, 100, 0, 850);
    land.addColorStop(0, "#70b9a5");
    land.addColorStop(0.5, "#398b82");
    land.addColorStop(1, "#1f625f");
    ctx.fillStyle = land;
    ctx.fill();
    ctx.strokeStyle = "#8be1ca";
    ctx.lineWidth = 3;
    ctx.stroke();
  });

  // Atmospheric cloud-like texture
  for (let i = 0; i < 1800; i++) {
    const x = Math.random() * 2048;
    const y = Math.random() * 1024;
    ctx.fillStyle = `rgba(190,220,255,${Math.random() * 0.12})`;
    ctx.fillRect(x, y, Math.random() * 18 + 2, 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function Planet() {
  const planet = useRef<THREE.Mesh>(null);
  const atmosphere = useRef<THREE.Mesh>(null);
  const texture = useMemo(() => createPlanetTexture(), []);

  useFrame((state, delta) => {
    if (planet.current) {
      planet.current.rotation.y += delta * 0.035;
    }
    if (atmosphere.current) {
      atmosphere.current.rotation.y -= delta * 0.012;
    }
  });

  return (
    <group>
      <mesh ref={planet}>
        <sphereGeometry args={[1.45, 96, 96]} />
        <meshPhysicalMaterial
          map={texture}
          roughness={0.82}
          metalness={0.08}
          clearcoat={0.25}
          clearcoatRoughness={0.5}
        />
      </mesh>

      <mesh ref={atmosphere} scale={1.075}>
        <sphereGeometry args={[1.45, 64, 64]} />
        <meshBasicMaterial
          color="#4b9cff"
          transparent
          opacity={0.12}
          side={THREE.BackSide}
        />
      </mesh>

      <mesh scale={1.11}>
        <sphereGeometry args={[1.45, 64, 64]} />
        <meshBasicMaterial
          color="#327cff"
          transparent
          opacity={0.035}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
}

function OrbitalSystem() {
  const orbit = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (orbit.current) orbit.current.rotation.z += delta * 0.035;
  });

  return (
    <group ref={orbit}>
      <mesh rotation={[1.1, 0.3, 0.2]}>
        <torusGeometry args={[2.05, 0.009, 12, 180]} />
        <meshBasicMaterial color="#82baff" transparent opacity={0.55} />
      </mesh>
      <mesh rotation={[1.1, 0.3, 0.2]}>
        <torusGeometry args={[2.2, 0.003, 8, 180]} />
        <meshBasicMaterial color="#8bafff" transparent opacity={0.25} />
      </mesh>
      <Float speed={2} floatIntensity={0.4}>
        <mesh position={[1.85, 0.7, 0.45]}>
          <icosahedronGeometry args={[0.09, 1]} />
          <meshStandardMaterial
            color="#b8e5ff"
            emissive="#458fff"
            emissiveIntensity={2}
          />
        </mesh>
      </Float>
    </group>
  );
}

function Scene() {
  return (
    <>
      <color attach="background" args={["#050916"]} />
      <fog attach="fog" args={["#050916", 8, 16]} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 3, 5]} intensity={2.8} color="#b8d9ff" />
      <pointLight position={[-4, -2, -3]} intensity={3} color="#286bff" />
      <pointLight position={[3, -2, 2]} intensity={1.4} color="#5dffdd" />

      <Stars radius={90} depth={45} count={3000} factor={3} fade speed={0.5} />
      <Sparkles count={130} scale={8} size={2} speed={0.25} color="#a8d8ff" />

      <Planet />
      <OrbitalSystem />
    </>
  );
}

export default function WorldScene() {
  return (
    <div className="world-canvas">
      <Canvas
        camera={{ position: [0, 0, 5.8], fov: 38 }}
        dpr={[1, 1.7]}
        gl={{ antialias: true, alpha: false }}
      >
        <Scene />
        <OrbitControls
          enablePan={false}
          enableZoom
          minDistance={3.5}
          maxDistance={9}
          rotateSpeed={0.65}
          zoomSpeed={0.7}
          autoRotate
          autoRotateSpeed={0.35}
        />
        <Environment preset="night" />
      </Canvas>

      <div className="world-vignette" />
      <div className="world-instructions">
        <span>↔ DRAG TO EXPLORE</span>
        <span>SCROLL TO ZOOM</span>
      </div>
    </div>
  );
}
