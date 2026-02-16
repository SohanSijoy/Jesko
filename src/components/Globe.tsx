"use client";

import { motion } from "framer-motion";

export default function Globe() {
    return (
        <div className="relative min-h-[100vh] md:min-h-[120vh] w-full overflow-hidden bg-background">
            {/* Video Background */}
            <video
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="absolute inset-0 h-full w-full object-cover opacity-[0.28] md:opacity-[0.32]"
            >
                <source src="/globe-loop.mp4" type="video/mp4" />
            </video>

            {/* Overlay Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 z-10 px-6">
                <h2 className="text-[clamp(32px,8vw,64px)] md:text-6xl font-light tracking-widest text-white uppercase mb-8 text-center leading-tight">
                    Global Reach,<br className="md:hidden" /> Personal Touch
                </h2>

                <div className="absolute bottom-24 md:bottom-20 right-6 md:right-10 text-right text-white">
                    <p className="text-[10px] md:text-sm tracking-widest uppercase mb-2 opacity-70">Contact</p>
                    <a href="mailto:contact@wespajets.com" className="text-base md:text-lg font-light hover:opacity-70 transition-opacity">
                        contact@wespajets.com
                    </a>
                </div>

                {/* Made By Footer */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 0.4 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.3em] font-light text-white uppercase whitespace-nowrap"
                >
                    Made by Webomancy
                </motion.div>
            </div>
        </div>
    );
}
