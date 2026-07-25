import { getProductByHandle, getProducts, type Product } from "@/lib/medusa/products";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/medusa/products";
import { ShoppingCart, Check } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";
import React from "react";

interface Variant {
  id: string;
  title?: string;
  prices?: { amount: number; currency_code: string }[];
}

// Générer les params statiques pour tous les produits
export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({
    handle: product.handle,
  }));
}

export default async function ProductPage({ params }: { params: { handle: string } }) {
  const product = await getProductByHandle(params.handle);

  if (!product) {
    notFound();
  }

  const selectedVariant = product.variants?.[0] as Variant | undefined;
  const price = selectedVariant?.prices?.[0];
  const formattedPrice = price ? formatPrice(price.amount, price.currency_code) : "Prix non disponible";
  const images = product.images || (product.thumbnail ? [{ url: product.thumbnail }] : []);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Galerie d'images */}
        <div className="space-y-4">
          <div className="relative aspect-square rounded-lg overflow-hidden bg-muted">
            <Image
              src={images[0]?.url || "/placeholder.png"}
              alt={product.title}
              fill
              className="object-cover"
              priority
            />
          </div>
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {images.slice(0, 4).map((image, index) => (
                <div key={index} className="relative aspect-square rounded-md overflow-hidden bg-muted">
                  <Image
                    src={image.url}
                    alt={`${product.title} ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Informations produit */}
        <div className="flex flex-col">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{product.title}</h1>
          
          <div className="text-3xl font-bold text-primary mb-6">
            {formattedPrice}
          </div>

          {product.description && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-2">Description</h2>
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>
          )}

          {/* Sélection des options/variants */}
          {product.variants && product.variants.length > 0 && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-3">Options</h2>
              <div className="space-y-2">
                {product.variants.map((variant) => (
                  <div
                    key={variant.id}
                    className={`p-4 border rounded-md cursor-pointer transition-colors ${
                      selectedVariant?.id === variant.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{variant.title || "Variante par défaut"}</p>
                        {variant.prices?.[0] && (
                          <p className="text-sm text-muted-foreground">
                            {formatPrice(variant.prices[0].amount, variant.prices[0].currency_code)}
                          </p>
                        )}
                      </div>
                      {selectedVariant?.id === variant.id && (
                        <Check className="h-5 w-5 text-primary" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Catégories */}
          {product.categories && product.categories.length > 0 && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-2">Catégories</h2>
              <div className="flex flex-wrap gap-2">
                {product.categories.map((category) => (
                  <span
                    key={category.id}
                    className="px-3 py-1 bg-muted text-sm rounded-full"
                  >
                    {category.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Avantages */}
          <div className="border-t pt-6 mt-auto">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="flex items-center gap-2 text-sm">
                <Check className="h-5 w-5 text-primary" />
                <span>Qualité garantie</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Check className="h-5 w-5 text-primary" />
                <span>Livraison 24/48h</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Check className="h-5 w-5 text-primary" />
                <span>Paiement sécurisé</span>
              </div>
            </div>

            {/* Bouton Ajouter au panier */}
            <AddToCartButton product={product} variant={selectedVariant} />
          </div>
        </div>
      </div>

      {/* Produits similaires */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold mb-6">Vous aimerez aussi</h2>
        <RelatedProducts currentHandle={product.handle} />
      </section>
    </div>
  );
}

// Client Component pour le bouton Ajouter au panier
function AddToCartButton({ product, variant }: { 
  product: Product; 
  variant?: Variant 
}) {
  "use client";
  
  const { addToCart, isLoading } = useCart();
  const [added, setAdded] = React.useState(false);

  const handleAddToCart = async () => {
    if (!variant?.id) return;
    
    try {
      await addToCart(variant.id, 1);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (error) {
      console.error("Error adding to cart:", error);
    }
  };

  return (
    <Button
      size="lg"
      className="w-full"
      onClick={handleAddToCart}
      disabled={isLoading || !variant?.id}
    >
      {added ? (
        <>
          <Check className="mr-2 h-5 w-5" />
          Ajouté au panier
        </>
      ) : (
        <>
          <ShoppingCart className="mr-2 h-5 w-5" />
          Ajouter au panier
        </>
      )}
    </Button>
  );
}

// Server Component pour les produits similaires
async function RelatedProducts({ currentHandle }: { currentHandle: string }) {
  const products = await getProducts();
  const related = products
    .filter((p) => p.handle !== currentHandle)
    .slice(0, 4);

  if (related.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {related.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}