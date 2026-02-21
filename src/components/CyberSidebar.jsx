import { NavLink } from 'react-router-dom';
import { LayoutDashboard, MessageSquare, FileText, Users, Settings, LogOut } from 'lucide-react';
import clsx from 'clsx';
import HexagonAvatar from './HexagonAvatar';
import StatusBadge from './StatusBadge';

const CyberSidebar = () => {
    const navItems = [
        { name: 'HUB', path: '/dashboard', icon: LayoutDashboard },
        { name: 'COMMS', path: '/chat', icon: MessageSquare },
        { name: 'VAULT', path: '/documents', icon: FileText },
        { name: 'PEOPLE', path: '/team', icon: Users },
        { name: 'SETTINGS', path: '/settings', icon: Settings },
    ];

    return (
        <aside className="hidden md:flex flex-col w-64 h-screen bg-transparent sticky top-0 z-50">
            {/* Logo Area */}
            <div className="h-16 flex items-center px-6 border-b border-white-line">
                <h1 className="font-display text-2xl font-bold tracking-wider text-white-soft">
                    NEXUS <span className="text-cyber-blue">CORE</span>
                </h1>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-6 px-3 space-y-3">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => clsx(
                            "group flex items-center gap-4 px-4 py-3 font-display tracking-widest relative transition-all duration-300 mx-2",
                            // FUI Styles: Angled corners + 3D Tilt
                            "fui-corners fui-tilt",
                            isActive
                                ? "text-cyber-blue bg-cyber-blue/10 border-cyber-blue/60 shadow-[0_0_15px_rgba(0,212,255,0.2)] !transform-none !opacity-100"
                                : "text-gray-400 border-white/5 hover:text-white hover:border-cyber-blue/40"
                        )}
                    >
                        {({ isActive }) => (
                            <>
                                {/* Technical Deco Lines */}
                                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-current opacity-50" />
                                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-current opacity-50" />

                                <item.icon className={clsx(
                                    "w-5 h-5 transition-transform duration-300",
                                    isActive ? "drop-shadow-[0_0_5px_rgba(0,212,255,0.8)]" : "group-hover:scale-110 group-hover:text-cyber-blue"
                                )} />

                                <span className="relative z-10 font-bold text-sm">{item.name}</span>

                                {/* Active Data Ticker */}
                                {isActive && (
                                    <span className="absolute right-3 text-[10px] text-cyber-blue/60 font-mono animate-pulse">NO.0{navItems.indexOf(item) + 1}</span>
                                )}
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* User Status */}
            <div className="p-4 border-t border-white-line bg-bg-void/50">
                <div className="flex items-center gap-3">
                    <HexagonAvatar src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" status="online" size="md" />
                    <div className="flex flex-col">
                        <span className="text-sm font-display font-bold text-white-soft">ALEX.K</span>
                        <StatusBadge role="co-founder" status="online" className="scale-75 origin-top-left" />
                    </div>
                </div>
            </div>
        </aside>
    );
};
export default CyberSidebar;
