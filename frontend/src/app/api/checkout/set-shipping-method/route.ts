import { NextResponse } from "next/server";
import { setShippingMethod } from "@/app/checkout/actions";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { shippingMethodId } = body;

    if (!shippingMethodId) {
      return NextResponse.json({ error: "Shipping method ID is required" }, { status: 400 });
    }

    const result = await setShippingMethod(shippingMethodId);

    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json({ cart: result.cart });
  } catch (error) {
    console.error("Error in set-shipping-method route:", error);
    return NextResponse.json({ error: "Failed to set shipping method" }, { status: 500 });
  }
}