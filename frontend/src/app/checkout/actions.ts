"use server";

import { medusaClient } from "@/lib/medusa/client";
import { cookies } from "next/headers";

export async function getCart() {
  try {
    const cookieStore = await cookies();
    const cartId = cookieStore.get("cartId")?.value;

    if (!cartId) {
      return { error: "No cart found" };
    }

    const response = await medusaClient.carts.retrieve(cartId);
    return { cart: response.cart };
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
    const cookieStore = await cookies();
    const cartId = cookieStore.get("cartId")?.value;

    if (!cartId) {
      return { error: "No cart found" };
    }

    const response = await medusaClient.carts.update(cartId, {
      shipping_address: {
        first_name: formData.first_name,
        last_name: formData.last_name,
        email: formData.email,
        address: formData.address,
        city: formData.city,
        postal_code: formData.postal_code,
        country_code: formData.country_code,
      },
    });

    return { cart: response.cart };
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

    const response = await medusaClient.carts.shippingOptions.list(cartId);
    return { shippingMethods: response.shipping_options || [] };
  } catch (error) {
    console.error("Error fetching shipping methods:", error);
    return { error: "Failed to fetch shipping methods" };
  }
}

export async function setShippingMethod(shippingMethodId: string) {
  try {
    const cookieStore = await cookies();
    const cartId = cookieStore.get("cartId")?.value;

    if (!cartId) {
      return { error: "No cart found" };
    }

    const response = await medusaClient.carts.shippingOptions.set(cartId, {
      option_id: shippingMethodId,
    });

    return { cart: response.cart };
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

    const response = await medusaClient.carts.payment.initiate(cartId, {
      provider_id: "stripe",
    });

    return { 
      paymentSession: response.payment_session,
      cart: response.cart 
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

    const response = await medusaClient.carts.complete(cartId);

    return { order: response.order };
  } catch (error) {
    console.error("Error completing order:", error);
    return { error: "Failed to complete order" };
  }
}