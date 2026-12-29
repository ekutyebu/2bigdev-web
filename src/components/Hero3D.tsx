"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Sparkles } from "@react-three/drei";
import type * as THREE from "three";

const SUITE_ORBS = [
  { label: "Writer", color: "#3B82F6", radius: 2.25, speed: 0.42, offset: 0, y: 0.35 },
  { label: "Calc", color: "#22C55E", radius: 2.25, speed: 0.42, offset: Math.PI / 3, y: -0.25 },
  { label: "Impress", color: "#F97316", radius: 2.25, speed: 0.42, offset: (2 * Math.PI) / 3, y: 0.2 },
  { label: "Base", color: "#A855F7", radius: 2.25, speed: 0.42, offset: Math.PI, y: -0.3 },
  { label: "Draw", color: "#EAB308", radius: 2.25, speed: 0.42, offset: (4 * Math.PI) / 3, y: 0.3 },
  { label: "Math", color: "#06B6D4", radius: 2.25, speed: 0.42, offset: (5 * Math.PI) / 3, y: -0.15 },
];

function AiCoreScene() {
  const coreRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const orbRefs = useRef<(THREE.Group | null)[]>([]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.45;
      coreRef.current.rotation.x = Math.sin(t * 0.6) * 0.2;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.25;
      ringARef.current.rotation.x = 1.05 + Math.sin(t * 0.3) * 0.08;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= delta * 0.18;
      ringBRef.current.rotation.y = 0.65;
    }
    SUITE_ORBS.forEach((orb, idx) => {
      const grp = orbRefs.current[idx];
      if (!grp) return;
      const angle = t * orb.speed + orb.offset;
      grp.position.set(
        Math.cos(angle) * orb.radius,
        orb.y + Math.sin(t * 1.1 + idx) * 0.18,
        Math.sin(angle) * orb.radius
      );
      grp.rotation.y += delta * 0.9;
      grp.rotation.x += delta * 0.4;
    });
  });

  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[5, 6, 5]} intensity={1.9} color="#ffd5c2" />
      <pointLight position={[-4, -2, -3]} intensity={1.7} color="#77216f" />
      <pointLight position={[0, 0, 2]} intensity={1.5} color="#e95420" />

      <Float speed={1.5} rotationIntensity={0.35} floatIntensity={0.45}>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.92, 1]} />
          <meshStandardMaterial
            color="#e95420"
            emissive="#8a2307"
            emissiveIntensity={0.95}
            metalness={0.45}
            roughness={0.22}
          />
        </mesh>

        <mesh ref={ringARef}>
          <torusGeometry args={[1.55, 0.032, 16, 64]} />
          <meshStandardMaterial color="#f7f7f7" emissive="#e95420" emissiveIntensity={0.35} roughness={0.2} />
        </mesh>

        <mesh ref={ringBRef}>
          <torusGeometry args={[2.0, 0.024, 16, 72]} />
          <meshStandardMaterial color="#a855f7" emissive="#77216f" emissiveIntensity={0.5} roughness={0.3} />
        </mesh>
      </Float>

      {SUITE_ORBS.map((orb, idx) => (
        <group
          key={orb.label}
          ref={(el) => {
            orbRefs.current[idx] = el;
          }}
        >
          <mesh>
            <dodecahedronGeometry args={[0.26, 0]} />
            <meshStandardMaterial
              color={orb.color}
              emissive={orb.color}
              emissiveIntensity={0.5}
              metalness={0.35}
              roughness={0.24}
            />
          </mesh>
        </group>
      ))}

      <Sparkles count={45} scale={6.5} size={2.2} speed={0.25} color="#ffd2c1" opacity={0.55} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.35}
        maxPolarAngle={Math.PI * 0.68}
        minPolarAngle={Math.PI * 0.32}
      />
    </>
  );
}

export default function Hero3D() {
  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setMounted(true);
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const checkSize = () => setIsMobile(window.innerWidth < 640);
    checkSize();
    window.addEventListener("resize", checkSize);
    return () => window.removeEventListener("resize", checkSize);
  }, []);

  const fallbackGrid = useMemo(
    () => (
      <div className="relative flex h-full w-full items-center justify-center p-6">
        <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-[#e95420]/50 bg-gradient-to-br from-[#e95420]/30 to-[#77216f]/40 shadow-[0_0_70px_rgba(233,84,32,0.35)]">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ffd2c1]">2BigDev</p>
            <p className="text-lg font-extrabold text-white">AI Core</p>
          </div>
        </div>
      </div>
    ),
    []
  );

  return (
    <div className="ubuntu-window relative h-[320px] w-full overflow-hidden sm:h-[390px] lg:h-[450px]">
      {/* Ubuntu-style Window Titlebar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 bg-[#181118]/90 px-3 py-2 text-xs text-[#b8adb6]">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#e95420]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#eab308]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
          <span className="ml-2 font-mono text-[11px] text-white/80">2bigdev://ai-suite-3d</span>
        </div>
        <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-[#ffd2c1]">
          {isMobile ? "Touch 3D" : "Drag to Orbit"}
        </span>
      </div>

      {/* 3D Canvas */}
      <div className="relative h-[calc(100%-34px)] w-full">
        {!mounted || reducedMotion ? (
          fallbackGrid
        ) : (
          <Canvas
            dpr={isMobile ? [1, 1.25] : [1, 1.75]}
            camera={{ position: [0, 0.7, isMobile ? 6.2 : 5.3], fov: 46 }}
            style={{ width: "100%", height: "100%" }}
          >
            <AiCoreScene />
          </Canvas>
        )}

        {/* Crisp HTML Legend Overlay (zero React 19 Drei Html race) */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-wrap justify-center gap-1.5">
          {SUITE_ORBS.map((orb) => (
            <span
              key={orb.label}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#160f17]/80 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: orb.color }} />
              {orb.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
