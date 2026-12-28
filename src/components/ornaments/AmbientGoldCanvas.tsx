"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group, Points } from "three";

const GOLD_PRIMARY = "#C49A55";
const GOLD_LIGHT = "#E5C78E";
const MAROON_ACCENT = "#651421";

function FiligreeRings() {
  const groupRef = useRef<Group>(null);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;
    group.rotation.z += delta * 0.045;
    // Gentle mouse-reactive 3D parallax
    const targetX = state.pointer.y * 0.14;
    const targetY = state.pointer.x * 0.18;
    group.rotation.x += (targetX - group.rotation.x) * 0.04;
    group.rotation.y += (targetY - group.rotation.y) * 0.04;
  });

  return (
    <group ref={groupRef} position={[1.95, 0.25, -1.6]}>
      <mesh>
        <torusGeometry args={[2.05, 0.02, 12, 96]} />
        <meshStandardMaterial
          color={GOLD_PRIMARY}
          metalness={0.8}
          roughness={0.26}
          transparent
          opacity={0.42}
        />
      </mesh>
      <mesh rotation={[Math.PI / 3.2, Math.PI / 5, 0]}>
        <torusGeometry args={[1.6, 0.014, 10, 80]} />
        <meshStandardMaterial
          color={GOLD_LIGHT}
          metalness={0.75}
          roughness={0.3}
          transparent
          opacity={0.34}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2.2, -Math.PI / 4, 0]}>
        <torusGeometry args={[1.2, 0.01, 10, 64]} />
        <meshStandardMaterial
          color={MAROON_ACCENT}
          metalness={0.55}
          roughness={0.42}
          transparent
          opacity={0.24}
        />
      </mesh>
    </group>
  );
}

function AmbientGoldMotes() {
  const pointsRef = useRef<Points>(null);

  const positions = useMemo(() => {
    const count = 42;
    const buffer = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const theta = i * 2.39996;
      const radius = 1.5 + (i % 7) * 0.56;
      buffer[i * 3] = Math.cos(theta) * radius;
      buffer[i * 3 + 1] = ((i % 11) - 5) * 0.48;
      buffer[i * 3 + 2] = Math.sin(theta) * radius * 0.45 - 2.1;
    }
    return buffer;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02 + state.pointer.x * 0.08;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={GOLD_LIGHT}
        size={0.042}
        transparent
        opacity={0.48}
        sizeAttenuation
      />
    </points>
  );
}

/**
 * Lightweight desktop-only React Three Fiber golden halo backdrop.
 * Zero external textures or .glb models; low draw-call procedural geometry.
 */
export default function AmbientGoldCanvas() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 42 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 5, 4]} intensity={1.3} color={GOLD_LIGHT} />
      <pointLight position={[-3, -2, 2]} intensity={0.45} color={MAROON_ACCENT} />
      <FiligreeRings />
      <AmbientGoldMotes />
    </Canvas>
  );
}
