import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows } from '@react-three/drei';
import NexbotRobot from './NexbotRobot';
import ParticleField from './ParticleField';

/**
 * RobotScene — The R3F canvas that houses the robot.
 * Props:
 *   mousePos: { x, y } normalized to [-1, 1]
 *   scrollY:  number
 *   isMobile: boolean
 */
export default function RobotScene({ mousePos, scrollY, isMobile }) {
  return (
    <Canvas
      camera={{ position: [0.3, 0.1, 5.5], fov: 42 }}
      gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      {/* Ambient fill */}
      <ambientLight intensity={0.2} />

      {/* Key light — cool white front */}
      <directionalLight
        position={[1, 3, 3]}
        intensity={1.0}
        color={0xccccff}
      />

      {/* Rim light left — vivid violet */}
      <pointLight position={[-3, 1, -1]} color={0x8b5cf6} intensity={5} distance={7} />

      {/* Rim light right — electric cyan */}
      <pointLight position={[3, 0.5, -1]} color={0x22d3ee} intensity={3} distance={6} />

      {/* Underlight — emerald tint */}
      <pointLight position={[0, -2, 1]} color={0x34d399} intensity={1.2} distance={4} />

      {/* Back fill — deep violet */}
      <pointLight position={[0, 2, -3]} color={0x4c1d95} intensity={3} distance={5} />

      {/* Floating particles */}
      {!isMobile && <ParticleField count={100} />}

      {/* The robot */}
      <Suspense fallback={null}>
        <NexbotRobot mousePos={mousePos} scrollY={scrollY} />
      </Suspense>

      {/* Subtle ground shadow */}
      <ContactShadows
        position={[0.3, -1.85, 0]}
        opacity={0.35}
        scale={4}
        blur={2.5}
        color="#8b5cf6"
        far={2}
      />
    </Canvas>
  );
}
