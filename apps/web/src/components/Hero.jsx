import React from 'react';

const Hero = () => {
    return (
        <section className="w-full max-w-[960px] px-4 md:px-0 pt-10 pb-6">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6">
                <div className="flex flex-col gap-2 max-w-2xl">
                    <h1 className="text-text-main dark:text-white text-4xl md:text-5xl font-black leading-tight tracking-[-0.033em]">
                        Jelajah Rasa <span className="text-primary">Solo</span>
                    </h1>
                    <p className="text-text-secondary dark:text-gray-400 text-lg font-normal leading-relaxed">
                        Temukan cita rasa legendaris Surakarta yang menggugah selera, dari warung tenda hingga restoran warisan kolonial.
                    </p>
                </div>
                {/* Subtle decorative element */}
                <div className="hidden md:block opacity-20">
                    <span className="material-symbols-outlined text-primary" style={{ fontSize: '96px' }}>restaurant_menu</span>
                </div>
            </div>
        </section>
    );
};

export default Hero;
