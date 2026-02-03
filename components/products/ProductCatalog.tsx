"use client"

import { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

import ProductCard from '@/components/features/products/ProductCard';

const ProductCatalogContent = ({ initialProducts, categories = [] }: { initialProducts: any[], categories?: any[] }) => {
    const searchParams = useSearchParams();
    const categoryParam = searchParams.get('category');

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('');

    // Initialize filter from URL param
    useEffect(() => {
        if (categoryParam) {
            setSelectedCategory(categoryParam);
        } else {
            setSelectedCategory('');
        }
    }, [categoryParam]);

    const filteredProducts = useMemo(() => {
        return initialProducts.filter((product) => {
            // Main Category Filter
            if (selectedCategory) {
                // Map slugs to product data
                // Use categoryId (DB) or category (Legacy string)
                // Also check if category relation exists and match slug
                const catId = product.categoryId || product.category;
                const catSlug = product.category?.slug; // Access joined category slug if available

                if (catSlug === selectedCategory) return true;
                if (catId === selectedCategory) return true;

                // Fallback for legacy string matching if still needed or mixed data
                const productSubSlug = product.subcategory ? product.subcategory.toLowerCase().replace(/ /g, '-') : '';
                if (productSubSlug === selectedCategory) return true;

                return false;
            }

            // Filter by search query
            if (searchQuery) {
                const query = searchQuery.toLowerCase();
                const matchesName = product.name.toLowerCase().includes(query);
                const matchesDescription = product.description.toLowerCase().includes(query);
                const matchesCategory = product.subcategory ? product.subcategory.toLowerCase().includes(query) : false;
                if (!matchesName && !matchesDescription && !matchesCategory) {
                    return false;
                }
            }

            return true;
        });
    }, [searchQuery, selectedCategory, initialProducts]);

    return (
        <div className="min-h-screen bg-background">


            <main>
                {/* Hero Section */}
                <section className="relative bg-[hsl(222,47%,11%)] pt-24 pb-12 md:pt-28 md:pb-16 lg:pt-32 lg:pb-20">
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOGM5Ljk0MSAwIDE4LTguMDU5IDE4LTE4cy04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNHMxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjAyIi8+PC9nPjwvc3ZnPg==')] opacity-50" />
                    <div className="container-enterprise relative">
                        <div className="max-w-3xl">
                            <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
                                <div className="w-8 md:w-12 h-[2px] bg-accent" />
                                <span className="text-accent text-xs md:text-sm font-medium tracking-widest uppercase">Product Catalog</span>
                            </div>
                            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6 leading-tight">
                                Enterprise Security &<br className="hidden md:block" /> Office Solutions
                            </h1>
                            <p className="text-base md:text-lg lg:text-xl text-white/80 leading-relaxed max-w-2xl">
                                Browse our comprehensive range of ISO-certified security seals and premium office supplies.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Product Catalog */}
                <section className="py-8 md:py-12 lg:py-16">
                    <div className="container-enterprise">
                        {/* Top Category Filter */}
                        <div className="mb-10">
                            <div className="flex flex-nowrap md:flex-wrap items-center gap-3 overflow-x-auto md:overflow-visible pb-2 md:pb-0 scrollbar-hide md:justify-center px-4 md:px-0 -mx-4 md:mx-0">
                                <button
                                    onClick={() => {
                                        setSelectedCategory('');
                                        const params = new URLSearchParams(window.location.search);
                                        params.delete('category');
                                        window.history.pushState({}, '', `?${params.toString()}`);
                                    }}
                                    className={`flex-shrink-0 px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border ${!selectedCategory
                                        ? 'bg-accent text-white border-accent shadow-md shadow-accent/20 scale-105'
                                        : 'bg-white dark:bg-card text-muted-foreground border-border hover:border-accent/40 hover:bg-neutral-50 dark:hover:bg-neutral-900'
                                        }`}
                                >
                                    All Products
                                </button>
                                {categories.map((cat) => (
                                    <button
                                        key={cat.id}
                                        onClick={() => {
                                            const newCat = selectedCategory === cat.slug ? '' : cat.slug;
                                            setSelectedCategory(newCat);
                                            const params = new URLSearchParams(window.location.search);
                                            if (newCat) params.set('category', newCat);
                                            else params.delete('category');
                                            window.history.pushState({}, '', `?${params.toString()}`);
                                        }}
                                        className={`flex-shrink-0 px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border ${selectedCategory === cat.slug
                                            ? 'bg-accent text-white border-accent shadow-md shadow-accent/20 scale-105'
                                            : 'bg-white dark:bg-card text-muted-foreground border-border hover:border-accent/40 hover:bg-neutral-50 dark:hover:bg-neutral-900'
                                            }`}
                                    >
                                        {cat.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Product Grid & Search */}
                        <div className="flex flex-col gap-6">
                            {/* Search and Count */}
                            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                                <p className="text-muted-foreground text-sm">
                                    Showing <span className="text-foreground font-semibold">{filteredProducts.length}</span> products
                                </p>
                                <div className="relative w-full md:w-64">
                                    <input
                                        type="text"
                                        placeholder="Search products..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full pl-4 pr-10 py-2 text-sm rounded-full border border-border bg-card focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all placeholder:text-muted-foreground"
                                    />
                                    <svg
                                        className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>
                            </div>

                            {/* Products Grid */}
                            {filteredProducts.length > 0 ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                    {filteredProducts.map((product) => (
                                        <ProductCard
                                            key={product.id}
                                            product={product}
                                        />
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-20 bg-muted/30 rounded-2xl border border-dashed border-border/50">
                                    <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                                        <svg className="w-8 h-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <h3 className="text-lg font-semibold text-foreground mb-2">No products found</h3>
                                    <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
                                        We couldn't find any products matching your filters. Try selecting a different category or clearing your search.
                                    </p>
                                    <button
                                        onClick={() => {
                                            setSearchQuery('');
                                            setSelectedCategory('');
                                            const params = new URLSearchParams(window.location.search);
                                            params.delete('category');
                                            window.history.pushState({}, '', `?${params.toString()}`);
                                        }}
                                        className="px-6 py-2.5 bg-card border border-border rounded-full text-sm font-medium hover:bg-muted/50 transition-colors shadow-sm"
                                    >
                                        Clear all filters
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            </main>


        </div>
    );
};

export default function ProductCatalog({ products, categories = [] }: { products: any[], categories?: any[] }) {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ProductCatalogContent initialProducts={products} categories={categories} />
        </Suspense>
    );
}
