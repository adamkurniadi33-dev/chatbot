import React from 'react';

const SimbahBotHeader = ({ onClose }) => {
    return (
        <div className="h-16 md:h-20 border-b border-[#f3ede7] dark:border-[#4a3b2f] flex items-center px-4 md:px-6 justify-between bg-surface-light dark:bg-[#2c2219] shrink-0 z-20">
            <div className="flex items-center gap-4">
                <div className="relative">
                    <div className="size-10 md:size-12 rounded-full bg-cover bg-center border border-[#e6dbd0] dark:border-[#4a3b2f]" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBUvlsDfzugGiLBFipFsDMlNydJBOmZ_EKQgS3_lHp-fSaXRd_VYMn9sRA6Z3nkThGOMu-vJITIqNC_keW1yfNNjZCZwP2nscWikVecwIxBti3mmZmZPckWKiY6dbBPm0g_laBK0Soq3x1x-9BB0bC-_q6wdTknhth_rbM22fWO1zgt8mmK3Qi4Psr5Sg8wausvCypHRBACXy-2iu-a3z5nN7wOwjT9rfFIza_qh3kQKHDh9H6VT2HQNn4gbwqb2kWwyte5POKcjpVl')" }}></div>
                    <div className="absolute bottom-0 right-0 size-3 bg-green-500 border-2 border-white dark:border-[#2c2219] rounded-full"></div>
                </div>
                <div className="flex flex-col justify-center">
                    <h2 className="text-[#1b140d] dark:text-white text-lg font-bold leading-tight">Simbah Bot</h2>
                    <p className="text-primary text-sm font-medium">Online</p>
                </div>
            </div>
            <div className="flex gap-1 md:gap-2">
                <button onClick={onClose} className="size-10 flex items-center justify-center rounded-lg hover:bg-background-light dark:hover:bg-[#3d3024] text-[#9a734c] transition-colors">
                    <span className="material-symbols-outlined">close</span>
                </button>
            </div>
        </div>
    );
};

export default SimbahBotHeader;
