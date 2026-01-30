import React, { useEffect, useState } from 'react';
import { fetchCulinarySpots, fetchTourismSpots, fetchCultureItems, fetchEvents } from '../services/api';
import Card from '../components/Card';

const HomePage = () => {
    const [mixedContent, setMixedContent] = useState([]);
    const [currentSlide, setCurrentSlide] = useState(0);

    // Initial Data Fetch
    useEffect(() => {
        const loadAll = async () => {
            const [culinary, tourism, culture, events] = await Promise.all([
                fetchCulinarySpots(),
                fetchTourismSpots(),
                fetchCultureItems(),
                fetchEvents()
            ]);

            // Combine and tag with category
            const combined = [
                ...events.map(i => ({ ...i, category: 'event', label: 'Event Spesial' })),
                ...tourism.map(i => ({ ...i, category: 'wisata', label: 'Wisata' })),
                ...culinary.map(i => ({ ...i, category: 'kuliner', label: 'Kuliner' })),
                ...culture.map(i => ({ ...i, category: 'budaya', label: 'Budaya' }))
            ];

            // Randomize array
            const shuffled = combined.sort(() => 0.5 - Math.random()).slice(0, 10);
            setMixedContent(shuffled);
        };
        loadAll();
    }, []);

    // Auto-rotate every 5 seconds
    useEffect(() => {
        if (mixedContent.length === 0) return;
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % mixedContent.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [mixedContent]);

    const activeItem = mixedContent[currentSlide];

    return (
        <div className="w-full flex flex-col items-center">
            {/* Dynamic Hero Section */}
            {activeItem && (
                <div className="relative w-full h-[500px] overflow-hidden group">
                    {/* Background Image with blur */}
                    <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-110"
                        style={{ backgroundImage: `url('${activeItem.image || activeItem.gambar || "https://via.placeholder.com/1200x600?text=No+Image"}')` }}
                    ></div>
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

                    {/* Content Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                        <div className="max-w-4xl w-full flex flex-col md:flex-row items-center gap-8 animate-in fade-in zoom-in duration-500 key={currentSlide}">
                            {/* Feature Image */}
                            <div className="w-full md:w-1/2 aspect-video rounded-2xl overflow-hidden shadow-2xl ring-4 ring-white/10">
                                <img
                                    src={activeItem.image || activeItem.gambar || "https://via.placeholder.com/800x400"}
                                    alt={activeItem.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Text Info */}
                            <div className="w-full md:w-1/2 text-center md:text-left text-white">
                                <span className="inline-block px-3 py-1 mb-4 bg-primary text-white text-xs font-bold uppercase tracking-widest rounded-full">
                                    {activeItem.label}
                                </span>
                                <h2 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">{activeItem.name || activeItem.nama}</h2>
                                <p className="text-white/80 line-clamp-3 mb-6 text-lg">
                                    {activeItem.description || activeItem.deskripsi}
                                </p>
                                <a href={`/detail/${activeItem.category}/${activeItem.id}`} className="inline-flex items-center gap-2 bg-white text-black font-bold py-3 px-8 rounded-full hover:bg-white/90 transition-transform hover:scale-105">
                                    Lihat Detail
                                    <span className="material-symbols-outlined">arrow_forward</span>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Progress Indicator */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                        {mixedContent.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setCurrentSlide(idx)}
                                className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentSlide ? 'w-8 bg-primary' : 'w-2 bg-white/30'}`}
                            ></button>
                        ))}
                    </div>
                </div>
            )}

            {/* Grid Content Section */}
            <div className="w-full max-w-[1280px] px-4 md:px-10 py-16">
                <h3 className="text-2xl font-bold mb-8 text-text-main dark:text-white border-l-4 border-primary pl-4">Jelajahi Surakarta</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {mixedContent.map((item) => (
                        <div key={item.id + item.category}>
                            <Card
                                id={item.id}
                                category={item.category}
                                title={item.name || item.nama}
                                description={item.description || item.deskripsi}
                                image={item.image || item.gambar}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HomePage;
