"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProductGalleryProps {
    images: string[];
    productName: string;
}

export const ProductGallery = ({ images, productName }: ProductGalleryProps) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);

    // Ensure we have at least one image
    const safeImages = images.length > 0 ? images : ["/placeholder.png"];

    const handleNext = useCallback((e?: React.MouseEvent) => {
        e?.stopPropagation();
        setActiveIndex((prev) => (prev + 1) % safeImages.length);
    }, [safeImages.length]);

    const handlePrev = useCallback((e?: React.MouseEvent) => {
        e?.stopPropagation();
        setActiveIndex((prev) => (prev - 1 + safeImages.length) % safeImages.length);
    }, [safeImages.length]);

    // Keyboard navigation for lightbox
    useEffect(() => {
        if (!isLightboxOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "ArrowRight") handleNext();
            if (e.key === "ArrowLeft") handlePrev();
            if (e.key === "Escape") setIsLightboxOpen(false);
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isLightboxOpen, handleNext, handlePrev]);

    return (
        <div className="space-y-4">
            {/* Main Image Stage */}
            <div
                className="relative aspect-[4/3] bg-white rounded-xl overflow-hidden border border-border shadow-sm group cursor-zoom-in"
                onClick={() => setIsLightboxOpen(true)}
            >
                <Image
                    src={safeImages[activeIndex]}
                    alt={`${productName} - View ${activeIndex + 1}`}
                    fill
                    className="object-contain p-2"
                    priority
                />

                {/* Navigation Arrows (Desktop Hover / Mobile Always) */}
                {safeImages.length > 1 && (
                    <>
                        <button
                            onClick={handlePrev}
                            className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-white text-foreground shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 focus:outline-none focus:ring-2 focus:ring-accent"
                            aria-label="Previous image"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            onClick={handleNext}
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-white text-foreground shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 focus:outline-none focus:ring-2 focus:ring-accent"
                            aria-label="Next image"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </>
                )}

                {/* Zoom Hint */}
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <div className="bg-black/50 text-white p-1.5 rounded-full backdrop-blur-sm">
                        <ZoomIn className="w-4 h-4" />
                    </div>
                </div>
            </div>

            {/* Thumbnails */}
            {safeImages.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                    {safeImages.map((img, idx) => (
                        <button
                            key={idx}
                            onClick={() => setActiveIndex(idx)}
                            className={`relative aspect-square rounded-lg overflow-hidden border transition-all ${activeIndex === idx
                                    ? "border-accent ring-1 ring-accent"
                                    : "border-border hover:border-accent/50"
                                }`}
                            aria-label={`View image ${idx + 1}`}
                            aria-current={activeIndex === idx}
                        >
                            <Image
                                src={img}
                                alt={`Thumbnail ${idx + 1}`}
                                fill
                                className="object-contain p-1"
                            />
                        </button>
                    ))}
                </div>
            )}

            {/* Lightbox Overlay */}
            {isLightboxOpen && (
                <div
                    className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
                    onClick={() => setIsLightboxOpen(false)}
                >
                    {/* Close Button */}
                    <button
                        onClick={() => setIsLightboxOpen(false)}
                        className="absolute top-4 right-4 text-white/70 hover:text-white p-2 z-50 focus:outline-none"
                        aria-label="Close gallery"
                    >
                        <X className="w-8 h-8" />
                    </button>

                    {/* Large Image Container */}
                    <div
                        className="relative w-full max-w-5xl h-[80vh] flex items-center justify-center"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Image
                            src={safeImages[activeIndex]}
                            alt={`${productName} - Fullscreen`}
                            fill
                            className="object-contain"
                            priority
                            quality={90}
                        />

                        {/* Lightbox Navigation */}
                        {safeImages.length > 1 && (
                            <>
                                <button
                                    onClick={handlePrev}
                                    className="absolute -left-2 md:-left-12 top-1/2 -translate-y-1/2 p-3 text-white/70 hover:text-white hover:scale-110 transition-all focus:outline-none"
                                    aria-label="Previous image"
                                >
                                    <ChevronLeft className="w-10 h-10 drop-shadow-lg" />
                                </button>
                                <button
                                    onClick={handleNext}
                                    className="absolute -right-2 md:-right-12 top-1/2 -translate-y-1/2 p-3 text-white/70 hover:text-white hover:scale-110 transition-all focus:outline-none"
                                    aria-label="Next image"
                                >
                                    <ChevronRight className="w-10 h-10 drop-shadow-lg" />
                                </button>
                            </>
                        )}

                        {/* Counter */}
                        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-white/80 font-medium">
                            {activeIndex + 1} / {safeImages.length}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
