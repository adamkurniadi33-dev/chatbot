import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-white dark:bg-neutral-800 border-t border-neutral-100 dark:border-neutral-700 mt-auto">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center size-8 rounded bg-primary/10 text-primary">
                            <span className="material-symbols-outlined text-xl">temple_buddhist</span>
                        </div>
                        <span className="text-neutral-900 dark:text-white font-bold tracking-tight">DEN MAS</span>
                    </div>
                    <div className="flex gap-6">
                        <a className="text-sm text-neutral-500 hover:text-primary dark:text-neutral-400" href="#">Kebijakan Privasi</a>
                        <a className="text-sm text-neutral-500 hover:text-primary dark:text-neutral-400" href="#">Syarat &amp; Ketentuan</a>
                        <a className="text-sm text-neutral-500 hover:text-primary dark:text-neutral-400" href="#">Bantuan</a>
                    </div>
                    <p className="text-sm text-neutral-400">© 2024 DEN MAS Surakarta.</p>
                </div>
            </div>
        </footer>
    );
}
