export default function Features() {
    return (
        <section className="w-full px-4 py-12 sm:px-10 lg:px-40">
            <div className="mx-auto max-w-[960px]">
                <div className="mb-10 flex flex-col gap-4 text-center sm:text-left">
                    <h2 className="text-3xl font-bold leading-tight text-text-main dark:text-white sm:text-4xl">
                        Jelajahi Kota Solo
                    </h2>
                    <p className="max-w-[720px] text-base text-text-muted dark:text-gray-400">
                        Temukan keindahan budaya, kuliner lezat, dan kemudahan informasi melalui asisten cerdas kami yang siap membantu 24/7.
                    </p>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {/* Card 1 */}
                    <div className="group flex flex-col gap-4 rounded-xl border border-[#e7dbcf] dark:border-[#3a2d22] bg-surface-light dark:bg-surface-dark p-6 transition-all hover:shadow-lg hover:border-primary/50 dark:hover:border-primary/50">
                        <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                            <span className="material-symbols-outlined text-[28px]">smart_toy</span>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h3 className="text-lg font-bold leading-tight text-text-main dark:text-white">Simbah Bot</h3>
                            <p className="text-sm leading-relaxed text-text-muted dark:text-gray-400">
                                Tanya apa saja tentang Solo ke asisten AI kami yang bijak dan ramah. Dari rute perjalanan hingga sejarah tersembunyi.
                            </p>
                        </div>
                    </div>
                    {/* Card 2 */}
                    <div className="group flex flex-col gap-4 rounded-xl border border-[#e7dbcf] dark:border-[#3a2d22] bg-surface-light dark:bg-surface-dark p-6 transition-all hover:shadow-lg hover:border-primary/50 dark:hover:border-primary/50">
                        <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                            <span className="material-symbols-outlined text-[28px]">theater_comedy</span>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h3 className="text-lg font-bold leading-tight text-text-main dark:text-white">Budaya & Kesenian</h3>
                            <p className="text-sm leading-relaxed text-text-muted dark:text-gray-400">
                                Temukan jadwal pertunjukan gamelan, wayang orang, dan jelajahi sejarah Keraton Surakarta Hadiningrat.
                            </p>
                        </div>
                    </div>
                    {/* Card 3 */}
                    <div className="group flex flex-col gap-4 rounded-xl border border-[#e7dbcf] dark:border-[#3a2d22] bg-surface-light dark:bg-surface-dark p-6 transition-all hover:shadow-lg hover:border-primary/50 dark:hover:border-primary/50">
                        <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                            <span className="material-symbols-outlined text-[28px]">restaurant_menu</span>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h3 className="text-lg font-bold leading-tight text-text-main dark:text-white">Kuliner Solo</h3>
                            <p className="text-sm leading-relaxed text-text-muted dark:text-gray-400">
                                Dapatkan rekomendasi Selat, Tengkleng, Nasi Liwet, dan Serabi Notosuman terbaik di penjuru kota.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
