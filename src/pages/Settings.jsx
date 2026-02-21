import { useState, useEffect } from 'react';
import GlassCard from '../components/GlassCard';
import CyberButton from '../components/CyberButton';
import { useSituation, SITUATION_MODES } from '../context/SituationContext';
import { useStorage } from '../context/StorageContext';
import { Shield, Wifi, HardDrive, Bell, Volume2, Cpu, Save, LogOut, Users, UserPlus, Key } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

const Settings = () => {
    const { mode, setMode } = useSituation();
    const { logout, updateUserSettings, currentUser, addUser, data } = useStorage();

    // Preferences State
    const [notifications, setNotifications] = useState(currentUser?.settings?.notifications ?? true);
    const [sound, setSound] = useState(currentUser?.settings?.sound ?? true);

    // User Management State
    const [showAddUser, setShowAddUser] = useState(false);
    const [newUser, setNewUser] = useState({ name: '', email: '', role: 'employee', password: 'user' });
    const [userSuccess, setUserSuccess] = useState('');

    const handleSaveConfig = () => {
        updateUserSettings({ notifications, sound });
        // Optional: Show toast
    };

    const handleAddUser = (e) => {
        e.preventDefault();
        if (!newUser.name || !newUser.email) return;

        addUser({
            ...newUser,
            title: newUser.role === 'founder' ? 'Commander' : 'Operative' // Auto-title for demo
        });

        setUserSuccess(`UNIT ${newUser.name.toUpperCase()} DEPLOYED`);
        setNewUser({ name: '', email: '', role: 'employee', password: 'user' });
        setTimeout(() => setShowAddUser(false), 1500);
        setTimeout(() => setUserSuccess(''), 2000);
    };

    const settingsSections = [
        {
            title: "SYSTEM_MODE",
            icon: Cpu,
            content: (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {Object.values(SITUATION_MODES).map((m) => (
                        <button
                            key={m}
                            onClick={() => setMode(m)}
                            className={clsx(
                                "p-4 rounded-lg border flex flex-col items-center gap-2 transition-all",
                                mode === m
                                    ? "bg-cyber-blue/20 border-cyber-blue text-white-soft shadow-[0_0_15px_rgba(0,212,255,0.3)]"
                                    : "bg-black/40 border-white-dim/20 text-white-dim hover:border-white-dim hover:bg-white/5"
                            )}
                        >
                            <div className={clsx("w-3 h-3 rounded-full", mode === m ? "bg-cyber-blue animate-pulse" : "bg-white-dim")} />
                            <span className="text-xs font-bold tracking-widest">{m}</span>
                        </button>
                    ))}
                </div>
            )
        },
        {
            title: "ACCESS_KEYS", // User Management
            icon: Users,
            content: (
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h4 className="text-sm font-bold text-white-soft">ACTIVE PERSONNEL</h4>
                            <p className="text-[10px] text-white-dim">MANAGE AUTHENTICATION TOKENS</p>
                        </div>
                        <CyberButton
                            variant="primary"
                            icon={UserPlus}
                            onClick={() => setShowAddUser(!showAddUser)}
                            className="bg-cyber-blue/10 border-cyber-blue text-cyber-blue"
                        >
                            {showAddUser ? 'CANCEL' : 'ISSUE_NEW_KEY'}
                        </CyberButton>
                    </div>

                    <AnimatePresence>
                        {showAddUser && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                            >
                                <form onSubmit={handleAddUser} className="bg-white/5 border border-white-dim/20 rounded p-4 space-y-4 mt-2">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-1">
                                            <label className="text-[10px] text-white-dim font-bold tracking-wider">UNIT_NAME</label>
                                            <input
                                                type="text"
                                                value={newUser.name}
                                                onChange={e => setNewUser({ ...newUser, name: e.target.value })}
                                                className="w-full bg-black/40 border border-white-dim/20 text-sm text-white-soft px-3 py-2 rounded focus:border-cyber-blue outline-none font-mono"
                                                placeholder="ex. John Doe"
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[10px] text-white-dim font-bold tracking-wider">EMAIL_ID</label>
                                            <input
                                                type="email"
                                                value={newUser.email}
                                                onChange={e => setNewUser({ ...newUser, email: e.target.value })}
                                                className="w-full bg-black/40 border border-white-dim/20 text-sm text-white-soft px-3 py-2 rounded focus:border-cyber-blue outline-none font-mono"
                                                placeholder="user@nexus.corp"
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[10px] text-white-dim font-bold tracking-wider">CLEARANCE_LEVEL</label>
                                            <select
                                                value={newUser.role}
                                                onChange={e => setNewUser({ ...newUser, role: e.target.value })}
                                                className="w-full bg-black/40 border border-white-dim/20 text-sm text-white-soft px-3 py-2 rounded focus:border-cyber-blue outline-none font-mono"
                                            >
                                                <option value="intern">INTERN (LEVEL 1)</option>
                                                <option value="employee">OPERATIVE (LEVEL 2)</option>
                                                <option value="manager">OFFICER (LEVEL 3)</option>
                                                <option value="founder">COMMAND (LEVEL 4)</option>
                                            </select>
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[10px] text-white-dim font-bold tracking-wider">DEFAULT_TOKEN</label>
                                            <input
                                                type="text"
                                                value={newUser.password}
                                                onChange={e => setNewUser({ ...newUser, password: e.target.value })}
                                                className="w-full bg-black/40 border border-white-dim/20 text-sm text-white-dim px-3 py-2 rounded focus:border-cyber-blue outline-none font-mono"
                                            />
                                        </div>
                                    </div>

                                    {userSuccess && (
                                        <div className="text-xs text-brand-success font-mono flex items-center gap-2">
                                            <div className="w-2 h-2 bg-brand-success rounded-full animate-pulse" />
                                            {userSuccess}
                                        </div>
                                    )}

                                    <div className="flex justify-end pt-2">
                                        <button type="submit" className="text-xs bg-cyber-blue text-black font-bold px-4 py-2 rounded hover:brightness-110 transition-all">
                                            AUTHORIZE_UNIT
                                        </button>
                                    </div>
                                </form>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-4">
                        {data.users.map(u => (
                            <div key={u.id} className="flex items-center gap-3 p-2 bg-white/5 rounded border border-white-dim/10">
                                <div className="w-8 h-8 rounded bg-cyber-blue/20 flex items-center justify-center text-cyber-blue font-bold text-xs">
                                    {u.avatar ? u.avatar.substring(0, 2).toUpperCase() : 'UN'}
                                </div>
                                <div className="overflow-hidden">
                                    <div className="text-xs font-bold text-white-soft truncate">{u.name}</div>
                                    <div className="text-[9px] text-white-dim truncate">{u.email}</div>
                                </div>
                                <div className="ml-auto text-[9px] font-mono text-cyber-accent px-1.5 py-0.5 bg-cyber-accent/10 rounded border border-cyber-accent/20">
                                    {u.role.toUpperCase()}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )
        },
        {
            title: "CONNECTIVITY",
            icon: Wifi,
            content: (
                <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-white/5 rounded border border-white-dim/10">
                        <div className="flex items-center gap-3">
                            <Wifi size={18} className="text-cyber-blue" />
                            <div>
                                <h4 className="text-sm font-bold text-white-soft">MESH NETWORK</h4>
                                <p className="text-[10px] text-white-dim">P2P SYNC ACTIVE via WebRTC</p>
                            </div>
                        </div>
                        <div className="px-2 py-1 bg-cyber-blue/20 text-cyber-blue text-[10px] font-bold rounded">CONNECTED</div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-white/5 rounded border border-white-dim/10">
                        <div className="flex items-center gap-3">
                            <Shield size={18} className="text-cyber-accent" />
                            <div>
                                <h4 className="text-sm font-bold text-white-soft">ENCRYPTION</h4>
                                <p className="text-[10px] text-white-dim">AES-256 (Local)</p>
                            </div>
                        </div>
                        <div className="px-2 py-1 bg-cyber-accent/20 text-cyber-accent text-[10px] font-bold rounded">SECURE</div>
                    </div>
                </div>
            )
        },
        {
            title: "PREFERENCES",
            icon: HardDrive,
            content: (
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-white-dim">
                            <Bell size={16} />
                            <span className="text-sm">HUD NOTIFICATIONS</span>
                        </div>
                        <button
                            onClick={() => setNotifications(!notifications)}
                            className={clsx("w-10 h-5 rounded-full relative transition-colors", notifications ? "bg-cyber-blue" : "bg-white-dim/20")}
                        >
                            <div className={clsx("absolute top-1 w-3 h-3 rounded-full bg-white transition-all", notifications ? "left-6" : "left-1")} />
                        </button>
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-white-dim">
                            <Volume2 size={16} />
                            <span className="text-sm">INTERFACE SFX</span>
                        </div>
                        <button
                            onClick={() => setSound(!sound)}
                            className={clsx("w-10 h-5 rounded-full relative transition-colors", sound ? "bg-cyber-blue" : "bg-white-dim/20")}
                        >
                            <div className={clsx("absolute top-1 w-3 h-3 rounded-full bg-white transition-all", sound ? "left-6" : "left-1")} />
                        </button>
                    </div>
                </div>
            )
        }
    ];

    return (
        <div className="max-w-4xl mx-auto pb-10">
            <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-cyber-blue/20 rounded-lg flex items-center justify-center border border-cyber-blue">
                    <Cpu className="text-cyber-blue animate-spin-slow" size={24} />
                </div>
                <div>
                    <h1 className="text-3xl font-display font-bold text-white-soft">SYSTEM <span className="text-white-dim">CONFIG</span></h1>
                    <p className="text-xs text-cyber-blue font-mono tracking-widest">NEXUS_OS KERNEL V4.9.2</p>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
                {settingsSections.map((section, idx) => (
                    <motion.div
                        key={section.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1, duration: 0.5 }}
                    >
                        <GlassCard className="p-6">
                            <div className="flex items-center gap-2 mb-6 border-b border-white-line pb-2">
                                <section.icon size={18} className="text-cyber-blue" />
                                <h2 className="text-sm font-bold tracking-widest text-white-soft">{section.title}</h2>
                            </div>
                            {section.content}
                        </GlassCard>
                    </motion.div>
                ))}

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="flex justify-end gap-4 mt-4"
                >
                    <CyberButton variant="default" icon={LogOut} onClick={logout} className="border-brand-danger text-brand-danger hover:bg-brand-danger hover:text-black">
                        TERMINATE SESSION
                    </CyberButton>
                    <CyberButton variant="primary" icon={Save} onClick={handleSaveConfig}>
                        SAVE CONFIG
                    </CyberButton>
                </motion.div>
            </div>
        </div>
    );
};
export default Settings;
