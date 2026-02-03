"use client"

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
    ShieldCheck,
    Truck,
    Package,
    Award,
    Check,
    ChevronLeft,
    ChevronRight,
    Mail,
    Info,
    Box,
    Maximize2,
    X,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import ProductCard from '@/components/features/products/ProductCard';

const ProductView = ({ product, relatedProducts }: { product: any, relatedProducts: any[] }) => {
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    // Use product.images if available, otherwise fallback to single product.image
    const images = product?.images?.length
        ? product.images
        : (product?.image ? [product.image] : []);

    const handleNextImage = () => {
        setActiveImageIndex((prev) => (prev + 1) % images.length);
    };

    const handlePrevImage = () => {
        setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    // Keyboard navigation for lightbox
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!isLightboxOpen) return;

            if (e.key === 'ArrowRight') handleNextImage();
            if (e.key === 'ArrowLeft') handlePrevImage();
            if (e.key === 'Escape') setIsLightboxOpen(false);
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isLightboxOpen, images.length]);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 300);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Default stats if missing
    const specs = product.specifications || {
        'Material': 'Industrial Grade Polymer',
        'Durability': 'High Impact Resistance',
        'Standard': 'ISO Certified',
        'Origin': 'Imported'
    };

    return (
        <div className="min-h-screen bg-background text-foreground">


            <main className="pt-24 lg:pt-32 pb-20">
                <div className="container-enterprise">
                    {/* Breadcrumbs */}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
                        <Link href="/" className="hover:text-accent">Home</Link>
                        <ChevronRight className="w-4 h-4" />
                        <Link href="/products" className="hover:text-accent">Products</Link>
                        <ChevronRight className="w-4 h-4" />
                        <span className="text-foreground font-medium truncate">{product.name}</span>
                    </div>

                    <div className="w-full space-y-8 lg:space-y-12">


                        {/* MAIN CONTENT Area */}
                        <div className="w-full">
                            {/* Hero Product Area */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-12">
                                {/* Image Gallery */}
                                <div className="space-y-4">
                                    {/* Main Image Area */}
                                    <div
                                        className="relative bg-white rounded-xl overflow-hidden border border-border shadow-sm group"
                                        style={{ aspectRatio: '4/3' }} // Default aspect ratio, but image will contain
                                    >
                                        <div className="absolute inset-0 flex items-center justify-center bg-gray-50 dark:bg-black/20">
                                            <Image
                                                src={images[activeImageIndex]}
                                                alt={product.name}
                                                fill
                                                className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02] cursor-zoom-in"
                                                priority
                                                onClick={() => setIsLightboxOpen(true)}
                                            />
                                        </div>

                                        {/* Navigation Arrows (Desktop: Hover, Mobile: Always) */}
                                        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-2 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity pointer-events-none">
                                            <Button
                                                variant="secondary"
                                                size="icon"
                                                className="h-9 w-9 rounded-full shadow-md pointer-events-auto bg-white/80 hover:bg-white dark:bg-black/50 dark:hover:bg-black/70 backdrop-blur-sm transition-all hover:scale-110"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handlePrevImage();
                                                }}
                                                aria-label="Previous image"
                                            >
                                                <ChevronLeft className="w-5 h-5" />
                                            </Button>
                                            <Button
                                                variant="secondary"
                                                size="icon"
                                                className="h-9 w-9 rounded-full shadow-md pointer-events-auto bg-white/80 hover:bg-white dark:bg-black/50 dark:hover:bg-black/70 backdrop-blur-sm transition-all hover:scale-110"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleNextImage();
                                                }}
                                                aria-label="Next image"
                                            >
                                                <ChevronRight className="w-5 h-5" />
                                            </Button>
                                        </div>

                                        {/* Zoom Hint Badge */}
                                        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                            <span className="bg-black/60 text-white text-xs px-2.5 py-1.5 rounded-full flex items-center gap-1.5 backdrop-blur-sm">
                                                <Maximize2 className="w-3.5 h-3.5" />
                                                Click to expand
                                            </span>
                                        </div>
                                    </div>

                                    {/* Thumbnails - Only show if multiple images exist */}
                                    {images.length > 1 && (
                                        <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                                            {images.map((img: string, idx: number) => (
                                                <button
                                                    key={idx}
                                                    onClick={() => setActiveImageIndex(idx)}
                                                    className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${activeImageIndex === idx
                                                        ? 'border-accent ring-2 ring-accent/20'
                                                        : 'border-transparent ring-1 ring-border hover:border-accent/50'
                                                        }`}
                                                >
                                                    <div className="absolute inset-0 bg-white">
                                                        <Image
                                                            src={img}
                                                            alt={`View ${idx + 1}`}
                                                            fill
                                                            className="object-contain p-1"
                                                        />
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Product Info */}
                                <div className="flex flex-col">
                                    <span className="text-accent text-xs font-bold tracking-widest uppercase mb-2">
                                        {product.subcategory}
                                    </span>
                                    <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                                        {product.name}
                                    </h1>
                                    <p className="text-muted-foreground leading-relaxed mb-6 border-l-4 border-accent/20 pl-4">
                                        {product.description}
                                    </p>

                                    <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-8">
                                        {product.features.slice(0, 6).map((feature: string, idx: number) => (
                                            <div key={idx} className="flex items-start gap-2">
                                                <Check className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                                                <span className="text-sm font-medium">{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-auto space-y-3 pt-6 border-t border-border">
                                        <Button
                                            size="lg"
                                            className="w-full bg-accent hover:bg-accent/90 text-white shadow-glow"
                                            asChild
                                        >
                                            <Link href="/contact" className="flex items-center gap-2 justify-center">
                                                <Mail className="w-4 h-4" />
                                                Request Quote
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            </div>

                            {/* Value Strip */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-8 border-y border-border mb-12 bg-muted/10 rounded-lg px-4">
                                {[
                                    { icon: Award, label: "ISO Certified" },
                                    { icon: ShieldCheck, label: "Tamper Evident" },
                                    { icon: Package, label: "Bulk Supply" },
                                    { icon: Truck, label: "Fast Delivery" }
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-3 justify-center md:justify-start">
                                        <item.icon className="w-5 h-5 text-accent" />
                                        <span className="font-semibold text-sm">{item.label}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Detailed Technical Info - Inline Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-16">
                                {/* LEFT COL: Specs & Apps */}
                                <div className="space-y-10">
                                    <section>
                                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                            <Info className="w-5 h-5 text-accent" />
                                            Technical Specifications
                                        </h3>
                                        <div className="border border-border rounded-lg overflow-hidden bg-white dark:bg-card">
                                            <table className="w-full text-sm text-left">
                                                <tbody>
                                                    {Object.entries(specs).map(([key, value], idx) => (
                                                        <tr key={idx} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                                                            <th className="py-3 px-4 font-medium text-muted-foreground w-1/3 bg-muted/10">{key}</th>
                                                            <td className="py-3 px-4 text-foreground font-medium">{value as string}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </section>

                                    <section>
                                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                            <Check className="w-5 h-5 text-accent" />
                                            Common Applications
                                        </h3>
                                        <ul className="grid grid-cols-1 gap-2">
                                            {(product.applications || ['General Security', 'Transport', 'Logistics']).map((app: string, idx: number) => (
                                                <li key={idx} className="flex items-center gap-3 p-3 bg-muted/20 rounded-lg border border-border/50">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                                                    <span className="text-foreground font-medium">{app}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </section>
                                </div>

                                {/* RIGHT COL: Dimensions & Packaging */}
                                <div className="space-y-10">
                                    <section>
                                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                            <Box className="w-5 h-5 text-accent" />
                                            Dimensions & Layout
                                        </h3>
                                        <div className="bg-card border border-border rounded-lg p-6">
                                            <p className="text-muted-foreground leading-relaxed mb-4">
                                                {product.dimensions || "Standard ISO container compliant sizing. Optimized for bolt cutters removal."}
                                            </p>
                                            {/* Mock placeholder for a technical drawing */}
                                            <div className="h-40 bg-muted/30 rounded border border-dashed border-border flex items-center justify-center text-xs text-muted-foreground">
                                                [Technical Drawing Preview]
                                            </div>
                                        </div>
                                    </section>

                                    <section>
                                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                            <Package className="w-5 h-5 text-accent" />
                                            Packaging Details
                                        </h3>
                                        <div className="bg-blue-50/50 dark:bg-card border border-blue-100 dark:border-border rounded-lg p-6">
                                            <div className="flex gap-4">
                                                <div className="bg-white p-2 rounded-md shadow-sm h-fit">
                                                    <Box className="w-6 h-6 text-accent" />
                                                </div>
                                                <div>
                                                    <h4 className="font-semibold text-foreground mb-1">Standard Carton</h4>
                                                    <p className="text-sm text-muted-foreground mb-3">
                                                        {product.packaging || "10 units per tray, 25 trays per carton. Total 250 units."}
                                                    </p>
                                                    <div className="text-xs text-accent font-medium bg-accent/5 inline-block px-2 py-1 rounded">
                                                        * Custom packaging available on request
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </section>

                                    {/* Additional Certs (Mock) */}
                                    <section>
                                        <h3 className="text-xl font-bold mb-4">Certifications</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {['ISO 17712', 'C-TPAT', 'RoHS'].map((cert) => (
                                                <span key={cert} className="px-3 py-1 bg-green-50 text-green-700 border border-green-200 rounded text-xs font-semibold">
                                                    {cert}
                                                </span>
                                            ))}
                                        </div>
                                    </section>
                                </div>
                            </div>

                            {/* Related Products */}
                            {relatedProducts.length > 0 && (
                                <section className="pt-12 border-t border-border">
                                    <h3 className="text-2xl font-bold mb-8">Related Products</h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                        {relatedProducts.map((p) => (
                                            <ProductCard key={p.id} product={p} />
                                        ))}
                                    </div>
                                </section>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            {/* Mobile Sticky CTA */}
            <div className={`fixed bottom-0 left-0 right-0 p-4 bg-background border-t border-border z-50 transition-transform duration-300 lg:hidden ${isScrolled ? 'translate-y-0 shadow-lg' : 'translate-y-full'}`}>
                <div className="flex gap-3">
                    <Button className="w-full bg-accent text-white shadow-glow rounded-full">
                        Request Quote
                    </Button>
                </div>
            </div>

            {/* Lightbox Modal */}
            {isLightboxOpen && (
                <div
                    className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 lg:p-12 animate-in fade-in duration-200"
                    onClick={() => setIsLightboxOpen(false)}
                >
                    <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-4 right-4 text-white/70 hover:text-white hover:bg-white/10 rounded-full z-[110]"
                        onClick={() => setIsLightboxOpen(false)}
                    >
                        <X className="w-6 h-6" />
                        <span className="sr-only">Close</span>
                    </Button>

                    <div
                        className="relative w-full h-full max-w-7xl flex items-center justify-center"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Lightbox Image */}
                        <div className="relative w-full h-full">
                            <Image
                                src={images[activeImageIndex]}
                                alt={product.name}
                                fill
                                className="object-contain"
                                priority
                                quality={90}
                            />
                        </div>

                        {/* Lightbox Navigation */}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="absolute left-0 top-1/2 -translate-y-1/2 text-white/70 hover:text-white hover:bg-white/10 rounded-full h-12 w-12 hover:scale-110 transition-transform"
                            onClick={(e) => {
                                e.stopPropagation();
                                handlePrevImage();
                            }}
                        >
                            <ChevronLeft className="w-10 h-10" />
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="absolute right-0 top-1/2 -translate-y-1/2 text-white/70 hover:text-white hover:bg-white/10 rounded-full h-12 w-12 hover:scale-110 transition-transform"
                            onClick={(e) => {
                                e.stopPropagation();
                                handleNextImage();
                            }}
                        >
                            <ChevronRight className="w-10 h-10" />
                        </Button>

                        {/* Image Counter */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/90 text-sm font-medium bg-white/10 border border-white/10 px-4 py-1.5 rounded-full backdrop-blur-md">
                            {activeImageIndex + 1} / {images.length}
                        </div>
                    </div>
                </div>
            )}


        </div>
    );
};

export default ProductView;
