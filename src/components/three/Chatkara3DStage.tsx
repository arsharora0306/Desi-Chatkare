"use client";

import {
  Component,
  useEffect,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from "react";
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Sparkles } from "@react-three/drei";

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ThreeErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Gracefully fall back to 2D card when WebGL fails
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const PURI_POSITIONS: readonly [number, number, number][] = [
  [0, 0.24, 1.15],
  [1.09, 0.24, 0.35],
  [0.68, 0.24, -0.93],
  [-0.68, 0.24, -0.93],
  [-1.09, 0.24, 0.35],
] as const;

const CHILLI_POSITIONS: readonly {
  position: [number, number, number];
  rotation: [number, number, number];
}[] = [
  { position: [-1.45, 0.95, 0.6], rotation: [0.4, 0.3, 0.8] },
  { position: [1.4, 1.05, -0.45], rotation: [-0.3, 0.5, -0.7] },
  { position: [0.15, 1.25, -1.3], rotation: [0.6, -0.2, 0.4] },
] as const;

/**
 * Low-poly stylized 3D Punjabi Street-Food Platter:
 * brass-gold plate, 5 Golgappa puris with masala/chutney toppings,
 * Mint & Tamarind chutney bowls, and floating red chillies.
 */
function ChatkaraPlatterMesh() {
  return (
    <group position={[0, -0.15, 0]}>
      {/* Brass-Gold Serving Plate */}
      <mesh receiveShadow castShadow position={[0, 0, 0]}>
        <cylinderGeometry args={[1.85, 1.65, 0.14, 36]} />
        <meshStandardMaterial color="#D49B2A" metalness={0.55} roughness={0.32} />
      </mesh>

      {/* Plate Rim */}
      <mesh position={[0, 0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.82, 0.06, 12, 40]} />
        <meshStandardMaterial color="#FFB800" metalness={0.6} roughness={0.28} />
      </mesh>

      {/* Central Emerald-Green Mint Chutney Bowl */}
      <group position={[-0.36, 0.14, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.38, 0.28, 0.22, 24]} />
          <meshStandardMaterial color="#FFF8EB" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.09, 0]}>
          <cylinderGeometry args={[0.33, 0.33, 0.05, 24]} />
          <meshStandardMaterial color="#1E824C" roughness={0.5} />
        </mesh>
      </group>

      {/* Deep Tamarind Chutney Bowl */}
      <group position={[0.38, 0.14, -0.08]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.34, 0.25, 0.2, 24]} />
          <meshStandardMaterial color="#FFF8EB" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.29, 0.29, 0.05, 24]} />
          <meshStandardMaterial color="#6B241A" roughness={0.45} />
        </mesh>
      </group>

      {/* 5 Crispy Golden-Brown Golgappa Puris */}
      {PURI_POSITIONS.map((pos, idx) => (
        <group key={idx} position={pos}>
          {/* Hollow-style crispy puri */}
          <mesh castShadow scale={[1, 0.85, 1]}>
            <sphereGeometry args={[0.34, 18, 14]} />
            <meshStandardMaterial color="#D98A2B" roughness={0.72} />
          </mesh>
          {/* Dark masala filling cap */}
          <mesh position={[0, 0.23, 0]}>
            <sphereGeometry args={[0.14, 12, 10]} />
            <meshStandardMaterial color="#3A2316" roughness={0.85} />
          </mesh>
          {/* Chutney drizzle accent */}
          <mesh position={[0.04, 0.3, 0.02]}>
            <sphereGeometry args={[0.07, 10, 8]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? "#1E824C" : "#E62E2D"}
              roughness={0.4}
            />
          </mesh>
        </group>
      ))}

      {/* Floating Stylized Red Chillies */}
      {CHILLI_POSITIONS.map((chilli, idx) => (
        <Float
          key={idx}
          speed={1.8}
          rotationIntensity={0.45}
          floatIntensity={0.35}
        >
          <group position={chilli.position} rotation={chilli.rotation}>
            <mesh>
              <coneGeometry args={[0.08, 0.42, 10]} />
              <meshStandardMaterial color="#E62E2D" roughness={0.45} />
            </mesh>
            <mesh position={[0, -0.24, 0]}>
              <cylinderGeometry args={[0.02, 0.025, 0.1, 8]} />
              <meshStandardMaterial color="#1E824C" roughness={0.6} />
            </mesh>
          </group>
        </Float>
      ))}
    </group>
  );
}

