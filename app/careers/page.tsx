
import { PrismaClient } from "@prisma/client";
import CareersClient from "./CareersClient";
import { Job } from "@/lib/jobs";

const prisma = new PrismaClient();

export const dynamic = 'force-dynamic';

export default async function CareersPage() {
    const careers = await prisma.career.findMany({
        where: {
            status: "active",
        },
        orderBy: {
            postedDate: "desc",
        },
    });

    // Map Prisma model to UI interface
    const formattedJobs: Job[] = careers.map(c => ({
        id: c.id,
        title: c.title,
        department: c.department,
        location: c.location,
        type: c.jobType as any,
        description: c.description,
        responsibilities: JSON.parse(c.responsibilities),
        requirements: JSON.parse(c.requirements),
        benefits: JSON.parse(c.benefits || "[]"),
        postedDate: c.postedDate.toISOString().split("T")[0],
    }));

    return <CareersClient initialJobs={formattedJobs} />;
}
