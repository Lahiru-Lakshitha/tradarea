"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/lib/products';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Sparkles } from 'lucide-react';

const ProductCard = ({ product }: { product: Product }) => {
    return (
        <Link href={`/products/${product.id}`} className="group block h-full">
            <article className="h-full flex flex-col bg-blue-50/50 dark:bg-accent/5 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-500 hover:shadow-lg hover:-translate-y-1 overflow-hidden">

                {/* Image Section */}
                <div className="relative aspect-[4/3] overflow-hidden rounded-t-2xl">
                    {/* Top Badge */}
                    {product.subcategory && (
                        <div className="absolute top-3 left-3 z-10">
                            <Badge variant="secondary" className="bg-white/90 backdrop-blur-md shadow-sm text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 text-foreground/70 border-0">
                                {product.subcategory}
                            </Badge>
                        </div>
                    )}

                    {/* Image with Zoom */}
                    <div className="absolute inset-0 flex items-center justify-center p-6 bg-white/40 dark:bg-transparent">
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                        />
                    </div>

                    {/* Hover Overlay & Centered CTA */}
                    <div className="absolute inset-0 bg-accent/20 dark:bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[1px]">
                        <div className="transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out">
                            <span className="bg-white text-accent dark:text-slate-900 px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg flex items-center gap-2 hover:scale-105 transition-transform">
                                View Details
                                <ArrowRight className="w-4 h-4" />
                            </span>
                        </div>
                    </div>
                </div>

                {/* Content Section (White Box) */}
                <div className="flex flex-col flex-grow bg-white dark:bg-card p-4 border-t border-border/10">
                    <h3 className="text-base font-bold text-foreground leading-snug mb-1 line-clamp-2 group-hover:text-accent transition-colors">
                        {product.name}
                    </h3>

                    {/* Optional: Show very brief meta info or category if description is removed, 
                        or just keep it super clean as requested. */}
                    <div className="mt-auto pt-3 flex items-center justify-between opacity-60 group-hover:opacity-100 transition-opacity">
                        <span className="text-xs font-medium text-muted-foreground">
                            {(product as any).categoryId === 'security-seals' || product.category === 'security-seals' ? 'Security Solution' : 'Office Supply'}
                        </span>
                        <div className="w-1.5 h-1.5 rounded-full bg-accent/50" />
                    </div>
                </div>
            </article>
        </Link>
    );
};

export default ProductCard;
