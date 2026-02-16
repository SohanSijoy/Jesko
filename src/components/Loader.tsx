"use client";

import { motion } from "framer-motion";

export default function Loader({ isLoading }: { isLoading: boolean }) {
    // If not loading and animation is done (handled by AnimatePresence in parent usually, 
    // but here we rely on the parent to unmount or this component to exit).
    // Actually, standard practice with AnimatePresence is to conditionally render this component.

    return (
        <motion.div
            className="fixed inset-0 bg-[#0B0B0C] z-[200] flex flex-col items-center justify-center"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
            <div className="flex flex-col items-center gap-6">

                <h1 className="text-[12px] tracking-[0.4em] uppercase font-light text-white/80">
                    Wespa Jets
                </h1>

                <motion.div
                    className="h-[1px] w-[120px] bg-white/30"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: "left" }}
                />

            </div>
        </motion.div>
    );
}
