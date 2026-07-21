import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';

export default function WatchModel({ modelPath,scale=1 }) {
  const meshRef = useRef();

  // Load the 3D GLTF/GLB model from the public folder
  const { scene } = useGLTF(modelPath);

  // Slow continuous rotation animation
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
    }
  });

  return (
    <primitive 
      ref={meshRef} 
      object={scene.clone()} 
      scale={scale} 
      position={[0, 0, 0]} 
    />
  );
}

// Preload models for smoother transitions between slides
useGLTF.preload('/models/watch1.glb');
useGLTF.preload('/models/watch2.glb');
useGLTF.preload('/models/watch1.glb');