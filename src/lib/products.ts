import api from "./woocommerce";

export async function getProducts() {
    try {
        const response = await api.get("products", {
            per_page: 20,
            status: "publish",
        });
        return response.data;
    } catch (error) {
        console.error("Error fetching products:", error);
        return [];
    }
}

export async function getProductBySlug(slug: string) {
    try {
        const response = await api.get("products", {
            slug,
            status: "publish",
        });
        return response.data[0] || null;
    } catch (error) {
        console.error(`Error fetching product with slug ${slug}:`, error);
        return null;
    }
}
