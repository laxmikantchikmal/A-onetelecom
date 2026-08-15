"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { NetworkNodes } from "./NetworkNodes";
import { ConnectionLines } from "./ConnectionLines";
import { DataPackets } from "./DataPackets";
import { DigitalGlobe } from "./DigitalGlobe";
import { Particles } from "./Particles";

interface NetworkSceneProps {
  scrollProgress: number;
  mouseX: number;
  mouseY: number;
  isMobile?: boolean;
  reducedMotion?: boolean;
}

export function NetworkScene({
  scrollProgress,
  mouseX,
  mouseY,
  isMobile = false,
  reducedMotion = false,
}: NetworkSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  // Camera-like movement via group (actual camera controlled externally if needed)
  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;

    const t = state.clock.elapsedTime;

    // Subtle mouse parallax
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      mouseX * 0.15,
      0.05
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      mouseY * 0.08,
      0.05
    );

    // Scroll-driven scale / position storytelling
    // 0–0.15: close on central node
    // 0.15–0.35: expand network
    // 0.35–0.55: speed trails
    // 0.55–0.7: infrastructure feel
    // 0.7–0.85: globe
    // 0.85–1: converge to identity

    const p = scrollProgress;

    if (p < 0.2) {
      groupRef.current.position.z = THREE.MathUtils.lerp(0, -4, p / 0.2);
      groupRef.current.scale.setScalar(THREE.MathUtils.lerp(1.2, 1, p / 0.2));
    } else if (p < 0.45) {
      const local = (p - 0.2) / 0.25;
      groupRef.current.position.z = THREE.MathUtils.lerp(-4, -12, local);
      groupRef.current.scale.setScalar(THREE.MathUtils.lerp(1, 0.7, local));
    } else if (p < 0.7) {
      const local = (p - 0.45) / 0.25;
      groupRef.current.position.z = THREE.MathUtils.lerp(-12, -20, local);
      groupRef.current.scale.setScalar(THREE.MathUtils.lerp(0.7, 0.5, local));
    } else {
      const local = (p - 0.7) / 0.3;
      groupRef.current.position.z = THREE.MathUtils.lerp(-20, -8, local);
      groupRef.current.scale.setScalar(THREE.MathUtils.lerp(0.5, 0.9, local));
    }

    // Dynamic lighting intensity
    if (lightRef.current) {
      lightRef.current.intensity = 1.5 + Math.sin(t * 0.8) * 0.3;
    }
  });

  const nodeCount = isMobile ? 40 : 90;
  const particleCount = isMobile ? 80 : 200;

  return (
    <>
      <color attach="background" args={["#050508"]} />
      <ambientLight intensity={0.25} />
      <pointLight
        ref={lightRef}
        position={[0, 4, 6]}
        intensity={1.8}
        color="#00f0ff"
        distance={40}
      />
      <pointLight position={[-8, -3, -5]} intensity={0.6} color="#0066ff" />
      <pointLight position={[8, 2, -8]} intensity={0.4} color="#00ffaa" />

      <group ref={groupRef}>
        <NetworkNodes
          count={nodeCount}
          scrollProgress={scrollProgress}
          isMobile={isMobile}
        />
        <ConnectionLines
          count={isMobile ? 30 : 70}
          scrollProgress={scrollProgress}
        />
        <DataPackets
          count={isMobile ? 12 : 28}
          scrollProgress={scrollProgress}
          reducedMotion={reducedMotion}
        />
        <DigitalGlobe scrollProgress={scrollProgress} isMobile={isMobile} />
        <Particles count={particleCount} reducedMotion={reducedMotion} />
      </group>

      {/* Soft fog for depth */}
      <fog attach="fog" args={["#050508", 12, 55]} />
    </>
  );
}
