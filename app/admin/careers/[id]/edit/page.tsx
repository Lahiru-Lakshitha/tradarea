"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ChevronLeft, Loader2, Save, Trash } from "lucide-react";
import Link from "next/link";
import { departments, employmentTypes } from "@/lib/jobs";

export default function EditCareerPage(props: { params: Promise<{ id: string }> }) {
    const params = use(props.params);
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [career, setCareer] = useState<any>(null);

    useEffect(() => {
        fetch(`/api/admin/careers/${params.id}`)
            .then((res) => {
                if (!res.ok) throw new Error("Career not found");
                return res.json();
            })
            .then((data) => {
                setCareer(data);
                setFetching(false);
            })
            .catch((err) => {
                console.error(err);
                router.push("/admin/careers");
            });
    }, [params.id, router]);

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
            status: formData.get("status"),
        };

        try {
            const res = await fetch(`/api/admin/careers/${params.id}`, {
                method: "PUT",
                body: JSON.stringify(data),
            });

            if (!res.ok) throw new Error("Failed to update career");

            router.push("/admin/careers");
            router.refresh();
        } catch (error) {
            console.error(error);
            alert("Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    async function onDelete() {
        if (!confirm("Are you sure you want to delete this job post? This action cannot be undone.")) return;

        setLoading(true);
        try {
            const res = await fetch(`/api/admin/careers/${params.id}`, {
                method: "DELETE",
            });
            if (!res.ok) throw new Error("Failed to delete");
            router.push("/admin/careers");
            router.refresh();
        } catch (error) {
            alert("Failed to delete");
            setLoading(false);
        }
    }

    if (fetching) {
        return <div className="flex h-[50vh] items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-gray-400" /></div>;
    }

    const parseList = (jsonStr: string) => {
        try {
            return JSON.parse(jsonStr).join("\n");
        } catch {
            return "";
        }
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/admin/careers">
                            <ChevronLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Edit Job Post</h1>
                        <p className="text-sm text-gray-500">{career?.id}</p>
                    </div>
                </div>
                <Button variant="destructive" size="sm" onClick={onDelete} disabled={loading}>
                    <Trash className="mr-2 h-4 w-4" />
                    Delete Job
                </Button>
            </div>

            <form onSubmit={onSubmit} className="space-y-8 bg-white dark:bg-zinc-900 p-6 rounded-xl border shadow-sm dark:border-zinc-800">
                <div className="grid gap-6 md:grid-cols-2">
                    {/* Main Info */}
                    <div className="space-y-4 md:col-span-2">
                        <h3 className="text-lg font-medium">Basic Information</h3>
                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="title">Job Title</Label>
                                <Input id="title" name="title" required defaultValue={career.title} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="location">Location</Label>
                                <Input id="location" name="location" required defaultValue={career.location} />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="department">Department</Label>
                        <Select name="department" defaultValue={career.department}>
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
                        <Select name="jobType" defaultValue={career.jobType}>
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
                        <Label htmlFor="status">Status</Label>
                        <Select name="status" defaultValue={career.status}>
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="active">Active</SelectItem>
                                <SelectItem value="inactive">Inactive</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea id="description" name="description" required rows={4} defaultValue={career.description} />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="responsibilities">Responsibilities (One per line)</Label>
                        <Textarea
                            id="responsibilities"
                            name="responsibilities"
                            required
                            rows={5}
                            defaultValue={parseList(career.responsibilities)}
                        />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="requirements">Requirements (One per line)</Label>
                        <Textarea
                            id="requirements"
                            name="requirements"
                            required
                            rows={5}
                            defaultValue={parseList(career.requirements)}
                        />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="benefits">Benefits (One per line)</Label>
                        <Textarea
                            id="benefits"
                            name="benefits"
                            rows={4}
                            defaultValue={parseList(career.benefits || "[]")}
                        />
                    </div>
                </div>

                <div className="flex justify-end gap-4 pt-4 border-t dark:border-zinc-800">
                    <Button type="submit" disabled={loading}>
                        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                        Save Changes
                    </Button>
                </div>
            </form>
        </div>
    );
}
