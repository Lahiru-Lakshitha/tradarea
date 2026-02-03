import { getAllProducts, getCategories } from "@/lib/data";
import ProductCatalog from "@/components/products/ProductCatalog";

// Revalidate every hour
export const revalidate = 3600;

export default async function ProductsPage() {
    const products = await getAllProducts();
    const categories = await getCategories();

    return <ProductCatalog products={products} categories={categories} />;
}
