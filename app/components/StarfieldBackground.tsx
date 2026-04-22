'use client';

import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function Starfield() {
  const ref = useRef<THREE.Points>(null!);
  const { mouse, viewport } = useThree();
  
  // Generate random particles
  const [positions, setPositions] = useState<Float32Array | null>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      const count = 3000;
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 20; // x
        pos[i * 3 + 1] = (Math.random() - 0.5) * 20; // y
        pos[i * 3 + 2] = (Math.random() - 0.5) * 10; // z
      }
      setPositions(pos);
    }, 0);
    return () => clearTimeout(t);
  }, []);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x -= delta / 20;
    ref.current.rotation.y -= delta / 30;
    
    // Parallax effect based on mouse
    const targetX = (mouse.x * viewport.width) / 10;
    const targetY = (mouse.y * viewport.height) / 10;
    
    ref.current.position.x += (targetX - ref.current.position.x) * 0.05;
    ref.current.position.y += (targetY - ref.current.position.y) * 0.05;
  });

  if (!positions) return null;

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#c084fc"
          size={0.02}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
}

function CartesianGrid() {
  const gridHelperX = useRef<THREE.GridHelper>(null!);
  const gridHelperY = useRef<THREE.GridHelper>(null!);
  const { mouse } = useThree();

  useFrame(() => {
    if (gridHelperX.current) {
      gridHelperX.current.rotation.z = mouse.x * 0.05;
      gridHelperX.current.rotation.x = Math.PI / 2 + mouse.y * 0.05;
    }
  });

  return (
    <group position={[0, 0, -5]}>
      {/* Dynamic Grid */}
      <gridHelper ref={gridHelperX} args={[40, 40, '#a855f7', '#3b0764']} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]} />
    </group>
  );
}

export default function StarfieldBackground() {
  return (
    <div className="fixed inset-0 z-[-1] bg-[#090314]">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
        <fog attach="fog" args={['#090314', 3, 10]} />
        <Starfield />
        <CartesianGrid />
      </Canvas>
    </div>
  );
}
