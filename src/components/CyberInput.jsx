import { useState } from 'react';
import { twMerge } from 'tailwind-merge';
import { Eye, EyeOff, Search } from 'lucide-react';

const CyberInput = ({
    label,
    type = 'text',
    placeholder,
    value,
    onChange,
    icon: Icon,
    className,
    error,
    ...props
}) => {
    const [focused, setFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === 'password';
    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

    return (
        <div className={twMerge("relative group mb-6", className)}>
            {label && (
                <label
                    className={twMerge(
                        "absolute left-0 transition-all duration-300 pointer-events-none font-body text-white-dim",
                        focused || value ? "-top-5 text-xs text-cyber-blue" : "top-2 text-base"
                    )}
                >
                    {label}
                </label>
            )}

            <div className="relative">
                <input
                    type={inputType}
                    className={twMerge(
                        "w-full bg-transparent border-b-2 border-white-line py-2 outline-none text-white-soft font-body transition-colors",
                        "focus:border-cyber-blue",
                        error ? "border-brand-danger" : "",
                        Icon ? "pl-8" : ""
                    )}
                    onFocus={() => setFocused(true)}
                    onBlur={(e) => setFocused(e.target.value !== '')}
                    value={value}
                    onChange={onChange}
                    placeholder={focused ? placeholder : ""}
                    {...props}
                />

                {Icon && (
                    <Icon className="absolute left-0 top-2.5 w-5 h-5 text-white-dim group-focus-within:text-cyber-blue transition-colors" />
                )}

                {isPassword && (
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-0 top-2.5 text-white-dim hover:text-white-soft transition-colors"
                    >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                )}

                {/* Animated Scanline on Focus */}
                <div
                    className={twMerge(
                        "absolute bottom-[-2px] left-0 h-[2px] bg-cyber-accent shadow-[0_0_10px_#00ffcc] transition-all duration-500 ease-out",
                        focused ? "w-full" : "w-0"
                    )}
                />
            </div>

            {error && (
                <span className="text-brand-danger text-xs mt-1 block font-mono">{error}</span>
            )}
        </div>
    );
};
export default CyberInput;
