import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';
import { Suspense } from 'react';
import { Box } from 'lucide-react';

function ProductModel() {
  return (
    <mesh rotation={[0, 0.5, 0]}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial
        color="#5f6f5f"
        metalness={0.6}
        roughness={0.2}
      />
    </mesh>
  );
}

function LoadingFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-kaizen-stone-100 dark:bg-kaizen-stone-800">
      <Box className="w-12 h-12 text-kaizen-stone-400 animate-pulse" />
    </div>
  );
}

export function Product3DViewer() {
  return (
    <div className="w-full h-full">
      <Suspense fallback={<LoadingFallback />}>
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
          <pointLight position={[-10, -10, -10]} />
          <ProductModel />
          <OrbitControls
            enableZoom={true}
            enablePan={false}
            minDistance={3}
            maxDistance={8}
            autoRotate
            autoRotateSpeed={2}
          />
          <Environment preset="sunset" />
        </Canvas>
      </Suspense>
    </div>
  );
}
