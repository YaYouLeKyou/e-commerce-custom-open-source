import { NextResponse } from "next/server";
import { initiatePayment } from "@/app/checkout/actions";

export async function POST() {
  try {
    const result = await initiatePayment();

    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json({ 
      paymentSession: result.paymentSession,
      cart: result.cart 
    });
  } catch (error) {
    console.error("Error in initiate-payment route:", error);
    return NextResponse.json({ error: "Failed to initiate payment" }, { status: 500 });
  }
}