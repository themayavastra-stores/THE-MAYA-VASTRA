import { mockProducts } from '@/lib/mock-data';
import ProductDetailsClient from './ProductDetailsClient';
import { notFound } from 'next/navigation';

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = mockProducts.find(p => p.id === params.id);

  if (!product) {
    notFound();
  }

  // Preload images for better performance if needed
  // ...

  return <ProductDetailsClient product={product} />;
}

// Generate static paths for all products
export async function generateStaticParams() {
  return mockProducts.map(product => ({
    id: product.id,
  }));
}
