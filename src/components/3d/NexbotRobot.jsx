import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * NexbotRobot — Geometric robot built from Three.js primitives.
 *
 * Features:
 * - Head tracks cursor position (smooth lerp)
 * - Idle breathing / sway animations
 * - Blinking LED eyes
 * - Emissive neon accent parts
 *
 * Props:
 *   mousePos: { x: number, y: number }  — normalized [-1, 1]
 *   scrollY:  number                    — current scroll offset
 */

// -------- Shared Materials --------
const useRobotMaterials = () =>
  useMemo(() => ({
    body: new THREE.MeshStandardMaterial({
      color: 0x0d0d1a,
      metalness: 0.92,
      roughness: 0.12,
      envMapIntensity: 1.2,
    }),
    accent: new THREE.MeshStandardMaterial({
      color: 0x003344,
      metalness: 0.9,
      roughness: 0.2,
    }),
    glow: new THREE.MeshBasicMaterial({ color: 0xa78bfa }),       // violet
    glowCyan: new THREE.MeshBasicMaterial({ color: 0x22d3ee }),   // cyan
    glowPurple: new THREE.MeshBasicMaterial({ color: 0x8b5cf6 }),
    glowAmber: new THREE.MeshBasicMaterial({ color: 0x34d399 }),
    dark: new THREE.MeshStandardMaterial({
      color: 0x050510,
      metalness: 0.95,
      roughness: 0.05,
    }),
    panel: new THREE.MeshStandardMaterial({
      color: 0x080820,
      metalness: 0.8,
      roughness: 0.3,
      emissive: 0x001133,
      emissiveIntensity: 0.5,
    }),
  }), []);

// -------- Reusable mesh --------
function Part({ geo, mat, position, rotation, scale }) {
  return (
    <mesh geometry={geo} material={mat} position={position} rotation={rotation} scale={scale} castShadow receiveShadow />
  );
}

