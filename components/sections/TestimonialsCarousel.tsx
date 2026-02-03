"use client"

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { testimonials } from '@/lib/testimonials';

const TestimonialsCarousel = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setDirection(1);
            setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        }, 6000);

        return () => clearInterval(timer);
    }, []);

    const slideVariants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 300 : -300,
            opacity: 0,
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
        },
        exit: (direction: number) => ({
            zIndex: 0,
            x: direction < 0 ? 300 : -300,
            opacity: 0,
        }),
    };

    const navigate = (newDirection: number) => {
        setDirection(newDirection);
        setCurrentIndex((prev) => {
            if (newDirection > 0) {
                return (prev + 1) % testimonials.length;
            }
            return prev === 0 ? testimonials.length - 1 : prev - 1;
        });
    };

    return (
        <section className="py-16 lg:py-20 bg-muted overflow-hidden">
            <div className="container-enterprise">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <p className="text-accent font-medium tracking-widest uppercase text-sm mb-4">Testimonials</p>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                        What Our Clients Say
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Trusted by leading enterprises across Sri Lanka and beyond
                    </p>
                </motion.div>

                <div className="relative max-w-4xl mx-auto">
                    {/* Quote Icon */}
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center z-10">
                        <Quote className="w-8 h-8 text-accent" />
                    </div>

                    {/* Testimonial Card */}
                    <div className="relative h-[400px] md:h-[320px]">
                        <AnimatePresence mode="wait" custom={direction}>
                            <motion.div
                                key={currentIndex}
                                custom={direction}
                                variants={slideVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.5, ease: 'easeInOut' }}
                                className="absolute inset-0"
                            >
                                <div className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-xl h-full flex flex-col justify-center">
                                    {/* Stars */}
                                    <div className="flex justify-center gap-1 mb-6">
                                        {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                                            <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                                        ))}
                                    </div>

                                    {/* Quote */}
                                    <blockquote className="text-lg md:text-xl text-foreground text-center leading-relaxed mb-8">
                                        "{testimonials[currentIndex].quote}"
                                    </blockquote>

                                    {/* Author */}
                                    <div className="text-center">
                                        <p className="text-lg font-semibold text-foreground">
                                            {testimonials[currentIndex].name}
                                        </p>
                                        <p className="text-accent font-medium">
                                            {testimonials[currentIndex].company}
                                        </p>
                                        <p className="text-sm text-muted-foreground mt-1">
                                            {testimonials[currentIndex].industry}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Navigation */}
                    <div className="flex items-center justify-center gap-4 mt-8">
                        <Button
                            variant="outline"
                            size="icon"
                            className="rounded-full w-12 h-12"
                            onClick={() => navigate(-1)}
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </Button>

                        {/* Dots */}
                        <div className="flex gap-2">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => {
                                        setDirection(index > currentIndex ? 1 : -1);
                                        setCurrentIndex(index);
                                    }}
                                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === currentIndex
                                            ? 'bg-accent w-8'
                                            : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                                        }`}
                                />
                            ))}
                        </div>

                        <Button
                            variant="outline"
                            size="icon"
                            className="rounded-full w-12 h-12"
                            onClick={() => navigate(1)}
                        >
                            <ChevronRight className="w-5 h-5" />
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TestimonialsCarousel;
