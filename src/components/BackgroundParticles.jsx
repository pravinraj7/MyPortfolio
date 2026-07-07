import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';

const BackgroundRig = () => {
    useFrame((state) => {
        state.camera.position.lerp(
            new THREE.Vector3(state.pointer.x * 0.5, state.pointer.y * 0.5, 5),
            0.02
        );
    });
    return null;
};

const BackgroundParticles = () => {
    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: -1,
            pointerEvents: 'none',
        }}>
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                <ambientLight intensity={0.5} />
                <Sparkles 
                    count={300} 
                    scale={15} 
                    size={3} 
                    speed={0.2} 
                    opacity={0.4} 
                    color="#A0522D"
                />
                <BackgroundRig />
            </Canvas>
        </div>
    );
};

export default BackgroundParticles;
