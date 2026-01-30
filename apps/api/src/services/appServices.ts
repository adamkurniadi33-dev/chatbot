import fs from 'fs/promises';
import path from 'path';

class BaseJsonService {
    protected dataPath: string;
    protected keyName: string;

    constructor(fileName: string, keyName: string) {
        // Correct path relative to apps/api root execution
        this.dataPath = path.resolve(process.cwd(), '../../data', fileName);
        this.keyName = keyName;
    }

    protected async getData() {
        try {
            const fileContent = await fs.readFile(this.dataPath, 'utf-8');
            const json = JSON.parse(fileContent);
            return json[this.keyName] || [];
        } catch (error) {
            console.error(`Error reading ${this.dataPath}:`, error);
            return [];
        }
    }

    async getAll() {
        return await this.getData();
    }

    async getById(id: string) {
        const items = await this.getData();
        // Loose equality to handle number/string id mismatch
        return items.find((item: any) => item.id == id) || null;
    }
}

export class TourismService extends BaseJsonService {
    constructor() {
        super('wisata.json', 'wisata');
    }

    // Override to map fields if necessary, or usage happens in controller
    async getAll() {
        const items = await this.getData();
        return items.map((item: any) => ({
            ...item,
            image: item.gambar, // Map gambar -> image
            ticketPrice: item.tiket,
            openingHours: item.jam_buka
        }));
    }

    async getById(id: string) {
        const item = await super.getById(id);
        if (!item) return null;
        return {
            ...item,
            image: item.gambar,
            ticketPrice: item.tiket,
            openingHours: item.jam_buka
        };
    }
}

export class CultureService extends BaseJsonService {
    constructor() {
        super('kesenian.json', 'kesenian');
    }

    async getAll() {
        const items = await this.getData();
        return items.map((item: any) => ({
            ...item,
            image: item.gambar
        }));
    }

    async getById(id: string) {
        const item = await super.getById(id);
        if (!item) return null;
        return {
            ...item,
            image: item.gambar
        };
    }
}

export class EventService extends BaseJsonService {
    constructor() {
        super('events.json', 'events');
    }
    // events.json already uses English keys based on my creation
}

export class ChatService extends BaseJsonService {
    constructor() {
        super('intents.json', 'intents');
    }

    async processMessage(userMessage: string) {
        const intents = await this.getData();
        const lowerMsg = userMessage.toLowerCase();

        // Simple keyword matching logic
        let bestMatch = null;

        for (const intent of intents) {
            if (intent.patterns) {
                for (const pattern of intent.patterns) {
                    if (lowerMsg.includes(pattern.toLowerCase())) {
                        bestMatch = intent;
                        break;
                    }
                }
            }
            if (bestMatch) break;
        }

        // Default fallback
        if (!bestMatch) {
            return {
                response: "Nuwun sewu, kula mboten mangertos. Saged dipun baleni malih? (Maaf, saya tidak mengerti. Bisa diulangi?)"
            };
        }

        // Pick random response
        const randomResponse = bestMatch.responses[Math.floor(Math.random() * bestMatch.responses.length)];
        return { response: randomResponse };
    }
}

export const tourismService = new TourismService();
export const cultureService = new CultureService();
export const eventService = new EventService();
export const chatService = new ChatService();
