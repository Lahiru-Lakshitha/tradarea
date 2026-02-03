"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ChevronLeft, Loader2, Upload, Trash } from "lucide-react";
import Link from "next/link";

export default function NewProductPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [images, setImages] = useState<string[]>([]);

    const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);

    useEffect(() => {
        fetch("/api/admin/categories")
            .then((res) => res.json())
            .then((data) => setCategories(data))
            .catch((err) => console.error("Failed to load categories", err));
    }, []);

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        const data = {
            id: formData.get("id"), // Manual slug
            name: formData.get("name"),
            description: formData.get("description"),
            categoryId: formData.get("categoryId"),
            subcategory: formData.get("subcategory"),
            image: images[0] || "", // Main image
            images: images,
            features: (formData.get("features") as string).split("\n").filter(Boolean),
        };

        try {
            const res = await fetch("/api/admin/products", {
                method: "POST",
                body: JSON.stringify(data),
            });

            if (!res.ok) throw new Error("Failed to create product");

            router.push("/admin/products");
            router.refresh();
        } catch (error) {
            console.error(error);
            alert("Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    const [isIdManuallyEdited, setIsIdManuallyEdited] = useState(false);

    // Auto-generate slug from name
    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const name = e.target.value;
        if (!isIdManuallyEdited) {
            const slug = name
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)+/g, '');

            // We need to set the value of the ID input explicitly or via state if controlled.
            // Since inputs are uncontrolled here (using name prop), we can manipulate the DOM element or switch to controlled.
            // Let's switch to a simple uncontrolled approach with direct DOM manipulation for the ID field if possible, 
            // but React state is cleaner. Let's make name/id controlled or just set the input value.
            const idInput = document.getElementById('id') as HTMLInputElement;
            if (idInput) idInput.value = slug;
        }
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" asChild>
                    <Link href="/admin/products">
                        <ChevronLeft className="h-4 w-4" />
                    </Link>
                </Button>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Add New Product</h1>
                    <p className="text-gray-500">Create a new product in your catalog.</p>
                </div>
            </div>

            <form onSubmit={onSubmit} className="space-y-8 bg-white dark:bg-zinc-900 p-6 rounded-xl border shadow-sm dark:border-zinc-800">
                <div className="grid gap-6 md:grid-cols-2">
                    {/* Main Info */}
                    <div className="space-y-4 md:col-span-2">
                        <h3 className="text-lg font-medium">Basic Information</h3>
                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="name">Product Name</Label>
                                <Input
                                    id="name"
                                    name="name"
                                    required
                                    placeholder="e.g. Heavy Duty Seal"
                                    onChange={handleNameChange}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="id">Slug / ID</Label>
                                <Input
                                    id="id"
                                    name="id"
                                    required
                                    placeholder="e.g. heavy-duty-seal"
                                    onChange={() => setIsIdManuallyEdited(true)}
                                />
                                <p className="text-[0.8rem] text-muted-foreground">
                                    Used for the URL. Auto-generated from name but can be customized.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea id="description" name="description" required rows={4} placeholder="Product detailed description..." />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="categoryId">Category</Label>
                        <Select name="categoryId" required>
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
                        <Input id="subcategory" name="subcategory" placeholder="e.g. Plastic Seals" />
                    </div>

                    {/* Features */}
                    <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="features">Features (One per line)</Label>
                        <Textarea id="features" name="features" rows={4} placeholder="Tamper evident&#10;Water resistant&#10;..." />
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
                    <Button variant="outline" asChild>
                        <Link href="/admin/products">Cancel</Link>
                    </Button>
                    <Button type="submit" disabled={loading}>
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Create Product
                    </Button>
                </div>
            </form>
        </div>
    );
}
