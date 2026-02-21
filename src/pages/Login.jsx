import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStorage } from '../context/StorageContext';
import CyberInput from '../components/CyberInput';
import CyberButton from '../components/CyberButton';
import NetworkBackground from '../components/NetworkBackground';
import { User, Lock, AlertCircle, Terminal, Cpu, Wifi } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Login = () => {
    const navigate = useNavigate();
    const { login, verifyEmail, resetPassword } = useStorage();

    const [view, setView] = useState('login'); // login | reset-verify | reset-new-password
    const [resetEmail, setResetEmail] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [bootSequence, setBootSequence] = useState(0);

    // System Boot Animation Sequence
    useEffect(() => {
        const sequence = async () => {
            await new Promise(r => setTimeout(r, 500)); // Initial delay
            setBootSequence(1); // Link established
            await new Promise(r => setTimeout(r, 800));
            setBootSequence(2); // Core active
            await new Promise(r => setTimeout(r, 800));
            setBootSequence(3); // Auth ready
        };
        sequence();
    }, []);

    const handleLogin = (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        setTimeout(() => {
            const result = login(email, password);
            if (result.success) {
                navigate('/dashboard');
            } else {
                setError(result.error);
                setLoading(false);
            }
        }, 1500);
    };

    const fillDemo = (role) => {
        if (role === 'founder') {
            setEmail('sarah@nexus.corp');
            setPassword('admin');
        } else if (role === 'intern') {
            setEmail('jess@nexus.corp');
            setPassword('user');
        }
    };

    return (
        <div className="relative h-screen w-full bg-bg-void overflow-hidden font-mono text-white-soft selection:bg-cyber-blue selection:text-black">
            <NetworkBackground />

            {/* OVERLAY ELEMENTS */}

            {/* Top Left: System Status */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="absolute top-8 left-8 flex flex-col gap-2 z-20 pointer-events-none"
            >
                <div className="flex items-center gap-2 text-cyber-blue">
                    <Terminal size={16} />
                    <span className="text-xs tracking-widest font-bold">NEXUS_OS_KERNEL_V4.9</span>
                </div>
                <div className="text-[10px] text-white-dim space-y-1">
                    <p>&gt; MOUNTING_VOLUMES... OK</p>
                    <p>&gt; ESTABLISHING_SECURE_TUNNEL... {bootSequence >= 1 ? <span className="text-cyber-blue">CONNECTED</span> : 'WAITING'}</p>
                    <p>&gt; LOADING_NEURAL_INTERFACE... {bootSequence >= 2 ? <span className="text-cyber-blue">ACTIVE</span> : '...'}</p>
                </div>
            </motion.div>

            {/* Top Right: Network Info */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="absolute top-8 right-8 text-right z-20 pointer-events-none"
            >
                <div className="flex items-center justify-end gap-2 text-white-soft mb-1">
                    <span className="text-xs font-bold tracking-widest">NET_STAT</span>
                    <Wifi size={16} className={bootSequence >= 1 ? "text-cyber-blue" : "text-white-dim"} />
                </div>
                <div className="text-[10px] text-white-dim">
                    <p>LATENCY: 12ms</p>
                    <p>PACKET_LOSS: 0.00%</p>
                    <p>ENCRYPTION: AES-256-GCM</p>
                </div>
            </motion.div>

            {/* Bottom Right: Decorative HUD */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="absolute bottom-8 right-8 z-20 pointer-events-none hidden md:block"
            >
                <div className="flex items-end gap-4">
                    <div className="flex flex-col items-end gap-1">
                        <span className="text-4xl font-display font-bold text-white-dim/20">84%</span>
                        <span className="text-[10px] text-white-dim tracking-widest">SYSTEM INTEGRITY</span>
                    </div>
                    <Cpu size={48} className="text-white-dim/20" />
                </div>
            </motion.div>


            {/* MAIN AUTH HUD (Bottom Left) */}
            <AnimatePresence mode='wait'>
                {bootSequence >= 3 && view === 'login' && (
                    <motion.div
                        key="login"
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ type: "spring", stiffness: 50, damping: 20 }}
                        className="absolute bottom-12 left-8 md:bottom-24 md:left-24 w-full max-w-sm z-30"
                    >
                        <div className="backdrop-blur-sm bg-black/40 border-l-2 border-cyber-blue p-6 md:p-8 relative">
                            {/* Decorative corner */}
                            <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-white-dim/50" />

                            <div className="mb-8">
                                <h1 className="text-3xl font-display font-bold text-white-soft mb-1">
                                    NEXUS <span className="text-cyber-blue">ACCESS</span>
                                </h1>
                                <p className="text-[10px] text-cyber-blue font-mono tracking-widest uppercase animate-pulse">
                                    AWAITING_BIO_SIGNATURE...
                                </p>
                            </div>

                            <form onSubmit={handleLogin} className="space-y-6">
                                <div className="space-y-4">
                                    <div className="group">
                                        <label className="text-[10px] text-white-dim font-bold tracking-wider mb-1 block group-focus-within:text-cyber-blue transition-colors">&gt;&gt; IDENTITY_STRING</label>
                                        <div className="flex items-center gap-3 bg-white/5 border-b border-white-dim group-focus-within:border-cyber-blue transition-all px-3 py-2">
                                            <User size={16} className="text-white-dim group-focus-within:text-cyber-blue" />
                                            <input
                                                type="text"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="user@nexus.corp"
                                                className="bg-transparent border-none outline-none text-sm text-white-soft w-full font-mono placeholder:text-white-dim/30"
                                            />
                                        </div>
                                    </div>

                                    <div className="group">
                                        <label className="text-[10px] text-white-dim font-bold tracking-wider mb-1 block group-focus-within:text-cyber-blue transition-colors">&gt;&gt; SECURITY_TOKEN</label>
                                        <div className="flex items-center gap-3 bg-white/5 border-b border-white-dim group-focus-within:border-cyber-blue transition-all px-3 py-2">
                                            <Lock size={16} className="text-white-dim group-focus-within:text-cyber-blue" />
                                            <input
                                                type="password"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                placeholder="••••••••••••"
                                                className="bg-transparent border-none outline-none text-sm text-white-soft w-full font-mono placeholder:text-white-dim/30"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <AnimatePresence>
                                    {error && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="flex items-center gap-2 text-brand-danger text-xs font-mono bg-brand-danger/10 p-2 border-l-2 border-brand-danger"
                                        >
                                            <AlertCircle size={12} />
                                            <span className="uppercase">ERROR: {error}</span>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <div className="space-y-4">
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full bg-cyber-blue/10 border border-cyber-blue text-cyber-blue font-bold tracking-widest py-3 hover:bg-cyber-blue hover:text-black transition-all flex items-center justify-center gap-2 group"
                                    >
                                        {loading ? 'AUTHENTICATING...' : 'INITIALIZE_SESSION'}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setView('reset-verify')}
                                        className="w-full text-[10px] text-white-dim hover:text-cyber-blue transition-colors text-center tracking-widest uppercase"
                                    >
                                        [ LOST_CREDENTIALS? ]
                                    </button>
                                </div>
                            </form>

                            {/* Quick Access Demo Buttons styled as 'Debug Tools' */}
                            <div className="mt-8 flex gap-4 opacity-50 hover:opacity-100 transition-opacity">
                                <button onClick={() => fillDemo('founder')} className="text-[10px] text-white-dim hover:text-cyber-blue font-mono border-b border-transparent hover:border-cyber-blue">
                                    [DEBUG: ROOT]
                                </button>
                                <button onClick={() => fillDemo('intern')} className="text-[10px] text-white-dim hover:text-cyber-blue font-mono border-b border-transparent hover:border-cyber-blue">
                                    [DEBUG: GUEST]
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* RESET FLOW */}
                {bootSequence >= 3 && view === 'reset-verify' && (
                    <motion.div
                        key="reset-verify"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ type: "spring", stiffness: 50, damping: 20 }}
                        className="absolute bottom-12 left-8 md:bottom-24 md:left-24 w-full max-w-sm z-30"
                    >
                        <div className="backdrop-blur-sm bg-black/40 border-l-2 border-cyber-accent p-6 md:p-8 relative">
                            <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-white-dim/50" />

                            <div className="mb-8">
                                <h1 className="text-2xl font-display font-bold text-white-soft mb-1">
                                    RESET <span className="text-cyber-accent">PROTOCOL</span>
                                </h1>
                                <p className="text-[10px] text-cyber-accent font-mono tracking-widest uppercase">
                                    VERIFY_IDENTITY_STRING
                                </p>
                            </div>

                            <form onSubmit={handleResetVerify} className="space-y-6">
                                <div className="group">
                                    <label className="text-[10px] text-white-dim font-bold tracking-wider mb-1 block group-focus-within:text-cyber-accent transition-colors">&gt;&gt; IDENTITY_STRING</label>
                                    <div className="flex items-center gap-3 bg-white/5 border-b border-white-dim group-focus-within:border-cyber-accent transition-all px-3 py-2">
                                        <User size={16} className="text-white-dim group-focus-within:text-cyber-accent" />
                                        <input
                                            type="text"
                                            value={resetEmail}
                                            onChange={(e) => setResetEmail(e.target.value)}
                                            placeholder="user@nexus.corp"
                                            className="bg-transparent border-none outline-none text-sm text-white-soft w-full font-mono placeholder:text-white-dim/30"
                                        />
                                    </div>
                                </div>

                                <AnimatePresence>
                                    {error && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="flex items-center gap-2 text-brand-danger text-xs font-mono bg-brand-danger/10 p-2 border-l-2 border-brand-danger"
                                        >
                                            <AlertCircle size={12} />
                                            <span className="uppercase">ERROR: {error}</span>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <div className="space-y-3">
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full bg-cyber-accent/10 border border-cyber-accent text-cyber-accent font-bold tracking-widest py-3 hover:bg-cyber-accent hover:text-black transition-all flex items-center justify-center gap-2 group"
                                    >
                                        {loading ? 'SCANNING...' : 'VERIFY_IDENTITY'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => { setView('login'); setError(''); }}
                                        className="w-full text-[10px] text-white-dim hover:text-white-soft transition-colors text-center tracking-widest uppercase"
                                    >
                                        [ ABORT_SEQUENCE ]
                                    </button>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                )}

                {bootSequence >= 3 && view === 'reset-new-password' && (
                    <motion.div
                        key="reset-new-password"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        className="absolute bottom-12 left-8 md:bottom-24 md:left-24 w-full max-w-sm z-30"
                    >
                        <div className="backdrop-blur-sm bg-black/40 border-l-2 border-brand-success p-6 md:p-8 relative">
                            <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-white-dim/50" />

                            <div className="mb-8">
                                <h1 className="text-2xl font-display font-bold text-white-soft mb-1">
                                    OVERRIDE <span className="text-brand-success">SECURITY</span>
                                </h1>
                                <p className="text-[10px] text-brand-success font-mono tracking-widest uppercase">
                                    ENTER_NEW_TOKEN
                                </p>
                            </div>

                            <form onSubmit={handleResetPasswordConfirm} className="space-y-6">
                                <div className="space-y-4">
                                    <div className="group">
                                        <label className="text-[10px] text-white-dim font-bold tracking-wider mb-1 block group-focus-within:text-brand-success transition-colors">&gt;&gt; NEW_TOKEN</label>
                                        <div className="flex items-center gap-3 bg-white/5 border-b border-white-dim group-focus-within:border-brand-success transition-all px-3 py-2">
                                            <Lock size={16} className="text-white-dim group-focus-within:text-brand-success" />
                                            <input
                                                type="password"
                                                value={newPassword}
                                                onChange={(e) => setNewPassword(e.target.value)}
                                                placeholder="••••••••••••"
                                                className="bg-transparent border-none outline-none text-sm text-white-soft w-full font-mono placeholder:text-white-dim/30"
                                            />
                                        </div>
                                    </div>
                                    <div className="group">
                                        <label className="text-[10px] text-white-dim font-bold tracking-wider mb-1 block group-focus-within:text-brand-success transition-colors">&gt;&gt; CONFIRM_TOKEN</label>
                                        <div className="flex items-center gap-3 bg-white/5 border-b border-white-dim group-focus-within:border-brand-success transition-all px-3 py-2">
                                            <Lock size={16} className="text-white-dim group-focus-within:text-brand-success" />
                                            <input
                                                type="password"
                                                value={confirmPassword}
                                                onChange={(e) => setConfirmPassword(e.target.value)}
                                                placeholder="••••••••••••"
                                                className="bg-transparent border-none outline-none text-sm text-white-soft w-full font-mono placeholder:text-white-dim/30"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <AnimatePresence>
                                    {error && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="flex items-center gap-2 text-brand-danger text-xs font-mono bg-brand-danger/10 p-2 border-l-2 border-brand-danger"
                                        >
                                            <AlertCircle size={12} />
                                            <span className="uppercase">ERROR: {error}</span>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <div className="space-y-3">
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full bg-brand-success/10 border border-brand-success text-brand-success font-bold tracking-widest py-3 hover:bg-brand-success hover:text-black transition-all flex items-center justify-center gap-2 group"
                                    >
                                        {loading ? 'OVERRIDING...' : 'CONFIRM_OVERRIDE'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Login;
