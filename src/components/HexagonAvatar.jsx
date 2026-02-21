import { twMerge } from 'tailwind-merge';
import { useSituation, SITUATION_MODES } from '../context/SituationContext';

const HexagonAvatar = ({ src, name = "User", size = "md", status, className }) => {
    const { mode } = useSituation();

    const sizes = {
        sm: "w-8 h-8",
        md: "w-12 h-12",
        lg: "w-16 h-16",
        xl: "w-24 h-24",
    };

    const statusColors = {
        online: "#00ff88",
        away: "#ffaa00",
        busy: "#ff3355",
        offline: "#666666",
    };

    // CSS Clip-path for hexagon
    const hexClip = "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)";

    return (
        <div className={twMerge("relative inline-block group", sizes[size], className)}>
            <div
                className="w-full h-full bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                style={{
                    backgroundImage: `url(${src || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + name})`,
                    clipPath: hexClip,
                    backgroundColor: '#071220'
                }}
            />

            {/* Hex Border (Simulated via drop-filter or separate div if needed, simplified here) */}
            <div
                className="absolute inset-0 pointer-events-none border-2 border-cyber-blue/30 transition-all duration-300 group-hover:border-cyber-blue"
                style={{ clipPath: hexClip }}
            />

            {/* Online Status Dot (if provided) */}
            {status && (
                <div
                    className="absolute bottom-0 right-0 w-[25%] h-[25%] rounded-full border-2 border-bg-void z-10"
                    style={{
                        backgroundColor: statusColors[status] || statusColors.offline,
                        boxShadow: `0 0 10px ${statusColors[status] || statusColors.offline}`
                    }}
                />
            )}
        </div>
    );
};

export default HexagonAvatar;
