import { MedusaService } from "@medusajs/medusa";

async function seed() {
  const medusa = new MedusaService();

  // Create 3 example products
  const products = [
    {
      title: "Premium Wireless Headphones",
      description: "High-quality wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.",
      price: 149.99,
      images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800"],
      stock: 50,
      status: "published" as const,
    },
    {
      title: "Ergonomic Office Chair",
      description: "Comfortable ergonomic office chair with adjustable lumbar support, breathable mesh back, and 360-degree swivel.",
      price: 299.99,
      images: ["https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800"],
      stock: 25,
      status: "published" as const,
    },
    {
      title: "Smart Watch Pro",
      description: "Advanced smartwatch with health monitoring, GPS, heart rate sensor, and 7-day battery life. Water resistant to 50m.",
      price: 399.99,
      images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800"],
      stock: 100,
      status: "published" as const,
    },
  ];

  for (const productData of products) {
    const product = await medusa.products.create({
      title: productData.title,
      description: productData.description,
      status: productData.status,
      images: productData.images,
    });

    // Create variant with price and stock
    const variant = await medusa.productVariants.create({
      product_id: product.id,
      title: "Default",
      prices: [
        {
          amount: Math.round(productData.price * 100), // Convert to cents
          currency_code: "eur",
        },
      ],
      inventory: [
        {
          inventory_items: [
            {
              inventory: {
                location_id: "default",
                stocked_quantity: productData.stock,
              },
            },
          ],
        },
      ],
    });

    console.log(`Created product: ${product.title} (ID: ${product.id})`);
  }

  console.log("Seed completed successfully!");
  process.exit(0);
}

seed().catch((error) => {
  console.error("Error seeding database:", error);
  process.exit(1);
});