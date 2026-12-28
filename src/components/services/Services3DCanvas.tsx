"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group, Mesh, Points } from "three";

const GOLD_PRIMARY = "#C49A55";
const GOLD_LIGHT = "#E5C78E";
const GOLD_DEEP = "#8E6624";
const MAROON_ACCENT = "#651421";

interface CrystalSpec {
  position: [number, number, number];
  scale: number;
  speed: number;
  phase: number;
}

const CRYSTAL_SPECS: ReadonlyArray<CrystalSpec> = [
  { position: [-1.85, 1.55, -0.35], scale: 0.14, speed: 0.65, phase: 0.2 },
  { position: [2.05, 1.38, -0.5], scale: 0.11, speed: 0.52, phase: 1.8 },
  { position: [1.95, -1.35, -0.2], scale: 0.16, speed: 0.48, phase: 3.1 },
  { position: [-1.62, -1.48, -0.6], scale: 0.09, speed: 0.72, phase: 4.5 },
  { position: [0.35, 2.08, -0.75], scale: 0.1, speed: 0.58, phase: 5.2 },
];

function GoldAstrolabeRings() {
  const groupRef = useRef<Group>(null);
  const innerRingRef = useRef<Mesh>(null);
  const accentRingRef = useRef<Mesh>(null);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    // Gentle continuous orbital drift
    group.rotation.z += delta * 0.05;
    if (innerRingRef.current) {
      innerRingRef.current.rotation.y += delta * 0.08;
    }
    if (accentRingRef.current) {
      accentRingRef.current.rotation.x -= delta * 0.04;
    }

    // Smooth cursor-reactive 3D parallax
    const targetX = state.pointer.y * 0.22;
    const targetY = state.pointer.x * 0.28;
    group.rotation.x += (targetX - group.rotation.x) * 0.045;
    group.rotation.y += (targetY - group.rotation.y) * 0.045;
  });

  return (
    <group ref={groupRef} position={[1.75, 0.08, -1.35]}>
      {/* Primary sculpted gold orbital torus */}
      <mesh rotation={[0.42, -0.28, -0.4]}>
        <torusGeometry args={[2.22, 0.024, 16, 112]} />
        <meshStandardMaterial
          color={GOLD_PRIMARY}
          metalness={0.86}
          roughness={0.22}
          transparent
          opacity={0.62}
        />
      </mesh>

      {/* Secondary light champagne-gold tilted ring */}
      <mesh ref={innerRingRef} rotation={[Math.PI / 3.1, Math.PI / 5.5, 0.55]}>
        <torusGeometry args={[1.82, 0.016, 14, 96]} />
        <meshStandardMaterial
          color={GOLD_LIGHT}
          metalness={0.82}
          roughness={0.26}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Deep maroon-gold accent ring */}
      <mesh ref={accentRingRef} rotation={[Math.PI / 2.25, -Math.PI / 4, -0.3]}>
        <torusGeometry args={[1.45, 0.012, 12, 80]} />
        <meshStandardMaterial
          color={MAROON_ACCENT}
          metalness={0.65}
          roughness={0.38}
          transparent
          opacity={0.34}
        />
      </mesh>

      {/* Floating faceted champagne-gold diamond crystals */}
      {CRYSTAL_SPECS.map((spec, idx) => (
        <FloatingCrystal key={idx} spec={spec} />
      ))}
    </group>
  );
}

function FloatingCrystal({ spec }: { spec: CrystalSpec }) {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = state.clock.elapsedTime;
    mesh.position.y = spec.position[1] + Math.sin(t * spec.speed + spec.phase) * 0.14;
    mesh.rotation.y = t * 0.42 + spec.phase;
    mesh.rotation.z = Math.sin(t * 0.35 + spec.phase) * 0.25;
  });

  return (
    <mesh ref={meshRef} position={spec.position} scale={spec.scale}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color={GOLD_LIGHT}
        metalness={0.88}
        roughness={0.18}
        emissive={GOLD_DEEP}
        emissiveIntensity={0.2}
      />
    </mesh>
  );
}

function AmbientGoldMotes() {
  const pointsRef = useRef<Points>(null);

  const positions = useMemo(() => {
    const count = 48;
    const buffer = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const theta = i * 2.39996;
      const radius = 1.4 + (i % 8) * 0.52;
      buffer[i * 3] = Math.cos(theta) * radius + 1.1;
      buffer[i * 3 + 1] = ((i % 12) - 5.5) * 0.46;
      buffer[i * 3 + 2] = Math.sin(theta) * radius * 0.45 - 2.0;
    }
    return buffer;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y =
      state.clock.elapsedTime * 0.025 + state.pointer.x * 0.1;
    pointsRef.current.rotation.x = state.pointer.y * 0.04;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={GOLD_LIGHT}
        size={0.048}
        transparent
        opacity={0.58}
        sizeAttenuation
      />
    </points>
  );
}

/**
 * Lightweight desktop-only React Three Fiber 3D astrolabe & crystal backdrop
 * for the Services Atelier hero. Zero external textures or .glb models.
 */
export default function Services3DCanvas() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6.4], fov: 40 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.78} />
      <directionalLight position={[4.5, 5, 4.5]} intensity={1.45} color={GOLD_LIGHT} />
      <pointLight position={[-2.5, -2, 2.5]} intensity={0.5} color={MAROON_ACCENT} />
      <GoldAstrolabeRings />
      <AmbientGoldMotes />
    </Canvas>
  );
}
