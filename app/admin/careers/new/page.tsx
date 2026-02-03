"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ChevronLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { departments, employmentTypes } from "@/lib/jobs";

export default function NewCareerPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        const data = {
            title: formData.get("title"),
            department: formData.get("department"),
            jobType: formData.get("jobType"),
            location: formData.get("location"),
            description: formData.get("description"),
            responsibilities: (formData.get("responsibilities") as string).split("\n").filter(Boolean),
            requirements: (formData.get("requirements") as string).split("\n").filter(Boolean),
            benefits: (formData.get("benefits") as string).split("\n").filter(Boolean),
            status: "active",
        };

        try {
            const res = await fetch("/api/admin/careers", {
                method: "POST",
                body: JSON.stringify(data),
            });

            if (!res.ok) throw new Error("Failed to create career");

            router.push("/admin/careers");
            router.refresh();
        } catch (error) {
            console.error(error);
            alert("Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" asChild>
                    <Link href="/admin/careers">
                        <ChevronLeft className="h-4 w-4" />
                    </Link>
                </Button>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Add New Job Post</h1>
                    <p className="text-gray-500">Create a new career opportunity.</p>
                </div>
            </div>

            <form onSubmit={onSubmit} className="space-y-8 bg-white dark:bg-zinc-900 p-6 rounded-xl border shadow-sm dark:border-zinc-800">
                <div className="grid gap-6 md:grid-cols-2">
                    {/* Main Info */}
                    <div className="space-y-4 md:col-span-2">
                        <h3 className="text-lg font-medium">Basic Information</h3>
                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="title">Job Title</Label>
                                <Input id="title" name="title" required placeholder="e.g. Sales Executive" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="location">Location</Label>
                                <Input id="location" name="location" required defaultValue="Colombo, Sri Lanka" />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="department">Department</Label>
                        <Select name="department" required>
                            <SelectTrigger>
                                <SelectValue placeholder="Select department" />
                            </SelectTrigger>
                            <SelectContent>
                                {departments.filter(d => d !== 'All Departments').map(d => (
                                    <SelectItem key={d} value={d}>{d}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="jobType">Job Type</Label>
                        <Select name="jobType" required>
                            <SelectTrigger>
                                <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                                {employmentTypes.filter(t => t !== 'All Types').map(t => (
                                    <SelectItem key={t} value={t}>{t}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea id="description" name="description" required rows={4} placeholder="Job overview..." />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="responsibilities">Responsibilities (One per line)</Label>
                        <Textarea id="responsibilities" name="responsibilities" required rows={5} placeholder="- Responsibility 1&#10;- Responsibility 2" />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="requirements">Requirements (One per line)</Label>
                        <Textarea id="requirements" name="requirements" required rows={5} placeholder="- Degree in...&#10;- 2 years experience..." />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="benefits">Benefits (One per line)</Label>
                        <Textarea id="benefits" name="benefits" rows={4} placeholder="- Health insurance&#10;- Transport allowance" />
                    </div>
                </div>

                <div className="flex justify-end gap-4 pt-4 border-t dark:border-zinc-800">
                    <Button variant="outline" asChild>
                        <Link href="/admin/careers">Cancel</Link>
                    </Button>
                    <Button type="submit" disabled={loading}>
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Create Job Post
                    </Button>
                </div>
            </form>
        </div>
    );
}
