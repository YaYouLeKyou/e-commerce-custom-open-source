import Link from "next/link";
import { Menu } from "lucide-react";
import { CartSheet } from "@/components/cart-sheet";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-xl font-bold">
            E-Commerce
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/products" className="text-sm font-medium hover:underline">
              Produits
            </Link>
            <Link href="/categories" className="text-sm font-medium hover:underline">
              Catégories
            </Link>
            <Link href="/about" className="text-sm font-medium hover:underline">
              À propos
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <CartSheet />
          <button className="md:hidden">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
    </header>
  );
}
