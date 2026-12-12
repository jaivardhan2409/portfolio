"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, Float, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Sparkles, Minimize2, Maximize2 } from "lucide-react";

const SECTION_MESSAGES: Record<string, string> = {
  home: "Welcome. Click me to say hi.",
  about: "Scanning C++, React & Next.js stack.",
  projects: "Podify runs on Gemini orchestration.",
  journey: "Tracing LPU, Security & Hackathon logs.",
  contact: "Inbox is open. Send a transmission.",
};

function BotMesh({
  mousePos,
  waving,
  onBotClick,
}: {
  mousePos: React.MutableRefObject<{ x: number; y: number }>;
  waving: boolean;
  onBotClick: () => void;
}) {
  const headRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const rightArmRef = useRef<THREE.Mesh>(null);
  const leftArmRef = useRef<THREE.Mesh>(null);
  const antennaOrbRef = useRef<THREE.Mesh>(null);
  const rootRef = useRef<THREE.Group>(null);

  const blinkTimer = useRef(0);
  const jumpVelocity = useRef(0);
  const jumpY = useRef(0);

  useEffect(() => {
    if (waving) {
      jumpVelocity.current = 0.095;
    }
  }, [waving]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // Cursor look-at for head
    if (headRef.current) {
      const targetRotY = THREE.MathUtils.clamp(mousePos.current.x * 0.45, -0.5, 0.5);
      const targetRotX = THREE.MathUtils.clamp(-mousePos.current.y * 0.28, -0.3, 0.3);
      headRef.current.rotation.y = THREE.MathUtils.lerp(
        headRef.current.rotation.y,
        targetRotY,
        0.1
      );
      headRef.current.rotation.x = THREE.MathUtils.lerp(
        headRef.current.rotation.x,
        targetRotX,
        0.1
      );
    }

    // Periodic cute blink
    blinkTimer.current += delta;
    const blinkCycle = blinkTimer.current % 3.6;
    const eyeScaleY = blinkCycle > 3.42 ? 0.12 : 1;
    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.y = THREE.MathUtils.lerp(
        leftEyeRef.current.scale.y,
        eyeScaleY,
        0.35
      );
      rightEyeRef.current.scale.y = THREE.MathUtils.lerp(
        rightEyeRef.current.scale.y,
        eyeScaleY,
        0.35
      );
    }

    // Wave animation on right arm
    if (rightArmRef.current) {
      if (waving) {
        rightArmRef.current.rotation.z = Math.sin(t * 14) * 0.45 + 0.95;
      } else {
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(
          rightArmRef.current.rotation.z,
          -0.18 + Math.sin(t * 2) * 0.05,
          0.1
        );
      }
    }

    if (leftArmRef.current) {
      leftArmRef.current.rotation.z = 0.18 - Math.sin(t * 2) * 0.05;
    }

    // Antenna pulse
    if (antennaOrbRef.current) {
      const mat = antennaOrbRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 1.4 + Math.sin(t * 4) * 0.5;
    }

    // Hop physics when clicked
    if (rootRef.current) {
      if (jumpY.current > 0 || jumpVelocity.current > 0) {
        jumpY.current += jumpVelocity.current;
        jumpVelocity.current -= 0.008;
        if (jumpY.current <= 0) {
          jumpY.current = 0;
          jumpVelocity.current = 0;
        }
      }
      rootRef.current.position.y = jumpY.current;
    }
  });

  return (
    <Float speed={2.6} rotationIntensity={0.12} floatIntensity={0.35}>
      <group
        ref={rootRef}
        onClick={(e) => {
          e.stopPropagation();
          onBotClick();
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        {/* Head Group */}
        <group ref={headRef} position={[0, 0.48, 0]}>
          {/* Main Rounded Head */}
          <RoundedBox args={[1.05, 0.84, 0.88]} radius={0.24} smoothness={4}>
            <meshStandardMaterial
              color="#19232D"
              roughness={0.28}
              metalness={0.55}
            />
          </RoundedBox>

          {/* Dark Glossy Visor */}
          <RoundedBox
            args={[0.84, 0.5, 0.12]}
            radius={0.12}
            smoothness={4}
            position={[0, 0.02, 0.41]}
          >
            <meshStandardMaterial
              color="#090D12"
              roughness={0.1}
              metalness={0.85}
            />
          </RoundedBox>

          {/* Left Glowing Cyan Eye */}
          <mesh ref={leftEyeRef} position={[-0.2, 0.04, 0.48]}>
            <capsuleGeometry args={[0.065, 0.09, 8, 16]} />
            <meshStandardMaterial
              color="#00D4FF"
              emissive="#00D4FF"
              emissiveIntensity={2.2}
              toneMapped={false}
            />
          </mesh>

          {/* Right Glowing Cyan Eye */}
          <mesh ref={rightEyeRef} position={[0.2, 0.04, 0.48]}>
            <capsuleGeometry args={[0.065, 0.09, 8, 16]} />
            <meshStandardMaterial
              color="#00D4FF"
              emissive="#00D4FF"
              emissiveIntensity={2.2}
              toneMapped={false}
            />
          </mesh>

          {/* Cute Ear Pods */}
          <mesh position={[-0.58, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.13, 0.13, 0.14, 20]} />
            <meshStandardMaterial color="#243240" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[-0.66, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.06, 0.06, 0.04, 16]} />
            <meshStandardMaterial
              color="#00D4FF"
              emissive="#00D4FF"
              emissiveIntensity={1.6}
            />
          </mesh>

          <mesh position={[0.58, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.13, 0.13, 0.14, 20]} />
            <meshStandardMaterial color="#243240" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[0.66, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.06, 0.06, 0.04, 16]} />
            <meshStandardMaterial
              color="#00D4FF"
              emissive="#00D4FF"
              emissiveIntensity={1.6}
            />
          </mesh>

          {/* Antenna */}
          <mesh position={[0, 0.54, 0]}>
            <cylinderGeometry args={[0.025, 0.03, 0.26, 12]} />
            <meshStandardMaterial color="#64748B" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh ref={antennaOrbRef} position={[0, 0.7, 0]}>
            <sphereGeometry args={[0.085, 20, 20]} />
            <meshStandardMaterial
              color="#00D4FF"
              emissive="#00D4FF"
              emissiveIntensity={1.8}
              toneMapped={false}
            />
          </mesh>
        </group>

        {/* Torso */}
        <RoundedBox
          args={[0.74, 0.62, 0.62]}
          radius={0.2}
          smoothness={4}
          position={[0, -0.32, 0]}
        >
          <meshStandardMaterial
            color="#19232D"
            roughness={0.3}
            metalness={0.5}
          />
        </RoundedBox>

        {/* Chest Core Ring */}
        <mesh position={[0, -0.3, 0.32]}>
          <torusGeometry args={[0.11, 0.024, 12, 24]} />
          <meshStandardMaterial
            color="#00D4FF"
            emissive="#00D4FF"
            emissiveIntensity={1.5}
            toneMapped={false}
          />
        </mesh>

        {/* Left Arm */}
        <mesh ref={leftArmRef} position={[-0.5, -0.28, 0]}>
          <capsuleGeometry args={[0.09, 0.28, 8, 16]} />
          <meshStandardMaterial color="#243240" roughness={0.3} metalness={0.5} />
        </mesh>

        {/* Right Arm */}
        <mesh ref={rightArmRef} position={[0.5, -0.28, 0]}>
          <capsuleGeometry args={[0.09, 0.28, 8, 16]} />
          <meshStandardMaterial color="#243240" roughness={0.3} metalness={0.5} />
        </mesh>
      </group>
    </Float>
  );
}

