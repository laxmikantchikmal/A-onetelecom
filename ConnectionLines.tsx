"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ConnectionLinesProps {
  count: number;
  scrollProgress: number;
}

export function ConnectionLines({ count, scrollProgress }: ConnectionLinesProps) {
  const linesRef = useRef<THREE.LineSegments>(null);

  const { positions, colors } = useMemo(() => {
    const pos: number[] = [];
    const col: number[] = [];
    const colorA = new THREE.Color("#00f0ff");
    const colorB = new THREE.Color("#0066ff");

    for (let i = 0; i < count; i++) {
      const a = new THREE.Vector3(
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 12
      );
      const b = a
        .clone()
        .add(
          new THREE.Vector3(
            (Math.random() - 0.5) * 4,
            (Math.random() - 0.5) * 3,
            (Math.random() - 0.5) * 4
          )
        );

      pos.push(a.x, a.y, a.z, b.x, b.y, b.z);

      const t = Math.random();
      const c = colorA.clone().lerp(colorB, t);
      col.push(c.r, c.g, c.b, c.r, c.g, c.b);
    }

    return {
      positions: new Float32Array(pos),
      colors: new Float32Array(col),
    };
  }, [count]);

  useFrame((state) => {
    if (!linesRef.current) return;
    const mat = linesRef.current.material as THREE.LineBasicMaterial;
    // Fade in connections as network expands
    mat.opacity = Math.min(scrollProgress * 3, 0.55);
    linesRef.current.rotation.y = state.clock.elapsedTime * 0.02;
  });

  return (
    <lineSegments ref={linesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <lineBasicMaterial
        vertexColors
        transparent
        opacity={0.3}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </lineSegments>
  );
}
