import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { auth } from "@/auth";

const prisma = new PrismaClient();

export async function GET(
    req: Request,
    props: { params: Promise<{ id: string }> }
) {
    try {
        const params = await props.params;
        const session = await auth();
        if (!session) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const product = await prisma.product.findUnique({
            where: {
                id: params.id,
            },
            include: {
                category: true,
            }
        });

        if (!product) {
            return new NextResponse("Product not found", { status: 404 });
        }

        return NextResponse.json(product);
    } catch (error) {
        console.error("[PRODUCT_GET]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

export async function PUT(
    req: Request,
    props: { params: Promise<{ id: string }> }
) {
    try {
        const params = await props.params;
        const session = await auth();
        if (!session) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const body = await req.json();
        const {
            name, description, categoryId, subcategory,
            image, images, features, specifications, status
        } = body;

        const product = await prisma.product.update({
            where: {
                id: params.id,
            },
            data: {
                name,
                description,
                categoryId,
                subcategory,
                image,
                images: JSON.stringify(images || []),
                features: JSON.stringify(features || []),
                specifications: JSON.stringify(specifications || {}),
                status,
            },
        });

        return NextResponse.json(product);
    } catch (error) {
        console.error("[PRODUCT_UPDATE]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

export async function DELETE(
    req: Request,
    props: { params: Promise<{ id: string }> }
) {
    try {
        const params = await props.params;
        const session = await auth();
        if (!session) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const product = await prisma.product.delete({
            where: {
                id: params.id,
            },
        });

        return NextResponse.json(product);
    } catch (error) {
        console.error("[PRODUCT_DELETE]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
