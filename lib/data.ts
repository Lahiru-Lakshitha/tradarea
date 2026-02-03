import { PrismaClient } from "@prisma/client";
import { cache } from "react";

// Use a singleton pattern or global for Prisma in dev to avoid connection limit issues
// In Next.js, 'globalThis' is often used. 
// For now, new instance per request in server components is okay mostly, but let's be safe.
const prisma = new PrismaClient();

export const revalidate = 3600; // Revalidate data every hour

export const getCategories = cache(async () => {
    try {
        return await prisma.category.findMany({
            include: {
                _count: {
                    select: { products: true }
                }
            }
        });
    } catch (error) {
        console.error("Failed to fetch categories:", error);
        return [];
    }
});

export const getCategoryById = cache(async (slug: string) => {
    try {
        return await prisma.category.findUnique({
            where: { id: slug } // We use ID as slug currently
        });
    } catch (error) {
        return null;
    }
});

export const getAllProducts = cache(async () => {
    try {
        const products = await prisma.product.findMany({
            where: { status: 'active' },
            orderBy: { updatedAt: 'desc' },
            include: { category: true }
        });

        // Parse JSON fields
        return products.map(p => ({
            ...p,
            images: JSON.parse(p.images || "[]"),
            features: JSON.parse(p.features || "[]"),
            specifications: p.specifications ? JSON.parse(p.specifications) : {},
        }));
    } catch (error) {
        console.error("Failed to fetch products:", error);
        return [];
    }
});

export const getProductById = cache(async (id: string) => {
    try {
        const product = await prisma.product.findUnique({
            where: { id },
            include: { category: true }
        });

        if (!product) return null;

        return {
            ...product,
            images: JSON.parse(product.images || "[]"),
            features: JSON.parse(product.features || "[]"),
            specifications: product.specifications ? JSON.parse(product.specifications) : {},
        };
    } catch (error) {
        return null;
    }
});

export const getProductsByCategory = cache(async (categoryId: string) => {
    try {
        const products = await prisma.product.findMany({
            where: {
                categoryId,
                status: 'active'
            },
            include: { category: true }
        });

        return products.map(p => ({
            ...p,
            images: JSON.parse(p.images || "[]"),
            features: JSON.parse(p.features || "[]"),
            specifications: p.specifications ? JSON.parse(p.specifications) : {},
        }));
    } catch (error) {
        return [];
    }
});
