import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group, Mesh, Vector3, Color } from 'three';
import { Float } from '@react-three/drei';

interface ThreeSphereSystemProps {
  uncertaintyLevel: number; // 0 to 1
}

const ThreeSphereSystem: React.FC<ThreeSphereSystemProps> = ({ uncertaintyLevel }) => {
  const groupRef = useRef<Group>(null);
  const sphere1Ref = useRef<Mesh>(null);
  const sphere2Ref = useRef<Mesh>(null);
  const sphere3Ref = useRef<Mesh>(null);
  const glowRef = useRef<Mesh>(null);

  // Animation constants
  const speed = 0.5;
  const breatheSpeed = 0.8;
  const baseRadius = 1.8;

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      // Rotate the entire system
      groupRef.current.rotation.y = t * speed * 0.2;
      groupRef.current.rotation.z = Math.sin(t * 0.1) * 0.1;
    }

    // Calculate breathing offset
    const offset = Math.sin(t * breatheSpeed) * 0.6 + 0.2; // varies between -0.4 and 0.8 roughly
    
    // Positions for triangular formation
    // Sphere 1: Top
    if (sphere1Ref.current) {
        sphere1Ref.current.position.y = (baseRadius - offset) * 1;
        sphere1Ref.current.position.x = 0;
    }
    // Sphere 2: Bottom Right
    if (sphere2Ref.current) {
        sphere2Ref.current.position.y = (baseRadius - offset) * -0.5;
        sphere2Ref.current.position.x = (baseRadius - offset) * 0.866;
    }
    // Sphere 3: Bottom Left
    if (sphere3Ref.current) {
        sphere3Ref.current.position.y = (baseRadius - offset) * -0.5;
        sphere3Ref.current.position.x = (baseRadius - offset) * -0.866;
    }

    // Pulse the glow
    if (glowRef.current) {
      // Base scale pulse
      const glowScale = 4.5 + Math.sin(t * 0.5) * 0.2 + (uncertaintyLevel * 0.5);
      glowRef.current.scale.setScalar(glowScale);
      
      // Update opacity based on uncertainty
      const material = glowRef.current.material as any;
      if (material) {
        // Target opacity
        const targetOpacity = 0.05 + (uncertaintyLevel * 0.15);
        material.opacity += (targetOpacity - material.opacity) * 0.1;
      }
    }
  });

  return (
    <group ref={groupRef}>
      {/* 3 Main Spheres */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <group>
            <mesh ref={sphere1Ref}>
                <sphereGeometry args={[1.5, 64, 64]} />
                <meshPhysicalMaterial 
                    color="#00ffff" 
                    roughness={0.1} 
                    transmission={0.6} 
                    thickness={2}
                    ior={1.5}
                    emissive="#004444"
                    emissiveIntensity={0.5}
                    transparent
                />
            </mesh>
            <mesh ref={sphere2Ref}>
                <sphereGeometry args={[1.5, 64, 64]} />
                <meshPhysicalMaterial 
                    color="#ff00ff" 
                    roughness={0.1} 
                    transmission={0.6} 
                    thickness={2}
                    ior={1.5}
                    emissive="#440044"
                    emissiveIntensity={0.5}
                    transparent
                />
            </mesh>
            <mesh ref={sphere3Ref}>
                <sphereGeometry args={[1.5, 64, 64]} />
                <meshPhysicalMaterial 
                    color="#ffff00" 
                    roughness={0.1} 
                    transmission={0.6} 
                    thickness={2}
                    ior={1.5}
                    emissive="#444400"
                    emissiveIntensity={0.5}
                    transparent
                />
            </mesh>
        </group>
      </Float>

      {/* Uncertainty Glow Sphere */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial 
            color="#ffffff" 
            transparent 
            opacity={0.1} 
            depthWrite={false}
            side={2} // DoubleSide
            wireframe={true}
        />
      </mesh>
      
      {/* Core light to make intersections glow */}
      <pointLight position={[0,0,0]} intensity={2} color="white" distance={10} decay={2} />
    </group>
  );
};

export default ThreeSphereSystem;