import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

const MovingGrid = () => {
    const gridRef = useRef();

    useFrame((state) => {
        if (gridRef.current) {
            // Move grid towards camera to simulate forward movement
            gridRef.current.position.z = (state.clock.getElapsedTime() * 0.5) % 1;
        }
    });

    return (
        <group ref={gridRef} rotation={[Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
            <gridHelper args={[60, 60, 0x00d4ff, 0x00d4ff]} position={[0, 0, 0]} />
            <gridHelper args={[60, 60, 0x00d4ff, 0x00d4ff]} position={[0, 1, 0]} />
        </group>
    );
};

const Particles = ({ count = 100 }) => {
    const mesh = useRef();

    const dummy = useMemo(() => new THREE.Object3D(), []);
    const particles = useMemo(() => {
        const temp = [];
        for (let i = 0; i < count; i++) {
            const t = Math.random() * 100;
            const factor = 20 + Math.random() * 100;
            const speed = 0.01 + Math.random() / 200;
            const xFactor = -50 + Math.random() * 100;
            const yFactor = -50 + Math.random() * 100;
            const zFactor = -50 + Math.random() * 100;
            temp.push({ t, factor, speed, xFactor, yFactor, zFactor, mx: 0, my: 0 });
        }
        return temp;
    }, [count]);

    useFrame((state) => {
        particles.forEach((particle, i) => {
            let { t, factor, speed, xFactor, yFactor, zFactor } = particle;
            t = particle.t += speed / 2;
            const a = Math.cos(t) + Math.sin(t * 1) / 10;
            const b = Math.sin(t) + Math.cos(t * 2) / 10;
            const s = Math.cos(t);

            dummy.position.set(
                (particle.mx / 10) * a + xFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 1) * factor) / 10,
                (particle.my / 10) * b + yFactor + Math.sin((t / 10) * factor) + (Math.cos(t * 2) * factor) / 10,
                (particle.my / 10) * b + zFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 3) * factor) / 10
            );
            dummy.scale.set(s, s, s);
            dummy.rotation.set(s * 5, s * 5, s * 5);
            dummy.updateMatrix();
            mesh.current.setMatrixAt(i, dummy.matrix);
        });
        mesh.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <instancedMesh ref={mesh} args={[null, null, count]}>
            <dodecahedronGeometry args={[0.2, 0]} />
            <meshPhongMaterial color="#00d4ff" transparent opacity={0.4} />
        </instancedMesh>
    );
};

const GridBackground = () => {
    return (
        <div className="absolute inset-0 w-full h-full -z-10 bg-bg-void">
            <Canvas camera={{ position: [0, 0, 15], fov: 75 }}>
                <fog attach="fog" args={['#020408', 5, 25]} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#00d4ff" />

                <MovingGrid />
                <Particles count={150} />
            </Canvas>

            {/* Overlay gradient to fade out edges */}
            <div className="absolute inset-0 bg-radial-gradient from-transparent via-bg-void/50 to-bg-void pointer-events-none" />
        </div>
    );
};

export default GridBackground;
