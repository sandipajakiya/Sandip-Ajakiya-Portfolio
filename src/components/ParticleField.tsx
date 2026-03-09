import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function Particles() {
  const meshRef = useRef<THREE.Points>(null);
  const count = 1500;

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cyan = new THREE.Color('hsl(187, 100%, 45%)');
    const purple = new THREE.Color('hsl(270, 80%, 65%)');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;

      const mix = Math.random();
      const color = cyan.clone().lerp(purple, mix);
      col[i * 3] = color.r;
      col[i * 3 + 1] = color.g;
      col[i * 3 + 2] = color.b;
    }
    return [pos, col];
  }, []);

  const scrollYRef = useRef(0);

  // Smooth scroll sync via raf
  useFrame((state) => {
    if (!meshRef.current) return;
    
    // Smooth scroll interpolation
    scrollYRef.current += (window.scrollY - scrollYRef.current) * 0.1;
    const scrollFactor = scrollYRef.current * 0.001;

    meshRef.current.position.y = scrollFactor * 2; // move field up as we scroll down
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.02 + scrollFactor * 0.5;
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.1 + scrollFactor * 0.2;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

const ParticleField = () => {
  return (
    <div className="fixed inset-0 z-0" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true }}
      >
        <Particles />
      </Canvas>
    </div>
  );
};

export default ParticleField;
