"use client";

import { useScroll, useTransform, motion, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import SequenceCanvas from "./SequenceCanvas";
import { useImagePreloader } from "@/hooks/useImagePreloader";

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Add inertia/spring to scroll progress for organic feel
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 40,
        damping: 20,
        mass: 0.8
    });

    // Preload images for Seq-1
    const { images, isLoading } = useImagePreloader("/seq-1", 128); // Assuming 128 frames based on file check

    // Text fade out - lingers longer now
    const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);


    // subtle translation upward as user scrolls - gives anti gravity 'floating away' effect
    const headingY = useTransform(scrollYProgress, [0, 0.25], [0, -28]); // px
    const headingOpacity = useTransform(scrollYProgress, [0, 0.3, 0.6], [1, 0.95, 0]); // fine fade

    // Assuming these are defined elsewhere or will be added by the user
    const words = ["Wespa", "Jets"];
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.5,
            },
        },
    };
    const childVariants = {
        hidden: { opacity: 0, y: 18, scale: 0.992 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 1.1, ease: [0.22, 0.9, 0.2, 1] as any } },
    };


    return (
        <div ref={containerRef} className="relative h-[250vh] md:h-[400vh] bg-background">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                {isLoading ? (
                    <div className="flex h-full items-center justify-center text-white">Loading Resources...</div>
                ) : (
                    <SequenceCanvas images={images} progress={smoothProgress} />
                )}

                <motion.div
                    style={{ opacity, scale }}
                    className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none px-6 md:px-12"
                >
                    <motion.h1
                        className="text-[clamp(16px,5.5vw,40px)] md:text-[clamp(22px,2.8vw,54px)] font-extralight tracking-[0.22em] text-white/85 mix-blend-difference flex gap-[0.2em] text-center"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        style={{ y: headingY, opacity: headingOpacity }}
                    >
                        {words.map((word, i) => (
                            <motion.span key={i} variants={childVariants}>
                                {word}
                            </motion.span>
                        ))}
                    </motion.h1>
                    <motion.p
                        className="mt-4 text-[14px] md:text-xl tracking-[0.36em] text-white/78 uppercase text-center"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2, duration: 1 }}
                    >
                        The Apex of Aviation
                    </motion.p>
                </motion.div>
            </div>
        </div>
    );
}
