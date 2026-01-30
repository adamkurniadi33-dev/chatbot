import React from 'react';
import Card from './Card';

const GalleryPage = () => {
    const galleryItems = [
        {
            title: "Batik Solo",
            category: "Kerajinan",
            description: "Warisan tekstil yang kaya akan filosofi dan motif tradisional seperti Parang dan Kawung yang mendunia.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCuhe6WMeZ2y9pJ8kbUSzPDXjkGN9D-N_DL4iW0sSQ6Dh_0rYsp-v5p1dLT4PB6cFml4M_1SAC-_csXCO13WWUna4Ldo4s7q2umlSipef2ex8V8FXiXIYQwRKKflYRHISK3Ku_M-NV2w6bjp0D34djzTzF7MrYZKXaiA6rXiRTrFUs7g1AxesIKs24G-mzkcARXTTvKDUeIRwM4kT7lZPt4HWbv4XUhwNwL5HseptviizLIa5FLGhM-42eqbatgky0LNUL0DflggBia",
            duration: "5 min baca",
            type: "popular"
        },
        {
            title: "Keris Pusaka",
            category: "Kerajinan",
            description: "Senjata tradisional yang sarat makna spiritual, simbol status, dan keahlian metalurgi tingkat tinggi.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD36SZZ3nbOVSE8mwNuRdoR9MS-xq1ZbklemjkDUJ3fjZVRqHAA5FJnyuQD_sXCdwJF-fdtuLpgirigalk2otSSJrlMzd1JwkQIdhgNicZ6lkMwyXBYIfkho3N8wHDECW7gRMm6pGEDK7Arp3T96lQ0S4y9tJJOeokGRz2lKmUyTs-0PAfrrrYJT8nqD9YUD10WI2TqPGlImNVQ07pGMSp5ilSSmR1AR1Ds_-nuSRC6WeIfqqBiSz_8XET60fYf6lNt3umYgmZ8ILH_",
            duration: "Warisan Dunia",
            type: "standard"
        },
        {
            title: "Gamelan Sekaten",
            category: "Musik",
            description: "Ensembel musik perkusi perunggu yang dimainkan untuk upacara adat kerajaan dengan harmoni mistis.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDir3oUYKaVgDmxSynoAJEL9urEGQveR9gC9asliNpEXXj9I6xqLTaTwWykJ9Fp_QMgDDlRfoFB8QmFM0-eEohKvISMC1AYAzlAZulcGC6nb4WOEtYBsRsJXtY2Zk8QVHqA3DvkOojn2xQhtc7k8joOBxIpbrfWx5TMvRvwsceG_0sb2EEf-fiPErF5Vdc0x5ppc05JgQe38o4C5JOelO6t1q6wbr7W2oMSmao5Q3aXbqq26qL7RoG2Hm6oxwBG0dGG8EPtDkFtsxLa",
            duration: "Audio Tersedia",
            type: "audio"
        },
        {
            title: "Tari Serimpi",
            category: "Tari",
            description: "Tarian klasik Jawa dari lingkungan keraton yang melambangkan kelembutan, kesopanan, dan kehalusan budi.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCZMJX49hvuOtusuA7FknH1ZkUn6q3JBmYuB9eaRkU-Ax7XHoaB8XuqyylSDBncFNug6KKtSbc_pYydeuZyB1wVf1pcuQ27-sCSlFVXv-1pCVax97FWi9luGDZOPWNNyyrCiSOkkd2owhvcsSm3yshAIB7Ykt4vAxoYMVOLHMMUYKWHcy8dkkaZiQN9KqA2smK4Yku77PhIYTT6YuwjGlZB8UG1ifMF3jwHKsAyPo0mLHWMlxKFbj7gqmF7piQYyYKZytxPRwnMld00",
            duration: "",
            type: "standard"
        },
        {
            title: "Wayang Kulit",
            category: "Pertunjukan",
            description: "Seni pertunjukan bayangan kuno yang menceritakan kisah epik Mahabharata dan Ramayana dengan iringan gamelan.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCEH5do0tmx5r1iqkhxjYvKPedoXG1zwCNB9b1mOPwOXwi5f2xfN3XxxXudvQUCaHPCuMU-Senb8CXUlyqwpx6u71MjUhaAUkBcTuQcelPy4ed-bF0jLusgxIg69AdUG0rl2rPIsrwYNxNa3NItxLYKJUmYcB_ikVi6q8wf4Ox4_SrXS8NRqZrvu8FBHW2v2CgrwIx8IPk0dvOM5kS9fdHVca94mDJr5Gqwqp9ICOlcRaT__KpFZ8c5OJPnFgNGgd33j7tz2CTOfhjU",
            duration: "",
            type: "standard"
        },
        {
            title: "Kirab Pusaka",
            category: "Pertunjukan",
            description: "Ritual tahunan mengarak benda-benda pusaka keraton mengelilingi benteng untuk memohon keselamatan.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC7qKwNUbtrTwOqzWapKgZeaek5XYkREaBpy2mmLgoyr37dbOJO7XTelwcJ3dTRbwjDBhZ_VP3PJazwwt9DQ9tG7xu2-cBS89aU1UD2ctEefVCYKhr8vgRrirdGxoV5g0d7J3A6kFKrqwQcvL3WufnwslP44eaY1VU5jwKyAoeXcgj4EyR472pUkI4U851qbDJqojsLix2pw1vkyHtSwKMK38gIw8_1KESdixE6yw_OF57fmkUYme2U5gWD2AAlDdhLP6IrHtnTTrQd",
            duration: "Event Tahunan",
            type: "standard"
        }
    ];

    return (
        <main className="flex-grow w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Breadcrumbs */}
            <nav aria-label="Breadcrumb" className="flex mb-8">
                <ol className="inline-flex items-center space-x-1 md:space-x-3">
                    <li className="inline-flex items-center">
                        <a className="inline-flex items-center text-sm font-medium text-neutral-500 hover:text-primary dark:text-neutral-400" href="#">
                            Beranda
                        </a>
                    </li>
                    <li>
                        <div className="flex items-center">
                            <span className="material-symbols-outlined text-neutral-400 text-lg mx-1">chevron_right</span>
                            <a className="text-sm font-medium text-neutral-500 hover:text-primary dark:text-neutral-400" href="#">Ensiklopedia</a>
                        </div>
                    </li>
                    <li aria-current="page">
                        <div className="flex items-center">
                            <span className="material-symbols-outlined text-neutral-400 text-lg mx-1">chevron_right</span>
                            <span className="text-sm font-medium text-neutral-900 dark:text-white">Budaya &amp; Kesenian</span>
                        </div>
                    </li>
                </ol>
            </nav>

            {/* Page Heading */}
            <div className="mb-10">
                <h1 className="text-4xl md:text-5xl font-black text-neutral-900 dark:text-white tracking-tight mb-4 leading-tight">
                    BUDAYA &amp; <span className="text-primary">KESENIAN SOLO</span>
                </h1>
                <p className="text-lg text-neutral-600 dark:text-neutral-300 max-w-3xl leading-relaxed">
                    Jelajahi warisan leluhur yang tak lekang oleh waktu, dari keanggunan Batik hingga harmoni Gamelan yang mendunia.
                </p>
            </div>

            {/* Filter Chips */}
            <div className="sticky top-20 z-30 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur py-4 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 border-b border-transparent">
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                    <button className="flex-none rounded-full px-6 py-2.5 text-sm font-bold bg-primary text-white shadow-md shadow-orange-500/20 hover:bg-orange-600 transition-all">
                        Semua
                    </button>
                    {['Kerajinan', 'Tari', 'Musik', 'Pertunjukan'].map((filter) => (
                        <button key={filter} className="flex-none rounded-full px-6 py-2.5 text-sm font-medium bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700 hover:border-primary hover:text-primary transition-all">
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            {/* Gallery Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {galleryItems.map((item, index) => (
                    <Card key={index} {...item} />
                ))}
            </div>

            {/* Load More Section */}
            <div className="flex justify-center mt-12 mb-8">
                <button className="flex items-center gap-2 px-8 py-3 rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 font-semibold hover:border-primary hover:text-primary transition-all bg-white dark:bg-neutral-800">
                    <span>Muat Lebih Banyak</span>
                    <span className="material-symbols-outlined">expand_more</span>
                </button>
            </div>
        </main>
    );
};

export default GalleryPage;
