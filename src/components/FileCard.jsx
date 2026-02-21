import { FileText, Image, Film, Music, AlertTriangle } from 'lucide-react';
import GlassCard from './GlassCard';
import HexagonAvatar from './HexagonAvatar';
import clsx from 'clsx';
import { motion } from 'framer-motion';

const FileCard = ({
    type = 'doc',
    name,
    size,
    uploadedBy = 'Unknown',
    date,
    urgency = false,
    className
}) => {

    const icons = {
        doc: FileText,
        pdf: FileText,
        image: Image,
        video: Film,
        audio: Music,
        sheet: FileText,
    };

    const Icon = icons[type] || FileText;

    return (
        <GlassCard
            variant={urgency ? 'urgent' : 'default'}
            className={clsx(
                "p-4 flex flex-col gap-3 group cursor-pointer hover:-translate-y-1 hover:shadow-cyan-500/20",
                className
            )}
        >
            <div className="flex justify-between items-start">
                <div className={clsx("p-3 rounded-lg bg-white-ghost group-hover:bg-cyber-blue/20 transition-colors", urgency ? "text-brand-danger" : "text-cyber-blue")}>
                    <Icon size={24} />
                </div>
                {urgency && <AlertTriangle size={16} className="text-brand-danger animate-pulse" />}
            </div>

            <div>
                <h3 className="text-white-soft font-body font-bold truncate group-hover:text-cyber-blue transition-colors">
                    {name}
                </h3>
                <p className="text-white-dim text-xs mt-1">{size} • {date}</p>
            </div>

            <div className="flex items-center gap-2 mt-2 pt-3 border-t border-white-ghost">
                <HexagonAvatar size="sm" className="w-6 h-6" name={uploadedBy} />
                <span className="text-xs text-white-dim">Uploaded by {uploadedBy}</span>
            </div>
        </GlassCard>
    );
};

export default FileCard;
