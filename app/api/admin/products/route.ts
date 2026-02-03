import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auth } from "@/auth";

const prisma = db;

export async function GET(req: Request) {
    try {
        const session = await auth();
        if (!session) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const { searchParams } = new URL(req.url);
        const categoryId = searchParams.get("categoryId");

        const products = await prisma.product.findMany({
            where: {
                ...(categoryId ? { categoryId } : {}),
            },
            include: {
                category: true,
            },
            orderBy: {
                updatedAt: 'desc',
            },
        });

        return NextResponse.json(products);
    } catch (error) {
        console.error("[PRODUCTS_GET]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const body = await req.json();
        const {
            id, name, description, categoryId, subcategory,
            image, images, features, specifications, status
        } = body;

        if (!id || !name || !categoryId || !image) {
            return new NextResponse("Missing required fields", { status: 400 });
        }

        const product = await prisma.product.create({
            data: {
                id, // Slug/ID provided manually or generated
                name,
                description,
                categoryId,
                subcategory,
                image,
                images: JSON.stringify(images || []),
                features: JSON.stringify(features || []),
                specifications: JSON.stringify(specifications || {}),
                status: status || 'active',
            },
        });

        return NextResponse.json(product);
    } catch (error) {
        console.error("[PRODUCTS_POST]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
