import ProductForm from "./ProductForm";
import { mockProducts } from "@/lib/mock-data";
import { notFound } from "next/navigation";

export default function EditProductPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const isNew = id === 'new';
  
  let product = null;
  if (!isNew) {
    product = mockProducts.find(p => p.id === id);
    if (!product) {
      notFound();
    }
  }

  const title = isNew ? "Add New Product" : "Edit Product";

  return (
    <div>
      <h1 className="text-3xl font-headline text-primary mb-6">{title}</h1>
      <ProductForm product={product} />
    </div>
  );
}
