import React, { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';

const MessageList = ({ messages, isLoading }) => {
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    return (
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-chat-bg-light dark:bg-chat-bg-dark relative scrollbar-thin">
            <div className="absolute inset-0 opacity-[0.04] dark:opacity-[0.03] pointer-events-none bg-[url('https://images.unsplash.com/photo-1572911299933-7221d6006f14?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-multiply dark:mix-blend-lighten"></div>

            <div className="flex justify-center relative z-10">
                <span className="bg-[#f3ede7] dark:bg-[#3d3024] text-[#9a734c] dark:text-[#b08d68] text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">Today</span>
            </div>

            {messages.map((msg) => (
                <MessageBubble
                    key={msg.id}
                    isUser={msg.isUser}
                    hasAvatar={true}
                    time={msg.time}
                    message={msg.message} // Note: MessageBubble expects HTML/String. Our API returns plain text for now.
                />
            ))}

            {isLoading && (
                <div className="flex justify-start relative z-10 pl-12">
                    <div className="bg-white dark:bg-surface-dark px-4 py-2 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></span>
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></span>
                    </div>
                </div>
            )}
            <div ref={messagesEndRef} />
        </div>
    );
};

export default MessageList;
