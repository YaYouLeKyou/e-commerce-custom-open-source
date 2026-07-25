import Image from "next/image";
import { ShoppingCart } from "lucide-react";
import { formatPrice, type Product } from "@/lib/medusa/products";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const imageUrl = product.thumbnail || product.images?.[0]?.url || "/placeholder.png";
  const price = product.variants?.[0]?.prices?.[0];
  const formattedPrice = price ? formatPrice(price.amount, price.currency_code) : "Prix non disponible";

  return (
    <div className="group relative rounded-lg border bg-card text-card-foreground shadow-sm transition-all hover:shadow-md">
      <div className="relative aspect-square overflow-hidden rounded-t-lg bg-muted">
        <Image
          src={imageUrl}
          alt={product.title}
          fill
          className="object-cover transition-transform group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-lg line-clamp-1">{product.title}</h3>
        
        {product.description && (
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
            {product.description}
          </p>
        )}

        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg font-bold text-primary">{formattedPrice}</span>
          
          <button
            className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            aria-label={`Ajouter ${product.title} au panier`}
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">Ajouter</span>
          </button>
        </div>
      </div>
    </div>
  );
}