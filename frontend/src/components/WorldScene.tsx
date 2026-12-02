 "use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars, Sparkles, Environment } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Planet({ theme }: { theme: string }) {
  const group = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.Mesh>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const rings = useRef<THREE.Group>(null);
  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1.18, 5), []);
  useFrame((state, delta) => {
    pointer.current.x = THREE.MathUtils.lerp(pointer.current.x, state.pointer.x * .22, .035);
    pointer.current.y = THREE.MathUtils.lerp(pointer.current.y, state.pointer.y * .16, .035);
    if (group.current) {
      group.current.rotation.y += delta * .075;
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, pointer.current.y, .025);
      group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -pointer.current.x, .025);
    }
    if (rings.current) rings.current.rotation.z += delta * .045;
    if (mesh.current) mesh.current.rotation.y += delta * .025;
  });
  const dawn = theme === "dawn";
  return <group ref={group}>
    <Float speed={1.2} rotationIntensity={.12} floatIntensity={.18}>
      <mesh ref={mesh} geometry={geometry}>
        <meshStandardMaterial color={dawn ? "#a8c4ff" : "#3558a8"} roughness={.55} metalness={.24} flatShading/>
      </mesh>
      <mesh scale={1.018}>
        <icosahedronGeometry args={[1.18, 3]}/>
        <meshBasicMaterial color={dawn ? "#d4e1ff" : "#7399ef"} wireframe transparent opacity={.075}/>
      </mesh>
      <group ref={rings}>
        <mesh rotation={[1.15, .2, .25]}><torusGeometry args={[1.58, .006, 8, 180]}/><meshBasicMaterial color="#a8c4ff" transparent opacity={.62}/></mesh>
        <mesh rotation={[1.15, .2, .25]}><torusGeometry args={[1.78, .003, 8, 180]}/><meshBasicMaterial color="#8aa8ed" transparent opacity={.32}/></mesh>
        <mesh rotation={[.8, -.4, .8]}><torusGeometry args={[1.48, .004, 8, 180]}/><meshBasicMaterial color="#d4e1ff" transparent opacity={.26}/></mesh>
      </group>
      <mesh position={[.55,.35,1.04]}><icosahedronGeometry args={[.105,1]}/><meshStandardMaterial color="#d9e8ff" emissive="#7598ef" emissiveIntensity={1.5}/></mesh>
      <mesh position={[-.72,-.3,.9]}><octahedronGeometry args={[.09,0]}/><meshStandardMaterial color="#a9c7ff" emissive="#668de8" emissiveIntensity={1}/></mesh>
    </Float>
  </group>;
}

function Scene({ theme }: { theme: string }) {
  return <>
    <color attach="background" args={[theme === "dawn" ? "#101a2d" : "#070d1b"]}/>
    <fog attach="fog" args={[theme === "dawn" ? "#101a2d" : "#070d1b", 5, 12]}/>
    <ambientLight intensity={theme === "dawn" ? .85 : .5}/>
    <directionalLight position={[3,3,4]} intensity={theme === "dawn" ? 2.4 : 2.1} color="#b7ceff"/>
    <pointLight position={[-3,-2,-2]} intensity={2.2} color="#395fe0"/>
    <pointLight position={[2,1,2]} intensity={1.2} color="#8cb8ff"/>
    <Stars radius={70} depth={35} count={1700} factor={2.2} saturation={.2} fade speed={.35}/>
    <Sparkles count={85} scale={7} size={1.5} speed={.2} opacity={.7} color="#a9c5ff"/>
    <Planet theme={theme}/>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-2.15,0]}><circleGeometry args={[4.8,80]}/><meshBasicMaterial color="#21345c" transparent opacity={.11}/></mesh>
  </>;
}

export default function WorldScene({ theme = "night" }: { theme?: string }) {
  return <div className="world-canvas">
    <Canvas camera={{ position: [0,0,5.6], fov: 42 }} dpr={[1,1.7]} gl={{ antialias: true, alpha: false }}>
      <Scene theme={theme}/>
    </Canvas>
    <div className="world-vignette"/>
  </div>;
}
