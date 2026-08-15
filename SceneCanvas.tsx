"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState } from "react";
import { AdaptiveDpr, AdaptiveEvents, Preload } from "@react-three/drei";
import { NetworkScene } from "./NetworkScene";

interface SceneCanvasProps {
  scrollProgress: number;
  mouseX: number;
  mouseY: number;
  isMobile?: boolean;
  reducedMotion?: boolean;
}

export function SceneCanvas({
  scrollProgress,
  mouseX,
  mouseY,
  isMobile = false,
  reducedMotion = false,
}: SceneCanvasProps) {
  const [dpr, setDpr] = useState(1);

  useEffect(() => {
    const maxDpr = isMobile ? 1.5 : 2;
    setDpr(Math.min(window.devicePixelRatio, maxDpr));
  }, [isMobile]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0, 8], fov: 45, near: 0.1, far: 200 }}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: isMobile ? "low-power" : "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <AdaptiveDpr pixelated />
        <AdaptiveEvents />
        <Suspense fallback={null}>
          <NetworkScene
            scrollProgress={scrollProgress}
            mouseX={mouseX}
            mouseY={mouseY}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
          />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}
