"use client"

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image, { StaticImageData } from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroSeals from '@/assets/hero-seals.webp';
import heroOffice from '@/assets/hero-office.webp';
import heroPartnership from '@/assets/hero-partnership.webp';

interface Slide {
    id: number;
    image: StaticImageData;
    headline: string;
    subheadline: string;
    cta1: { text: string; href: string };
    cta2: { text: string; href: string };
}

const slides: Slide[] = [
    {
        id: 1,
        image: heroSeals,
        headline: "Enterprise-Grade Security Seals",
        subheadline: "High-security bolt seals, cable seals & container seals for critical supply chains.",
        cta1: { text: "Explore Products", href: "/products" },
        cta2: { text: "Contact Sales", href: "/contact" },
    },
    {
        id: 2,
        image: heroOffice,
        headline: "Corporate Office & IT Partner",
        subheadline: "Toner cartridges, computer accessories & office essentials for modern enterprises.",
        cta1: { text: "View Products", href: "/products" },
        cta2: { text: "Contact Sales", href: "/contact" },
    },
    {
        id: 3,
        image: heroPartnership,
        headline: "Trusted B2B Supplier",
        subheadline: "Supporting logistics, manufacturing & corporate clients with quality and reliability.",
        cta1: { text: "Learn More", href: "/about" },
        cta2: { text: "Why Us", href: "/why-us" },
    },
];

const HeroCarousel = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
    const [progress, setProgress] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    const goToSlide = useCallback((index: number) => {
        if (isAnimating) return;
        setIsAnimating(true);
        setCurrentSlide(index);
        setProgress(0);
        setTimeout(() => setIsAnimating(false), 800);
    }, [isAnimating]);

    const nextSlide = useCallback(() => {
        goToSlide((currentSlide + 1) % slides.length);
    }, [currentSlide, goToSlide]);

    const prevSlide = useCallback(() => {
        goToSlide((currentSlide - 1 + slides.length) % slides.length);
    }, [currentSlide, goToSlide]);

    useEffect(() => {
        const progressInterval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    nextSlide();
                    return 0;
                }
                return prev + 1.43; // ~7 seconds
            });
        }, 100);

        return () => clearInterval(progressInterval);
    }, [nextSlide]);

    return (
        <section
            className="relative h-[55vh] md:h-[70vh] lg:h-[80vh] min-h-[450px] max-h-[900px] w-full overflow-hidden group/hero"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Slides */}
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`absolute inset-0 transition-all duration-1000 ease-out ${index === currentSlide
                        ? 'opacity-100 z-10'
                        : 'opacity-0 z-0'
                        }`}
                >
                    {/* Background Image with Ken Burns Effect */}
                    <div className="absolute inset-0 w-full h-full">
                        <Image
                            src={slide.image}
                            alt={slide.headline}
                            fill
                            className={`object-cover object-center transition-transform duration-[12000ms] ease-out ${index === currentSlide ? 'scale-110' : 'scale-100'
                                }`}
                            priority={index === 0}
                            sizes="100vw"
                            quality={90}
                        />
                    </div>

                    {/* Dark overlay for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

                    {/* Content */}
                    <div className="relative h-full container-enterprise flex items-center">
                        <div className="max-w-2xl xl:max-w-3xl space-y-5 md:space-y-7 pt-16 md:pt-24 lg:pt-28 flex flex-col items-center text-center md:items-start md:text-left mx-auto md:mx-0">
                            {/* Decorative Line */}
                            <div
                                className={`flex items-center gap-3 transition-all duration-700 ${index === currentSlide ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                                    }`}
                                style={{ transitionDelay: '200ms' }}
                            >
                                <div className="w-10 h-[2px] bg-accent" />
                                <span className="text-accent text-xs md:text-sm font-semibold tracking-widest uppercase">Tradarea</span>
                            </div>

                            <h1
                                className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-[1.1] tracking-tight transition-all duration-700 ${index === currentSlide ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                                    }`}
                                style={{ transitionDelay: '300ms' }}
                            >
                                {slide.headline}
                            </h1>

                            <p
                                className={`text-sm sm:text-base md:text-lg lg:text-xl text-white/90 max-w-xl leading-relaxed transition-all duration-700 ${index === currentSlide ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                                    }`}
                                style={{ transitionDelay: '400ms' }}
                            >
                                {slide.subheadline}
                            </p>

                            <div
                                className={`flex flex-wrap gap-3 md:gap-4 pt-2 justify-center md:justify-start transition-all duration-700 ${index === currentSlide ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                                    }`}
                                style={{ transitionDelay: '500ms' }}
                            >
                                <Button
                                    asChild
                                    variant="accent"
                                    size="lg"
                                    className="shadow-glow hover:shadow-glow-lg border-0"
                                >
                                    <Link href={slide.cta1.href}>{slide.cta1.text}</Link>
                                </Button>
                                <Button
                                    asChild
                                    variant="outline"
                                    size="lg"
                                    className="border-white/30 bg-white/5 hover:bg-white hover:text-navy text-white hover:border-white transition-all duration-300"
                                >
                                    <Link href={slide.cta2.href}>{slide.cta2.text}</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            {/* Navigation Arrows - Hidden by default, shown on hover */}
            <button
                onClick={prevSlide}
                className={`absolute left-4 md:left-8 lg:left-12 top-1/2 -translate-y-1/2 z-20 w-11 h-11 md:w-12 md:h-12 items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 hover:border-white/40 rounded-full transition-all duration-300 ease-out group focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent pointer-events-auto
          ${isHovered ? 'opacity-100 translate-x-0 md:flex' : 'opacity-0 -translate-x-4 pointer-events-none'}
          hidden
        `}
                aria-label="Previous slide"
            >
                <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-white transition-transform duration-200 group-hover:-translate-x-0.5" />
            </button>
            <button
                onClick={nextSlide}
                className={`absolute right-4 md:right-8 lg:right-12 top-1/2 -translate-y-1/2 z-20 w-11 h-11 md:w-12 md:h-12 items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 hover:border-white/40 rounded-full transition-all duration-300 ease-out group focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent pointer-events-auto
          ${isHovered ? 'opacity-100 translate-x-0 md:flex' : 'opacity-0 translate-x-4 pointer-events-none'}
          hidden
        `}
                aria-label="Next slide"
            >
                <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-white transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            {/* Progress Dots */}
            <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4 md:gap-6">
                {/* Dots */}
                <div className="flex gap-2 md:gap-3">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className="relative w-10 md:w-14 h-1 bg-white/30 rounded-full overflow-hidden group"
                            aria-label={`Go to slide ${index + 1}`}
                        >
                            <span
                                className="absolute inset-y-0 left-0 bg-accent rounded-full transition-all duration-100 ease-linear"
                                style={{
                                    width: index === currentSlide ? `${progress}%` : index < currentSlide ? '100%' : '0%'
                                }}
                            />
                        </button>
                    ))}
                </div>
            </div>

            {/* Slide Counter - Desktop only */}
            <div className="absolute bottom-10 right-12 z-20 hidden lg:flex items-baseline gap-1 text-white">
                <span className="text-3xl font-bold">0{currentSlide + 1}</span>
                <span className="text-white/50 text-lg">/</span>
                <span className="text-white/50 text-lg">0{slides.length}</span>
            </div>
        </section>
    );
};

export default HeroCarousel;
