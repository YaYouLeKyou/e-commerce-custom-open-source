"use client";

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import React from "react";
import { medusaClient } from "@/lib/medusa/client";
import { toast } from "@/components/ui/toast";

interface CartItem {
  id: string;
  variant_id: string;
  product_id: string;
  title: string;
  thumbnail?: string;
  quantity: number;
  unit_price: number;
  currency_code: string;
}

interface CartContextType {
  cartId: string | null;
  items: CartItem[];
  isLoading: boolean;
  addToCart: (variantId: string, quantity?: number) => Promise<void>;
  removeFromCart: (lineItemId: string) => Promise<void>;
  updateQuantity: (lineItemId: string, quantity: number) => Promise<void>;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartId, setCartId] = useState<string | null>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("cartId");
    }
    return null;
  });
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const hasLoadedCart = React.useRef(false);

  const loadCart = useCallback(async (id: string) => {
    try {
      setIsLoading(true);
      const response = await medusaClient.carts.retrieve(id);
      const cartItems: CartItem[] = response.cart.items?.map((item: { 
        id: string; 
        variant_id: string; 
        product_id: string; 
        title: string; 
        thumbnail?: string; 
        quantity: number; 
        unit_price?: number; 
        total?: number; 
      }) => ({
        id: item.id,
        variant_id: item.variant_id,
        product_id: item.product_id,
        title: item.title,
        thumbnail: item.thumbnail,
        quantity: item.quantity,
        unit_price: item.unit_price || item.total || 0,
        currency_code: response.cart.currency_code || "eur",
      })) || [];
      setItems(cartItems);
    } catch (error) {
      console.error("Error loading cart:", error);
      localStorage.removeItem("cartId");
      setCartId(null);
      setItems([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Charger le cart au montage si un cartId existe
  useEffect(() => {
    if (cartId && !hasLoadedCart.current) {
      hasLoadedCart.current = true;
      // Charger le panier depuis le serveur
      // Ce pattern est nécessaire pour charger le panier au montage
      // eslint-disable-next-line @typescript-eslint/no-floating-promises, react-hooks/rules-of-hooks
      void loadCart(cartId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cartId]);

  const createCart = async () => {
    try {
      const response = await medusaClient.carts.create();
      const newCartId = response.cart.id;
      setCartId(newCartId);
      localStorage.setItem("cartId", newCartId);
      return newCartId;
    } catch (error) {
      console.error("Error creating cart:", error);
      throw error;
    }
  };

  const addToCart = async (variantId: string, quantity: number = 1) => {
    try {
      setIsLoading(true);
      let currentCartId = cartId;

      if (!currentCartId) {
        currentCartId = await createCart();
      }

      await medusaClient.carts.lineItems.create(currentCartId, {
        variant_id: variantId,
        quantity,
      });

      if (currentCartId) {
        await loadCart(currentCartId);
        toast.add({
          type: "success",
          title: "Produit ajouté",
          description: "Le produit a été ajouté à votre panier",
        });
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast.add({
        type: "error",
        title: "Erreur",
        description: "Impossible d'ajouter le produit au panier",
      });
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const removeFromCart = async (lineItemId: string) => {
    try {
      if (!cartId) return;
      setIsLoading(true);
      await medusaClient.carts.lineItems.delete(cartId, lineItemId);
      if (cartId) {
        await loadCart(cartId);
        toast.add({
          type: "info",
          title: "Produit retiré",
          description: "Le produit a été retiré de votre panier",
        });
      }
    } catch (error) {
      console.error("Error removing from cart:", error);
      toast.add({
        type: "error",
        title: "Erreur",
        description: "Impossible de retirer le produit du panier",
      });
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const updateQuantity = async (lineItemId: string, quantity: number) => {
    try {
      if (!cartId) return;
      setIsLoading(true);
      await medusaClient.carts.lineItems.update(cartId, lineItemId, {
        quantity,
      });
      if (cartId) {
        await loadCart(cartId);
        if (quantity === 0) {
          toast.add({
            type: "info",
            title: "Produit retiré",
            description: "Le produit a été retiré de votre panier",
          });
        }
      }
    } catch (error) {
      console.error("Error updating quantity:", error);
      toast.add({
        type: "error",
        title: "Erreur",
        description: "Impossible de mettre à jour la quantité",
      });
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const clearCart = () => {
    setCartId(null);
    setItems([]);
    localStorage.removeItem("cartId");
  };

  return (
    <CartContext.Provider
      value={{
        cartId,
        items,
        isLoading,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}