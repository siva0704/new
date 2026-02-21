import React, { useRef, useMemo } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Float, Stars, Sparkles } from '@react-three/drei';
import { useSituation, SITUATION_MODES } from '../context/SituationContext';

import { StarFieldMaterial } from './materials/StarFieldMaterial';

// Interactive Stars that react to the Black Hole's Gravity
const GravityStars = React.memo(() => {
    const starMaterial = useRef();
    const count = 2500;

    // Static attributes for particles
    const [offsets, speeds, sizes] = useMemo(() => {
        const offsets = new Float32Array(count * 3);
        const speeds = new Float32Array(count);
        const sizes = new Float32Array(count);
        for (let i = 0; i < count; i++) {
            offsets[i * 3] = (Math.random() - 0.5) * 800;
            offsets[i * 3 + 1] = (Math.random() - 0.5) * 400;
            offsets[i * 3 + 2] = (Math.random() - 0.5) * 800 - 200; // Deep space bias
            speeds[i] = Math.random() * 0.5 + 0.1;
            sizes[i] = Math.random() * 2.5 + 0.5;
        }
        return [offsets, speeds, sizes];
    }, []);

    useFrame((state) => {
        if (starMaterial.current) {
            const t = state.clock.elapsedTime;
            starMaterial.current.uTime = t;

            // Synchronize with BlackHole's drift [Math.sin(t * 0.1) * 10, Math.cos(t * 0.15) * 5, -400]
            starMaterial.current.uBlackHolePos.set(
                Math.sin(t * 0.1) * 10.0,
                Math.cos(t * 0.15) * 5.0,
                -400.0
            );
        }
    });

    return (
        <points>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={offsets}
                    itemSize={3}
                />
                <bufferAttribute
                    attach="attributes-aOffset"
                    count={count}
                    array={offsets}
                    itemSize={3}
                />
                <bufferAttribute
                    attach="attributes-aSpeed"
                    count={count}
                    array={speeds}
                    itemSize={1}
                />
                <bufferAttribute
                    attach="attributes-aSize"
                    count={count}
                    array={sizes}
                    itemSize={1}
                />
            </bufferGeometry>
            <starFieldMaterial
                ref={starMaterial}
                transparent
                depthWrite={false}
                blending={THREE.AdditiveBlending}
            />
        </points>
    );
});

// Optimization: Wrap in memo to prevent re-rendering on parent state changes (like activeLayer switching)
const OrbitalCore = React.memo(() => {
    const { mode, animationSpeed } = useSituation();
    const outerRing = useRef();
    const innerRing = useRef();
    const core = useRef();

    // Color Mapping based on Mode
    const getThemeColor = () => {
        switch (mode) {
            case SITUATION_MODES.URGENT: return '#ff3355'; // Red
            case SITUATION_MODES.REVIEW: return '#00ff9d'; // Green
            case SITUATION_MODES.ARCHIVE: return '#b026ff'; // Purple
            case SITUATION_MODES.DAILY:
            default: return '#00d4ff'; // Cyan
        }
    };

    const themeColor = getThemeColor();

    useFrame((state) => {
        const t = state.clock.elapsedTime;
        // Base speed derived from time, scaled by global animationSpeed
        // We use delta-based rotation in real app usually, but here 't' is used.
        // To support speed change properly with 't', we'd need to integrate delta. 
        // For now, simpler: just multiply the rotation factors.
        // Actually, changing speed with 't' directly causes jumps. 
        // Better: use delta.
    });

    const groupRef = useRef();

    // Switch to Delta-based animation for smooth speed changes
    useFrame((state, delta) => {
        // Multiplier
        const speed = animationSpeed || 1;
        const t = state.clock.elapsedTime;

        // Global Scene Drift
        if (groupRef.current) {
            groupRef.current.position.x = Math.sin(t * 0.05) * 0.2;
            groupRef.current.position.y = Math.cos(t * 0.08) * 0.15;
            groupRef.current.rotation.z = Math.sin(t * 0.02) * 0.05;
        }

        if (outerRing.current) {
            outerRing.current.rotation.x += delta * 0.1 * speed;
            outerRing.current.rotation.y += delta * 0.15 * speed;
        }
        if (innerRing.current) {
            innerRing.current.rotation.x -= delta * 0.2 * speed;
            innerRing.current.rotation.z += delta * 0.1 * speed;
        }
        if (core.current) {
            core.current.rotation.y += delta * 0.5 * speed;
            // Pulse speed also affected
            const time = state.clock.elapsedTime * speed;
            core.current.scale.setScalar(1 + Math.sin(time * 2) * 0.05);
        }
    });

    return (
        <group ref={groupRef}>
            {/* Optimized Starfield: Base layer + Larger stars layer */}
            {/* <Stars radius={100} depth={50} count={3300} factor={4} saturation={0} fade={false} speed={0.5} /> */}
            {/* <Stars radius={100} depth={50} count={330} factor={6} saturation={1} fade={false} speed={0.5} /> */}
            <GravityStars />
            <Sparkles count={150} scale={10} size={2} speed={0.4} opacity={0.6} color="#00d4ff" />

            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                {/* Central Energy Core - REACTIVE COLOR */}
                <mesh ref={core}>
                    <octahedronGeometry args={[1, 0]} />
                    <meshStandardMaterial color={themeColor} emissive={themeColor} emissiveIntensity={3} wireframe />
                </mesh>

                {/* Inner Ring - REACTIVE COLOR */}
                <mesh ref={innerRing}>
                    <torusGeometry args={[1.8, 0.02, 16, 100]} />
                    <meshBasicMaterial color={themeColor} transparent opacity={0.4} />
                </mesh>

                {/* Outer Gyroscope - STATIC CYAN NO MATTER THE MODE */}
                <group ref={outerRing}>
                    <mesh rotation={[Math.PI / 2, 0, 0]}>
                        <torusGeometry args={[2.5, 0.05, 16, 100]} />
                        <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={0.5} />
                    </mesh>
                    <mesh>
                        <torusGeometry args={[2.8, 0.01, 16, 100]} />
                        <meshBasicMaterial color="#00d4ff" transparent opacity={0.2} />
                    </mesh>
                </group>
            </Float>
        </group>
    );
});

export default OrbitalCore;
