"use client";

import { useScroll, useTransform, useMotionValueEvent, motion } from "framer-motion";
import { useRef, useMemo, useState } from "react";
import SequenceCanvas from "./SequenceCanvas";
import { useImagePreloader } from "@/hooks/useImagePreloader";

export default function PlaneExperience() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isTextVisible, setIsTextVisible] = useState(false);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Load both sequences
    const { images: seq2Images, isLoading: seq2Loading } = useImagePreloader("/seq-2", 128);
    const { images: seq3Images, isLoading: seq3Loading } = useImagePreloader("/seq-3", 128);

    // Combine images when both are loaded
    const allImages = useMemo(() => {
        if (!seq2Images.length || !seq3Images.length) return [];
        return [...seq2Images, ...seq3Images];
    }, [seq2Images, seq3Images]);

    const isLoading = seq2Loading || seq3Loading;

    // Trigger text appearance with hysteresis (Reversible)
    // Down >= 0.28 -> Show
    // Up <= 0.25 -> Hide
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const prev = scrollYProgress.getPrevious() ?? 0;
        const direction = latest > prev ? "down" : "up";

        if (direction === "down" && latest >= 0.28 && !isTextVisible) {
            setIsTextVisible(true);
        } else if (direction === "up" && latest <= 0.25 && isTextVisible) {
            setIsTextVisible(false);
        }
    });

    // Phase 3: Physical Realization (0.70 - 0.85)
    // Vignette: 0 -> 0.03
    const vignetteOpacity = useTransform(scrollYProgress, [0.70, 0.85], [0, 0.03]);
    // Ground Shadow: 0 -> 0.04
    const shadowOpacity = useTransform(scrollYProgress, [0.70, 0.85], [0, 0.04]);

    // Adaptive Color Transition (Environmental Shift)
    // 0.78 - 0.88: Smoothly interpolate white -> black
    const textColor = useTransform(
        scrollYProgress,
        [0.78, 0.88],
        ["rgb(255, 255, 255)", "rgb(0, 0, 0)"]
    );

    const textVariants = {
        hidden: { opacity: 0, y: 16 },
        visible: {
            opacity: 0.9,
            y: 0,
            transition: {
                duration: 1.2,
                ease: [0.22, 1, 0.36, 1] as any
            }
        }
    };

    return (
        <div ref={containerRef} className="relative h-[450vh] md:h-[700vh] bg-background">
            <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
                {isLoading ? (
                    <div className="text-white tracking-widest uppercase">Loading Experience...</div>
                ) : (
                    <>
                        {/* 1. Aircraft Line Contrast Adjustment: +3% contrast */}
                        {/* Responsive Scale: 0.85 on mobile, 1.0 on desktop */}
                        <div className="w-full h-full scale-[0.85] md:scale-100 transition-transform duration-500 ease-out" style={{ filter: "contrast(1.03)" }}>
                            <SequenceCanvas images={allImages} progress={scrollYProgress} />
                        </div>

                        {/* Phase 3 Effects: Shadow & Vignette (Rendered between canvas and text) */}

                        {/* 2. Micro Ground Shadow: Increased radius by ~10% */}
                        <motion.div
                            className="absolute bottom-[-5vh] left-1/2 -translate-x-1/2 w-[66vw] h-[22vh] pointer-events-none z-0"
                            style={{ opacity: shadowOpacity }}
                        >
                            <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,1)_0%,transparent_70%)] blur-[50px]" />
                        </motion.div>

                        {/* 3. Ultra-Subtle Fuselage Dimensional Gradient: Cylindrical volume hint */}
                        <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
                            <div className="w-[30vw] h-[60vh] bg-gradient-to-r from-transparent via-white/5 to-transparent blur-3xl opacity-30" />
                        </div>

                        {/* Edge Light Falloff (Vignette) */}
                        <motion.div
                            className="absolute inset-0 pointer-events-none z-0"
                            style={{
                                opacity: vignetteOpacity,
                                background: "radial-gradient(circle at center, transparent 40%, #000 100%)"
                            }}
                        />

                        {/* Authoritative Text Overlay */}
                        {/* Responsive Grid Layout: Stacked center on mobile, Split left/right on desktop */}
                        <div className="absolute inset-0 pointer-events-none z-10 grid grid-cols-1 md:grid-cols-[40%_60%] px-6 md:px-[8vw] py-[12vh]">

                            {/* LEFT SIDE - Dominant Identity Block */}
                            <motion.div
                                className="flex flex-col justify-end md:justify-center items-center md:items-start text-center md:text-left h-full md:h-auto pb-12 md:pb-0"
                                initial="hidden"
                                animate={isTextVisible ? "visible" : "hidden"}
                                variants={textVariants}
                                style={{ color: textColor }}
                            >
                                <h3 className="text-sm font-light uppercase tracking-[0.2em] mb-4 opacity-60">
                                    Aircraft Series
                                </h3>
                                <h1 className="text-[28px] md:text-[42px] lg:text-6xl font-normal tracking-tight mb-2 leading-[0.9] opacity-100">
                                    Gulfstream G650ER
                                </h1>
                                <h2 className="text-sm md:text-lg font-light tracking-widest uppercase mb-8 opacity-70">
                                    Ultra Long Range Aircraft
                                </h2>

                                <div className="hidden md:block w-16 h-[1px] bg-current opacity-30 mb-8" />

                                <p className="text-sm md:text-base font-extralight leading-relaxed opacity-75 max-w-[300px] md:max-w-none mx-auto md:mx-0">
                                    Engineered for intercontinental precision,<br className="hidden md:block" />
                                    delivering uncompromised range, speed,<br className="hidden md:block" />
                                    and executive cabin comfort.
                                </p>
                            </motion.div>

                            {/* RIGHT SIDE - Controlled Spec Column */}
                            {/* Hidden on mobile to reduce clutter or stacked if preferred. User said "Stack vertically". */}
                            <motion.div
                                className="flex flex-col justify-start md:justify-center items-center md:items-end text-center md:text-right space-y-8 md:space-y-12 pt-8 md:pt-0"
                                initial="hidden"
                                animate={isTextVisible ? "visible" : "hidden"}
                                variants={textVariants}
                                style={{ color: textColor }}
                            >
                                <div>
                                    <div className="text-[10px] md:text-xs font-light uppercase tracking-[0.15em] opacity-55 mb-1">Range</div>
                                    <div className="text-[20px] md:text-3xl font-medium tracking-tight opacity-95">11,263 KM</div>
                                </div>
                                <div>
                                    <div className="text-[10px] md:text-xs font-light uppercase tracking-[0.15em] opacity-55 mb-1">Cruise Speed</div>
                                    <div className="text-[20px] md:text-3xl font-medium tracking-tight opacity-95">480 Knots</div>
                                </div>
                                <div>
                                    <div className="text-[10px] md:text-xs font-light uppercase tracking-[0.15em] opacity-55 mb-1">Endurance</div>
                                    <div className="text-[20px] md:text-3xl font-medium tracking-tight opacity-95">14 Hours</div>
                                </div>
                            </motion.div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
