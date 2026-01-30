export const fetchCulinarySpots = async () => {
    try {
        const response = await fetch('/api/culinary');
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (error) {
        console.error('Failed to fetch culinary spots:', error);
        return [];
    }
};

export const fetchTourismSpots = async () => {
    try {
        const response = await fetch('/api/tourism');
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (error) {
        console.error('Failed to fetch tourism spots:', error);
        return [];
    }
};

export const fetchCultureItems = async () => {
    try {
        const response = await fetch('/api/culture');
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (error) {
        console.error('Failed to fetch culture items:', error);
        return [];
    }
};

export const fetchEvents = async () => {
    try {
        const response = await fetch('/api/events');
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (error) {
        console.error('Failed to fetch events:', error);
        return [];
    }
};


export const fetchCulinaryById = async (id) => {
    try {
        const response = await fetch(`/api/culinary/${id}`);
        if (!response.ok) throw new Error('Not found');
        return await response.json();
    } catch (error) {
        console.error('Failed to fetch culinary item:', error);
        return null;
    }
};

export const fetchTourismById = async (id) => {
    try {
        const response = await fetch(`/api/tourism/${id}`);
        if (!response.ok) throw new Error('Not found');
        return await response.json();
    } catch (error) {
        console.error('Failed to fetch tourism item:', error);
        return null;
    }
};

export const fetchCultureById = async (id) => {
    try {
        const response = await fetch(`/api/culture/${id}`);
        if (!response.ok) throw new Error('Not found');
        return await response.json();
    } catch (error) {
        console.error('Failed to fetch culture item:', error);
        return null;
    }
};

export const fetchEventById = async (id) => {
    try {
        const response = await fetch(`/api/events/${id}`);
        if (!response.ok) throw new Error('Not found');
        return await response.json();
    } catch (error) {
        console.error('Failed to fetch event item:', error);
        return null;
    }
};

export const sendChatMessage = async (message) => {
    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message })
        });
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (error) {
        console.error('Failed to send message:', error);
        return { response: "Maaf, terjadi kesalahan koneksi." };
    }
};
