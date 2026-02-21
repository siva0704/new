import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const NeuralNetwork = () => {
    const group = useRef();

    // Generate random nodes
    const nodes = useMemo(() => {
        const temp = [];
        for (let i = 0; i < 50; i++) {
            temp.push({
                position: new THREE.Vector3(
                    (Math.random() - 0.5) * 10,
                    (Math.random() - 0.5) * 10,
                    (Math.random() - 0.5) * 10
                ),
                velocity: new THREE.Vector3(
                    (Math.random() - 0.5) * 0.02,
                    (Math.random() - 0.5) * 0.02,
                    (Math.random() - 0.5) * 0.02
                )
            });
        }
        return temp;
    }, []);

    const linesGeometry = useMemo(() => new THREE.BufferGeometry(), []);

    useFrame(() => {
        if (!group.current) return;

        // Update node positions
        nodes.forEach(node => {
            node.position.add(node.velocity);
            if (node.position.distanceTo(new THREE.Vector3(0, 0, 0)) > 6) {
                node.velocity.negate();
            }
        });

        // Update lines
        const positions = [];
        nodes.forEach((node, i) => {
            nodes.forEach((otherNode, j) => {
                if (i < j) {
                    const dist = node.position.distanceTo(otherNode.position);
                    if (dist < 3) {
                        positions.push(
                            node.position.x, node.position.y, node.position.z,
                            otherNode.position.x, otherNode.position.y, otherNode.position.z
                        );
                    }
                }
            });
        });

        linesGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    });

    return (
        <group ref={group}>
            {nodes.map((node, i) => (
                <mesh key={i} position={node.position}>
                    <sphereGeometry args={[0.05, 16, 16]} />
                    <meshBasicMaterial color="#00d4ff" />
                </mesh>
            ))}
            <lineSegments geometry={linesGeometry}>
                <lineBasicMaterial color="#00d4ff" transparent opacity={0.2} />
            </lineSegments>
        </group>
    );
};

const NetworkBackground = () => {
    return (
        <div className="absolute inset-0 w-full h-full -z-10 bg-bg-void">
            <Canvas camera={{ position: [0, 0, 8] }}>
                <fog attach="fog" args={['#020408', 5, 15]} />
                <NeuralNetwork />
                <ambientLight intensity={0.5} />
            </Canvas>
            <div className="absolute inset-0 bg-radial-gradient from-transparent via-bg-void/80 to-bg-void pointer-events-none" />
        </div>
    );
};

export default NetworkBackground;
