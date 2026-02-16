"use client";

export default function GlobeSection() {
    return (
        <section className="relative min-h-[120vh] bg-[#0B0B0C] overflow-hidden">
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-[0.32]"
            >
                <source src="/globe-loop.mp4" type="video/mp4" />
            </video>

            {/* Footer Credit */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.4em] text-white opacity-30 uppercase font-light">
                Made by Webomancy
            </div>
        </section>
    );
}