export default function CuteBot3D({
  activeSection = "home",
}: {
  activeSection?: string;
}) {
  const mousePos = useRef({ x: 0, y: 0 });
  const [waving, setWaving] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [customMsg, setCustomMsg] = useState<string | null>(null);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      };
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleBotClick = () => {
    setWaving(true);
    setCustomMsg("Systems nominal. Ready to build.");
    setTimeout(() => setWaving(false), 1200);
    setTimeout(() => setCustomMsg(null), 2600);
  };

  const displayMessage =
    customMsg || SECTION_MESSAGES[activeSection] || SECTION_MESSAGES.home;

  return (
    <div className="fixed bottom-22 right-4 z-40 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {!minimized && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            className="flex flex-col items-end gap-2"
          >
            {/* Status Pill */}
            <motion.div
              key={displayMessage}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-primary)] shadow-lg backdrop-blur-md"
            >
              <Sparkles className="h-3 w-3 shrink-0 text-[var(--accent)]" />
              <span>{displayMessage}</span>
            </motion.div>

            {/* 3D Canvas Viewport */}
            <div className="relative h-40 w-40 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-dock)] shadow-[0_16px_48px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:h-44 sm:w-44">
              <button
                type="button"
                onClick={() => setMinimized(true)}
                aria-label="Minimize 3D companion"
                className="absolute right-2 top-2 z-10 flex h-6 w-6 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
              >
                <Minimize2 className="h-3 w-3" />
              </button>

              {webglSupported ? (
                <Canvas
                  camera={{ position: [0, 0.1, 3.1], fov: 40 }}
                  dpr={[1, 2]}
                >
                  <ambientLight intensity={0.75} />
                  <directionalLight position={[3, 4, 5]} intensity={1.4} />
                  <pointLight
                    position={[-2, 1, 2]}
                    intensity={1.2}
                    color="#00D4FF"
                  />
                  <BotMesh
                    mousePos={mousePos}
                    waving={waving}
                    onBotClick={handleBotClick}
                  />
                  <ContactShadows
                    position={[0, -0.92, 0]}
                    opacity={0.45}
                    scale={3}
                    blur={2.4}
                    color="#00D4FF"
                  />
                </Canvas>
              ) : (
                <button
                  type="button"
                  onClick={handleBotClick}
                  className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#00D4FF]"
                >
                  <Bot className="h-10 w-10" />
                  <span className="font-mono text-[10px] text-slate-300">
                    BOT ONLINE
                  </span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {minimized && (
        <motion.button
          type="button"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          onClick={() => setMinimized(false)}
          aria-label="Open 3D companion"
          className="flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--bg-surface)] px-3.5 py-2 font-mono text-xs text-[var(--accent)] shadow-lg backdrop-blur-md transition-transform hover:scale-105 cursor-pointer"
        >
          <Bot className="h-4 w-4" />
          <span>Bot</span>
          <Maximize2 className="h-3 w-3 text-[var(--text-muted)]" />
        </motion.button>
      )}
    </div>
  );
}
