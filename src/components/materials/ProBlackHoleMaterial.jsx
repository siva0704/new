import * as THREE from 'three';
import { shaderMaterial } from '@react-three/drei';
import { extend } from '@react-three/fiber';

const ProBlackHoleMaterial = shaderMaterial(
    {
        uTime: 0,
        uResolution: new THREE.Vector2(1, 1),
        uColor: new THREE.Color('#ff6600'),
        uSpeed: 1.0,
        uFormationProgress: 0.0,
        uNoiseMap: null, // Optional noise texture
    },
    // Vertex Shader
    `
    varying vec2 vUv;
    varying vec3 vPosition;
    void main() {
        vUv = uv;
        vPosition = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
    `,
    // Fragment Shader
    `
    uniform float uTime;
    uniform vec2 uResolution;
    uniform vec3 uColor;
    uniform float uSpeed;
    uniform float uFormationProgress;
    varying vec2 vUv;
    varying vec3 vPosition;

    // Constants
    #define STEPS 40
    #define STEP_SIZE 0.2
    #define HIT_THRESHOLD 0.1

    // Interleaved Gradient Noise for Dithering
    float interleavedGradientNoise(vec2 uv) {
        vec3 magic = vec3(0.06711056, 0.00583715, 52.9829189);
        return fract(magic.z * fract(dot(uv, magic.xy)));
    }

    // Noise Function (Simplified)
    float hash(vec3 p) {
        p  = fract(p * vec3(.1031, .1030, .0973));
        p += dot(p, p.yzx + 33.33);
        return fract((p.x + p.y) * p.z);
    }

    float noise(vec3 x) {
        vec3 i = floor(x);
        vec3 f = fract(x);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
                       mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
                   mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
                       mix(hash(i + vec3(1,0,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
    }
    
    // Accretion Disk Volumetric Density
    float getDensity(vec3 p, float scale) {
        float r = length(p) / scale;
        if (r < 1.3 || r > 5.5) return 0.0;
        
        float thickness = (0.06 + (r * 0.03)) * scale;
        if (abs(p.y) > thickness) return 0.0;
        
        float angle = atan(p.z, p.x);
        float swirl = angle * 2.0 + uTime * uSpeed * (2.2 / (r + 0.1));
        
        // Layered Noise (Turbulence)
        vec3 pNoise = vec3(p.x, p.y * 8.0, p.z) + swirl;
        float n = noise(pNoise);
        n += noise(pNoise * 2.0) * 0.5;
        n *= 0.66; // Normalize
        
        float fade = smoothstep(1.3, 2.2, r) * (1.0 - smoothstep(4.5, 5.5, r));
        float verticalFade = 1.0 - smoothstep(0.0, thickness, abs(p.y));
        
        return n * fade * verticalFade * 5.0;
    }

    void main() {
        vec2 uv = vUv * 2.0 - 1.0;
        vec3 ro = vec3(0.0, 0.4, -3.2);
        vec3 rd = normalize(vec3(uv, 1.2));
        
        // Jitter ray starting position (Dithering)
        float jitter = interleavedGradientNoise(gl_FragCoord.xy);
        vec3 p = ro + rd * jitter * STEP_SIZE;
        
        vec3 col = vec3(0.0);
        float alpha = 0.0;
        vec3 velocity = rd;
        vec3 accColor = vec3(0.0);
        float accDensity = 0.0;
        
        // Formation Modifiers
        float scale = smoothstep(0.4, 1.0, uFormationProgress); // Scale disk
        float horizonSize = 0.72 * smoothstep(0.0, 0.6, uFormationProgress); // Scale event horizon
        float brightness = smoothstep(0.0, 1.0, uFormationProgress);
        
        // "Singularity Birth" - A bright flash if progress is low
        float birthFlash = (1.0 - smoothstep(0.4, 0.6, uFormationProgress)) * 5.0;
        
        for(int i = 0; i < STEPS; i++) {
            p += velocity * STEP_SIZE;
            float dist = length(p);
            
            // Event Horizon - Pure Black
            if (dist < horizonSize) { 
                alpha = 1.0; 
                break; 
            }
            
            if (accDensity > 0.98) break;

            // Realistic Gravity Bending
            float gravityStrength = 1.6 * brightness; 
            vec3 force = normalize(-p) * (gravityStrength / (dist * dist + 0.1));
            velocity += force * STEP_SIZE * 0.18;
            velocity = normalize(velocity);
            
            float dens = getDensity(p, scale);
            if (dens > 0.01 && scale > 0.01) {
                // Better color shift: Blue/White at high heat, Orange at edges
                float heat = pow(dens, 1.5) * (1.0 / (dist * 0.5 + 0.5));
                vec3 hotColor = mix(vec3(1.0, 0.3, 0.05), vec3(0.9, 0.9, 1.0), smoothstep(0.4, 1.0, heat));
                
                // Doppler shift (Reddish on one side, Bluish on the other)
                float shift = (p.x > 0.0) ? 1.1 : 0.85;
                vec3 finalDiskCol = hotColor * shift;
                
                float transmission = exp(-accDensity * 9.0);
                accColor += finalDiskCol * dens * STEP_SIZE * 3.0 * transmission * brightness;
                accDensity += dens * STEP_SIZE;
            }
        }
        
        if (alpha < 0.5) {
             // Deep space stars
             float bgn = hash(velocity * 120.0);
             col += step(0.999, bgn) * 3.0 * (1.0 - accDensity);
        }
        
        col += accColor;
        
        // Attenuated atmospheric/gravity glow (less "white" more cinematic blue)
        float glowDist = length(p);
        float horizonGlow = (0.02 * brightness) / (max(0.01, glowDist - horizonSize));
        col += horizonGlow * vec3(0.2, 0.45, 1.0) * (1.0 - accDensity);
        
        // Birth Flash
        col += birthFlash * vec3(1.0, 0.9, 0.8) * (0.05 / (length(ro-p) + 0.05));
        
        // Radial Edge Fade
        float distToEdge = length(uv);
        float edgeFade = smoothstep(1.0, 0.6, distToEdge);
        
        float finalAlpha = min(1.0, accDensity + alpha + length(col) * 0.5) * edgeFade;
        
        gl_FragColor = vec4(col, finalAlpha);
    }
    `
);

extend({ ProBlackHoleMaterial });

export { ProBlackHoleMaterial };
