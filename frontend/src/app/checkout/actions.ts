"use server";

import { cookies } from "next/headers";
import { validateAddress, validateShippingMethodId, validateQuantity, validateVariantId } from "@/lib/validation";

const MEDUSA_BACKEND_URL = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "http://localhost:9000";
const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || "";

const defaultHeaders = {
  "Content-Type": "application/json",
  "x-publishable-api-key": PUBLISHABLE_KEY,
};

export async function getCart() {
  try {
    const cookieStore = await cookies();
    const cartId = cookieStore.get("cartId")?.value;

    if (!cartId) {
      return { error: "No cart found" };
    }

    const response = await fetch(`${MEDUSA_BACKEND_URL}/store/carts/${cartId}`, {
      headers: defaultHeaders,
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return { cart: data.cart };
  } catch (error) {
    console.error("Error fetching cart:", error);
    return { error: "Failed to fetch cart" };
  }
}

export async function updateCartAddress(formData: {
  first_name: string;
  last_name: string;
  email: string;
  address: string;
  city: string;
  postal_code: string;
  country_code: string;
}) {
  try {
    // Validate and sanitize input
    const validation = validateAddress(formData);
    if (!validation.valid) {
      return { error: "Invalid address data", details: validation.errors };
    }

    const cookieStore = await cookies();
    const cartId = cookieStore.get("cartId")?.value;

    if (!cartId) {
      return { error: "No cart found" };
    }

    const response = await fetch(`${MEDUSA_BACKEND_URL}/store/carts/${cartId}`, {
      method: "POST",
      headers: defaultHeaders,
      credentials: "include",
      body: JSON.stringify({
        shipping_address: validation.sanitized,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return { cart: data.cart };
  } catch (error) {
    console.error("Error updating cart address:", error);
    return { error: "Failed to update shipping address" };
  }
}

export async function getShippingMethods() {
  try {
    const cookieStore = await cookies();
    const cartId = cookieStore.get("cartId")?.value;

    if (!cartId) {
      return { error: "No cart found" };
    }

    const response = await fetch(`${MEDUSA_BACKEND_URL}/store/carts/${cartId}/shipping-options`, {
      headers: defaultHeaders,
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return { shippingMethods: data.shipping_options || [] };
  } catch (error) {
    console.error("Error fetching shipping methods:", error);
    return { error: "Failed to fetch shipping methods" };
  }
}

export async function setShippingMethod(shippingMethodId: string) {
  try {
    // Validate shipping method ID
    const validation = validateShippingMethodId(shippingMethodId);
    if (!validation.valid) {
      return { error: validation.error };
    }

    const cookieStore = await cookies();
    const cartId = cookieStore.get("cartId")?.value;

    if (!cartId) {
      return { error: "No cart found" };
    }

    const response = await fetch(`${MEDUSA_BACKEND_URL}/store/carts/${cartId}/shipping-options`, {
      method: "POST",
      headers: defaultHeaders,
      credentials: "include",
      body: JSON.stringify({
        option_id: shippingMethodId.trim(),
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return { cart: data.cart };
  } catch (error) {
    console.error("Error setting shipping method:", error);
    return { error: "Failed to set shipping method" };
  }
}

export async function initiatePayment() {
  try {
    const cookieStore = await cookies();
    const cartId = cookieStore.get("cartId")?.value;

    if (!cartId) {
      return { error: "No cart found" };
    }

    const response = await fetch(`${MEDUSA_BACKEND_URL}/store/carts/${cartId}/payment-sessions`, {
      method: "POST",
      headers: defaultHeaders,
      credentials: "include",
      body: JSON.stringify({
        provider_id: "stripe",
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return { 
      paymentSession: data.payment_session,
      cart: data.cart 
    };
  } catch (error) {
    console.error("Error initiating payment:", error);
    return { error: "Failed to initiate payment" };
  }
}

export async function completeOrder() {
  try {
    const cookieStore = await cookies();
    const cartId = cookieStore.get("cartId")?.value;

    if (!cartId) {
      return { error: "No cart found" };
    }

    const response = await fetch(`${MEDUSA_BACKEND_URL}/store/carts/${cartId}/complete`, {
      method: "POST",
      headers: defaultHeaders,
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return { order: data.order || data.cart };
  } catch (error) {
    console.error("Error completing order:", error);
    return { error: "Failed to complete order" };
  }
}