import React, { useState } from 'react';
import SimbahBotHeader from './SimbahBotHeader';
import MessageList from './MessageList';
import InputArea from './InputArea';
import { sendChatMessage } from '../services/api';

const ChatInterface = () => {
    const [messages, setMessages] = useState([
        {
            id: 1,
            isUser: false,
            message: "Sugeng rawuh! Kula Simbah, asisten digital panjenengan. Wonten ingkang saget kula bantu babagan Kota Solo?",
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ]);
    const [isLoading, setIsLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const handleSend = async (text) => {
        if (!text.trim()) return;

        // Add user message
        const newUserMsg = {
            id: Date.now(),
            isUser: true,
            message: text,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, newUserMsg]);
        setIsLoading(true);

        // Call API
        const data = await sendChatMessage(text);

        // Add bot response
        const newBotMsg = {
            id: Date.now() + 1,
            isUser: false,
            message: data.response,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, newBotMsg]);
        setIsLoading(false);
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="flex items-center gap-3 bg-surface-light dark:bg-surface-dark border border-[#e6dbd0] dark:border-[#4a3b2f] p-2 pr-6 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all group"
            >
                <div className="relative">
                    <div className="size-12 rounded-full bg-cover bg-center border border-[#e6dbd0] dark:border-[#4a3b2f]" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBUvlsDfzugGiLBFipFsDMlNydJBOmZ_EKQgS3_lHp-fSaXRd_VYMn9sRA6Z3nkThGOMu-vJITIqNC_keW1yfNNjZCZwP2nscWikVecwIxBti3mmZmZPckWKiY6dbBPm0g_laBK0Soq3x1x-9BB0bC-_q6wdTknhth_rbM22fWO1zgt8mmK3Qi4Psr5Sg8wausvCypHRBACXy-2iu-a3z5nN7wOwjT9rfFIza_qh3kQKHDh9H6VT2HQNn4gbwqb2kWwyte5POKcjpVl')" }}></div>
                    <div className="absolute bottom-0 right-0 size-3 bg-green-500 border-2 border-white dark:border-[#2c2219] rounded-full"></div>
                </div>
                <div className="flex flex-col items-start">
                    <span className="font-bold text-[#1b140d] dark:text-white text-sm">Simbah Bot</span>
                    <span className="text-xs text-primary animate-pulse">Butuh bantuan?</span>
                </div>
            </button>
        );
    }

    return (
        <main className="w-[350px] md:w-[400px] h-[500px] flex flex-col shadow-2xl rounded-2xl overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-300">
            <div className="flex flex-col h-full bg-surface-light dark:bg-surface-dark border border-[#e6dbd0] dark:border-[#4a3b2f]">
                <SimbahBotHeader onClose={() => setIsOpen(false)} />
                <MessageList messages={messages} isLoading={isLoading} />
                <InputArea onSend={handleSend} isLoading={isLoading} />
            </div>
        </main>
    );
};

export default ChatInterface;
