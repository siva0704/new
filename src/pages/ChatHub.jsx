import { useState } from 'react';
import GlassCard from '../components/GlassCard';
import ChatBubble from '../components/ChatBubble';
import HexagonAvatar from '../components/HexagonAvatar';
import CyberButton from '../components/CyberButton';
import { useStorage } from '../context/StorageContext';
import { Search, Send, Paperclip, Mic, MoreVertical, Phone } from 'lucide-react';
import clsx from 'clsx';

const ChatHub = () => {
    const { data, currentUser, sendMessage } = useStorage();
    const [activeThreadId, setActiveThreadId] = useState(null);
    const [messageInput, setMessageInput] = useState('');

    const activeThread = data.threads.find(t => t.id === activeThreadId);

    // Helper to get thread name/avatar based on participants
    const getThreadInfo = (thread) => {
        // If group chat, use thread name
        if (thread.name) return { name: thread.name, avatar: thread.name, online: true };

        // If DM, find other user
        const otherId = thread.participants.find(id => id !== currentUser.id);
        const otherUser = data.users.find(u => u.id === otherId);
        return {
            name: otherUser?.name || 'Unknown',
            avatar: otherUser?.avatar || '?',
            online: otherUser?.status === 'online'
        };
    };

    const handleSend = () => {
        if (!messageInput.trim() || !activeThreadId) return;
        sendMessage(activeThreadId, messageInput);
        setMessageInput('');
    };

    return (
        <div className="flex h-[calc(100vh-140px)] gap-4">
            {/* THREAD LIST (Left) */}
            <GlassCard
                className={clsx(
                    "flex flex-col w-full md:w-80 h-full p-0 overflow-hidden",
                    activeThreadId ? "hidden md:flex" : "flex"
                )}
            >
                <div className="p-4 border-b border-white-line bg-bg-deep/50">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search comms..."
                            className="w-full bg-bg-void/50 border border-white-line rounded-full px-4 py-2 pl-10 text-xs text-white focus:border-cyber-blue outline-none"
                        />
                        <Search className="absolute left-3 top-2 text-white-dim w-4 h-4" />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto">
                    {data.threads.map((thread) => {
                        const info = getThreadInfo(thread);
                        const unread = thread.unreadCount?.[currentUser.id] || 0;

                        return (
                            <div
                                key={thread.id}
                                onClick={() => setActiveThreadId(thread.id)}
                                className={clsx(
                                    "p-4 border-b border-white-ghost cursor-pointer transition-colors hover:bg-white-ghost group",
                                    activeThreadId === thread.id ? "bg-cyber-blue/10 border-l-2 border-l-cyber-blue" : ""
                                )}
                            >
                                <div className="flex items-start gap-3">
                                    <HexagonAvatar name={info.avatar} status={info.online ? 'online' : 'offline'} size="md" />
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className={clsx("font-display font-bold truncate", activeThreadId === thread.id ? "text-cyber-blue" : "text-white-soft")}>
                                                {info.name}
                                            </h3>
                                            <span className="text-[10px] text-white-dim font-mono">{thread.lastMessage?.time}</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <p className="text-xs text-white-dim truncate group-hover:text-white-soft transition-colors">{thread.lastMessage?.text}</p>
                                            {unread > 0 && (
                                                <span className="bg-cyber-blue text-bg-void text-[10px] font-bold px-1.5 rounded-full min-w-[18px] text-center">
                                                    {unread}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </GlassCard>

            {/* ACTIVE CHAT (Right) */}
            <GlassCard
                className={clsx(
                    "flex-1 flex flex-col h-full overflow-hidden relative",
                    !activeThreadId ? "hidden md:flex" : "flex"
                )}
            >
                {activeThread ? (
                    <>
                        {/* Header */}
                        <div className="h-16 px-6 border-b border-white-line bg-bg-deep/50 flex items-center justify-between backdrop-blur-md z-10">
                            <div className="flex items-center gap-3">
                                <button className="md:hidden text-white-dim mr-2 h-full" onClick={() => setActiveThreadId(null)}>
                                    ←
                                </button>
                                <HexagonAvatar name={getThreadInfo(activeThread).avatar} size="sm" status="online" />
                                <div>
                                    <h2 className="font-display font-bold text-white-soft">{getThreadInfo(activeThread).name}</h2>
                                    <p className="text-[10px] text-cyber-blue animate-pulse">ENCRYPTED CONNECTION ESTABLISHED</p>
                                </div>
                            </div>
                            <div className="flex gap-4 text-cyber-blue">
                                <Phone size={20} className="cursor-pointer hover:text-white-soft" />
                                <Search size={20} className="cursor-pointer hover:text-white-soft" />
                                <MoreVertical size={20} className="cursor-pointer hover:text-white-soft" />
                            </div>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-4">
                            {activeThread.messages.map((msg) => {
                                const sender = data.users.find(u => u.id === msg.senderId);
                                return (
                                    <ChatBubble
                                        key={msg.id}
                                        message={msg.text}
                                        sender={{ name: sender?.name || 'Unknown', isMe: msg.senderId === currentUser.id }}
                                        timestamp={msg.time}
                                    />
                                );
                            })}
                            <div className="text-center text-[10px] text-white-dim/30 font-mono mt-8">
                                -- SESSION KEY: 0x4F92A1 --
                            </div>
                        </div>

                        {/* Input Area */}
                        <div className="p-4 bg-bg-deep/50 border-t border-white-line">
                            <div className="flex items-end gap-2">
                                <button className="p-2 text-white-dim hover:text-cyber-blue transition-colors">
                                    <Paperclip size={20} />
                                </button>
                                <div className="flex-1 bg-black/30 border border-white-line rounded-xl px-4 py-2 focus-within:border-cyber-blue transition-colors relative">
                                    <textarea
                                        className="w-full bg-transparent outline-none text-sm text-white-soft resize-none max-h-24 scrollbar-hide"
                                        rows="1"
                                        placeholder="Broadcast message..."
                                        value={messageInput}
                                        onChange={(e) => setMessageInput(e.target.value)}
                                        onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                                    />
                                </div>
                                <button className="p-2 text-white-dim hover:text-cyber-blue transition-colors">
                                    <Mic size={20} />
                                </button>
                                <CyberButton onClick={handleSend} variant="primary" size="sm" className="h-10 w-10 px-0 rounded-lg flex items-center justify-center">
                                    <Send size={18} />
                                </CyberButton>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-white-dim opacity-50">
                        <div className="w-24 h-24 border-2 border-dashed border-white-dim rounded-full flex items-center justify-center mb-4 animate-spin-slow">
                            <div className="w-20 h-20 border border-cyber-blue rounded-full" />
                        </div>
                        <p className="font-display tracking-widest">SELECT FREQUENCY</p>
                    </div>
                )}
            </GlassCard>
        </div>
    );
};
export default ChatHub;
