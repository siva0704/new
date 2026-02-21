import { twMerge } from 'tailwind-merge';

const StatusBadge = ({ role = 'employee', status = 'offline', className }) => {
    const roleStyles = {
        founder: "border-brand-warn text-brand-warn bg-brand-warn/10",
        'co-founder': "border-cyber-accent text-cyber-accent bg-cyber-accent/10",
        employee: "border-cyber-blue text-cyber-blue bg-cyber-blue/10",
        intern: "border-white-dim text-white-dim bg-white-ghost",
    };

    const statusColors = {
        online: "bg-brand-success shadow-[0_0_8px_#00ff88]",
        away: "bg-brand-warn shadow-[0_0_8px_#ffaa00]",
        busy: "bg-brand-danger shadow-[0_0_8px_#ff3355]",
        offline: "bg-white-dim",
    };

    return (
        <div className={twMerge(
            "inline-flex items-center gap-2 px-3 py-1 border rounded-full text-xs font-display tracking-widest uppercase backdrop-blur-sm",
            roleStyles[role.toLowerCase()] || roleStyles.employee,
            className
        )}>
            <span className={twMerge(
                "w-2 h-2 rounded-full",
                statusColors[status.toLowerCase()] || statusColors.offline
            )} />
            {role}
        </div>
    );
};
export default StatusBadge;
