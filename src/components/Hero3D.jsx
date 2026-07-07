import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import NeuralNetwork from './NeuralNetwork';
import * as THREE from 'three';

const CameraRig = () => {
    useFrame((state) => {
        state.camera.position.lerp(
            new THREE.Vector3(state.pointer.x * 2, state.pointer.y * 2, 5),
            0.05
        );
        state.camera.lookAt(0, 0, 0);
    });
    return null;
};

const Hero3D = () => {
    return (
        <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0, zIndex: -1 }}>
            <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
                <ambientLight intensity={0.2} />
                <directionalLight position={[10, 10, 5]} intensity={2} color="#8B4513" />
                <directionalLight position={[-10, -10, -5]} intensity={1} color="#5C4033" />
                <NeuralNetwork count={40} />
                <CameraRig />
            </Canvas>
        </div>
    );
};

export default Hero3D;
