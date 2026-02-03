import React, { useRef, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { View, PerspectiveCamera, Environment, CameraControls } from '@react-three/drei';
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import ThreeSphereSystem from './ThreeSphereSystem';
import { CameraPosition } from '../types';

interface ExperienceProps {
  mainContainerRef: React.RefObject<HTMLDivElement>;
  miniRefs: React.RefObject<HTMLDivElement>[];
  mainCameraPos: [number, number, number];
  miniViewsConfig: CameraPosition[];
  uncertaintyLevel: number;
}

const Experience: React.FC<ExperienceProps> = ({ 
  mainContainerRef, 
  miniRefs, 
  mainCameraPos, 
  miniViewsConfig,
  uncertaintyLevel
}) => {
  
  return (
    <Canvas
      className="fixed inset-0 pointer-events-none"
      eventSource={document.getElementById('root')!}
      shadows
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
    >
        {/* Global Lighting & Environment */}
        <ambientLight intensity={0.2} />
        <Environment preset="night" blur={0.8} background={false} />

        {/* --- MAIN VIEW --- */}
        <View track={mainContainerRef as React.MutableRefObject<HTMLElement>}>
            <color attach="background" args={['#050505']} />
            <PerspectiveCamera makeDefault position={[0, 0, 12]} fov={45} />
            <MainCameraHandler targetPosition={mainCameraPos} />
            
            <ThreeSphereSystem uncertaintyLevel={uncertaintyLevel} />

            {/* Post Processing for Main View */}
            <EffectComposer>
                <Bloom luminanceThreshold={1} mipmapBlur intensity={1.5} radius={0.4} />
                <Noise opacity={0.05} />
                <Vignette eskil={false} offset={0.1} darkness={0.5} />
            </EffectComposer>
        </View>

        {/* --- MINI VIEWS --- */}
        {miniViewsConfig.map((config, index) => (
            <View key={config.id} track={miniRefs[index] as React.MutableRefObject<HTMLElement>}>
                <color attach="background" args={['#111']} />
                <PerspectiveCamera makeDefault position={config.position as any} fov={60} />
                {/* Fixed camera, look at center */}
                <CameraControls 
                    enabled={false} // Disable interaction for mini views
                    minPolarAngle={0} 
                    maxPolarAngle={Math.PI}
                />
                
                {/* Simplified lighting for mini views */}
                <ambientLight intensity={1} />
                <ThreeSphereSystem uncertaintyLevel={0} /> {/* No uncertainty visual in reference views */}
            </View>
        ))}
    </Canvas>
  );
};

// Component to animate the main camera smoothly
const MainCameraHandler = ({ targetPosition }: { targetPosition: [number, number, number] }) => {
    const controlsRef = useRef<CameraControls>(null);
    const vec = new THREE.Vector3();

    useEffect(() => {
        if (controlsRef.current) {
            controlsRef.current.setLookAt(
                targetPosition[0], targetPosition[1], targetPosition[2],
                0, 0, 0,
                true // animate
            );
        }
    }, [targetPosition]);

    return <CameraControls ref={controlsRef} minDistance={5} maxDistance={20} />;
};

export default Experience;