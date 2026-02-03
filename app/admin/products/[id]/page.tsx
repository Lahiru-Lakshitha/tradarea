"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ChevronLeft, Loader2, Save, Trash, Upload } from "lucide-react";
import Link from "next/link";

export default function EditProductPage(props: { params: Promise<{ id: string }> }) {
    const params = use(props.params);
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [images, setImages] = useState<string[]>([]);
    const [product, setProduct] = useState<any>(null);

    const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);

    useEffect(() => {
        fetch("/api/admin/categories")
            .then((res) => res.json())
            .then((data) => setCategories(data))
            .catch((err) => console.error("Failed to load categories", err));
    }, []);

    useEffect(() => {
        fetch(`/api/admin/products/${params.id}`)
            .then((res) => {
                if (!res.ok) throw new Error("Product not found");
                return res.json();
            })
            .then((data) => {
                setProduct(data);
                // Parse JSON strings back to arrays/objects
                try {
                    setImages(JSON.parse(data.images || "[]"));
                } catch (e) {
                    setImages([data.image]);
                }
                setFetching(false);
            })
            .catch((err) => {
                console.error(err);
                router.push("/admin/products");
            });
    }, [params.id, router]);

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        const data = {
            name: formData.get("name"),
            description: formData.get("description"),
            categoryId: formData.get("categoryId"),
            subcategory: formData.get("subcategory"),
            image: images[0] || product?.image || "",
            images: images,
            features: (formData.get("features") as string).split("\n").filter(Boolean),
            status: formData.get("status"),
        };

        try {
            const res = await fetch(`/api/admin/products/${params.id}`, {
                method: "PUT",
                body: JSON.stringify(data),
            });

            if (!res.ok) throw new Error("Failed to update product");

            router.push("/admin/products");
            router.refresh();
        } catch (error) {
            console.error(error);
            alert("Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    async function onDelete() {
        if (!confirm("Are you sure you want to delete this product? This action cannot be undone.")) return;

        setLoading(true);
        try {
            const res = await fetch(`/api/admin/products/${params.id}`, {
                method: "DELETE",
            });
            if (!res.ok) throw new Error("Failed to delete");
            router.push("/admin/products");
            router.refresh();
        } catch (error) {
            alert("Failed to delete");
            setLoading(false);
        }
    }

    if (fetching) {
        return <div className="flex h-[50vh] items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-gray-400" /></div>;
    }

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/admin/products">
                            <ChevronLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Edit Product</h1>
                        <p className="text-sm text-gray-500">{product?.id}</p>
                    </div>
                </div>
                <Button variant="destructive" size="sm" onClick={onDelete} disabled={loading}>
                    <Trash className="mr-2 h-4 w-4" />
                    Delete Product
                </Button>
            </div>

            <form onSubmit={onSubmit} className="space-y-8 bg-white dark:bg-zinc-900 p-6 rounded-xl border shadow-sm dark:border-zinc-800">
                <div className="grid gap-6 md:grid-cols-2">
                    {/* Main Info */}
                    <div className="space-y-4 md:col-span-2">
                        <h3 className="text-lg font-medium">Basic Information</h3>
                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="name">Product Name</Label>
                                <Input id="name" name="name" required defaultValue={product?.name} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="status">Status</Label>
                                <Select name="status" defaultValue={product?.status || 'active'}>
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="active">Active</SelectItem>
                                        <SelectItem value="draft">Draft</SelectItem>
                                        <SelectItem value="archived">Archived</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea id="description" name="description" required rows={4} defaultValue={product?.description} />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="categoryId">Category</Label>
                        <Select name="categoryId" defaultValue={product?.categoryId}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                                {categories.map(c => (
                                    <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="subcategory">Subcategory (Optional)</Label>
                        <Input id="subcategory" name="subcategory" defaultValue={product?.subcategory || ""} />
                    </div>

                    {/* Features */}
                    <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="features">Features (One per line)</Label>
                        <Textarea
                            id="features"
                            name="features"
                            rows={4}
                            defaultValue={(() => {
                                try {
                                    return JSON.parse(product?.features || "[]").join("\n");
                                } catch { return ""; }
                            })()}
                        />
                    </div>

                    {/* Images Placeholder */}
                    {/* Images Upload */}
                    <div className="space-y-2 md:col-span-2">
                        <Label>Images</Label>
                        <div className="border-2 border-dashed border-gray-300 dark:border-zinc-700 rounded-lg p-8 text-center hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition-colors">
                            <div className="flex flex-col items-center gap-2">
                                <Upload className="h-8 w-8 text-gray-400" />
                                <div className="space-y-1">
                                    <p className="text-sm text-gray-500">
                                        Upload product images
                                    </p>
                                    <Input
                                        type="file"
                                        accept="image/*"
                                        className="max-w-xs mx-auto"
                                        onChange={async (e) => {
                                            const file = e.target.files?.[0];
                                            if (!file) return;

                                            const formData = new FormData();
                                            formData.append("file", file);

                                            try {
                                                const res = await fetch("/api/upload", {
                                                    method: "POST",
                                                    body: formData,
                                                });

                                                if (!res.ok) throw new Error("Upload failed");

                                                const data = await res.json();
                                                setImages([...images, data.url]);
                                            } catch (error) {
                                                console.error(error);
                                                alert("Failed to upload image");
                                            }
                                        }}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Image Preview Grid */}
                        {images.length > 0 && (
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                                {images.map((img, i) => (
                                    <div key={i} className="relative aspect-square border rounded-lg overflow-hidden group">
                                        <img src={img} alt={`Product ${i + 1}`} className="h-full w-full object-cover" />
                                        <button
                                            type="button"
                                            onClick={() => setImages(images.filter((_, idx) => idx !== i))}
                                            className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity"
                                        >
                                            <Trash className="h-6 w-6" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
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
