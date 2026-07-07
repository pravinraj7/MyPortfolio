import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line, Sphere } from '@react-three/drei';
import * as THREE from 'three';

const NeuralNetwork = ({ count = 30 }) => {
    const group = useRef();
    
    // Generate random nodes
    const nodes = useMemo(() => {
        const positions = [];
        for (let i = 0; i < count; i++) {
            positions.push(new THREE.Vector3(
                (Math.random() - 0.5) * 8,
                (Math.random() - 0.5) * 8,
                (Math.random() - 0.5) * 8
            ));
        }
        return positions;
    }, [count]);

    // Generate connections (edges)
    const lines = useMemo(() => {
        const connections = [];
        for (let i = 0; i < count; i++) {
            for (let j = i + 1; j < count; j++) {
                const dist = nodes[i].distanceTo(nodes[j]);
                if (dist < 3) {
                    connections.push([nodes[i], nodes[j]]);
                }
            }
        }
        return connections;
    }, [nodes, count]);

    useFrame((state) => {
        if (group.current) {
            group.current.rotation.y = state.clock.getElapsedTime() * 0.05;
            group.current.rotation.x = state.clock.getElapsedTime() * 0.02;
        }
    });

    return (
        <group ref={group}>
            {nodes.map((pos, i) => (
                <Sphere key={`node-${i}`} position={pos} args={[0.08, 16, 16]}>
                    <meshStandardMaterial color="#8B4513" emissive="#8B4513" emissiveIntensity={2} toneMapped={false} />
                </Sphere>
            ))}
            {lines.map((pts, i) => (
                <Line 
                    key={`line-${i}`} 
                    points={pts} 
                    color="#5C4033" 
                    lineWidth={1} 
                    transparent 
                    opacity={0.3} 
                />
            ))}
        </group>
    );
};

export default NeuralNetwork;
