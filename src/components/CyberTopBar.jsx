import { Bell, Search, Menu } from 'lucide-react';
import SituationModeToggle from './SituationModeToggle';
import HexagonAvatar from './HexagonAvatar';
import { useSituation } from '../context/SituationContext';

const CyberTopBar = ({ setShowMobileMenu }) => {
    const { animationSpeed, setAnimationSpeed } = useSituation();
    return (
        <header className="h-16 px-6 border-b border-white-line bg-glass-bg backdrop-blur-md flex items-center justify-between sticky top-0 z-40">
            {/* Left: Mobile Menu & Breadcrumbs/Title */}
            <div className="flex items-center gap-4">
                <button
                    className="md:hidden text-cyber-blue hover:text-cyber-accent"
                    onClick={() => setShowMobileMenu(true)}
                >
                    <Menu size={24} />
                </button>

                {/* Situation Switcher centered on desktop, or left on mobile? Plan said center. */}
                <div className="hidden md:block">
                    {/* Maybe put breadcrumbs here? For now, Situation Toggle is central feature */}
                </div>
            </div>

            {/* Center: Situation Toggle */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:block">
                <SituationModeToggle />
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-6">

                {/* Speed Control Slider */}
                <div className="hidden md:flex items-center gap-2 group">
                    <span className="text-[10px] font-mono text-cyber-blue opacity-50 group-hover:opacity-100 transition-opacity">SPEED</span>
                    <input
                        type="range"
                        min="0"
                        max="5"
                        step="0.1"
                        value={animationSpeed}
                        onChange={(e) => setAnimationSpeed(parseFloat(e.target.value))}
                        className="w-24 h-1 bg-cyber-blue/30 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-cyber-blue [&::-webkit-slider-thumb]:rounded-full hover:[&::-webkit-slider-thumb]:scale-125 transition-all"
                    />
                </div>

                <div className="relative hidden md:block group">
                    <Search className="w-5 h-5 text-cyber-blue group-hover:text-cyber-accent cursor-pointer transition-colors" />
                </div>

                <div className="relative cursor-pointer group">
                    <Bell className="w-5 h-5 text-cyber-blue group-hover:text-cyber-accent transition-colors" />
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-brand-danger rounded-full animate-pulse" />
                </div>

                {/* Mobile only avatar */}
                <div className="md:hidden">
                    <HexagonAvatar size="sm" src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" />
                </div>
            </div>

            {/* Mobile Situation Toggle (visible only on mobile, maybe below header? or simplified) */}
            {/* For now we relying on desktop layout mainly but responsive design is required. */}
        </header>
    );
};
export default CyberTopBar;
