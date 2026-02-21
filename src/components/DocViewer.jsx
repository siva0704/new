import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import GlassCard from './GlassCard';
import CyberButton from './CyberButton';
import { Box, Eye } from 'lucide-react';

const DocViewer3D = () => {
    return (
        <Canvas className="h-full w-full">
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} />
            <OrbitControls enableZoom={true} />
            <mesh rotation={[0, 0, 0]}>
                <boxGeometry args={[3, 4, 0.1]} />
                <meshStandardMaterial color="#ffffff" />
            </mesh>
            {/* Simulation of text lines on the page */}
            <mesh position={[0, 1, 0.06]}>
                <planeGeometry args={[2, 0.2]} />
                <meshBasicMaterial color="#333" />
            </mesh>
            <mesh position={[0, 0.5, 0.06]}>
                <planeGeometry args={[2.5, 0.05]} />
                <meshBasicMaterial color="#999" />
            </mesh>
            <mesh position={[0, 0.3, 0.06]}>
                <planeGeometry args={[2.5, 0.05]} />
                <meshBasicMaterial color="#999" />
            </mesh>
        </Canvas>
    );
};

const DocViewer = ({ documentId }) => {
    const [mode, setMode] = useState('2d'); // '2d' | '3d'

    return (
        <div className="flex flex-col h-full gap-4">
            <div className="flex justify-end gap-2">
                <div className="bg-bg-deep rounded-lg p-1 flex border border-white-line">
                    <button
                        onClick={() => setMode('2d')}
                        className={`px-3 py-1 rounded text-xs font-bold transition-all ${mode === '2d' ? 'bg-cyber-blue text-bg-void' : 'text-white-dim hover:text-white-soft'}`}
                    >
                        2D VIEW
                    </button>
                    <button
                        onClick={() => setMode('3d')}
                        className={`px-3 py-1 rounded text-xs font-bold transition-all ${mode === '3d' ? 'bg-cyber-blue text-bg-void' : 'text-white-dim hover:text-white-soft'}`}
                    >
                        3D PREVIEW
                    </button>
                </div>
            </div>

            <GlassCard className="flex-1 min-h-[500px] relative overflow-hidden bg-white/5">
                {mode === '2d' ? (
                    <div className="p-8 h-full overflow-y-auto bg-white text-black font-body">
                        <h1 className="text-3xl font-bold mb-4 font-display">Contract Agreement v2.1 (ID: {documentId})</h1>
                        <p className="mb-4">This is a placeholder for the document content. In a real application, this would render PDF or formatted text.</p>
                        <div className="space-y-2 opacity-50">
                            <div className="h-4 bg-gray-300 w-full rounded"></div>
                            <div className="h-4 bg-gray-300 w-5/6 rounded"></div>
                            <div className="h-4 bg-gray-300 w-4/6 rounded"></div>
                            <div className="h-4 bg-gray-300 w-full rounded"></div>
                        </div>
                    </div>
                ) : (
                    <div className="h-full w-full">
                        <DocViewer3D />
                    </div>
                )}
            </GlassCard>
        </div>
    );
};

export default DocViewer;
