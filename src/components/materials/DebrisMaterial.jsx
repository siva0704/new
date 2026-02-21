import * as THREE from 'three';
import { shaderMaterial } from '@react-three/drei';
import { extend } from '@react-three/fiber';

const DebrisMaterial = shaderMaterial(
    {
        uTime: 0,
        uAnimationSpeed: 1.0,
    },
    // Vertex Shader
    `
    uniform float uTime;
    uniform float uAnimationSpeed;
    attribute vec3 aInitialPos;
    attribute float aOffset;
    attribute float aCreatedTime;
    varying float vOpacity;

    void main() {
        // Progress based on uTime and aCreatedTime (ms -> seconds)
        // Since we pass Date.now() in JS, we need to handle that or pass uTime as absolute
        // Better: Pass progress as an attribute from JS if it's item-specific, 
        // OR pass aStartTIme and uCurrentTime.
        
        float progress = (uTime - aCreatedTime) / 3.5; // 3.5s duration
        progress = clamp(progress, 0.0, 1.0);
        float t = progress * progress * progress;

        // Spiral Logic
        float startRadius = 35.0;
        float endRadius = 1.0;
        float currentRadius = mix(startRadius, endRadius, t);
        
        float angle = t * 25.0 + aOffset;
        
        vec3 pos;
        pos.x = cos(angle) * currentRadius;
        pos.z = sin(angle) * currentRadius;
        pos.y = sin(angle * 3.0) * 0.2 * (1.0 - t);

        // Spaghettification
        // Apply scaling in vertex shader is tricky with instances if not using modelMatrix
        // But here we can just modify 'position' before projection
        vec3 transformed = position;
        float stretch = 1.0 + (t * 20.0);
        float width = max(0.1, 1.0 - t);
        
        // Only stretch along the "forward" (lookAt) vector? 
        // Simplest: stretch along Z and shrink X,Y
        transformed.x *= width;
        transformed.y *= width;
        transformed.z *= stretch;

        // Alignment (lookAt 0,0,0 approximation)
        // For debris, just scaling is often enough if they are small
        
        vec4 mvPosition = modelViewMatrix * vec4(pos + transformed, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        vOpacity = 1.0 - t;
    }
    `,
    // Fragment Shader
    `
    varying float vOpacity;
    void main() {
        gl_FragColor = vec4(1.0, 0.4, 0.0, vOpacity); // Glowing orange debris
    }
    `
);

extend({ DebrisMaterial });

export { DebrisMaterial };
