"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface DataPacketsProps {
  count: number;
  scrollProgress: number;
  reducedMotion?: boolean;
}

export function DataPackets({
  count,
  scrollProgress,
  reducedMotion = false,
}: DataPacketsProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const paths = useMemo(() => {
    return Array.from({ length: count }, () => {
      const start = new THREE.Vector3(
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 10
      );
      const end = new THREE.Vector3(
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 10
      );
      return { start, end, speed: 0.3 + Math.random() * 0.7, offset: Math.random() };
    });
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current || reducedMotion) return;
    const t = state.clock.elapsedTime;
    const speedMul = 1 + scrollProgress * 3; // accelerate in speed chapter

    paths.forEach((path, i) => {
      const progress = ((t * path.speed * speedMul + path.offset) % 1);
      dummy.position.lerpVectors(path.start, path.end, progress);
      dummy.scale.setScalar(0.06 + Math.sin(progress * Math.PI) * 0.04);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color="#00ffcc"
        emissive="#00ffcc"
        emissiveIntensity={2}
        transparent
        opacity={0.9}
      />
    </instancedMesh>
  );
}
