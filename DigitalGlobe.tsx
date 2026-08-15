"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface DigitalGlobeProps {
  scrollProgress: number;
  isMobile?: boolean;
}

export function DigitalGlobe({ scrollProgress, isMobile = false }: DigitalGlobeProps) {
  const globeRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!globeRef.current || !wireRef.current) return;
    const t = state.clock.elapsedTime;

    // Appear strongly around coverage chapter (0.6–0.9)
    const appear = THREE.MathUtils.smoothstep(scrollProgress, 0.55, 0.75);
    const fade = 1 - THREE.MathUtils.smoothstep(scrollProgress, 0.88, 1);

    globeRef.current.scale.setScalar(appear * fade * 3.2);
    wireRef.current.scale.setScalar(appear * fade * 3.25);

    globeRef.current.rotation.y = t * 0.08;
    wireRef.current.rotation.y = t * 0.08;

    const mat = globeRef.current.material as THREE.MeshStandardMaterial;
    mat.opacity = appear * fade * 0.25;
    const wireMat = wireRef.current.material as THREE.MeshBasicMaterial;
    wireMat.opacity = appear * fade * 0.45;
  });

  const segments = isMobile ? 24 : 48;

  return (
    <group position={[0, 0, -2]}>
      <mesh ref={globeRef}>
        <sphereGeometry args={[1, segments, segments]} />
        <meshStandardMaterial
          color="#001a22"
          emissive="#00f0ff"
          emissiveIntensity={0.15}
          transparent
          opacity={0}
          roughness={0.4}
          metalness={0.6}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh ref={wireRef}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial
          color="#00f0ff"
          wireframe
          transparent
          opacity={0}
        />
      </mesh>
    </group>
  );
}
