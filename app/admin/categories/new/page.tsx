"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ChevronLeft, Loader2 } from "lucide-react";
import Link from "next/link";

export default function NewCategoryPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        const data = {
            id: formData.get("id"),
            name: formData.get("name"),
            description: formData.get("description"),
            image: "", // Placeholder for now
        };

        try {
            const res = await fetch("/api/admin/categories", {
                method: "POST",
                body: JSON.stringify(data),
            });

            if (!res.ok) throw new Error("Failed to create category");

            router.push("/admin/categories");
            router.refresh();
        } catch (error) {
            console.error(error);
            alert("Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" asChild>
                    <Link href="/admin/categories">
                        <ChevronLeft className="h-4 w-4" />
                    </Link>
                </Button>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Add Category</h1>
                </div>
            </div>

            <form onSubmit={onSubmit} className="space-y-6 bg-white dark:bg-zinc-900 p-6 rounded-xl border shadow-sm">
                <div className="space-y-2">
                    <Label htmlFor="name">Category Name</Label>
                    <Input id="name" name="name" required placeholder="e.g. Office Supplies" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="id">Slug (ID)</Label>
                    <Input id="id" name="id" required placeholder="e.g. office-supplies" />
                    <p className="text-xs text-gray-500">Unique identifier used in URLs.</p>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea id="description" name="description" rows={3} />
                </div>

                <div className="flex justify-end gap-4 pt-4">
                    <Button variant="outline" asChild>
                        <Link href="/admin/categories">Cancel</Link>
                    </Button>
                    <Button type="submit" disabled={loading}>
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Create Category
                    </Button>
                </div>
            </form>
        </div>
    );
}
