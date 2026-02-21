import clsx from 'clsx';
import HexagonAvatar from './HexagonAvatar';

const ChatBubble = ({
    message,
    sender = { name: "You", isMe: true },
    timestamp,
    type = 'text',
    attachment
}) => {
    const isMe = sender.isMe;

    return (
        <div className={clsx("flex gap-3 mb-4", isMe ? "flex-row-reverse" : "flex-row")}>
            <HexagonAvatar size="sm" name={sender.name} />

            <div className={clsx(
                "max-w-[70%] p-3 rounded-2xl backdrop-blur-md border transition-all",
                isMe
                    ? "bg-cyber-blue/10 border-cyber-blue/30 rounded-tr-none text-white-soft"
                    : "bg-bg-deep/80 border-white-line rounded-tl-none text-white-dim"
            )}>
                {sender.name && !isMe && (
                    <p className="text-xs text-cyber-blue mb-1 font-bold">{sender.name}</p>
                )}

                {type === 'text' && <p className="text-sm font-body leading-relaxed">{message}</p>}

                {/* Placeholder for attachments/voice */}
                {type === 'voice' && <div className="text-xs">[Voice Message - Visualization Placeholder]</div>}

                <p className={clsx("text-[10px] mt-1 text-right opacity-60", isMe ? "text-cyber-blue" : "text-white-dim")}>
                    {timestamp}
                </p>
            </div>
        </div>
    );
};
export default ChatBubble;