function StageFallback({ reason }: { reason: string }) {
  return (
    <div className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-2xl border-[3px] border-charcoal-ink bg-warm-cream p-6 text-center">
      <svg viewBox="0 0 180 120" className="h-28 w-44" aria-hidden="true">
        <ellipse
          cx="90"
          cy="72"
          rx="70"
          ry="30"
          fill="#FFB800"
          stroke="#181412"
          strokeWidth="4"
        />
        <circle cx="58" cy="64" r="16" fill="#D98A2B" stroke="#181412" strokeWidth="3" />
        <circle cx="122" cy="64" r="16" fill="#D98A2B" stroke="#181412" strokeWidth="3" />
        <circle cx="90" cy="54" r="15" fill="#1E824C" stroke="#181412" strokeWidth="3" />
      </svg>
      <p className="mt-3 font-display text-base font-extrabold uppercase text-charcoal-ink">
        Punjabi Street-Food Platter
      </p>
      <p className="mt-1 text-xs font-semibold text-charcoal-ink/70">
        {reason}
      </p>
    </div>
  );
}

/**
 * Interactive 3D Food Showcase using Three.js + React Three Fiber + Drei.
 * Offline-safe lighting, IntersectionObserver frameloop pausing, DPR cap, and WebGL/reduced-motion fallback.
 */
export function Chatkara3DStage() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webGLSupported, setWebGLSupported] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    setReducedMotion(prefersReduced);

    try {
      const testCanvas = document.createElement("canvas");
      const gl =
        testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
      if (!gl) {
        setWebGLSupported(false);
      }
    } catch {
      setWebGLSupported(false);
    }
  }, []);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const showFallback = !webGLSupported || reducedMotion;

  return (
    <div
      ref={wrapperRef}
      className="relative h-[340px] w-full overflow-hidden rounded-2xl border-[3px] border-charcoal-ink bg-gradient-to-b from-warm-cream to-mango-yellow/35 sm:h-[380px]"
    >
      {/* Top Overlay Badges */}
      <div className="pointer-events-none absolute left-3 top-3 z-10 flex flex-wrap gap-2">
        <span className="rounded-full border-2 border-charcoal-ink bg-mango-yellow px-3 py-1 font-display text-[11px] font-extrabold uppercase tracking-wider text-charcoal-ink shadow-[3px_3px_0px_#181412]">
          DRAG TO SPIN 3D PLATTER
        </span>
        <span className="rounded-full border-2 border-charcoal-ink bg-pure-white px-3 py-1 font-display text-[11px] font-extrabold uppercase tracking-wider text-charcoal-ink shadow-[3px_3px_0px_#181412]">
          Illustrative 3D Brand Art
        </span>
      </div>

      {showFallback ? (
        <StageFallback
          reason={
            reducedMotion
              ? "3D motion paused for reduced-motion preference."
              : "WebGL unavailable on this device."
          }
        />
      ) : (
        <ThreeErrorBoundary
          fallback={<StageFallback reason="3D preview unavailable." />}
        >
          <Canvas
            frameloop={inView ? "always" : "never"}
            dpr={[1, 1.5]}
            camera={{ position: [0, 2.5, 4.3], fov: 42 }}
            gl={{ antialias: true, powerPreference: "high-performance" }}
            className="h-full w-full cursor-grab active:cursor-grabbing"
          >
            {/* Offline Warm Studio Lighting */}
            <ambientLight intensity={0.85} color="#FFF8EB" />
            <directionalLight
              position={[4, 6, 4]}
              intensity={1.35}
              color="#FFB800"
            />
            <pointLight
              position={[-3, 3, -2]}
              intensity={0.9}
              color="#FF6B00"
            />

            <ChatkaraPlatterMesh />

            {/* Golden & Red Spice Sparkles */}
            <Sparkles
              count={26}
              scale={4}
              size={3}
              speed={0.4}
              color="#FFB800"
            />
            <Sparkles
              count={14}
              scale={3.6}
              size={2.5}
              speed={0.35}
              color="#E62E2D"
            />

            <OrbitControls
              enableZoom={false}
              enablePan={false}
              enableDamping
              dampingFactor={0.08}
              autoRotate={!isDragging}
              autoRotateSpeed={1.6}
              minPolarAngle={Math.PI / 5}
              maxPolarAngle={Math.PI / 2.2}
              onStart={() => setIsDragging(true)}
              onEnd={() => setIsDragging(false)}
            />
          </Canvas>
        </ThreeErrorBoundary>
      )}
    </div>
  );
}
