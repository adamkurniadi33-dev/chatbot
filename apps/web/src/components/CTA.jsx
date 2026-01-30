export default function CTA() {
    return (
        <section className="w-full px-4 py-12 sm:px-10 lg:px-40">
            <div className="mx-auto max-w-[960px]">
                <div className="relative overflow-hidden rounded-xl bg-surface-dark px-6 py-12 text-center shadow-2xl sm:px-12 sm:py-20">
                    {/* Background Image */}
                    <div className="absolute inset-0 z-0">
                        <img
                            alt="Dark wooden texture resembling antique Javanese furniture"
                            className="h-full w-full object-cover opacity-40 mix-blend-multiply"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8Re_2OsmH1v6IPUnW8D8XvQIJs3AOCAHQa_jZoZbYy5lnF5GPFEmQTYpf3HFpjqVlvdDxfpWwNg5UJ1OLM99K_fJvVd3HavK3IN_utECeKUVQsFWeFJRNlmAOLjGGjVEnMPeue0100kCt-jSnn52O7BX9RWttWbsNn36UNvmbiBCSNknAb_d_Bu6rJdUoPtZjdI_G030xPp8GK6_GLqAHvie0K6bG1HNUz9g9HYdNC6Hm1H7QRybpJoe4YOkcwUPM1Vs5FvjEmA2e"
                        />
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-black/80"></div>
                    </div>
                    <div className="relative z-10 flex flex-col items-center gap-6">
                        <h2 className="max-w-[720px] text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">
                            Siap Menjelajahi Solo?
                        </h2>
                        <p className="max-w-[600px] text-base font-normal leading-relaxed text-white/90">
                            Mulai perjalanan digital Anda sekarang bersama DEN MAS. Temukan pengalaman wisata yang autentik dan tak terlupakan.
                        </p>
                        <button className="mt-4 flex h-12 min-w-[180px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-8 text-base font-bold text-white transition-transform hover:scale-105 hover:bg-primary/90">
                            <span>Mulai Chat Simbah Bot</span>
                            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
