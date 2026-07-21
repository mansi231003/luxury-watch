import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';
import WatchModel from './WatchModel';

export default function WatchCanvas({ modelPath,scale=1 }) {
  return (
    <div className="watch-canvas-wrapper">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} onContextMenu={(e)=>e.stopPropagation()}>
        {/* Suspense is required while the 3D model loads */}
        <Suspense fallback={null}>
          <Stage environment="city" intensity={0.6} adjustCamera={true}>
            <WatchModel modelPath={modelPath} scale={scale} />
          </Stage>
        </Suspense>
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.5} mouseButtons={{
            LEFT:1,MIDDLE:0,RIGHT:null
        }} />
      </Canvas>
    </div>
  );
}