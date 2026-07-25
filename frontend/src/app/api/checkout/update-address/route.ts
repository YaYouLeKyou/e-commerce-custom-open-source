import { NextResponse } from "next/server";
import { updateCartAddress } from "@/app/checkout/actions";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = await updateCartAddress(body);

    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json({ cart: result.cart });
  } catch (error) {
    console.error("Error in update-address route:", error);
    return NextResponse.json({ error: "Failed to update address" }, { status: 500 });
  }
}