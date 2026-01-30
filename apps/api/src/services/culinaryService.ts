import fs from 'fs/promises';
import path from 'path';

export class CulinaryService {
    // path.resolve(process.cwd(), ...) depends on where the script is started.
    // Assuming CWD is 'apps/api', correct path to root data is '../../data'
    private dataPath = path.resolve(process.cwd(), '../../data/kuliner.json');

    private async getData() {
        try {
            console.log(`Loading data from: ${this.dataPath}`);
            const fileContent = await fs.readFile(this.dataPath, 'utf-8');
            const json = JSON.parse(fileContent);
            return json.kuliner || [];
        } catch (error) {
            console.error(`Error reading kuliner.json at ${this.dataPath}:`, error);
            return [];
        }
    }

    async getAll() {
        const items = await this.getData();
        // Map JSON fields to Frontend expected fields
        return items.map((item: any) => ({
            id: item.id,
            name: item.nama,
            description: item.deskripsi,
            rating: item.rating,
            location: item.alamat,
            time: item.jam_buka,
            price: item.harga,
            image: item.gambar, // Frontend expects 'image'
            tags: [item.kategori], // Mapping category to tags
            // Keep original fields just in case
            ...item
        }));
    }

    async getById(id: string | number) {
        const items = await this.getAll();
        return items.find((item: any) => item.id == id) || null;
    }
}

export const culinaryService = new CulinaryService();
