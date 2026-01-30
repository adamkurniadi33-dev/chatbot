import React from 'react';

const MessageBubble = ({ isUser, message, time, hasAvatar }) => {
    return (
        <div className={`flex items-end gap-3 max-w-[85%] md:max-w-[70%] relative z-10 ${isUser ? 'ml-auto justify-end' : ''} group`}>
            {/* Bot Avatar */}
            {!isUser && hasAvatar && (
                <div className="size-8 shrink-0 rounded-full bg-cover bg-center border border-[#e6dbd0] dark:border-[#4a3b2f] hidden sm:block" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCPSxnCzrVk8zE2LjhgLS01-QG_VY53s7rePKHyat4qZPbU8xV_6kd3E5BjdZ3gSDSpzmqH_UCGdZ2bJgnb5Le4d40_UQmWq5pYjaAPruLisGu2OC8ugHA_arTa_BlGoJCWVkfh3seu8xdASTLU92_0op6E2vJBLHGopzvGBdPPk3BDulIWD0l7_cC4DJaA-yFkUzvku6iMXFfaErTrkBAKenEPs2EXnOdOJOfDBnmNYj1hk2_dLnqsOlqUGGuKJZ0GAAvdNEYQlDzr')" }}></div>
            )}

            <div className={`flex flex-col gap-1 ${isUser ? 'items-end' : 'items-start'}`}>
                {/* Name Label */}
                {!isUser && (
                    <span className="text-[#9a734c] text-xs font-semibold ml-1 hidden sm:block">Simbah Bot</span>
                )}

                <div className={`${isUser
                    ? 'bg-primary rounded-tr-none text-white'
                    : 'bg-white dark:bg-[#3d3024] rounded-tl-none border border-[#f0ebe5] dark:border-[#4a3b2f] text-[#1b140d] dark:text-[#e8e6e3]'
                    } p-3.5 rounded-2xl shadow-sm text-base leading-relaxed`}>

                    {/* Message Content */}
                    <div dangerouslySetInnerHTML={{ __html: message }}></div>

                    <span className={`text-[10px] block text-right mt-1 ${isUser ? 'text-white opacity-70' : 'text-[#9a734c] dark:text-[#8a7a6b] opacity-80'}`}>
                        {time}
                    </span>
                </div>
            </div>

            {/* User Avatar */}
            {isUser && hasAvatar && (
                <div className="size-8 shrink-0 rounded-full bg-cover bg-center border border-white dark:border-[#3d3024] shadow-sm hidden sm:block" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDrJnE-ZEx2QsyEs8hTR1quLwQe_CK2sTPTiJz9SVkXKummQONLAaZtpfFRhfy2zavSXisID5JEqTDSMK5P3c-FoWSTv30bAL3ZmHNRjH3t451wTlY-koxV881PYG3C_7Yubd6lrMiIChTZPc4sukE7-V4667U3LFu0-GuaAiJB4i-DbdWYx3Mg8tA7cZfluL9gjuagUNV8iNPtHul4AOZpOlms1UmQkXzssSM0Dbevnr4phMmyTve4aCJn6qSB8Q0kIjPvKmKxcgms')" }}></div>
            )}
        </div>
    );
};

export default MessageBubble;
