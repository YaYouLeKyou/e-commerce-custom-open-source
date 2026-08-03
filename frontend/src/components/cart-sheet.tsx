"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Trash2, Plus, Minus, X } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/medusa/products";
import Image from "next/image";
import Link from "next/link";

export function CartSheet() {
  const { items, isLoading, removeFromCart, updateQuantity, cartId } = useCart();

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.unit_price * item.quantity, 0);

  return (
    <Sheet>
      <SheetTrigger
        render={
          <button className="relative p-2 hover:bg-accent rounded-md transition-colors">
            <ShoppingCart className="h-6 w-6" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        }
      />
      <SheetContent className="w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>Panier</SheetTitle>
        </SheetHeader>
        <div className="mt-8 flex flex-col h-full">
          {items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-4">
              <ShoppingCart className="h-16 w-16 text-muted-foreground/50" />
              <div className="text-center">
                <p className="text-muted-foreground mb-2">Votre panier est vide</p>
                <Link href="/products" className="mt-2">
                  <Button variant="outline" className="w-full">
                    Découvrir nos produits
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 border-b pb-4 last:border-b-0">
                    <div className="relative w-20 h-20 rounded-md overflow-hidden bg-muted flex-shrink-0">
                      {item.thumbnail?.startsWith("http") ? (
                        <img
                          src={item.thumbnail}
                          alt={item.title || "Product image"}
                          className="object-cover w-full h-full"
                        />
                      ) : item.thumbnail ? (
                        <Image
                          src={item.thumbnail}
                          alt={item.title || "Product image"}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <Image
                          src="/placeholder.svg"
                          alt="No image"
                          width={80}
                          height={80}
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-medium line-clamp-2 text-sm">{item.title}</h4>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 flex-shrink-0"
                          onClick={() => removeFromCart(item.id)}
                          disabled={isLoading}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {formatPrice(item.unit_price, item.currency_code)}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-7 w-7"
                          onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          disabled={isLoading}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-7 w-7"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          disabled={isLoading}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <p className="text-sm font-semibold mt-2">
                        Sous-total: {formatPrice(item.unit_price * item.quantity, item.currency_code)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4 mt-4 space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Sous-total</span>
                  <span>{formatPrice(totalPrice, items[0]?.currency_code || "eur")}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Livraison</span>
                  <span className="text-primary">Calculée à l'étape suivante</span>
                </div>
                <div className="flex justify-between items-center pt-3 border-t">
                  <span className="font-semibold text-lg">Total</span>
                  <span className="font-bold text-xl text-primary">
                    {formatPrice(totalPrice, items[0]?.currency_code || "eur")}
                  </span>
                </div>
                <Button className="w-full" size="lg" disabled={isLoading || !cartId}>
                  Procéder au paiement
                </Button>
                <Link href="/products" className="block">
                  <Button variant="outline" className="w-full">
                    Continuer mes achats
                  </Button>
                </Link>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}