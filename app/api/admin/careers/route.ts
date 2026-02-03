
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

        const careers = await prisma.career.findMany({
            orderBy: {
                postedDate: 'desc',
            },
        });

        return NextResponse.json(careers);
    } catch (error) {
        console.error("[CAREERS_GET]", error);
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
            title, description, department, jobType, location,
            responsibilities, requirements, benefits, status
        } = body;

        if (!title || !department || !jobType || !location) {
            return new NextResponse("Missing required fields", { status: 400 });
        }

        const career = await prisma.career.create({
            data: {
                title,
                description,
                department,
                jobType,
                location,
                responsibilities: JSON.stringify(responsibilities || []),
                requirements: JSON.stringify(requirements || []),
                benefits: JSON.stringify(benefits || []),
                status: status || 'active',
            },
        });

        return NextResponse.json(career);
    } catch (error) {
        console.error("[CAREERS_POST]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
