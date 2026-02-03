
import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { auth } from "@/auth";

const prisma = new PrismaClient();

export async function GET(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const id = (await params).id;
        const session = await auth();
        if (!session) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const career = await prisma.career.findUnique({
            where: { id: id },
        });

        if (!career) {
            return new NextResponse("Career not found", { status: 404 });
        }

        return NextResponse.json(career);
    } catch (error) {
        console.error("[CAREER_GET]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

export async function PUT(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const id = (await params).id;
        const session = await auth();
        if (!session) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const body = await req.json();
        const {
            title, description, department, jobType, location,
            responsibilities, requirements, benefits, status
        } = body;

        const career = await prisma.career.update({
            where: { id: id },
            data: {
                title,
                description,
                department,
                jobType,
                location,
                responsibilities: JSON.stringify(responsibilities || []),
                requirements: JSON.stringify(requirements || []),
                benefits: JSON.stringify(benefits || []),
                status: status,
            },
        });

        return NextResponse.json(career);
    } catch (error) {
        console.error("[CAREER_PUT]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const id = (await params).id;
        const session = await auth();
        if (!session) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        await prisma.career.delete({
            where: { id: id },
        });

        return new NextResponse(null, { status: 204 });
    } catch (error) {
        console.error("[CAREER_DELETE]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
