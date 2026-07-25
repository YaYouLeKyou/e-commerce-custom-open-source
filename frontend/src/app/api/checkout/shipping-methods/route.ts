import { NextResponse } from "next/server";
import { getShippingMethods } from "@/app/checkout/actions";

export async function GET() {
  try {
    const result = await getShippingMethods();

    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json({ shippingMethods: result.shippingMethods });
  } catch (error) {
    console.error("Error in shipping-methods route:", error);
    return NextResponse.json({ error: "Failed to fetch shipping methods" }, { status: 500 });
  }
}