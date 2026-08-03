export const MEDUSA_BACKEND_URL =
  process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "http://localhost:9000";

// Clé de publication Medusa (récupérée depuis votre .env.local)
export const PUBLISHABLE_KEY =
  process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || "";

// Configuration des en-têtes communs
const defaultHeaders = {
  "Content-Type": "application/json",
  "x-publishable-api-key": PUBLISHABLE_KEY,
};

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
    calculated_price?: {
      calculated_amount: number;
      currency_code: string;
    };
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
    // Request products with variant prices (without calculated_price which requires region_id)
    const response = await fetch(
      `${MEDUSA_BACKEND_URL}/store/products?fields=*variants.prices`,
      {
        headers: defaultHeaders,
      }
    );
    if (!response.ok) {
      const errorText = await response.text();
      console.error(`HTTP error! status: ${response.status}`, errorText);
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.products || [];
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export async function getProductByHandle(
  handle: string
): Promise<Product | null> {
  try {
    // Request product with variant prices (without calculated_price which requires region_id)
    const response = await fetch(
      `${MEDUSA_BACKEND_URL}/store/products/${handle}?fields=*variants.prices`,
      {
        headers: defaultHeaders,
      }
    );
    if (!response.ok) {
      const errorText = await response.text();
      console.error(`HTTP error! status: ${response.status}`, errorText);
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
    const response = await fetch(`${MEDUSA_BACKEND_URL}/store/categories`, {
      headers: defaultHeaders,
    });
    
    // If categories endpoint doesn't exist, return empty array
    if (!response.ok) {
      console.warn("Categories endpoint not available, returning empty array");
      return [];
    }
    
    const data = await response.json();
    return data.categories || [];
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}

export function formatPrice(
  amount: number | undefined,
  currencyCode: string = "eur"
): string {
  if (amount === undefined || amount === null) {
    return "Prix non disponible";
  }
  // Medusa may store prices in cents (4900) or units (49)
  // If amount > 500, assume it's in cents and divide by 100
  const finalAmount = amount > 500 ? amount / 100 : amount;
  
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: currencyCode.toUpperCase(),
  }).format(finalAmount);
}

export function extractPrice(product: Product): { amount: number | undefined; currency_code: string } {
  // Get the first variant
  const variant = product?.variants?.[0];
  
  if (!variant) {
    return { amount: undefined, currency_code: "eur" };
  }

  // Try to get price from calculated_price (Medusa v2) or prices array (Medusa v1)
  let amount =
    variant.calculated_price?.calculated_amount ??
    variant.prices?.[0]?.amount;

  let currency_code =
    variant.calculated_price?.currency_code ??
    variant.prices?.[0]?.currency_code ??
    "eur";

  // If no price found in variant, check if product has a price property
  if (amount === undefined || amount === null) {
    amount = (product as any).calculated_price?.calculated_amount ??
             (product as any).prices?.[0]?.amount;
    currency_code = (product as any).calculated_price?.currency_code ??
                    (product as any).prices?.[0]?.currency_code ??
                    currency_code;
  }

  return { amount, currency_code };
}