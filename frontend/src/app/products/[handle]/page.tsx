import { getProductByHandle, getProducts, type Product } from "@/lib/medusa/products";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/medusa/products";
import { ShoppingCart, Check, ChevronLeft } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import React from "react";

interface Variant {
  id: string;
  title?: string;
  options?: { option_id: string; value: string }[];
  prices?: { amount: number; currency_code: string }[];
  inventory?: {
    inventory_quantity?: number;
  };
}

// Générer les params statiques pour tous les produits
export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({
    handle: product.handle,
  }));
}

// Server Component - fetch data
export default async function ProductPage({ params }: { params: { handle: string } }) {
  const product = await getProductByHandle(params.handle);

  if (!product) {
    notFound();
  }

  return <ProductPageClient product={product} />;
}

// Client Component - handle interactivity
function ProductPageClient({ product }: { product: Product }) {
  "use client";
  
  const { addToCart, isLoading } = useCart();
  const [selectedVariantId, setSelectedVariantId] = React.useState<string>(
    product.variants?.[0]?.id || ""
  );
  const [added, setAdded] = React.useState(false);

  const selectedVariant = product.variants?.find((v) => v.id === selectedVariantId) as Variant | undefined;
  const price = selectedVariant?.prices?.[0];
  const formattedPrice = price ? formatPrice(price.amount, price.currency_code) : "Prix non disponible";
  const images = product.images || (product.thumbnail ? [{ url: product.thumbnail }] : []);

  const handleVariantChange = (variantId: string) => {
    setSelectedVariantId(variantId);
  };

  const handleAddToCart = async () => {
    if (!selectedVariant?.id) return;
    
    try {
      await addToCart(selectedVariant.id, 1);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (error) {
      console.error("Error adding to cart:", error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="mb-6">
        <Link 
          href="/products" 
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Retour aux produits
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Galerie d'images */}
        <ProductGallery images={images} productTitle={product.title} />
        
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
                    onClick={() => handleVariantChange(variant.id)}
                    className={`p-4 border rounded-md cursor-pointer transition-all ${
                      selectedVariantId === variant.id
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-border hover:border-primary/50 hover:shadow-sm"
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
                      {selectedVariantId === variant.id && (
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
            <Button
              size="lg"
              className="w-full"
              onClick={handleAddToCart}
              disabled={isLoading || !selectedVariant?.id}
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

// Client Component pour la galerie d'images
function ProductGallery({ images, productTitle }: { images: { url: string }[]; productTitle: string }) {
  const [selectedImage, setSelectedImage] = React.useState(0);

  if (images.length === 0) {
    return (
      <div className="space-y-4">
        <div className="relative aspect-square rounded-lg overflow-hidden bg-muted flex items-center justify-center">
          <p className="text-muted-foreground">Image non disponible</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Image principale */}
      <div className="relative aspect-square rounded-lg overflow-hidden bg-muted">
        <Image
          src={images[selectedImage]?.url || "/placeholder.png"}
          alt={`${productTitle} ${selectedImage + 1}`}
          fill
          className="object-cover"
          priority
        />
      </div>
      
      {/* Miniatures */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-4">
          {images.slice(0, 4).map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className={`relative aspect-square rounded-md overflow-hidden bg-muted transition-all ${
                selectedImage === index
                  ? "ring-2 ring-primary ring-offset-2"
                  : "hover:ring-2 hover:ring-primary/50 hover:ring-offset-2"
              }`}
            >
              <Image
                src={image.url}
                alt={`${productTitle} ${index + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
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