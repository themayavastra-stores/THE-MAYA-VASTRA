
"use client";

import { useMemo } from "react";
import ProductForm from "./ProductForm";
import { notFound, useParams } from "next/navigation";
import { useDoc, useFirestore } from "@/firebase";
import { doc } from "firebase/firestore";
import type { Product } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

export default function EditProductPage() {
  const params = useParams();
  const id = params.id as string;
  const isNew = id === 'new';
  
  const firestore = useFirestore();

  const productRef = useMemo(() => {
    if (!firestore || isNew) return null;
    return doc(firestore, "products", id);
  }, [firestore, id, isNew]);

  const { data: product, isLoading } = useDoc<Product>(productRef);

  if (isLoading && !isNew) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-1/3" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-64 w-full" />
            </div>
            <div className="lg:col-span-1 space-y-8">
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-64 w-full" />
            </div>
        </div>
      </div>
    );
  }

  if (!product && !isNew) {
    notFound();
  }

  const title = isNew ? "Add New Product" : "Edit Product";

  return (
    <div>
      <h1 className="text-3xl font-headline text-primary mb-6">{title}</h1>
      <ProductForm product={isNew ? null : product} />
    </div>
  );
}
