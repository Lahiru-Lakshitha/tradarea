import { getProductById, getProductsByCategory } from "@/lib/data";
import { notFound } from "next/navigation";
import ProductView from "@/components/products/ProductView";

export const revalidate = 3600;

export default async function ProductDetailPage(props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    const id = decodeURIComponent(params.id);
    const product = await getProductById(id);

    if (!product) {
        notFound();
    }

    // Fetch related products
    const categoryProducts = await getProductsByCategory(product.categoryId);

    // Filter out current product and limit to 4
    const relatedProducts = categoryProducts
        .filter(p => p.id !== product.id)
        .slice(0, 4);

    return <ProductView product={product} relatedProducts={relatedProducts} />;
}