// -------- Robot Component --------
export default function NexbotRobot({ mousePos, scrollY = 0 }) {
  const mats = useRobotMaterials();

  // Refs for animated parts
  const rootRef      = useRef();   // whole robot
  const bodyRef      = useRef();   // torso (breathing)
  const headRef      = useRef();   // tracks cursor
  const eyeLRef      = useRef();   // left eye glow
  const eyeRRef      = useRef();   // right eye glow
  const armLRef      = useRef();   // left arm
  const armRRef      = useRef();   // right arm
  const antennaRef   = useRef();   // antenna tip

  // Geometries (memoized)
  const geos = useMemo(() => ({
    head:        new THREE.BoxGeometry(0.7, 0.55, 0.6),
    eye:         new THREE.SphereGeometry(0.055, 8, 8),
    visor:       new THREE.BoxGeometry(0.5, 0.1, 0.05),
    neck:        new THREE.CylinderGeometry(0.1, 0.12, 0.2, 8),
    torso:       new THREE.BoxGeometry(0.9, 1.1, 0.55),
    chest:       new THREE.BoxGeometry(0.35, 0.25, 0.06),
    shoulder:    new THREE.SphereGeometry(0.16, 10, 10),
    upperArm:    new THREE.CylinderGeometry(0.09, 0.1, 0.55, 8),
    foreArm:     new THREE.CylinderGeometry(0.07, 0.09, 0.5, 8),
    hand:        new THREE.SphereGeometry(0.1, 8, 8),
    hip:         new THREE.BoxGeometry(0.75, 0.2, 0.45),
    upperLeg:    new THREE.CylinderGeometry(0.12, 0.11, 0.55, 8),
    lowerLeg:    new THREE.CylinderGeometry(0.09, 0.1, 0.5, 8),
    foot:        new THREE.BoxGeometry(0.22, 0.1, 0.32),
    antenna:     new THREE.CylinderGeometry(0.01, 0.01, 0.3, 6),
    antennaTip:  new THREE.SphereGeometry(0.04, 8, 8),
    kneePad:     new THREE.BoxGeometry(0.14, 0.1, 0.12),
    ribLine:     new THREE.BoxGeometry(0.7, 0.015, 0.01),
    lightStrip:  new THREE.BoxGeometry(0.25, 0.025, 0.02),
  }), []);

  // Clock for idle animations
  const clock = useRef(0);

  useFrame((_, delta) => {
    clock.current += delta;
    const t = clock.current;

    // ---------- Head cursor tracking ----------
    if (headRef.current) {
      const targetX = -mousePos.y * 0.35;  // pitch
      const targetY =  mousePos.x * 0.45;  // yaw
      headRef.current.rotation.x += (targetX - headRef.current.rotation.x) * 0.06;
      headRef.current.rotation.y += (targetY - headRef.current.rotation.y) * 0.06;
    }

    // ---------- Body breathing ----------
    if (bodyRef.current) {
      const breathe = Math.sin(t * 1.2) * 0.008;
      bodyRef.current.scale.y = 1 + breathe;
      bodyRef.current.position.y = breathe * 0.5;
    }

    // ---------- Idle body sway ----------
    if (rootRef.current) {
      const swayY = Math.sin(t * 0.6) * 0.015;
      rootRef.current.rotation.z = Math.sin(t * 0.5) * 0.012;
      rootRef.current.position.y = swayY + Math.sin((scrollY || 0) * 0.002) * 0.3;
      // Subtle scroll-based rotation
      rootRef.current.rotation.y = Math.sin(t * 0.3) * 0.08 + ((scrollY || 0) * 0.0003);
    }

    // ---------- Eye blinking ----------
    if (eyeLRef.current && eyeRRef.current) {
      const blinkCycle = Math.floor(t * 0.5) % 4 === 0
        ? Math.max(0, 1 - Math.abs(Math.sin(t * 8)) * 8)
        : 1;
      const eyeScale = Math.max(0.05, blinkCycle);
      eyeLRef.current.scale.y = eyeScale;
      eyeRRef.current.scale.y = eyeScale;
    }

    // ---------- Arm swing (subtle) ----------
    if (armLRef.current && armRRef.current) {
      armLRef.current.rotation.z = -0.15 + Math.sin(t * 0.8) * 0.04;
      armRRef.current.rotation.z =  0.15 - Math.sin(t * 0.8) * 0.04;
    }

    // ---------- Antenna pulse ----------
    if (antennaRef.current) {
      const p = (Math.sin(t * 3) + 1) / 2;
      antennaRef.current.material.color.setRGB(0, p * 0.83, p);
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.2, 0]} scale={[0.78, 0.78, 0.78]}>

      {/* ======= HEAD ======= */}
      <group ref={headRef} position={[0, 1.55, 0]}>
        {/* Head box */}
        <mesh geometry={geos.head} material={mats.body} castShadow />

        {/* Visor strip */}
        <mesh geometry={geos.visor} material={mats.glow} position={[0, 0.04, 0.31]}>
          <meshBasicMaterial color={0xa78bfa} transparent opacity={0.9} />
        </mesh>

        {/* Left eye */}
        <mesh ref={eyeLRef} geometry={geos.eye} position={[-0.14, 0.05, 0.31]}>
          <meshBasicMaterial color={0x22d3ee} />
        </mesh>
        {/* Right eye */}
        <mesh ref={eyeRRef} geometry={geos.eye} position={[0.14, 0.05, 0.31]}>
          <meshBasicMaterial color={0x22d3ee} />
        </mesh>

        {/* Eye glow lights */}
        <pointLight position={[-0.14, 0.05, 0.4]} color={0x22d3ee} intensity={0.8} distance={0.6} />
        <pointLight position={[0.14, 0.05, 0.4]}  color={0x22d3ee} intensity={0.8} distance={0.6} />

        {/* Mouth / grill lines */}
        {[-0.06, 0, 0.06].map((y, i) => (
          <mesh key={i} geometry={geos.ribLine} position={[0, y - 0.15, 0.31]}>
            <meshBasicMaterial color={0x002233} />
          </mesh>
        ))}

        {/* Antenna */}
        <mesh geometry={geos.antenna} position={[0, 0.42, 0]}>
          <meshStandardMaterial color={0x111122} metalness={0.95} roughness={0.1} />
        </mesh>
        {/* Antenna tip (animated) */}
        <mesh ref={antennaRef} geometry={geos.antennaTip} position={[0, 0.58, 0]}>
          <meshBasicMaterial color={0x00d4ff} />
        </mesh>
        <pointLight position={[0, 0.58, 0]} color={0x00d4ff} intensity={1.2} distance={0.8} />

        {/* Side panels */}
        <mesh geometry={new THREE.BoxGeometry(0.06, 0.4, 0.5)} material={mats.accent} position={[-0.38, 0, 0]} />
        <mesh geometry={new THREE.BoxGeometry(0.06, 0.4, 0.5)} material={mats.accent} position={[ 0.38, 0, 0]} />
      </group>

      {/* ======= NECK ======= */}
      <mesh geometry={geos.neck} material={mats.dark} position={[0, 1.16, 0]} />

      {/* ======= TORSO ======= */}
      <group ref={bodyRef} position={[0, 0.3, 0]}>
        <mesh geometry={geos.torso} material={mats.body} castShadow />

        {/* Chest panel */}
        <mesh geometry={geos.chest} material={mats.panel} position={[0, 0.18, 0.285]}>
          <meshStandardMaterial
            color={0x001122}
            emissive={0x003366}
            emissiveIntensity={0.8}
            metalness={0.7}
            roughness={0.4}
          />
        </mesh>

        {/* Chest glow light */}
        <pointLight position={[0, 0.18, 0.5]} color={0x00d4ff} intensity={1.5} distance={1.0} />

        {/* Rib / detail lines */}
        {[-0.25, -0.05, 0.15].map((y, i) => (
          <mesh key={i} geometry={geos.ribLine} position={[0, y, 0.285]}>
            <meshBasicMaterial color={0x001833} />
          </mesh>
        ))}

        {/* Light strips on torso sides */}
        <mesh geometry={geos.lightStrip} position={[-0.35, 0.1, 0.24]}>
          <meshBasicMaterial color={0x8b5cf6} />
        </mesh>
        <mesh geometry={geos.lightStrip} position={[0.35, 0.1, 0.24]}>
          <meshBasicMaterial color={0x8b5cf6} />
        </mesh>
        <pointLight position={[-0.4, 0.1, 0.3]} color={0x8b5cf6} intensity={0.6} distance={0.6} />
        <pointLight position={[ 0.4, 0.1, 0.3]} color={0x8b5cf6} intensity={0.6} distance={0.6} />

        {/* ======= LEFT ARM ======= */}
        <group ref={armLRef} position={[-0.62, 0.25, 0]}>
          {/* Shoulder */}
          <mesh geometry={geos.shoulder} material={mats.accent} position={[0, 0.2, 0]} />
          {/* Upper arm */}
          <mesh geometry={geos.upperArm} material={mats.body} position={[0, -0.08, 0]} />
          {/* Elbow */}
          <mesh geometry={new THREE.SphereGeometry(0.09, 8, 8)} material={mats.dark} position={[0, -0.36, 0]} />
          {/* Forearm */}
          <mesh geometry={geos.foreArm} material={mats.body} position={[0, -0.63, 0]} />
          {/* Hand */}
          <mesh geometry={geos.hand} material={mats.accent} position={[0, -0.9, 0]} />
          {/* Arm accent line */}
          <mesh geometry={new THREE.BoxGeometry(0.02, 0.4, 0.02)} position={[0.07, -0.08, 0]}>
            <meshBasicMaterial color={0x00d4ff} />
          </mesh>
        </group>

        {/* ======= RIGHT ARM ======= */}
        <group ref={armRRef} position={[0.62, 0.25, 0]}>
          <mesh geometry={geos.shoulder} material={mats.accent} position={[0, 0.2, 0]} />
          <mesh geometry={geos.upperArm} material={mats.body} position={[0, -0.08, 0]} />
          <mesh geometry={new THREE.SphereGeometry(0.09, 8, 8)} material={mats.dark} position={[0, -0.36, 0]} />
          <mesh geometry={geos.foreArm} material={mats.body} position={[0, -0.63, 0]} />
          <mesh geometry={geos.hand} material={mats.accent} position={[0, -0.9, 0]} />
          <mesh geometry={new THREE.BoxGeometry(0.02, 0.4, 0.02)} position={[-0.07, -0.08, 0]}>
            <meshBasicMaterial color={0x8b5cf6} />
          </mesh>
        </group>
      </group>

      {/* ======= HIP ======= */}
      <mesh geometry={geos.hip} material={mats.dark} position={[0, -0.47, 0]} />

      {/* ======= LEFT LEG ======= */}
      <group position={[-0.22, -0.85, 0]}>
        <mesh geometry={geos.upperLeg} material={mats.body} position={[0, -0.02, 0]} castShadow />
        {/* Knee pad */}
        <mesh geometry={geos.kneePad} material={mats.accent} position={[0, -0.3, 0.06]} />
        <mesh geometry={geos.lowerLeg} material={mats.body} position={[0, -0.58, 0]} castShadow />
        {/* Shin accent */}
        <mesh geometry={new THREE.BoxGeometry(0.02, 0.3, 0.02)} position={[0, -0.58, 0.07]}>
          <meshBasicMaterial color={0x00d4ff} />
        </mesh>
        <mesh geometry={geos.foot} material={mats.dark} position={[0, -0.86, 0.05]} />
      </group>

      {/* ======= RIGHT LEG ======= */}
      <group position={[0.22, -0.85, 0]}>
        <mesh geometry={geos.upperLeg} material={mats.body} position={[0, -0.02, 0]} castShadow />
        <mesh geometry={geos.kneePad} material={mats.accent} position={[0, -0.3, 0.06]} />
        <mesh geometry={geos.lowerLeg} material={mats.body} position={[0, -0.58, 0]} castShadow />
        <mesh geometry={new THREE.BoxGeometry(0.02, 0.3, 0.02)} position={[0, -0.58, 0.07]}>
          <meshBasicMaterial color={0x8b5cf6} />
        </mesh>
        <mesh geometry={geos.foot} material={mats.dark} position={[0, -0.86, 0.05]} />
      </group>

    </group>
  );
}
