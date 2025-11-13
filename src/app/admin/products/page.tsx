"use client";

import ProductsClient from "./ProductsClient";
import { mockProducts } from "@/lib/mock-data";

export default function AdminProductsPage() {
  // In a real app, you would fetch products from Firebase here
  const products = mockProducts;

  return (
    <div>
      <ProductsClient products={products} />
    </div>
  );
}
