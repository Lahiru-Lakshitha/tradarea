import { PrismaClient } from '@prisma/client';
import { securitySeals, airFresheners, officeProducts } from '../lib/products.js';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    console.log('Starting seed...');

    // Create Admin User
    const hashedPassword = await bcrypt.hash('admin123', 10);

    await prisma.adminUser.upsert({
        where: { email: 'admin@tradarea.com' },
        update: {},
        create: {
            email: 'admin@tradarea.com',
            password: hashedPassword,
            name: 'Admin',
        },
    });
    console.log('Admin user created/updated.');

    // 1. Seed Categories
    const categories = [
        {
            id: 'security-seals',
            slug: 'security-seals',
            name: 'Security Seals',
            description: 'Tamper-evident solutions for logistics and cargo protection.',
            image: '/images/products/ball-lock-plastic-seal.jpg',
        },
        {
            id: 'toner-cartridges',
            slug: 'toner-cartridges',
            name: 'Toner Cartridges',
            description: 'Premium quality compatible toner cartridges for all major brands.',
            image: '/images/products/c-4.jpg',
        },
        {
            id: 'air-fresheners',
            slug: 'air-fresheners',
            name: 'Automatic Air Fresheners',
            description: 'Smart dispensing systems for fresh and clean environments.',
            image: '/images/air-fresheners/a-4.jpg',
        },
        {
            id: 'thermal-paper',
            slug: 'thermal-paper',
            name: 'Thermal Paper',
            description: 'High-sensitivity thermal rolls for POS and billing systems.',
            image: '/images/products/t-1.jpg',
        },
        {
            id: 'pre-ink-rubber-stamp',
            slug: 'pre-ink-rubber-stamp',
            name: 'Pre-Ink Rubber Stamps',
            description: 'Customizable, sharp, and clean imprint stamps for business.',
            image: '/images/products/r-4.jpg',
        },
        {
            id: 'ups',
            slug: 'ups',
            name: 'UPS Power Supply',
            description: 'Reliable power backup solutions for critical equipment.',
            image: '/images/products/u-1.jpg',
        },
        {
            id: 'wrist-bands',
            slug: 'wrist-bands',
            name: 'Wrist Bands',
            description: 'Durable and waterproof custom wristbands for events.',
            image: '/images/products/r-5.jpg',
        }
    ];

    for (const cat of categories) {
        await prisma.category.upsert({
            where: { id: cat.id },
            update: cat,
            create: cat,
        });
    }

    // 2. Seed Products
    // Helper to map old categories/subcategories to new category structure
    const getCategoryId = (p: any) => {
        if (p.category === 'security-seals') return 'security-seals';
        if (p.category === 'air-fresheners') return 'air-fresheners';

        // Map office-it subcategories to top-level categories
        if (p.category === 'office-it') {
            switch (p.subcategory) {
                case 'Toner Cartridges': return 'toner-cartridges';
                case 'Thermal Paper': return 'thermal-paper';
                case 'Pre-Ink Rubber Stamp': return 'pre-ink-rubber-stamp';
                case 'UPS': return 'ups';
                case 'Wrist Bands': return 'wrist-bands';
                default: return 'office-it'; // Fallback
            }
        }
        return p.category;
    };

    const allProducts = [...securitySeals, ...airFresheners, ...officeProducts];

    for (const product of allProducts) {
        const categoryId = getCategoryId(product);

        await prisma.product.upsert({
            where: { id: product.id },
            update: {
                categoryId: categoryId,
                image: product.image,
                images: JSON.stringify(product.images || []),
                features: JSON.stringify(product.features || []),
                specifications: product.specifications ? JSON.stringify(product.specifications) : null,
            },
            create: {
                id: product.id,
                name: product.name,
                description: product.description,
                categoryId: categoryId,
                subcategory: product.subcategory || null,
                image: product.image,
                images: JSON.stringify(product.images || []),
                features: JSON.stringify(product.features || []),
                specifications: product.specifications ? JSON.stringify(product.specifications) : null,
                dimensions: product.dimensions || null,
                status: 'active',
            },
        });
    }

    console.log('Seeding finished.');
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
