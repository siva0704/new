import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

const GlassCard = ({ children, className, variant = 'default', ...props }) => {
    const baseStyles = "backdrop-blur-md border rounded-xl transition-all duration-300 relative overflow-hidden";

    const variants = {
        default: "bg-glass-bg border-glass-border shadow-glass hover:shadow-cyan-500/10",
        elevated: "bg-bg-surface/80 border-cyber-blue/30 shadow-lg hover:shadow-cyan-500/20 backdrop-blur-xl",
        urgent: "bg-brand-danger/10 border-brand-danger/50 shadow-[0_0_15px_rgba(255,51,85,0.2)]",
        tilt: "bg-glass-bg border-glass-border shadow-glass hover:shadow-cyan-500/10 fui-tilt",
    };

    return (
        <div
            className={twMerge(baseStyles, variants[variant], className)}
            {...props}
        >
            {/* Subtle scanline overlay for all glass cards */}
            <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] z-0 bg-[length:100%_2px,3px_100%] opacity-10" />
            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
};

export default GlassCard;
