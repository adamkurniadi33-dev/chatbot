import React from 'react';

const FilterBar = () => {
    return (
        <section className="sticky top-[73px] z-40 w-full bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-transparent transition-all" id="filter-bar">
            <div className="w-full max-w-[960px] mx-auto px-4 md:px-0 py-4 flex flex-col gap-4">
                {/* Main Search Bar */}
                <div className="w-full">
                    <label className="flex flex-col h-12 w-full shadow-sm rounded-xl transition-shadow hover:shadow-md">
                        <div className="flex w-full flex-1 items-stretch rounded-xl bg-white dark:bg-surface-dark border border-[#e5dcd3] dark:border-[#3a2e22] focus-within:border-primary focus-within:ring-1 focus-within:ring-primary overflow-hidden">
                            <div className="text-primary flex items-center justify-center pl-4 bg-transparent">
                                <span className="material-symbols-outlined text-[24px]">search</span>
                            </div>
                            <input className="flex w-full flex-1 bg-transparent border-none text-text-main dark:text-white placeholder:text-[#9a734c] px-4 text-base focus:ring-0 h-full outline-none" placeholder="Cari kuliner favorit (contoh: Selat Solo, Tengkleng)..." />
                        </div>
                    </label>
                </div>
                {/* Filter Chips */}
                <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-1">
                    <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary text-white px-5 shadow-sm hover:bg-primary/90 transition-colors">
                        <span className="text-sm font-semibold">Semua</span>
                    </button>
                    <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white dark:bg-surface-dark border border-[#e5dcd3] dark:border-[#3a2e22] text-text-main dark:text-gray-300 px-5 hover:bg-[#f3ede7] dark:hover:bg-[#3a2e22] transition-colors">
                        <span className="material-symbols-outlined text-[18px]">restaurant</span>
                        <span className="text-sm font-medium">Makanan</span>
                    </button>
                    <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white dark:bg-surface-dark border border-[#e5dcd3] dark:border-[#3a2e22] text-text-main dark:text-gray-300 px-5 hover:bg-[#f3ede7] dark:hover:bg-[#3a2e22] transition-colors">
                        <span className="material-symbols-outlined text-[18px]">local_cafe</span>
                        <span className="text-sm font-medium">Minuman</span>
                    </button>
                    <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white dark:bg-surface-dark border border-[#e5dcd3] dark:border-[#3a2e22] text-text-main dark:text-gray-300 px-5 hover:bg-[#f3ede7] dark:hover:bg-[#3a2e22] transition-colors">
                        <span className="material-symbols-outlined text-[18px]">bakery_dining</span>
                        <span className="text-sm font-medium">Camilan</span>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default FilterBar;
