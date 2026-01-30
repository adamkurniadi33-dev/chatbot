import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

const TopNavBar = () => {
    const navigate = useNavigate();

    const handleSearch = (e) => {
        if (e.key === 'Enter') {
            navigate(`/search?q=${e.target.value}`);
        }
    };

    return (
        <header className="sticky top-0 z-50 bg-white/90 dark:bg-surface-dark/90 backdrop-blur-md border-b border-[#f3ede7] dark:border-[#3a2e22]">
            <div className="layout-container flex justify-center w-full">
                <div className="w-full max-w-[1280px] px-4 md:px-10 py-3 flex items-center justify-between whitespace-nowrap">
                    {/* Logo & Nav */}
                    <div className="flex items-center gap-8">
                        <Link to="/" className="flex items-center gap-3 text-text-main dark:text-white cursor-pointer">
                            <div className="size-8 flex items-center justify-center text-primary">
                                <span className="material-symbols-outlined filled" style={{ fontSize: '32px' }}>temple_buddhist</span>
                            </div>
                            <h2 className="text-xl font-bold leading-tight tracking-[-0.015em]">DEN MAS</h2>
                        </Link>
                        <nav className="hidden lg:flex items-center gap-8">
                            <NavLink to="/" className={({ isActive }) => `text-sm font-medium transition-colors ${isActive ? 'text-primary font-bold border-b-2 border-primary pb-0.5' : 'text-text-main dark:text-gray-300 hover:text-primary'}`}>Beranda</NavLink>
                            <NavLink to="/wisata" className={({ isActive }) => `text-sm font-medium transition-colors ${isActive ? 'text-primary font-bold border-b-2 border-primary pb-0.5' : 'text-text-main dark:text-gray-300 hover:text-primary'}`}>Wisata</NavLink>
                            <NavLink to="/budaya" className={({ isActive }) => `text-sm font-medium transition-colors ${isActive ? 'text-primary font-bold border-b-2 border-primary pb-0.5' : 'text-text-main dark:text-gray-300 hover:text-primary'}`}>Budaya</NavLink>
                            <NavLink to="/kuliner" className={({ isActive }) => `text-sm font-medium transition-colors ${isActive ? 'text-primary font-bold border-b-2 border-primary pb-0.5' : 'text-text-main dark:text-gray-300 hover:text-primary'}`}>Kuliner</NavLink>
                            <NavLink to="/event" className={({ isActive }) => `text-sm font-medium transition-colors ${isActive ? 'text-primary font-bold border-b-2 border-primary pb-0.5' : 'text-text-main dark:text-gray-300 hover:text-primary'}`}>Event</NavLink>
                        </nav>
                    </div>
                    {/* Search & Profile */}
                    <div className="flex flex-1 justify-end gap-4 md:gap-8 items-center">
                        <label className="hidden md:flex flex-col min-w-40 h-10 max-w-64 w-full group">
                            <div className="flex w-full flex-1 items-stretch rounded-full bg-[#f3ede7] dark:bg-[#3a2e22] group-focus-within:ring-2 ring-primary/20 transition-all">
                                <div className="text-[#9a734c] flex items-center justify-center pl-4 pr-2">
                                    <span className="material-symbols-outlined text-[20px]">search</span>
                                </div>
                                <input
                                    className="w-full bg-transparent border-none text-text-main dark:text-white placeholder:text-[#9a734c] text-sm focus:ring-0 p-0 pr-4 h-full outline-none"
                                    placeholder="Cari..."
                                    onKeyDown={handleSearch}
                                />
                            </div>
                        </label>
                        <div className="bg-center bg-no-repeat bg-cover rounded-full size-10 ring-2 ring-white dark:ring-[#3a2e22] shadow-sm cursor-pointer" data-alt="User profile picture placeholder" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAYJoX_n1Bpr-S-Vh3wGhHfIG2J2JBaSpO1psFpl-46909KG_Sz6ke4JO5np6Pwj_-79fSO518ibWWQ4swOgsNH0tkW8Hf-PPLZJB-iSc8UXanxqj2f1-R6ZSAL7RZ_VS_3NFqW0rdNpjPGRSIS0x25kwwfCb_0X3dXIDqjA1eyv6lfjgMAn9NL-lfRfJTv7Vk7C_R56IFXGKWf_FDa1aAx0wDyP7Zj0dDhZrUCzBiP-4gBZeiWLPDFS1TTypGPSwMEnMETE04ltzLQ")' }}></div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default TopNavBar;
