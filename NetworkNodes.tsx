"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface NetworkNodesProps {
  count: number;
  scrollProgress: number;
  isMobile?: boolean;
}

export function NetworkNodes({
  count,
  scrollProgress,
  isMobile = false,
}: NetworkNodesProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const positions = useMemo(() => {
    const arr: THREE.Vector3[] = [];
    // Central node
    arr.push(new THREE.Vector3(0, 0, 0));
    // Spiral / spherical distribution
    for (let i = 1; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      const r = 2.5 + (i % 5) * 0.8 + Math.random() * 1.5;
      arr.push(
        new THREE.Vector3(
          r * Math.cos(theta) * Math.sin(phi),
          r * Math.sin(theta) * Math.sin(phi) * 0.7,
          r * Math.cos(phi)
        )
      );
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    const p = scrollProgress;

    positions.forEach((pos, i) => {
      dummy.position.copy(pos);

      // Expand outward as network grows
      const expand = 1 + Math.min(p * 2.2, 1.8);
      dummy.position.multiplyScalar(expand);

      // Gentle pulse
      const pulse = 1 + Math.sin(t * 1.5 + i * 0.3) * 0.08;
      const baseScale = i === 0 ? 0.35 : 0.08 + (i % 3) * 0.03;
      dummy.scale.setScalar(baseScale * pulse);

      // Fade some nodes based on progress for storytelling
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, isMobile ? 8 : 16, isMobile ? 8 : 16]} />
      <meshStandardMaterial
        color="#00f0ff"
        emissive="#00f0ff"
        emissiveIntensity={1.4}
        roughness={0.2}
        metalness={0.8}
        transparent
        opacity={0.95}
      />
    </instancedMesh>
  );
}
