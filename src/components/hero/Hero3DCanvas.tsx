"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import {
  createPaperGrainTexture,
  createPrintedArtworkTexture,
} from "./proceduralTextures";

interface Hero3DCanvasProps {
  activeCollectionIndex: number;
  scrollProgress: number;
  isMobile: boolean;
}

interface CardSpec {
  id: string;
  label: string;
  size: [number, number, number];
  bg: string;
  fg: string;
  accent: string;
  edgeColor: string;
  title: string;
  subtitle: string;
  detailLine: string;
  hasFoilBorder: boolean;
  variant: "card" | "stationery" | "swatch" | "invitation";
  roughness: number;
  metalness: number;
  // Target transforms per collection index (0..3)
  poses: Array<{
    pos: [number, number, number];
    rot: [number, number, number];
  }>;
}

const CARD_SPECS: CardSpec[] = [
  {
    id: "burgundy-card",
    label: "Heritage Burgundy Foil Card",
    size: [2.7, 1.68, 0.045],
    bg: "#692D36",
    fg: "#FFFEFB",
    accent: "#B89B68",
    edgeColor: "#4E2027",
    title: "LISHARO",
    subtitle: "Signature Foil",
    detailLine: "600 GSM COTTON · BENGALURU",
    hasFoilBorder: true,
    variant: "card",
    roughness: 0.62,
    metalness: 0.06,
    poses: [
      { pos: [-0.25, 0.08, 0.55], rot: [-0.14, 0.24, -0.06] },
      { pos: [-0.9, -0.4, 0.35], rot: [-0.28, 0.42, 0.08] },
      { pos: [0.4, -0.25, 0.48], rot: [-0.1, -0.28, -0.04] },
      { pos: [-0.35, 0.35, 0.42], rot: [0.05, 0.18, -0.1] },
    ],
  },
  {
    id: "ivory-stationery",
    label: "Ivory Embossed Stationery",
    size: [2.1, 2.8, 0.032],
    bg: "#FFFEFB",
    fg: "#191919",
    accent: "#B89B68",
    edgeColor: "#EAE4D6",
    title: "LISHARO",
    subtitle: "Archival Laid · 120 GSM",
    detailLine: "PRECISION PRINT STUDIO",
    hasFoilBorder: false,
    variant: "stationery",
    roughness: 0.84,
    metalness: 0.02,
    poses: [
      { pos: [-0.85, 0.22, -0.35], rot: [-0.08, 0.35, 0.12] },
      { pos: [0.1, 0.12, 0.58], rot: [-0.16, -0.15, -0.03] },
      { pos: [-0.75, 0.25, -0.2], rot: [-0.22, 0.25, 0.06] },
      { pos: [0.25, 0.05, 0.22], rot: [-0.12, -0.2, 0.04] },
    ],
  },
  {
    id: "charcoal-card",
    label: "Charcoal Gold Detail Card",
    size: [2.6, 1.62, 0.04],
    bg: "#191919",
    fg: "#FFFEFB",
    accent: "#B89B68",
    edgeColor: "#2E2E2E",
    title: "LISHARO",
    subtitle: "Noir Foil Edition",
    detailLine: "BRASS DIE · HOT STAMPED",
    hasFoilBorder: true,
    variant: "card",
    roughness: 0.55,
    metalness: 0.12,
    poses: [
      { pos: [0.68, -0.45, 0.12], rot: [-0.22, -0.32, 0.08] },
      { pos: [0.85, 0.35, -0.12], rot: [-0.12, -0.4, -0.08] },
      { pos: [-0.15, 0.05, 0.62], rot: [-0.15, 0.16, 0.02] },
      { pos: [-0.75, -0.38, 0.18], rot: [-0.18, 0.3, -0.06] },
    ],
  },
  {
    id: "champagne-swatch",
    label: "Champagne Paper Sample",
    size: [2.05, 1.32, 0.036],
    bg: "#D5C097",
    fg: "#191919",
    accent: "#692D36",
    edgeColor: "#BBA47A",
    title: "CHAMPAGNE",
    subtitle: "Metallic & Cotton Swatch",
    detailLine: "350 GSM TEXTURED",
    hasFoilBorder: false,
    variant: "swatch",
    roughness: 0.45,
    metalness: 0.25,
    poses: [
      { pos: [0.82, 0.62, -0.25], rot: [-0.18, -0.25, -0.14] },
      { pos: [-0.55, 0.65, -0.28], rot: [-0.1, 0.22, 0.12] },
      { pos: [0.92, 0.42, 0.08], rot: [-0.25, -0.38, 0.1] },
      { pos: [0.88, -0.45, 0.32], rot: [-0.1, -0.35, -0.08] },
    ],
  },
  {
    id: "editorial-invitation",
    label: "Editorial Folded Invitation",
    size: [2.45, 1.78, 0.038],
    bg: "#F8F6F0",
    fg: "#692D36",
    accent: "#B89B68",
    edgeColor: "#DFD8CA",
    title: "Impression",
    subtitle: "Letterpress & Blind Deboss",
    detailLine: "HEIRLOOM EDITION · 450 GSM",
    hasFoilBorder: true,
    variant: "invitation",
    roughness: 0.78,
    metalness: 0.04,
    poses: [
      { pos: [0.1, -0.68, -0.42], rot: [-0.3, 0.12, -0.12] },
      { pos: [0.6, -0.62, -0.22], rot: [-0.24, -0.22, 0.05] },
      { pos: [-0.65, -0.58, -0.18], rot: [-0.2, 0.35, -0.1] },
      { pos: [0.05, 0.05, 0.64], rot: [-0.14, 0.1, 0.02] },
    ],
  },
];

