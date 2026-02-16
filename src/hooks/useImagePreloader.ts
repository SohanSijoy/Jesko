import { useEffect, useState } from "react";

export const useImagePreloader = (folderPath: string, frameCount: number) => {
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadImages = async () => {
            setIsLoading(true);
            const promises: Promise<HTMLImageElement>[] = [];

            for (let i = 1; i <= frameCount; i++) {
                const promise = new Promise<HTMLImageElement>((resolve, reject) => {
                    const img = new Image();
                    // Pad index with leading zeros to 3 digits (e.g., 001, 010, 100)
                    const formattedIndex = i.toString().padStart(3, "0");
                    const src = `${folderPath}/ezgif-frame-${formattedIndex}.jpg`;
                    img.src = src;
                    img.onload = () => resolve(img);
                    img.onerror = () => {
                        console.error(`Failed to load image: ${src}. Check if file exists in public/ folder.`);
                        resolve(img);
                    };
                });
                promises.push(promise);
            }

            try {
                const loadedImages = await Promise.all(promises);
                setImages(loadedImages);
                setIsLoading(false);
            } catch (error) {
                console.error("Failed to preload images", error);
                setIsLoading(false);
            }
        };

        loadImages();
    }, [folderPath, frameCount]);

    return { images, isLoading };
};
