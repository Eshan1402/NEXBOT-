import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * ParticleField — Floating neon particles in the background.
 * Count is reduced on mobile for performance.
 */
export default function ParticleField({ count = 120 }) {
  const meshRef = useRef();

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const blueColor  = new THREE.Color(0x00d4ff);
    const purpleColor = new THREE.Color(0x8b5cf6);
    const cyanColor  = new THREE.Color(0x06ffd4);

    for (let i = 0; i < count; i++) {
      // Spread particles in a wide volume around the scene
      pos[i * 3]     = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;

      // Random color: blue, purple, or cyan
      const c = Math.random();
      const chosenColor = c < 0.5 ? blueColor : c < 0.8 ? purpleColor : cyanColor;
      col[i * 3]     = chosenColor.r;
      col[i * 3 + 1] = chosenColor.g;
      col[i * 3 + 2] = chosenColor.b;
    }
    return [pos, col];
  }, [count]);

  // Drift particles upward slowly, wrap around
  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const pos = meshRef.current.geometry.attributes.position;
    for (let i = 0; i < count; i++) {
      pos.array[i * 3 + 1] += delta * (0.05 + Math.random() * 0.02);
      // Wrap around
      if (pos.array[i * 3 + 1] > 7) {
        pos.array[i * 3 + 1] = -7;
      }
    }
    pos.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={count}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          array={colors}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
}
