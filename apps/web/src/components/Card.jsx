import React from 'react';
import { Link } from 'react-router-dom';

// Added id and category props to Card
const Card = ({ id, category, title, description, image, duration, type }) => {
    // Normalize category for URL (makanan -> kuliner, etc if needed, but assuming simple mapping)
    // If category is not passed correctly we might need a prop "section"
    // For now assuming the parent passes the correct "section" name (wisata, kuliner, etc) as a new prop "section" 
    // or we infer it. Let's rely on a explicit 'linkTo' or construct it.
    // Let's assume we pass 'section' like 'kuliner', 'wisata'.

    // Fallback image handling
    const bgImage = image && !image.startsWith('/static') ? image : (image ? `http://localhost:3000${image}` : 'https://via.placeholder.com/400x300');

    return (
        <article className="group flex flex-col bg-white dark:bg-surface-dark rounded-xl overflow-hidden shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full border border-[#f3ede7] dark:border-[#3a2e22]">
            <Link to={`/detail/${category}/${id}`} className="block relative h-56 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${bgImage}')` }}
                ></div>
                {type === 'popular' && (
                    <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 text-xs font-bold text-white bg-black/50 backdrop-blur-md rounded-full border border-white/20">
                            Terpopuler
                        </span>
                    </div>
                )}
            </Link>
            <div className="flex flex-col flex-grow p-6">
                <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-bold text-primary uppercase tracking-wider">#{category}</span>
                    {duration && (
                        <>
                            <span className="w-1 h-1 rounded-full bg-neutral-300"></span>
                            <span className="text-xs text-text-secondary">{duration}</span>
                        </>
                    )}
                </div>
                <Link to={`/detail/${category}/${id}`}>
                    <h3 className="text-xl font-bold text-text-main dark:text-white mb-2 group-hover:text-primary transition-colors line-clamp-1">
                        {title}
                    </h3>
                </Link>
                <p className="text-text-secondary dark:text-gray-400 text-sm leading-relaxed mb-6 line-clamp-2">
                    {description}
                </p>
                <div className="mt-auto pt-4 border-t border-[#f3ede7] dark:border-[#3a2e22] flex items-center justify-between">
                    <Link to={`/detail/${category}/${id}`} className="text-primary text-sm font-bold flex items-center gap-1 group/btn">
                        Selengkapnya
                        <span className="material-symbols-outlined text-lg transition-transform group-hover/btn:translate-x-1">arrow_forward</span>
                    </Link>
                </div>
            </div>
        </article>
    );
};

export default Card;
