import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchCulinarySpots, fetchTourismSpots, fetchCultureItems, fetchEvents } from '../services/api';
import Card from '../components/Card';

const SearchPage = () => {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q') || '';
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const performSearch = async () => {
            setLoading(true);
            const [culinary, tourism, culture, events] = await Promise.all([
                fetchCulinarySpots(),
                fetchTourismSpots(),
                fetchCultureItems(),
                fetchEvents()
            ]);

            const allItems = [
                ...events.map(i => ({ ...i, category: 'event' })),
                ...tourism.map(i => ({ ...i, category: 'wisata' })),
                ...culinary.map(i => ({ ...i, category: 'kuliner' })),
                ...culture.map(i => ({ ...i, category: 'budaya' }))
            ];

            const filtered = allItems.filter(item => {
                const text = (item.name || item.nama || '') + ' ' + (item.description || item.deskripsi || '');
                return text.toLowerCase().includes(query.toLowerCase());
            });

            setResults(filtered);
            setLoading(false);
        };

        if (query) performSearch();
        else { setResults([]); setLoading(false); }
    }, [query]);

    return (
        <div className="w-full max-w-[1280px] px-4 md:px-10 mt-10 mb-20">
            <h1 className="text-2xl font-bold mb-6">Hasil Pencarian untuk "{query}"</h1>

            {loading ? <div>Loading...</div> : (
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {results.length > 0 ? results.map((item, idx) => (
                        <Card
                            key={idx}
                            id={item.id}
                            category={item.category}
                            title={item.name || item.nama}
                            description={item.description || item.deskripsi}
                            image={item.image || item.gambar}
                        />
                    )) : (
                        <p>Tidak ada hasil ditemukan.</p>
                    )}
                </div>
            )}
        </div>
    );
};

export default SearchPage;
