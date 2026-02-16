"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    // Menu Items
    const menuItems = ["Fleet", "Charter", "Contact"];

    return (
        <>
            <nav className="fixed top-0 left-0 w-full p-6 md:px-12 flex justify-between items-center z-50 mix-blend-difference">
                <div className="text-lg font-medium tracking-[0.5em] text-white uppercase">
                    Wespa Jets
                </div>

                {/* Desktop Navigation */}
                <div className="hidden md:flex gap-10">
                    {menuItems.map((item) => (
                        <button
                            key={item}
                            className="group relative text-[11px] tracking-[0.28em] uppercase font-light text-white opacity-80 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:tracking-[0.34em]"
                        >
                            <span>{item}</span>
                            <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full"></span>
                        </button>
                    ))}
                </div>

                {/* Mobile Navigation Trigger */}
                <button
                    onClick={() => setIsOpen(true)}
                    className="md:hidden text-[11px] tracking-[0.3em] uppercase font-light text-white min-h-[44px] flex items-center"
                >
                    Menu
                </button>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-0 bg-[#0B0B0C] z-[100] flex flex-col items-center justify-center gap-8"
                    >
                        {/* Close Button */}
                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-6 right-6 text-[11px] tracking-[0.3em] uppercase font-light text-white min-h-[44px] flex items-center"
                        >
                            Close
                        </button>

                        {/* Menu Items */}
                        {menuItems.map((item) => (
                            <button
                                key={item}
                                onClick={() => setIsOpen(false)}
                                className="text-[18px] tracking-[0.3em] uppercase font-light text-white min-h-[44px] w-full flex items-center justify-center hover:opacity-70 transition-opacity"
                            >
                                {item}
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
