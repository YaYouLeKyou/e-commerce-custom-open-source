import { Suspense } from "react";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { completeOrder } from "../actions";

interface OrderConfirmationPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function OrderConfirmationPage({ searchParams }: OrderConfirmationPageProps) {
  const params = await searchParams;
  const orderId = params.orderId as string | undefined;

  let orderData;
  if (orderId) {
    const result = await completeOrder();
    orderData = result.order;
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto text-center">
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-6" />
        
        <h1 className="text-3xl font-bold mb-4">Commande confirmée !</h1>
        
        {orderData ? (
          <>
            <p className="text-muted-foreground mb-2">
              Merci pour votre commande
            </p>
            <p className="text-lg font-semibold mb-8">
              Numéro de commande: #{orderData.id}
            </p>
            
            <div className="bg-muted/50 rounded-lg p-6 mb-8 text-left">
              <h2 className="text-lg font-semibold mb-4">Récapitulatif de la commande</h2>
              
              <div className="space-y-3">
                {orderData.items?.map((item: { 
                  id: string; 
                  title: string; 
                  quantity: number; 
                  unit_price: number 
                }) => (
                  <div key={item.id} className="flex justify-between">
                    <div>
                      <p className="font-medium">{item.title}</p>
                      <p className="text-sm text-muted-foreground">
                        Quantité: {item.quantity}
                      </p>
                    </div>
                    <span className="font-medium">
                      {new Intl.NumberFormat("fr-FR", {
                        style: "currency",
                        currency: (item.unit_price || 0) > 0 ? "EUR" : "EUR",
                      }).format((item.unit_price || 0) / 100 * item.quantity)}
                    </span>
                  </div>
                ))}
                
                <div className="border-t pt-3 mt-3 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Sous-total</span>
                    <span>
                      {new Intl.NumberFormat("fr-FR", {
                        style: "currency",
                        currency: "EUR",
                      }).format((orderData.total || 0) / 100)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Livraison</span>
                    <span>
                      {new Intl.NumberFormat("fr-FR", {
                        style: "currency",
                        currency: "EUR",
                      }).format((orderData.shipping_total || 0) / 100)}
                    </span>
                  </div>
                  <div className="flex justify-between font-bold text-lg pt-2 border-t">
                    <span>Total</span>
                    <span>
                      {new Intl.NumberFormat("fr-FR", {
                        style: "currency",
                        currency: "EUR",
                      }).format((orderData.total || 0) / 100)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {orderData.shipping_address && (
              <div className="bg-muted/50 rounded-lg p-6 mb-8 text-left">
                <h2 className="text-lg font-semibold mb-3">Adresse de livraison</h2>
                <p className="text-muted-foreground">
                  {orderData.shipping_address.first_name} {orderData.shipping_address.last_name}<br />
                  {orderData.shipping_address.address}<br />
                  {orderData.shipping_address.postal_code} {orderData.shipping_address.city}<br />
                  {orderData.shipping_address.country_code?.toUpperCase()}
                </p>
              </div>
            )}

            <div className="bg-blue-50 dark:bg-blue-950/20 rounded-lg p-6 mb-8 text-left">
              <h2 className="text-lg font-semibold mb-2">Confirmation par email</h2>
              <p className="text-sm text-muted-foreground">
                Un email de confirmation a été envoyé à {orderData.email || "votre adresse email"}.
                Vous recevrez les mises à jour concernant votre commande.
              </p>
            </div>
          </>
        ) : (
          <p className="text-muted-foreground mb-8">
            Votre commande a été confirmée. Vous recevrez un email de confirmation sous peu.
          </p>
        )}

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/products">
            <Button size="lg" className="w-full sm:w-auto">
              Continuer mes achats
            </Button>
          </Link>
          <Link href="/">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Retour à l'accueil
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}