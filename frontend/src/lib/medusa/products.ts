import { medusaClient, type Product, type Category } from "./client";

export type { Product, Category };

export async function getProducts(): Promise<Product[]> {
  try {
    const response = await medusaClient.products.list();
    return response.products || [];
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export async function getProductByHandle(handle: string): Promise<Product | null> {
  try {
    const response = await medusaClient.products.retrieve(handle);
    return response.product || null;
  } catch (error) {
    console.error(`Error fetching product ${handle}:`, error);
    return null;
  }
}

export async function getCategories(): Promise<Category[]> {
  try {
    const response = await medusaClient.categories.list();
    return response.categories || [];
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}

export function formatPrice(amount: number, currencyCode: string = "eur"): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: currencyCode.toUpperCase(),
  }).format(amount / 100);
}