"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion, useInView } from "framer-motion";

export default function ExperiencePhilosophy() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    // Background: #fbfcf1 -> #fbfcf1 -> Deep Black
    const backgroundColor = useTransform(
        scrollYProgress,
        [0, 0.65, 1],
        ["#fbfcf1", "#fbfcf1", "#0B0B0C"]
    );

    // Text: Deep Black -> Soft White
    const textColor = useTransform(
        scrollYProgress,
        [0, 0.7, 1],
        ["#111111", "#1C1C1C", "#F2F2F2"]
    );

    // Parallax logic
    const leftY = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);
    const rightY = useTransform(scrollYProgress, [0, 1], ["0%", "-4%"]);

    return (
        <motion.section
            ref={sectionRef}
            style={{ backgroundColor }}
            className="relative min-h-[50vh] w-full px-6 md:px-[8vw] py-[6vh] flex flex-col items-center justify-center overflow-hidden"
        >
            {/* Decompression Buffer: Visual silence before content begins */}
            <div className="h-[25vh] md:h-[30vh] w-full" />

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-[40%_60%] gap-y-12 md:gap-x-20 w-full max-w-[1400px]">

                {/* Left Column: Editorial Depth */}
                <motion.div style={{ y: leftY }} className="text-center md:text-left">
                    <ContentBlock delay={0.1} textColor={textColor}>
                        <h2 className="font-light text-[clamp(32px,8vw,64px)] tracking-tight leading-[1.05] max-w-[480px] mx-auto md:mx-0">
                            Beyond the aircraft.
                        </h2>
                        <p className="text-[15px] md:text-[17px] font-normal leading-relaxed mt-8 max-w-md opacity-70 mx-auto md:mx-0">
                            A charter experience engineered for precision.
                        </p>
                    </ContentBlock>
                </motion.div>

                {/* Right Column: Value Blocks with Micro-Hover */}
                <motion.div
                    style={{ y: rightY }}
                    className="flex flex-col space-y-[48px] md:space-y-[64px] mt-[8vh] md:mt-0"
                >
                    <ValueBlock
                        index="01"
                        title="Operational Precision"
                        desc="Every departure planned to the minute."
                        delay={0.2}
                        textColor={textColor}
                    />

                    <ValueBlock
                        index="02"
                        title="Global Discretion"
                        desc="Privacy protocols that anticipate every contingency."
                        delay={0.35}
                        textColor={textColor}
                    />

                    <ValueBlock
                        index="03"
                        title="Concierge Engineering"
                        desc="Technical mastery meets bespoke hospitality."
                        delay={0.5}
                        textColor={textColor}
                    />
                </motion.div>
            </div>
        </motion.section>
    );
}

function ContentBlock({ children, delay, textColor }: { children: React.ReactNode, delay: number, textColor: any }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10% 0px" });

    return (
        <motion.div
            ref={ref}
            style={{ color: textColor }}
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
            className="flex flex-col items-start"
        >
            {children}
        </motion.div>
    );
}

function ValueBlock({ index, title, desc, delay, textColor }: { index: string, title: string, desc: string, delay: number, textColor: any }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <motion.div
            ref={ref}
            style={{ color: textColor }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            whileHover={{ y: -4 }}
            transition={{
                duration: 1.1,
                ease: [0.22, 1, 0.36, 1],
                delay: isInView ? delay : 0,
                y: { duration: 0.4 }
            }}
            className="group relative pt-6 cursor-default"
        >
            <div className="absolute top-0 left-0 w-full h-px bg-current opacity-20" />

            <div className="flex flex-col items-start">
                <span className="text-[12px] md:text-[14px] tracking-[0.2em] opacity-40 mb-3 block">
                    {index}
                </span>
                <h3 className="text-[20px] md:text-[24px] font-medium mb-2">
                    {title}
                </h3>
                <p className="text-[16px] opacity-70 leading-[1.7] max-w-[480px]">
                    {desc}
                </p>
            </div>
        </motion.div>
    );
}
