import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchCulinaryById, fetchTourismById, fetchCultureById, fetchEventById } from '../services/api';

const DetailPage = () => {
    const { category, id } = useParams();
    const navigate = useNavigate();
    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            let data = null;
            if (category === 'kuliner') data = await fetchCulinaryById(id);
            else if (category === 'wisata') data = await fetchTourismById(id);
            else if (category === 'budaya') data = await fetchCultureById(id);
            else if (category === 'event') data = await fetchEventById(id);

            if (data) setItem(data);
            setLoading(false);
        };
        load();
    }, [category, id]);

    if (loading) return <div className="flex justify-center p-10"><span className="animate-spin text-4xl block">⏳</span></div>;
    if (!item) return <div className="p-10 text-center">Data tidak ditemukan <button onClick={() => navigate(-1)} className="text-primary underline">Kembali</button></div>;

    const renderYoutube = (url) => {
        if (!url) return null;
        // Simple extraction for dQw4w9WgXcQ pattern or full URL
        const videoId = url.includes('v=') ? url.split('v=')[1] : url;
        return (
            <div className="aspect-video w-full rounded-xl overflow-hidden mt-6 shadow-lg">
                <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${videoId}`}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            </div>
        );
    };

    return (
        <article className="w-full max-w-[960px] px-4 md:px-0 mt-8 mb-20 animate-in fade-in slide-in-from-bottom-5 duration-500">
            <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-text-secondary hover:text-primary mb-6 transition-colors">
                <span className="material-symbols-outlined">arrow_back</span>
                Kembali
            </button>

            <div className="relative h-[300px] md:h-[400px] w-full rounded-2xl overflow-hidden shadow-xl mb-8 group">
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${item.image || item.gambar || "https://via.placeholder.com/800x400?text=No+Image"}')` }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6 md:p-8">
                    <div>
                        <span className="bg-primary px-3 py-1 text-white text-xs font-bold rounded-md uppercase tracking-wider mb-2 inline-block">
                            {category}
                        </span>
                        <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">{item.name || item.nama}</h1>
                        <div className="flex items-center gap-4 text-white/90 text-sm">
                            {item.rating && (
                                <div className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded backdrop-blur-sm">
                                    <span className="material-symbols-outlined filled text-yellow-400 text-sm">star</span>
                                    <span>{item.rating}</span>
                                </div>
                            )}
                            {item.location && (
                                <div className="flex items-center gap-1">
                                    <span className="material-symbols-outlined text-sm">location_on</span>
                                    <span>{item.location || item.alamat}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                    <h2 className="text-2xl font-bold text-text-main dark:text-white mb-4">Deskripsi</h2>
                    <p className="text-text-secondary dark:text-gray-300 leading-relaxed whitespace-pre-line text-lg">
                        {item.description || item.deskripsi}
                    </p>

                    {item.fasilitas && (
                        <div className="mt-8">
                            <h3 className="text-xl font-bold text-text-main dark:text-white mb-3">Fasilitas</h3>
                            <div className="flex flex-wrap gap-2">
                                {item.fasilitas.map((fas, idx) => (
                                    <span key={idx} className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 rounded-full text-sm font-medium">
                                        {fas}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {renderYoutube(item.video_youtube)}
                </div>

                <div className="space-y-6">
                    <div className="bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-[#e6dbd0] dark:border-[#4a3b2f] sticky top-24">
                        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">info</span>
                            Informasi
                        </h3>

                        <div className="space-y-4">
                            {/* Opening Hours */}
                            {(item.openingHours || item.jam_buka) && (
                                <div className="flex gap-3">
                                    <span className="material-symbols-outlined text-text-secondary shrink-0">schedule</span>
                                    <div>
                                        <div className="font-medium text-sm text-text-secondary">Jam Buka</div>
                                        <div className="font-semibold">{item.openingHours || item.jam_buka}</div>
                                    </div>
                                </div>
                            )}

                            {/* Ticket / Price */}
                            {(item.ticketPrice || item.tiket || item.price || item.harga) && (
                                <div className="flex gap-3">
                                    <span className="material-symbols-outlined text-text-secondary shrink-0">payments</span>
                                    <div>
                                        <div className="font-medium text-sm text-text-secondary">Harga / Tiket</div>
                                        <div className="font-semibold">{item.ticketPrice || item.tiket || item.price || item.harga}</div>
                                    </div>
                                </div>
                            )}

                            <hr className="border-[#e6dbd0] dark:border-[#4a3b2f]" />

                            <a
                                href={item.maps_link}
                                target="_blank"
                                rel="noreferrer"
                                className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-primary/30"
                            >
                                <span className="material-symbols-outlined">map</span>
                                Buka di Google Maps
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    );
};

export default DetailPage;
