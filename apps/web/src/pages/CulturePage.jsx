import React, { useEffect, useState } from 'react';
import { fetchCultureItems } from '../services/api';
import Card from '../components/Card';

const CulturePage = () => {
    const [items, setItems] = useState([]);

    useEffect(() => {
        const load = async () => {
            const data = await fetchCultureItems();
            setItems(data);
        };
        load();
    }, []);

    return (
        <div className="w-full max-w-[960px] px-4 md:px-0 mt-10 mb-20">
            <h1 className="text-4xl font-bold text-primary mb-2">Budaya Solo</h1>
            <p className="text-text-main dark:text-gray-300 mb-8">
                Warisan budaya yang tak ternilai dari Surakarta.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item) => (
                    <Card
                        key={item.id}
                        id={item.id}
                        category="budaya"
                        title={item.name || item.nama}
                        description={item.description || item.deskripsi}
                        image={item.image || item.gambar}
                    />
                ))}
            </div>
        </div>
    );
};

export default CulturePage;
