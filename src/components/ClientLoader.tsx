"use client";

import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import Loader from "./Loader";

export default function ClientLoader({ children }: { children: React.ReactNode }) {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Lock scroll
        document.body.style.overflow = "hidden";

        // Simulate "Ignition" - 1.5s
        const timeout = setTimeout(() => {
            setIsLoading(false);
            // Unlock scroll
            document.body.style.overflow = "";
            // Re-apply overflow-x-hidden from global css/layout if needed, 
            // but usually removing the inline style reverts to the CSS class.
            // However, to be safe, we can explicitly set it or just clear the inline property 
            // which allows the class `overflow-x-hidden` to take over.
            document.body.style.overflowX = "hidden";
            document.body.style.overflowY = "auto";
        }, 1500);

        return () => {
            clearTimeout(timeout);
            document.body.style.overflow = "";
        };
    }, []);

    return (
        <>
            <AnimatePresence mode="wait">
                {isLoading && <Loader isLoading={isLoading} />}
            </AnimatePresence>
            {children}
        </>
    );
}
