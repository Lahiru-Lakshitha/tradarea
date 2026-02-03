"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ChevronLeft, Loader2, Save, Trash } from "lucide-react";
import Link from "next/link";

export default function EditCategoryPage(props: { params: Promise<{ id: string }> }) {
    const params = use(props.params);
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [category, setCategory] = useState<any>(null);

    useEffect(() => {
        fetch(`/api/admin/categories/${params.id}`)
            .then((res) => {
                if (!res.ok) throw new Error("Category not found");
                return res.json();
            })
            .then((data) => {
                setCategory(data);
                setFetching(false);
            })
            .catch((err) => {
                console.error(err);
                router.push("/admin/categories");
            });
    }, [params.id, router]);

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        const data = {
            name: formData.get("name"),
            description: formData.get("description"),
            image: "", // Placeholder
        };

        try {
            const res = await fetch(`/api/admin/categories/${params.id}`, {
                method: "PUT",
                body: JSON.stringify(data),
            });

            if (!res.ok) throw new Error("Failed to update category");

            router.push("/admin/categories");
            router.refresh();
        } catch (error) {
            console.error(error);
            alert("Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    async function onDelete() {
        if (!confirm("Delete this category? This might fail if products are linked.")) return;

        setLoading(true);
        try {
            const res = await fetch(`/api/admin/categories/${params.id}`, {
                method: "DELETE",
            });
            if (!res.ok) throw new Error("Failed to delete");
            router.push("/admin/categories");
            router.refresh();
        } catch (error) {
            alert("Failed to delete. Ensure no products are linked to this category.");
            setLoading(false);
        }
    }

    if (fetching) {
        return <div className="flex h-[50vh] items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-gray-400" /></div>;
    }

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/admin/categories">
                            <ChevronLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Edit Category</h1>
                        <p className="text-sm text-gray-500">{category?.id}</p>
                    </div>
                </div>
                <Button variant="destructive" size="sm" onClick={onDelete} disabled={loading}>
                    <Trash className="mr-2 h-4 w-4" />
                    Delete
                </Button>
            </div>

            <form onSubmit={onSubmit} className="space-y-6 bg-white dark:bg-zinc-900 p-6 rounded-xl border shadow-sm">
                <div className="space-y-2">
                    <Label htmlFor="name">Category Name</Label>
                    <Input id="name" name="name" required defaultValue={category?.name} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea id="description" name="description" rows={3} defaultValue={category?.description} />
                </div>

                <div className="flex justify-end gap-4 pt-4">
                    <Button type="submit" disabled={loading}>
                        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                        Save Changes
                    </Button>
                </div>
            </form>
        </div>
    );
}
