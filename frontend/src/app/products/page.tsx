import { getProducts } from "@/lib/medusa/products";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Tous nos produits</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Découvrez notre collection complète de produits soigneusement sélectionnés pour vous.
        </p>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Aucun produit disponible pour le moment.</p>
        </div>
      )}
    </div>
  );
}