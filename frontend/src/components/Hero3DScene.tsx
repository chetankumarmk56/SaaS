import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Mesh } from 'three';

function FloatingSphere({ position, color }: { position: [number, number, number]; color: string }) {
  const mesh = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    if (mesh.current) {
      mesh.current.rotation.y = clock.getElapsedTime() * 0.1;
      mesh.current.position.y = position[1] + Math.sin(clock.getElapsedTime() * 0.75) * 0.15;
    }
  });

  return (
    <mesh position={position} ref={mesh}>
      <sphereGeometry args={[0.8, 64, 64]} />
      <meshStandardMaterial emissive={color} emissiveIntensity={0.25} color="#ffffff" roughness={0.3} metalness={0.4} />
    </mesh>
  );
}

export default function Hero3DScene() {
  return (
    <div className="h-full w-full rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-500/20 via-violet-500/20 to-pink-500/20">
      <Canvas camera={{ position: [0, 1.5, 6], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight intensity={0.7} position={[3, 5, 2]} />
        <pointLight intensity={1} position={[-4, -2, -2]} color="#7c3aed" />
        <FloatingSphere position={[-1.2, 0.6, 0]} color="#a855f7" />
        <FloatingSphere position={[1.4, 0, -1]} color="#3b82f6" />
        <FloatingSphere position={[0.2, -0.8, 1]} color="#f59e0b" />
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -1.2, 0]}>
          <planeGeometry args={[10, 10]} />
          <meshStandardMaterial color="#0f172a" transparent opacity={0.15} />
        </mesh>
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
}
