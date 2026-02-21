import { useState } from 'react';
import GlassCard from '../components/GlassCard';
import HexagonAvatar from '../components/HexagonAvatar';
import { useStorage } from '../context/StorageContext';
import { Users, Shield, Radio } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

const Team = () => {
    const { data, currentUser } = useStorage();
    const [activeUser, setActiveUser] = useState(null);

    // Group users by role
    const groupedUsers = data.users.reduce((acc, user) => {
        const role = user.role || 'OPERATIVE';
        if (!acc[role]) acc[role] = [];
        acc[role].push(user);
        return acc;
    }, {});

    return (
        <div className="max-w-7xl mx-auto pb-10 h-[calc(100vh-100px)]">
            {/* HEADER */}
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-cyber-accent/20 rounded-lg flex items-center justify-center border border-cyber-accent">
                        <Users className="text-cyber-accent" size={24} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-display font-bold text-white-soft">ACTIVE <span className="text-white-dim">PERSONNEL</span></h1>
                        <p className="text-xs text-cyber-accent font-mono tracking-widest">UNIT COUNT: {data.users.length}</p>
                    </div>
                </div>

                <GlassCard className="px-4 py-2 flex items-center gap-3">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-cyber-blue animate-pulse" />
                        <span className="text-[10px] font-bold">ONLINE: {data.users.filter(u => u.status === 'online').length}</span>
                    </div>
                    <div className="w-px h-4 bg-white-dim/20" />
                    <div className="flex items-center gap-2 text-white-dim">
                        <Radio size={12} />
                        <span className="text-[10px] font-bold">SIGNAL: 100%</span>
                    </div>
                </GlassCard>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full">
                {/* LEFT COLUMN: USER LIST */}
                <div className="lg:col-span-2 overflow-y-auto pr-2 pb-20 space-y-8 scrollbar-hide">
                    {Object.entries(groupedUsers).map(([role, users], idx) => (
                        <motion.div
                            key={role}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                        >
                            <h3 className="text-xs font-bold text-cyber-blue mb-4 flex items-center gap-2 sticky top-0 bg-bg-void/90 backdrop-blur-sm z-10 py-2 border-b border-cyber-blue/30">
                                <Shield size={12} />
                                {role.toUpperCase()} DIVISION
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {users.map(user => (
                                    <div
                                        key={user.id}
                                        onMouseEnter={() => setActiveUser(user)}
                                    >
                                        <GlassCard
                                            className={clsx(
                                                "p-4 flex items-center gap-4 transition-all cursor-pointer group border-l-2",
                                                activeUser?.id === user.id
                                                    ? "bg-white/10 border-l-cyber-blue scale-[1.02] shadow-[0_0_15px_rgba(0,212,255,0.15)]"
                                                    : "hover:bg-white/5 border-l-transparent"
                                            )}
                                        >
                                            <HexagonAvatar
                                                name={user.avatar}
                                                size="md"
                                                status={user.status}
                                                className="group-hover:scale-110 transition-transform"
                                            />
                                            <div>
                                                <h4 className="text-white-soft font-bold font-display">{user.name}</h4>
                                                <p className="text-[10px] text-cyber-blue font-mono mb-1">{user.title}</p>
                                                <div className="flex gap-2">
                                                    {user.id === currentUser?.id && (
                                                        <span className="text-[9px] bg-cyber-blue/20 text-cyber-blue px-1.5 rounded">ME</span>
                                                    )}
                                                    <span className="text-[9px] text-white-dim bg-white/5 px-1.5 rounded flex items-center gap-1">
                                                        ID: {user.id.substring(0, 4)}
                                                    </span>
                                                </div>
                                            </div>
                                        </GlassCard>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* RIGHT COLUMN: DETAIL PANEL */}
                <div className="hidden lg:block lg:col-span-1 h-full">
                    <div className="sticky top-0 h-full">
                        <AnimatePresence mode="wait">
                            {activeUser ? (
                                <motion.div
                                    key={activeUser.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    transition={{ duration: 0.2 }}
                                    className="h-full"
                                >
                                    <GlassCard className="h-full p-0 overflow-hidden flex flex-col border-cyber-blue/30 relative">
                                        {/* Background Decoration */}
                                        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-cyber-blue/10 to-transparent" />
                                        <div className="absolute top-4 right-4 text-cyber-blue/20">
                                            <Shield size={120} strokeWidth={0.5} />
                                        </div>

                                        <div className="p-8 relative z-10 flex flex-col items-center text-center border-b border-white-dim/10">
                                            <div className="mb-4 relative">
                                                <div className="absolute inset-0 bg-cyber-blue/20 blur-xl rounded-full" />
                                                <HexagonAvatar name={activeUser.avatar} size="xl" status={activeUser.status} />
                                            </div>
                                            <h2 className="text-3xl font-display font-bold text-white-soft mb-1">{activeUser.name}</h2>
                                            <p className="text-sm text-cyber-blue font-mono mb-4">{activeUser.title}</p>

                                            <div className="flex items-center gap-3">
                                                <span className={clsx("px-3 py-1 text-[10px] font-bold rounded-full border",
                                                    activeUser.status === 'online' ? "border-brand-success text-brand-success bg-brand-success/10" : "border-white-dim text-white-dim bg-white/5"
                                                )}>
                                                    {activeUser.status.toUpperCase()}
                                                </span>
                                                <div className="h-4 w-px bg-white-dim/20" />
                                                <span className="text-[10px] font-mono text-white-dim">LVL {activeUser.role === 'founder' ? '04' : activeUser.role === 'manager' ? '03' : '02'}</span>
                                            </div>
                                        </div>

                                        <div className="p-6 space-y-6 flex-1 overflow-y-auto">
                                            <div className="space-y-2">
                                                <h4 className="text-[10px] text-white-dim font-bold tracking-widest flex items-center gap-2">
                                                    <div className="w-1 h-3 bg-cyber-blue" />
                                                    COMMUNICATION
                                                </h4>
                                                <div className="p-3 bg-white/5 rounded border border-white-dim/10 space-y-2">
                                                    <div className="flex justify-between items-center text-xs">
                                                        <span className="text-white-dim">EMAIL_ID</span>
                                                        <span className="text-white-soft font-mono select-all">{activeUser.email}</span>
                                                    </div>
                                                    <div className="flex justify-between items-center text-xs">
                                                        <span className="text-white-dim">SECURE_CHANNEL</span>
                                                        <span className="text-cyber-blue font-mono cursor-pointer hover:underline"># ENC-{activeUser.id.substring(0, 4)}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <h4 className="text-[10px] text-white-dim font-bold tracking-widest flex items-center gap-2">
                                                    <div className="w-1 h-3 bg-cyber-accent" />
                                                    PERFORMANCE_METRICS
                                                </h4>
                                                <div className="grid grid-cols-2 gap-3">
                                                    <div className="p-3 bg-white/5 rounded border border-white-dim/10 text-center">
                                                        <div className="text-2xl font-display font-bold text-white-soft mb-1">98%</div>
                                                        <div className="text-[9px] text-white-dim">TASK_COMPLETION</div>
                                                    </div>
                                                    <div className="p-3 bg-white/5 rounded border border-white-dim/10 text-center">
                                                        <div className="text-2xl font-display font-bold text-white-soft mb-1">
                                                            {Math.floor(Math.random() * 50) + 12}
                                                        </div>
                                                        <div className="text-[9px] text-white-dim">HOURS_LOGGED</div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <h4 className="text-[10px] text-white-dim font-bold tracking-widest flex items-center gap-2">
                                                    <div className="w-1 h-3 bg-white-dim" />
                                                    BIO_DATA
                                                </h4>
                                                <p className="text-xs text-white-dim leading-relaxed">
                                                    Unit ID {activeUser.id} is a verified operative of Nexus Corp.
                                                    Specializing in {activeUser.role} protocols.
                                                    Clearance level authorized for Sector 7 access.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="p-4 border-t border-white-dim/10 bg-black/20">
                                            <button className="w-full py-3 bg-cyber-blue/10 border border-cyber-blue text-cyber-blue font-bold text-xs tracking-widest hover:bg-cyber-blue hover:text-black transition-all">
                                                INITIATE_HANDSHAKE
                                            </button>
                                        </div>
                                    </GlassCard>
                                </motion.div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="h-full flex items-center justify-center text-white-dim/20 border-2 border-dashed border-white-dim/10 rounded-2xl"
                                >
                                    <div className="text-center">
                                        <Users size={48} className="mx-auto mb-4" />
                                        <p className="text-xs font-mono tracking-widest">SELECT_UNIT_TO_SCAN</p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Team;
