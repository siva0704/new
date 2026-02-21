import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import GridBackground from '../components/GridBackground';
import CyberButton from '../components/CyberButton';
import { ShieldCheck, ChevronRight } from 'lucide-react';

const Splash = () => {
    const navigate = useNavigate();

    return (
        <div className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center text-white-soft">
            <GridBackground />

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="z-10 flex flex-col items-center gap-6"
            >
                <div className="flex items-center gap-4 mb-4">
                    {/* Animated Logo */}
                    <motion.div
                        initial={{ rotate: -180, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        transition={{ duration: 0.8, type: "spring" }}
                        className="relative w-16 h-16 border-2 border-cyber-blue rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(0,212,255,0.5)]"
                    >
                        <div className="w-12 h-12 border border-cyber-accent rotate-45" />
                        <div className="absolute w-2 h-2 bg-white rounded-full animate-ping" />
                    </motion.div>

                    <h1 className="text-6xl md:text-8xl font-display font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white via-cyber-blue to-white drop-shadow-[0_0_10px_rgba(0,212,255,0.8)]">
                        NEXUS
                    </h1>
                </div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    className="text-xl md:text-2xl font-body tracking-[0.5em] text-cyber-blue-dim uppercase"
                >
                    Secure. Structured. Signal.
                </motion.p>

                {/* Ticker */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 0.6 }}
                    className="mt-12 mb-12 h-8 overflow-hidden font-mono text-xs text-white-dim/50 bg-black/40 px-4 py-1 rounded w-[300px] text-center"
                >
                    <div className="animate-pulse">SYSTEM STATUS: ALL NODES OPERATIONAL</div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2, duration: 0.4 }}
                    className="flex gap-6"
                >
                    <CyberButton
                        variant="ghost"
                        onClick={() => console.log('Access Request')}
                    >
                        REQUEST ACCESS
                    </CyberButton>

                    <CyberButton
                        variant="primary"
                        icon={ChevronRight}
                        onClick={() => navigate('/auth/login')}
                        className="shadow-[0_0_30px_rgba(0,212,255,0.4)]"
                    >
                        ENTER SYSTEM
                    </CyberButton>
                </motion.div>
            </motion.div>

            {/* Decorative corners */}
            <div className="absolute top-10 left-10 w-32 h-32 border-l-2 border-t-2 border-white-ghost rounded-tl-3xl"></div>
            <div className="absolute bottom-10 right-10 w-32 h-32 border-r-2 border-b-2 border-white-ghost rounded-br-3xl"></div>
        </div>
    );
};

export default Splash;
