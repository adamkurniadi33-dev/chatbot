import React, { useState } from 'react';

const InputArea = ({ onSend, isLoading }) => {
    const [text, setText] = useState("");

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
        }
    };

    const handleSubmit = () => {
        if (text.trim() && !isLoading) {
            onSend(text);
            setText("");
        }
    };

    return (
        <div className="p-3 md:p-4 bg-[#f3ede7] dark:bg-[#251c14] border-t border-[#e6dbd0] dark:border-[#4a3b2f] shrink-0 z-20">
            <div className="flex items-end gap-2 max-w-4xl mx-auto w-full">
                <button className="size-10 md:size-12 flex items-center justify-center rounded-full text-[#9a734c] hover:bg-[#e6dbd0] dark:hover:bg-[#3d3024] transition-colors shrink-0">
                    <span className="material-symbols-outlined text-[24px]">add_circle</span>
                </button>
                <div className="flex-1 bg-white dark:bg-[#3d3024] rounded-2xl md:rounded-3xl shadow-sm border border-transparent focus-within:border-primary/50 flex items-center transition-colors">
                    <input
                        className="w-full bg-transparent border-none focus:ring-0 py-3 md:py-4 px-4 text-[#1b140d] dark:text-white placeholder-[#9a734c]/60 dark:placeholder-[#8a7a6b]/60 focus:outline-none"
                        placeholder="Mangga dipunserat pesenipun..."
                        type="text"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        onKeyDown={handleKeyDown}
                        disabled={isLoading}
                    />
                    <button className="p-2 mr-2 text-[#9a734c] hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-[20px]">sentiment_satisfied</span>
                    </button>
                    <button className="p-2 mr-2 text-[#9a734c] hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-[20px]">mic</span>
                    </button>
                </div>
                <button
                    onClick={handleSubmit}
                    disabled={isLoading || !text.trim()}
                    className={`size-10 md:size-12 flex items-center justify-center rounded-full text-white shadow-md transition-all shrink-0 ${isLoading || !text.trim() ? 'bg-gray-400 cursor-not-allowed' : 'bg-primary hover:bg-primary-dark hover:scale-105 active:scale-95'}`}
                >
                    <span className="material-symbols-outlined text-[20px] md:text-[24px] ml-0.5">send</span>
                </button>
            </div>
        </div>
    );
};

export default InputArea;
