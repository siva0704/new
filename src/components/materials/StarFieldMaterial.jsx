import * as THREE from 'three';
import { shaderMaterial } from '@react-three/drei';
import { extend } from '@react-three/fiber';

const StarFieldMaterial = shaderMaterial(
    {
        uTime: 0,
        uColor: new THREE.Color('#ffffff'),
        uBlackHolePos: new THREE.Vector3(0, 0, -400),
    },
    // Vertex Shader
    `
    uniform float uTime;
    uniform vec3 uBlackHolePos;
    attribute float aSpeed;
    attribute float aSize;
    attribute vec3 aOffset;
    varying float vOpacity;

    void main() {
        // Gravity Swirl & Pull logic
        vec3 pos = aOffset;
        
        // Swirl
        float angle = uTime * 0.2 * aSpeed;
        float s = sin(angle);
        float c = cos(angle);
        
        // Rotate around Y relative to Black Hole center
        vec3 relPos = pos - uBlackHolePos;
        float rx = relPos.x * c - relPos.z * s;
        float rz = relPos.x * s + relPos.z * c;
        relPos.x = rx;
        relPos.z = rz;
        
        // Gravity Pull (Inverse square-ish)
        float dist = length(relPos);
        float force = 1.0 / (dist * 0.1 + 1.0);
        relPos = normalize(relPos) * (dist * (1.0 - force * 0.02 * aSpeed));
        
        // Re-center
        pos = relPos + uBlackHolePos;

        // Flicker effect
        vOpacity = 0.4 + 0.6 * sin(uTime * 2.0 + aOffset.x);

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_PointSize = aSize * (300.0 / -mvPosition.z);
        gl_Position = projectionMatrix * mvPosition;
    }
    `,
    // Fragment Shader
    `
    uniform vec3 uColor;
    varying float vOpacity;

    void main() {
        // Circular mask for points
        float dist = distance(gl_PointCoord, vec2(0.5));
        if (dist > 0.5) discard;
        
        // Soft glow
        float glow = 1.0 - smoothstep(0.0, 0.5, dist);
        gl_FragColor = vec4(uColor, glow * vOpacity);
    }
    `
);

extend({ StarFieldMaterial });

export { StarFieldMaterial };
