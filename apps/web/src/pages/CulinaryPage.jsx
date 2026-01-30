import React, { useEffect, useState } from 'react';
import Hero from '../components/Hero';
import FilterBar from '../components/FilterBar';
import CulinaryCard from '../components/CulinaryCard';
import { fetchCulinarySpots } from '../services/api';

const CulinaryPage = () => {
    const [culinaryItems, setCulinaryItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            const data = await fetchCulinarySpots();
            setCulinaryItems(data);
            setLoading(false);
        };
        loadData();
    }, []);

    return (
        <>
            <Hero />
            <FilterBar />

            {/* Culinary List */}
            <section className="w-full max-w-[960px] px-4 md:px-0 mt-6 flex flex-col gap-6 min-h-[50vh]">
                {loading ? (
                    <div className="flex justify-center items-center h-40">
                        <span className="text-gray-500">Memuat kuliner...</span>
                    </div>
                ) : (
                    culinaryItems.map((item) => (
                        <CulinaryCard key={item.id} item={item} />
                    ))
                )}
            </section>

            {/* Loading Indicator / Pagination */}
            <div className="mt-8 mb-8 flex justify-center">
                <button className="text-primary hover:text-primary/80 font-semibold text-sm flex items-center gap-2 px-6 py-3 rounded-full hover:bg-primary/10 transition-colors">
                    <span className="material-symbols-outlined">expand_more</span>
                    Muat Lebih Banyak
                </button>
            </div>
        </>
    );
};

export default CulinaryPage;
