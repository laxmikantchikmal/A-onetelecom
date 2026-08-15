"use client";

import { useEffect, useState, useCallback } from "react";
import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/Navbar";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { Hero } from "@/components/sections/Hero";
import { Chapters } from "@/components/sections/Chapters";
import { Services } from "@/components/sections/Services";
import { Why } from "@/components/sections/Why";
import { Performance } from "@/components/sections/Performance";
import { Technology } from "@/components/sections/Technology";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

const SceneCanvas = dynamic(
  () =>
    import("@/components/3d/SceneCanvas").then((m) => m.SceneCanvas),
  { ssr: false, loading: () => null }
);

export default function HomePage() {
  const [loaded, setLoaded] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsMobile(mq.matches);
    setReducedMotion(motionMq.matches);

    const onResize = () => setIsMobile(mq.matches);
    mq.addEventListener("change", onResize);
    return () => mq.removeEventListener("change", onResize);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(scrollY / docHeight, 1) : 0;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onMouseMove = useCallback(
    (e: MouseEvent) => {
      if (isMobile || reducedMotion) return;
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMouse({ x, y });
    },
    [isMobile, reducedMotion]
  );

  useEffect(() => {
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, [onMouseMove]);

  return (
    <>
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

      <Navbar />

      {loaded && (
        <SceneCanvas
          scrollProgress={scrollProgress}
          mouseX={mouse.x}
          mouseY={mouse.y}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
        />
      )}

      <main className="relative z-10">
        <Hero />
        <Chapters />
        <Services />
        <Why />
        <Performance />
        <Technology />
        <About />
        <Contact />
      </main>

      <Footer />

      {/* Scroll progress bar */}
      <div
        className="fixed top-0 left-0 h-[2px] bg-accent z-[70] origin-left transition-transform duration-75"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden
      />
    </>
  );
}
