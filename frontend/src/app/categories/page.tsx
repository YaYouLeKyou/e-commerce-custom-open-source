import { getCategories } from "@/lib/medusa/products";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Catégories</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Explorez nos produits par catégorie pour trouver exactement ce que vous cherchez.
        </p>
      </div>

      {categories.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.handle}`}
              className="group relative rounded-lg border bg-card text-card-foreground shadow-sm transition-all hover:shadow-md p-6"
            >
              <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                {category.name}
              </h3>
              {category.description && (
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                  {category.description}
                </p>
              )}
              <p className="text-sm text-muted-foreground">
                {category.products?.length || 0} produit{(category.products?.length || 0) !== 1 ? 's' : ''}
              </p>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Aucune catégorie disponible pour le moment.</p>
        </div>
      )}
    </div>
  );
}