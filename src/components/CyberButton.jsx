import { motion } from 'framer-motion';
import { twMerge } from 'tailwind-merge';
import { Loader2 } from 'lucide-react';

const CyberButton = ({
    children,
    variant = 'primary',
    size = 'md',
    icon: Icon,
    onClick,
    loading = false,
    className,
    type = 'button',
    disabled = false,
    ...props
}) => {

    const baseStyles = "relative inline-flex items-center justify-center font-display font-bold uppercase tracking-widest text-sm transition-all duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed fui-corners overflow-hidden group";

    // ... (comments removed)

    const variants = {
        primary: "text-cyber-blue border border-cyber-blue/40 hover:bg-cyber-blue/10 hover:border-cyber-blue hover:shadow-[0_0_20px_rgba(0,212,255,0.4)]",
        ghost: "text-white/70 border border-white/10 hover:text-cyber-blue hover:border-cyber-blue/50",
        danger: "text-brand-danger border border-brand-danger/40 hover:bg-brand-danger/10 hover:border-brand-danger hover:shadow-[0_0_20px_rgba(255,51,85,0.4)]",
    };

    const sizes = {
        sm: "h-8 px-4 text-xs",
        md: "h-10 px-6 text-xs",
        lg: "h-12 px-8 text-sm",
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={twMerge(baseStyles, variants[variant], sizes[size], className)}
            onClick={onClick}
            disabled={disabled || loading}
            type={type}
            style={{
                // Using FUI clip-path from CSS class
            }}
            {...props}
        >
            {loading ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
            ) : Icon ? (
                <Icon className="w-4 h-4 mr-2" />
            ) : null}

            <span className="relative z-10">{children}</span>

            {/* FUI Decorative Corners */}
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-current opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-current opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Scanline Effect */}
            {variant === 'primary' && !loading && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[200%] group-hover:animate-[shimmer_2s_infinite]" />
            )}
        </motion.button>
    );
};
export default CyberButton;
