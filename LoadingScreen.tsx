"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface LoadingScreenProps {
  onComplete?: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let frame: number;
    const start = performance.now();
    const duration = 1800;

    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      // Ease out
      const eased = 1 - Math.pow(1 - p, 3);
      setProgress(Math.round(eased * 100));

      if (p < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 300);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050508] transition-opacity duration-500",
        progress >= 100 ? "opacity-0 pointer-events-none" : "opacity-100"
      )}
      role="status"
      aria-live="polite"
      aria-label="Loading ONE Telecom experience"
    >
      <div className="mb-8 text-center">
        <h1 className="text-3xl md:text-4xl font-light tracking-[0.35em] text-white">
          ONE TELECOM
        </h1>
        <p className="mt-4 text-xs tracking-[0.4em] text-accent/80 uppercase">
          Initializing Network...
        </p>
      </div>

      <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-accent transition-all duration-100 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-3 text-[10px] tracking-widest text-muted tabular-nums">
        {progress}%
      </p>
    </div>
  );
}
