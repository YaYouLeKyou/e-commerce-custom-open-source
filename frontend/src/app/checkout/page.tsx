import { redirect } from "next/navigation";
import { CheckoutForm } from "@/components/checkout/checkout-form";
import { getCart } from "./actions";

export default async function CheckoutPage() {
  const cartResult = await getCart();

  if (cartResult.error || !cartResult.cart || !cartResult.cart.items || cartResult.cart.items.length === 0) {
    redirect("/products");
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Finaliser votre commande</h1>
      <CheckoutForm cart={cartResult.cart} />
    </div>
  );
}