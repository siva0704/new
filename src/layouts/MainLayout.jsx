import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import CyberSidebar from '../components/CyberSidebar';
import CyberTopBar from '../components/CyberTopBar';
import OrbitalCore from '../components/OrbitalCore';
import BlackHole from '../components/BlackHole';
import clsx from 'clsx';
import { useSituation, SITUATION_MODES } from '../context/SituationContext';

const MainLayout = () => {
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const { mode } = useSituation();

    // Mode specific styles for the layout container
    const modeStyles = {
        [SITUATION_MODES.URGENT]: "border-t-4 border-brand-danger",
        [SITUATION_MODES.DAILY]: "",
        [SITUATION_MODES.REVIEW]: "border-l-4 border-cyber-accent",
        [SITUATION_MODES.ARCHIVE]: "grayscale-[0.5]",
    };

    return (
        <div className={clsx("flex min-h-screen bg-bg-void text-white-soft relative overflow-hidden font-body", modeStyles[mode])}>

            {/* Global 3D Background - Continuous WebGL Context */}
            <div className="fixed inset-0 z-0 h-screen w-screen bg-black">
                <Canvas
                    camera={{ position: [0, 0, 6], fov: 45 }}
                    dpr={[1, 1.5]} // Cap resolution for Retina/MacBook
                    gl={{
                        antialias: false,
                        powerPreference: "high-performance",
                        stencil: false,
                        alpha: false, // Solid black background is faster
                    }}
                    performance={{ min: 0.5 }}
                >
                    <color attach="background" args={['#000000']} />
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} intensity={1} color="#00d4ff" />

                    {/* The Core System */}
                    <OrbitalCore />

                    {/* The Void / Trash / Black Hole - Extreme Background Depth */}
                    <BlackHole position={[0, 0, -400]} scale={1.2} />

                    <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} autoRotateSpeed={0.5} />
                </Canvas>
            </div>

            {/* Frost/Glass Overlay to ensure text readability */}
            {/* Frost/Glass Overlay - Removed for better visibility of 3D elements */}
            {/* <div className="fixed inset-0 z-0 pointer-events-none bg-bg-void/60 backdrop-blur-[2px]" /> */}

            <div className="relative z-20 flex h-full w-full">
                <CyberSidebar />

                {/* Mobile Sidebar Overlay */}
                {showMobileMenu && (
                    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm md:hidden" onClick={() => setShowMobileMenu(false)}>
                        <div className="w-64 h-full bg-bg-deep border-r border-cyber-blue" onClick={e => e.stopPropagation()}>
                            <CyberSidebar />
                        </div>
                    </div>
                )}

                <div className="flex-1 flex flex-col relative h-full overflow-hidden">
                    <CyberTopBar setShowMobileMenu={setShowMobileMenu} />

                    <main className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-cyber-blue/20 scrollbar-track-transparent">
                        <Outlet />
                    </main>
                </div>
            </div>
        </div>
    );
};
export default MainLayout;
