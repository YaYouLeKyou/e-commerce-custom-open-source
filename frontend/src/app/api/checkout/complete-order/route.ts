import { NextResponse } from "next/server";
import { completeOrder } from "@/app/checkout/actions";

export async function POST() {
  try {
    const result = await completeOrder();

    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json({ order: result.order });
  } catch (error) {
    console.error("Error in complete-order route:", error);
    return NextResponse.json({ error: "Failed to complete order" }, { status: 500 });
  }
}