"use client"

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Package, ShieldCheck, Wind, Printer, ScrollText, Stamp, Zap, Watch } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Category Data Configuration
const categories = [
    {
        id: 'security-seals',
        label: 'Security Seals',
        description: 'Tamper-evident solutions for logistics and cargo protection.',
        image: '/images/products/ball-lock-plastic-seal.jpg',
        icon: ShieldCheck,
        href: '/products?category=security-seals'
    },
    {
        id: 'toner-cartridges',
        label: 'Toner Cartridges',
        description: 'Premium quality compatible toner cartridges for all major brands.',
        image: '/images/products/c-4.jpg',
        icon: Printer,
        href: '/products?category=toner-cartridges'
    },
    {
        id: 'air-fresheners',
        label: 'Automatic Air Fresheners',
        description: 'Smart dispensing systems for fresh and clean environments.',
        image: '/images/air-fresheners/a-4.jpg',
        icon: Wind,
        href: '/products?category=air-fresheners'
    },
    {
        id: 'thermal-paper',
        label: 'Thermal Paper',
        description: 'High-sensitivity thermal rolls for POS and billing systems.',
        image: '/images/products/t-1.jpg',
        icon: ScrollText,
        href: '/products?category=thermal-paper'
    },
    {
        id: 'pre-ink-rubber-stamp',
        label: 'Pre-Ink Rubber Stamps',
        description: 'Customizable, sharp, and clean imprint stamps for business.',
        image: '/images/products/r-4.jpg',
        icon: Stamp,
        href: '/products?category=pre-ink-rubber-stamp'
    },
    {
        id: 'ups',
        label: 'UPS Power Supply',
        description: 'Reliable power backup solutions for critical equipment.',
        image: '/images/products/u-1.jpg',
        icon: Zap,
        href: '/products?category=ups'
    },
    {
        id: 'wrist-bands',
        label: 'Wrist Bands',
        description: 'Durable and waterproof custom wristbands for events.',
        image: '/images/products/r-5.jpg',
        icon: Watch,
        href: '/products?category=wrist-bands'
    }
];

const ProductCategories = () => {
    return (
        <section className="section-padding bg-background">
            <div className="container-enterprise">
                {/* Section Header */}
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-[2px] bg-accent" />
                            <span className="text-accent text-sm font-medium tracking-widest uppercase">Our Offerings</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                            Categories Showcase
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-2xl">
                            Explore our comprehensive range of specialized business solutions, from high-security seals to office essentials.
                        </p>
                    </div>
                    <Link
                        href="/products"
                        className="group flex items-center gap-2 text-accent font-medium hover:gap-4 transition-all duration-300"
                    >
                        View All Products
                        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                </div>

                {/* Categories Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {categories.map((category) => (
                        <Link
                            key={category.id}
                            href={category.href}
                            className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-white dark:bg-card shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:border-accent/30"
                        >
                            {/* Card Image Area */}
                            <div className="relative h-60 w-full overflow-hidden bg-muted/20">
                                <Image
                                    src={category.image}
                                    alt={category.label}
                                    fill
                                    className="object-cover transition-transform duration-500 will-change-transform group-hover:scale-105"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />

                                {/* Light Gray Overlay on Hover */}
                                <div className="absolute inset-0 bg-[#DBDBDB]/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100 mix-blend-multiply" />

                                {/* Discrete Floating CTA */}
                                <div className="absolute inset-x-0 bottom-4 flex justify-center opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 translate-y-2">
                                    <span className="inline-flex items-center gap-2 rounded-full bg-white/95 dark:bg-black/90 px-5 py-2 text-sm font-semibold text-accent shadow-lg border border-accent/20 backdrop-blur-sm transform transition-transform group-hover:scale-105">
                                        Browse Category
                                        <ArrowRight className="h-3.5 w-3.5" />
                                    </span>
                                </div>

                                {/* Icon Badge */}
                                <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 dark:bg-black/50 text-accent shadow-sm backdrop-blur-md transition-all duration-300 group-hover:bg-accent group-hover:text-white">
                                    <category.icon className="h-5 w-5" />
                                </div>
                            </div>

                            {/* Card Content */}
                            <div className="flex flex-1 flex-col p-6 lg:p-7 relative bg-white dark:bg-card group-hover:bg-[#DBDBDB]/20 dark:group-hover:bg-neutral-900/50 transition-colors duration-200">
                                <h3 className="mb-2 text-2xl font-semibold tracking-tight text-foreground group-hover:text-accent transition-colors">
                                    {category.label}
                                </h3>
                                <p className="text-muted-foreground leading-relaxed line-clamp-2">
                                    {category.description}
                                </p>
                            </div>
                        </Link>
                    ))}

                    {/* Catalog CTA Card */}
                    <Link
                        href="/products"
                        className="group relative flex flex-col justify-center items-center overflow-hidden rounded-2xl border-2 border-dashed border-border/60 bg-muted/20 p-6 transition-all duration-300 hover:border-accent hover:bg-accent/5 hover:shadow-xl hover:-translate-y-2"
                    >
                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/10 text-accent mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:bg-accent group-hover:text-white group-hover:shadow-lg group-hover:shadow-accent/20">
                            <Package className="h-10 w-10" />
                        </div>
                        <h3 className="text-xl font-bold text-foreground text-center mb-2">View Full Catalog</h3>
                        <p className="text-muted-foreground text-center max-w-[200px]">Browse our complete inventory of products</p>
                    </Link>
                </div>

                <div className="mt-12 flex justify-center">
                    <Button asChild size="lg" className="gap-2 rounded-full px-8 shadow-lg shadow-primary/20 hover:shadow-primary/40">
                        <Link href="/products">
                            Explore All Solutions
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default ProductCategories;
