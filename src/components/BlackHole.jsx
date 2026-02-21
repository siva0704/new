import { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree, extend } from '@react-three/fiber';
import { Sphere, Plane } from '@react-three/drei';
import * as THREE from 'three';
import { useBlackHole, BH_PHASES, BH_CONSTANTS } from '../context/BlackHoleContext';
import { useSituation } from '../context/SituationContext';
import { ProBlackHoleMaterial } from './materials/ProBlackHoleMaterial';

// Register the custom material
extend({ ProBlackHoleMaterial });

const ProBlackHole = ({ phase, animationSpeed }) => {
    const materialRef = useRef();
    const { size } = useThree();

    const planeRef = useRef();

    useFrame((state, delta) => {
        if (!materialRef.current) return;

        // Update Time
        const t = state.clock.elapsedTime;
        materialRef.current.uTime = t;
        materialRef.current.uSpeed = animationSpeed;
        materialRef.current.uResolution.set(size.width, size.height);

        // Procedural Drift - Slow wandering in space
        if (planeRef.current) {
            planeRef.current.position.x = Math.sin(t * 0.1) * 10.0;
            planeRef.current.position.y = Math.cos(t * 0.15) * 5.0;
        }

        // Formation Logic
        if (phase === BH_PHASES.FORMATION) {
            // elapsedTime might not start at 0 if the canvas was already running?
            // Usually state.clock.elapsedTime is fine for initial mount.
            const progress = Math.min(state.clock.elapsedTime / (BH_CONSTANTS.FORMATION_DURATION / 1000), 1);
            materialRef.current.uFormationProgress = progress;
        } else {
            materialRef.current.uFormationProgress = 1.0;
        }
    });

    return (
        <Plane ref={planeRef} args={[100, 100]} rotation={[0, 0, 0]}>
            <proBlackHoleMaterial
                ref={materialRef}
                transparent
                depthWrite={false}
                side={THREE.DoubleSide}
                blending={THREE.AdditiveBlending}
            />
        </Plane>
    );
};

const HawkingFlash = ({ active }) => {
    const ref = useRef();
    const lightRef = useRef();

    useFrame((state, delta) => {
        if (!active) {
            if (ref.current) {
                ref.current.scale.set(0, 0, 0);
                ref.current.material.opacity = 0;
            }
            if (lightRef.current) lightRef.current.intensity = 0;
            return;
        }

        if (ref.current) {
            const currentScale = ref.current.scale.x;
            const targetScale = 25;
            const lerpSpeed = delta * 8;

            const newScale = THREE.MathUtils.lerp(currentScale, targetScale, lerpSpeed);
            ref.current.scale.set(newScale, newScale, newScale);
            ref.current.material.opacity = THREE.MathUtils.lerp(ref.current.material.opacity, 0, delta * 3);
        }

        if (lightRef.current) {
            lightRef.current.intensity = THREE.MathUtils.lerp(lightRef.current.intensity, 0, delta * 4);
        }
    });

    useEffect(() => {
        if (active && ref.current && lightRef.current) {
            ref.current.scale.set(1, 1, 1);
            ref.current.material.opacity = 1;
            lightRef.current.intensity = 50;
        }
    }, [active]);

    return (
        <>
            <Sphere args={[1, 32, 32]} ref={ref}>
                <meshBasicMaterial color="#ccccff" transparent opacity={0} blending={THREE.AdditiveBlending} />
            </Sphere>
            <pointLight ref={lightRef} color="#0088ff" distance={80} decay={2} intensity={0} />
        </>
    );
};

import { DebrisMaterial } from './materials/DebrisMaterial';

// Instanced Mesh for High Performance Debris
const DebrisField = ({ trashItems, animationSpeed = 1 }) => {
    const materialRef = useRef();
    const count = 1000;

    // Attributes
    const [offsets, createdTimes] = useMemo(() => {
        const offsets = new Float32Array(count);
        const createdTimes = new Float32Array(count);
        for (let i = 0; i < count; i++) {
            offsets[i] = i * 0.5;
            createdTimes[i] = 0; // Inactive
        }
        return [offsets, createdTimes];
    }, []);

    // Update createdTimes when trashItems change
    const activeTimes = useMemo(() => {
        const times = new Float32Array(count);
        trashItems.forEach((item, i) => {
            if (i < count) {
                // We need relative time since state.clock starting time
                // But easier is just to pass the current state.clock.elapsedTime at creation
                // Let's assume item.createdAt is compatible or we use a ref to track
                times[i] = (Date.now() - item.createdAt) / 1000; // rough approximation
            }
        });
        return times;
    }, [trashItems]);

    useFrame((state) => {
        if (materialRef.current) {
            materialRef.current.uTime = state.clock.elapsedTime;
            materialRef.current.uAnimationSpeed = animationSpeed;
        }
    });

    return (
        <instancedMesh args={[null, null, count]}>
            <octahedronGeometry args={[0.2, 0]}>
                <bufferAttribute
                    attach="attributes-aOffset"
                    count={count}
                    array={offsets}
                    itemSize={1}
                />
                <bufferAttribute
                    attach="attributes-aCreatedTime"
                    count={count}
                    array={activeTimes}
                    itemSize={1}
                />
            </octahedronGeometry>
            <debrisMaterial ref={materialRef} transparent additiveBlending />
        </instancedMesh>
    );
};


const BlackHole = ({ position = [-50, 20, -100], scale = 5 }) => {
    const { trashItems, phase } = useBlackHole();
    const { animationSpeed } = useSituation();

    return (
        <group position={position} scale={scale}>
            {/* The Pro GLSL Black Hole (Singularity + Disk + Lensing) */}
            <ProBlackHole phase={phase} animationSpeed={animationSpeed} />

            <HawkingFlash active={phase === BH_PHASES.HAWKING} />

            {/* Particle Debris (Trash items) - Rendered ON TOP of the black hole shader */}
            <DebrisField trashItems={trashItems} animationSpeed={animationSpeed} />

            {/* Ambient Point Light for Scene Interaction */}
            <pointLight
                color="#ff6600"
                distance={40}
                decay={2}
                intensity={phase === BH_PHASES.ATTRACTING ? 4 : 2}
            />
        </group>
    );
};

export default BlackHole;
