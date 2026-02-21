import { motion } from 'framer-motion';
import { useSituation, SITUATION_MODES } from '../context/SituationContext';
import clsx from 'clsx';

const SituationModeToggle = () => {
    const { mode, setMode } = useSituation();

    const modes = [
        { id: SITUATION_MODES.URGENT, label: 'URGENT', color: 'text-brand-danger', activeBg: 'bg-brand-danger' },
        { id: SITUATION_MODES.DAILY, label: 'DAILY', color: 'text-cyber-blue', activeBg: 'bg-cyber-blue' },
        { id: SITUATION_MODES.REVIEW, label: 'REVIEW', color: 'text-cyber-accent', activeBg: 'bg-cyber-accent' },
        { id: SITUATION_MODES.ARCHIVE, label: 'ARCHIVE', color: 'text-white-dim', activeBg: 'bg-white-dim' },
    ];

    return (
        <div className="flex items-center gap-1 bg-glass-bg border border-white-line rounded-full p-1 backdrop-blur-md">
            {modes.map((m) => {
                const isActive = mode === m.id;
                return (
                    <button
                        key={m.id}
                        onClick={() => setMode(m.id)}
                        className={clsx(
                            "relative px-4 py-1.5 rounded-full text-xs font-display font-bold transition-colors duration-300 z-10",
                            isActive ? "text-bg-void" : m.color,
                            "hover:text-white"
                        )}
                    >
                        {isActive && (
                            <motion.div
                                layoutId="activeMode"
                                className={clsx("absolute inset-0 rounded-full -z-10", m.activeBg)}
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            />
                        )}
                        {m.label}
                    </button>
                );
            })}
        </div>
    );
};
export default SituationModeToggle;