function PrintedPiece({
  spec,
  index,
  activeCollectionIndex,
  scrollProgress,
  grainTexture,
  isFocused,
  onFocus,
}: {
  spec: CardSpec;
  index: number;
  activeCollectionIndex: number;
  scrollProgress: number;
  grainTexture: THREE.CanvasTexture;
  isFocused: boolean;
  onFocus: (id: string) => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const frontTexture = useMemo(
    () =>
      createPrintedArtworkTexture({
        bg: spec.bg,
        fg: spec.fg,
        accent: spec.accent,
        title: spec.title,
        subtitle: spec.subtitle,
        detailLine: spec.detailLine,
        hasFoilBorder: spec.hasFoilBorder,
        variant: spec.variant,
      }),
    [spec]
  );

  // Dispose texture on unmount
  useEffect(() => {
    return () => {
      frontTexture.dispose();
    };
  }, [frontTexture]);

  // Intro animation state
  const introStartRef = useRef<number | null>(null);

  useFrame((state, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    if (introStartRef.current === null) {
      introStartRef.current = state.clock.elapsedTime;
    }
    const elapsed = state.clock.elapsedTime - introStartRef.current;
    // 0.3s to 1.5s fan-out intro
    const introDelay = 0.25 + index * 0.08;
    const introT = THREE.MathUtils.clamp((elapsed - introDelay) / 1.05, 0, 1);
    const easedIntro = 1 - Math.pow(1 - introT, 3);

    const pose = spec.poses[activeCollectionIndex % spec.poses.length];
    const idleFloat = Math.sin(state.clock.elapsedTime * 0.9 + index * 1.3) * 0.035;
    const idleRot = Math.cos(state.clock.elapsedTime * 0.7 + index * 0.9) * 0.018;

    // Subtle scroll alignment
    const scrollAlign = THREE.MathUtils.clamp(scrollProgress, 0, 1);

    const targetX = THREE.MathUtils.lerp(0, pose.pos[0], easedIntro) * (1 - scrollAlign * 0.35);
    const targetY =
      THREE.MathUtils.lerp(-0.9, pose.pos[1], easedIntro) +
      idleFloat +
      scrollAlign * 0.2;
    const hoverZ = hovered ? 0.22 : 0;
    const focusZ = isFocused ? 0.38 : 0;
    const targetZ =
      THREE.MathUtils.lerp(-0.2 + index * 0.05, pose.pos[2], easedIntro) +
      hoverZ +
      focusZ;

    const targetRotX =
      THREE.MathUtils.lerp(-0.7, pose.rot[0], easedIntro) * (1 - scrollAlign * 0.5) +
      idleRot;
    const targetRotY =
      THREE.MathUtils.lerp(0.1, pose.rot[1], easedIntro) * (1 - scrollAlign * 0.6);
    const targetRotZ =
      THREE.MathUtils.lerp(0.05, pose.rot[2], easedIntro) * (1 - scrollAlign * 0.5);

    const damp = 1 - Math.exp(-5.5 * delta);
    mesh.position.x = THREE.MathUtils.lerp(mesh.position.x, targetX, damp);
    mesh.position.y = THREE.MathUtils.lerp(mesh.position.y, targetY, damp);
    mesh.position.z = THREE.MathUtils.lerp(mesh.position.z, targetZ, damp);

    mesh.rotation.x = THREE.MathUtils.lerp(mesh.rotation.x, targetRotX, damp);
    mesh.rotation.y = THREE.MathUtils.lerp(mesh.rotation.y, targetRotY, damp);
    mesh.rotation.z = THREE.MathUtils.lerp(mesh.rotation.z, targetRotZ, damp);
  });

  // BoxGeometry face order: +x, -x, +y, -y, +z (front), -z (back)
  const edgeMaterialProps = {
    color: spec.edgeColor,
    roughness: 0.85,
    metalness: 0.05,
  };

  return (
    <mesh
      ref={meshRef}
      castShadow
      receiveShadow
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
      onClick={(e) => {
        e.stopPropagation();
        onFocus(spec.id);
      }}
    >
      <boxGeometry args={spec.size} />
      <meshStandardMaterial attach="material-0" {...edgeMaterialProps} />
      <meshStandardMaterial attach="material-1" {...edgeMaterialProps} />
      <meshStandardMaterial attach="material-2" {...edgeMaterialProps} />
      <meshStandardMaterial attach="material-3" {...edgeMaterialProps} />
      <meshPhysicalMaterial
        attach="material-4"
        map={frontTexture}
        bumpMap={grainTexture}
        bumpScale={0.008}
        roughness={spec.roughness}
        metalness={spec.metalness}
        clearcoat={spec.hasFoilBorder ? 0.15 : 0.02}
        clearcoatRoughness={0.35}
      />
      <meshStandardMaterial attach="material-5" color={spec.bg} roughness={0.8} />
    </mesh>
  );
}

function StudioScene({
  activeCollectionIndex,
  scrollProgress,
  isMobile,
}: Hero3DCanvasProps) {
  const groupRef = useRef<THREE.Group>(null);
  const sweepLightRef = useRef<THREE.SpotLight>(null);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const { pointer } = useThree();

  const grainTexture = useMemo(() => createPaperGrainTexture(256, 20), []);

  useEffect(() => {
    return () => {
      grainTexture.dispose();
    };
  }, [grainTexture]);

  const visibleSpecs = isMobile ? CARD_SPECS.slice(0, 3) : CARD_SPECS;

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Smooth pointer-based 3D tilt with spring-like damping
      const targetRotY = pointer.x * 0.22;
      const targetRotX = -pointer.y * 0.14;
      const damp = 1 - Math.exp(-4.5 * delta);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        damp
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        damp
      );
    }

    // Gentle reflection sweep across metallic foil
    if (sweepLightRef.current) {
      const t = state.clock.elapsedTime * 0.55;
      sweepLightRef.current.position.x = Math.sin(t) * 3.8;
      sweepLightRef.current.position.y = 2.4 + Math.cos(t * 0.7) * 0.8;
    }
  });

  return (
    <>
      <ambientLight intensity={0.7} color="#FFFDF8" />
      <hemisphereLight args={["#FFFEFB", "#D8CFC0", 0.65]} />
      <directionalLight
        position={[3.5, 4.5, 4]}
        intensity={1.35}
        color="#FFF8EC"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <spotLight
        ref={sweepLightRef}
        position={[2, 2.5, 4]}
        angle={0.55}
        penumbra={0.85}
        intensity={1.9}
        color="#F6E5C3"
      />

      {/* Procedural Studio Reflections (No external HDRI) */}
      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#FFF7E6"
          scale={[6, 3, 1]}
          position={[2, 3, 4]}
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#F8F6F0"
          scale={[5, 2, 1]}
          position={[-3, 1, 3]}
        />
      </Environment>

      <group ref={groupRef} position={[0, 0.05, 0]} scale={isMobile ? 0.78 : 0.92}>
        {visibleSpecs.map((spec, idx) => (
          <PrintedPiece
            key={spec.id}
            spec={spec}
            index={idx}
            activeCollectionIndex={activeCollectionIndex}
            scrollProgress={scrollProgress}
            grainTexture={grainTexture}
            isFocused={focusedId === spec.id}
            onFocus={(id) => setFocusedId((prev) => (prev === id ? null : id))}
          />
        ))}
      </group>

      <ContactShadows
        position={[0, -1.85, 0]}
        opacity={0.28}
        scale={7.5}
        blur={2.4}
        far={4}
        color="#191919"
      />
    </>
  );
}

export default function Hero3DCanvas({
  activeCollectionIndex,
  scrollProgress,
  isMobile,
}: Hero3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);

    const onVisChange = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[380px] sm:min-h-[480px] lg:min-h-[580px] touch-pan-y"
    >
      <Canvas
        shadows
        dpr={[1, 1.75]}
        frameloop={inView && tabVisible ? "always" : "never"}
        camera={{ position: [0, 0.15, 5.1], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ touchAction: "pan-y" }}
      >
        <StudioScene
          activeCollectionIndex={activeCollectionIndex}
          scrollProgress={scrollProgress}
          isMobile={isMobile}
        />
      </Canvas>
    </div>
  );
}
