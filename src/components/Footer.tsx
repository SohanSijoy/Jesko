"use client";

import { motion } from "framer-motion";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full bg-[#050505] text-white px-6 md:px-12 py-20 border-t border-white/5 relative overflow-hidden">
            <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12">

                {/* Brand Block */}
                <div className="flex flex-col gap-8">
                    <h2 className="text-[clamp(32px,4vw,64px)] font-extralight tracking-[0.2em] uppercase leading-none opacity-90">
                        Wespa Jets
                    </h2>
                    <div className="flex flex-col gap-2 text-sm md:text-base font-light tracking-wider opacity-60">
                        <p>Private Aviation Redefined.</p>
                        <p>Global Charter & Management.</p>
                    </div>
                </div>

                {/* Links */}
                <div className="flex md:gap-16 gap-12 text-xs md:text-sm tracking-[0.2em] uppercase font-light">
                    <div className="flex flex-col gap-4">
                        <span className="opacity-40 mb-2">Explore</span>
                        <a href="#" className="hover:opacity-70 transition-opacity">Fleet</a>
                        <a href="#" className="hover:opacity-70 transition-opacity">Services</a>
                        <a href="#" className="hover:opacity-70 transition-opacity">Company</a>
                    </div>
                    <div className="flex flex-col gap-4">
                        <span className="opacity-40 mb-2">Connect</span>
                        <a href="#" className="hover:opacity-70 transition-opacity">Contact</a>
                        <a href="#" className="hover:opacity-70 transition-opacity">Instagram</a>
                        <a href="#" className="hover:opacity-70 transition-opacity">LinkedIn</a>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="max-w-[1400px] mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] tracking-[0.2em] uppercase opacity-40 font-light">
                <span>&copy; {currentYear} Wespa Jets. All Rights Reserved.</span>

                {/* Made By Animation */}
                <motion.a
                    href="https://webomancy.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 hover:opacity-100 transition-opacity"
                    whileHover="hover"
                >
                    <span>Made by Webomancy</span>
                    <motion.div
                        className="w-1.5 h-1.5 bg-white rounded-full"
                        variants={{
                            hover: { scale: [1, 1.5, 1], transition: { repeat: Infinity, duration: 1 } }
                        }}
                    />
                </motion.a>
            </div>
        </footer>
    );
}
