"use client";

import EarlyAccessClient from "./EarlyAccessClient";
import { mockSiteSettings } from "@/lib/mock-data";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, where } from "firebase/firestore";
import type { Product } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

export default function LaunchPage() {
  const { earlyAccess } = mockSiteSettings;
  const firestore = useFirestore();

  const earlyAccessProductsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, "products"), where("isEarlyAccess", "==", true));
  }, [firestore]);

  const { data: earlyAccessProducts, isLoading } = useCollection<Product>(earlyAccessProductsQuery);

  if (isLoading) {
    return (
       <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
            <Skeleton className="h-12 w-1/2 mx-auto" />
            <Skeleton className="h-6 w-1/3 mx-auto mt-4" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {[...Array(4)].map((_, i) => (
             <div className="space-y-4" key={i}>
                <Skeleton className="h-[350px] w-full" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-8 w-1/2" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return <EarlyAccessClient products={earlyAccessProducts || []} settings={earlyAccess} />;
}
