export const MEDUSA_BACKEND_URL = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "http://localhost:9000";

export type Product = {
  id: string;
  title: string;
  handle: string;
  description?: string;
  thumbnail?: string;
  images?: { url: string }[];
  variants?: {
    id: string;
    title?: string;
    prices?: {
      amount: number;
      currency_code: string;
    }[];
  }[];
  categories?: {
    id: string;
    name: string;
    handle: string;
  }[];
};

export type Category = {
  id: string;
  name: string;
  handle: string;
  description?: string;
  products?: { id: string }[];
};

export async function getProducts(): Promise<Product[]> {
  try {
    const response = await fetch(`${MEDUSA_BACKEND_URL}/store/products`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.products || [];
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export async function getProductByHandle(handle: string): Promise<Product | null> {
  try {
    const response = await fetch(`${MEDUSA_BACKEND_URL}/store/products/${handle}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.product || null;
  } catch (error) {
    console.error(`Error fetching product ${handle}:`, error);
    return null;
  }
}

export async function getCategories(): Promise<Category[]> {
  try {
    const response = await fetch(`${MEDUSA_BACKEND_URL}/store/categories`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.categories || [];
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