export default function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-[#f3ede7] dark:border-[#3a2d22] bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm">
            <div className="mx-auto flex h-16 max-w-[960px] items-center justify-between px-4 sm:px-10">
                <div className="flex items-center gap-3 text-text-main dark:text-white">
                    <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-white">
                        <span className="material-symbols-outlined text-[20px]">temple_buddhist</span>
                    </div>
                    <h2 className="text-lg font-bold leading-tight tracking-tight">DEN MAS</h2>
                </div>
                <div className="flex items-center gap-6 sm:gap-8">
                    <div className="hidden items-center gap-6 sm:flex">
                        <a className="text-sm font-medium leading-normal text-text-main hover:text-primary dark:text-white dark:hover:text-primary transition-colors" href="#">Budaya</a>
                        <a className="text-sm font-medium leading-normal text-text-main hover:text-primary dark:text-white dark:hover:text-primary transition-colors" href="#">Kuliner</a>
                        <a className="text-sm font-medium leading-normal text-text-main hover:text-primary dark:text-white dark:hover:text-primary transition-colors" href="#">Wisata</a>
                    </div>
                    <button className="group flex h-10 items-center justify-center gap-2 rounded-lg bg-primary/10 px-4 text-sm font-bold text-primary hover:bg-primary hover:text-white transition-all dark:bg-white/10 dark:text-white dark:hover:bg-primary">
                        <span className="material-symbols-outlined text-[20px]">chat_bubble</span>
                        <span className="hidden sm:inline">Chat</span>
                    </button>
                </div>
            </div>
        </header>
    );
}
