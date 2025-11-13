"use client";

import ProductsClient from "./ProductsClient";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import type { Product } from "@/lib/types";

export default function AdminProductsPage() {
  const firestore = useFirestore();
  
  const productsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, "products"));
  }, [firestore]);
  
  const { data: products, isLoading } = useCollection<Product>(productsQuery);

  if (isLoading) {
    return (
       <div className="p-8 space-y-4">
        <Skeleton className="h-10 w-1/4" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  return (
    <div>
      <ProductsClient products={products || []} />
    </div>
  );
}
