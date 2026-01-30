import React, { useEffect, useState } from 'react';
import { fetchTourismSpots } from '../services/api';
import Card from '../components/Card';

const TourismPage = () => {
    const [spots, setSpots] = useState([]);

    useEffect(() => {
        const load = async () => {
            const data = await fetchTourismSpots();
            setSpots(data);
        };
        load();
    }, []);

    return (
        <div className="w-full max-w-[960px] px-4 md:px-0 mt-10 mb-20">
            <h1 className="text-4xl font-bold text-primary mb-2">Wisata Surakarta</h1>
            <p className="text-text-main dark:text-gray-300 mb-8">
                Jelajahi keindahan dan sejarah kota Solo.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {spots.map((item) => (
                    <Card
                        key={item.id}
                        id={item.id}
                        category="wisata"
                        title={item.name || item.nama}
                        description={item.description || item.deskripsi}
                        image={item.image || item.gambar}
                        duration={item.openingHours || item.jam_buka}
                    />
                ))}
            </div>
        </div>
    );
};

export default TourismPage;
