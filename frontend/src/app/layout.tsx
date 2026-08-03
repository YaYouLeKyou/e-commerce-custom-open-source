import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CartProvider } from "@/context/cart-context";
import { Toaster } from "@/components/ui/toast";
import { NoExtensionAttributes } from "@/components/no-extension-attributes";
import { ClientOnly } from "@/components/client-only";
import { RemoveExtensionAttributes } from "@/components/remove-extension-attributes";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "E-Commerce",
  description: "Votre destination shopping en ligne",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var elements = document.querySelectorAll('[bis_skin_checked]');
                  for (var i = 0; i < elements.length; i++) {
                    elements[i].removeAttribute('bis_skin_checked');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
        <RemoveExtensionAttributes />
        <NoExtensionAttributes>
          <ClientOnly>
            <CartProvider>
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
              <Toaster />
            </CartProvider>
          </ClientOnly>
        </NoExtensionAttributes>
      </body>
    </html>
  );
}
