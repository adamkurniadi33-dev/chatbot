import React from 'react';
import { Link } from 'react-router-dom';

const CulinaryCard = ({ item }) => {
    // Fallback image handling
    const bgImage = item.image && !item.image.startsWith('/static') ? item.image : (item.image ? `http://localhost:3000${item.image}` : 'https://via.placeholder.com/400x300');

    return (
        <article className="group flex flex-col md:flex-row bg-white dark:bg-surface-dark rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(236,127,19,0.15)] transition-all duration-300 border border-[#f3ede7] dark:border-[#3a2e22] overflow-hidden">
            {/* Media Section */}
            <Link to={`/detail/kuliner/${item.id}`} className="relative w-full md:w-[320px] h-64 md:h-auto shrink-0 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    data-alt={item.alt}
                    style={{ backgroundImage: `url("${bgImage}")` }}
                ></div>
                {item.tags && item.tags.length > 0 && (
                    <div className="absolute top-3 left-3 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-text-main dark:text-white shadow-sm flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px] text-primary">
                            {item.tags[0] === 'Camilan' ? 'bakery_dining' : 'restaurant'}
                        </span>
                        {item.tags[0]}
                    </div>
                )}
            </Link>
            {/* Content Section */}
            <div className="flex flex-1 flex-col p-5 md:p-6 justify-between gap-4">
                <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-start w-full">
                        <Link to={`/detail/kuliner/${item.id}`}>
                            <h3 className="text-xl md:text-2xl font-bold text-text-main dark:text-white group-hover:text-primary transition-colors">{item.name}</h3>
                        </Link>
                        <div className="flex items-center gap-1 bg-[#fff8f0] dark:bg-[#3a2e22] px-2 py-1 rounded-lg border border-primary/20">
                            <span className="material-symbols-outlined filled text-primary text-[18px]">star</span>
                            <span className="text-sm font-bold text-text-main dark:text-white">{item.rating}</span>
                        </div>
                    </div>
                    <p className="text-text-secondary dark:text-gray-400 text-sm leading-relaxed line-clamp-2">
                        {item.description}
                    </p>
                </div>
                <div className="flex flex-col gap-3 border-t border-dashed border-[#e5dcd3] dark:border-[#3a2e22] pt-4 mt-1">
                    {/* ... (rest of details) ... */}
                    <div className="flex items-center gap-3 mt-2">
                        <Link to={`/detail/kuliner/${item.id}`} className="flex-1 bg-primary hover:bg-primary/90 text-white font-medium py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-all shadow-md shadow-primary/20 active:scale-[0.98]">
                            <span className="material-symbols-outlined text-[20px]">visibility</span>
                            Lihat Detail
                        </Link>
                        <button className="bg-[#f3ede7] dark:bg-[#3a2e22] hover:bg-[#e5dcd3] dark:hover:bg-[#4a3e32] text-text-main dark:text-white p-2.5 rounded-lg transition-colors aspect-square flex items-center justify-center">
                            <span className="material-symbols-outlined text-[20px]">share</span>
                        </button>
                    </div>
                </div>
            </div>
        </article>
    );
};

export default CulinaryCard;
