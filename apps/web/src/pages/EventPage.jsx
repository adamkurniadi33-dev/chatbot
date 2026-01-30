import React, { useEffect, useState } from 'react';
import { fetchEvents } from '../services/api';
import Card from '../components/Card';

const EventPage = () => {
    const [events, setEvents] = useState([]);

    useEffect(() => {
        const load = async () => {
            const data = await fetchEvents();
            setEvents(data);
        };
        load();
    }, []);

    return (
        <div className="w-full max-w-[960px] px-4 md:px-0 mt-10 mb-20">
            <h1 className="text-4xl font-bold text-primary mb-2">Event & Agenda</h1>
            <p className="text-text-main dark:text-gray-300 mb-8">
                Agenda acara menarik di kota Solo.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((item) => (
                    <Card
                        key={item.id}
                        id={item.id}
                        category="event"
                        title={item.name}
                        description={item.description}
                        image={item.image}
                        duration={item.location}
                    />
                ))}
            </div>
        </div>
    );
};

export default EventPage;
