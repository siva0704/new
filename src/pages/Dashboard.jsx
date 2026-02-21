import { useState } from 'react';
import GlassCard from '../components/GlassCard';
import HexagonAvatar from '../components/HexagonAvatar';
import StatusBadge from '../components/StatusBadge';
import { useSituation, SITUATION_MODES } from '../context/SituationContext';
import { useStorage } from '../context/StorageContext';
import { AlertTriangle, FileText, MessageSquare, Mic, Share2, LogOut, Activity, Lock, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import clsx from 'clsx';

const Dashboard = () => {
    const { mode } = useSituation();
    const { data, currentUser, logout } = useStorage();
    const navigate = useNavigate();
    const [activeLayer, setActiveLayer] = useState('MAIN'); // MAIN, COMMS, INTEL

    if (!currentUser) {
        return <div className="p-8 text-white">Access Denied. Redirecting...</div>;
    }

    // Calculate Stats
    const docCount = data.documents.length;
    const msgCount = data.threads.reduce((acc, t) => acc + t.messages.length, 0);
    const teamMembers = data.users.filter(u => u.id !== currentUser.id);

    return (
        <div className="relative h-full w-full overflow-hidden">

            {/* HUD OVERLAY - CORNERS */}


            {/* Top Left: Commander Info */}
            <div className="absolute top-4 left-4 z-10 w-64">
                <GlassCard className="p-4 border-l-4 border-l-cyber-blue" variant="default">
                    <div className="flex items-center gap-3 mb-2">
                        <HexagonAvatar name={currentUser.avatar} size="sm" status="online" />
                        <div>
                            <h2 className="text-white-soft font-bold text-sm leading-none">{currentUser.name}</h2>
                            <p className="text-[10px] text-cyber-blue font-mono">{currentUser.title}</p>
                        </div>
                    </div>
                    <div className="h-px bg-white-dim/20 my-2" />
                    <div className="flex justify-between text-[10px] text-white-dim font-mono">
                        <span>SESSION: ACTIVE</span>
                        <span>{mode} MODE</span>
                    </div>
                </GlassCard>
            </div>

            {/* Top Right: System Alerts */}
            <div className="absolute top-4 right-4 z-10 w-64 text-right">
                {mode === SITUATION_MODES.URGENT ? (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-brand-danger/20 border-r-4 border-r-brand-danger p-4 backdrop-blur-md"
                    >
                        <div className="flex items-center justify-end gap-2 text-brand-danger font-bold mb-1">
                            <span>CRITICAL ALERT</span>
                            <AlertTriangle size={16} />
                        </div>
                        <p className="text-[10px] text-white-soft">Unauthorized access attempt detected in Sector 7.</p>
                    </motion.div>
                ) : (
                    <div className="flex flex-col items-end gap-2">
                        <div className="flex items-center gap-2 text-cyber-blue">
                            <span className="text-xs font-bold tracking-widest">SYSTEM OPTIMAL</span>
                            <Activity size={16} />
                        </div>
                        <div className="w-32 h-1 bg-white-dim/20 rounded-full overflow-hidden">
                            <div className="h-full bg-cyber-blue w-[85%]" />
                        </div>
                    </div>
                )}
            </div>

            {/* Bottom Left: Quick Nav (Layer Switcher) */}
            <div className="absolute bottom-4 left-4 z-10">
                <div className="flex flex-col gap-2">
                    {['MAIN', 'COMMS', 'INTEL'].map(layer => (
                        <button
                            key={layer}
                            onClick={() => setActiveLayer(layer)}
                            className={clsx(
                                "px-4 py-2 text-xs font-bold tracking-widest border-l-2 transition-all text-left w-32 backdrop-blur-sm",
                                activeLayer === layer
                                    ? "border-l-cyber-blue bg-cyber-blue/10 text-white-soft"
                                    : "border-l-white-dim/20 text-white-dim hover:text-white-soft hover:border-l-white-soft"
                            )}
                        >
                            {layer}
                        </button>
                    ))}
                </div>
            </div>

            {/* Bottom Right: Context Actions */}
            <div className="absolute bottom-4 right-4 z-10 flex gap-2">
                <button className="p-3 bg-black/50 border border-white-dim/20 rounded-full hover:border-cyber-blue hover:text-cyber-blue text-white-dim transition-all">
                    <Mic size={20} />
                </button>
                <button onClick={() => navigate('/settings')} className="p-3 bg-black/50 border border-white-dim/20 rounded-full hover:border-cyber-blue hover:text-cyber-blue text-white-dim transition-all">
                    <Cpu size={20} />
                </button>
                <button onClick={() => logout()} className="p-3 bg-brand-danger/20 border border-brand-danger/50 rounded-full hover:bg-brand-danger hover:text-black text-brand-danger transition-all">
                    <LogOut size={20} />
                </button>
            </div>

            {/* CENTRAL HUD PANELS (Based on Active Layer) */}
            <AnimatePresence mode='wait'>
                {activeLayer === 'MAIN' && (
                    <motion.div
                        key="MAIN"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="absolute top-1/2 left-8 md:left-auto md:right-8 transform -translate-y-1/2 w-72 z-10 pointer-events-none md:pointer-events-auto"
                    >
                        <div className="space-y-4">
                            {/* Quick Stats Pinned to Side */}
                            <GlassCard className="p-4 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-colors" onClick={() => navigate('/documents')}>
                                <div>
                                    <p className="text-[10px] text-white-dim tracking-widest">DOCUMENTS</p>
                                    <h3 className="text-2xl font-display font-bold">{docCount}</h3>
                                </div>
                                <FileText className="text-cyber-blue" />
                            </GlassCard>

                            <GlassCard className="p-4 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-colors" onClick={() => navigate('/chat')}>
                                <div>
                                    <p className="text-[10px] text-white-dim tracking-widest">ENCRYPTED MSGS</p>
                                    <h3 className="text-2xl font-display font-bold">{msgCount}</h3>
                                </div>
                                <MessageSquare className="text-cyber-accent" />
                            </GlassCard>
                        </div>
                    </motion.div>
                )}

                {activeLayer === 'COMMS' && (
                    <motion.div
                        key="COMMS"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="absolute top-20 left-1/2 transform -translate-x-1/2 w-full max-w-lg z-10"
                    >
                        <GlassCard className="p-0 overflow-hidden">
                            <div className="bg-cyber-blue/20 p-2 text-center text-xs font-bold text-cyber-blue tracking-widest">ACTIVE_CHANNELS</div>
                            <div className="divide-y divide-white-dim/10">
                                {data.threads.map(t => (
                                    <div key={t.id} className="p-3 flex items-center justify-between hover:bg-white/5 cursor-pointer" onClick={() => navigate('/chat')}>
                                        <div className="flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-cyber-blue animate-pulse" />
                                            <span className="text-sm font-bold">{t.name || 'Secure Channel'}</span>
                                        </div>
                                        <span className="text-[10px] text-white-dim font-mono">{t.lastMessage?.time}</span>
                                    </div>
                                ))}
                            </div>
                        </GlassCard>
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
};

export default Dashboard;
