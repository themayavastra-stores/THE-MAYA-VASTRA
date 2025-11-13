
"use client";

import { Suspense } from "react";
import { notFound, useSearchParams } from "next/navigation";
import OrderForm from "./OrderForm";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useDoc, useFirestore, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import type { Product } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

function OrderPageComponent() {
  const searchParams = useSearchParams();
  const productId = searchParams.get('productId');
  const color = searchParams.get('color');
  const size = searchParams.get('size');
  
  const firestore = useFirestore();

  const productRef = useMemoFirebase(() => {
    if (!firestore || !productId) return null;
    return doc(firestore, 'products', productId);
  }, [firestore, productId]);
  
  const { data: product, isLoading } = useDoc<Product>(productRef);

  if (!productId || !color || !size) {
    notFound();
  }
  
  if (isLoading) {
    return <OrderPageSkeleton />
  }

  if (!product) {
    notFound();
  }

  const productImage = product.images[color]?.[0] ?? Object.values(product.images)[0][0];

  return (
    <div className="container mx-auto max-w-5xl py-12">
        <h1 className="font-headline text-4xl text-primary text-center mb-8">Complete Your Order</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
            <div>
                <Card>
                    <CardHeader>
                        <CardTitle>Order Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex gap-4">
                            <div className="w-24 h-30 relative rounded-md overflow-hidden">
                                <Image src={productImage} alt={product.name} fill className="object-cover" />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-semibold">{product.name}</h3>
                                <p className="text-muted-foreground text-sm">{formatPrice(product.price)}</p>
                                <div className="flex gap-2 mt-2">
                                    <Badge variant="secondary">{color}</Badge>
                                    <Badge variant="secondary">{size}</Badge>
                                </div>
                            </div>
                        </div>
                         <div className="border-t border-border pt-4 mt-4">
                            <div className="flex justify-between font-bold text-lg">
                                <span>Total</span>
                                <span>{formatPrice(product.price)}</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
            <div>
                <OrderForm product={product} selectedColor={color} selectedSize={size} />
            </div>
        </div>
    </div>
  );
}

export default function OrderPage() {
    return (
        <Suspense fallback={<OrderPageSkeleton />}>
            <OrderPageComponent />
        </Suspense>
    )
}


function OrderPageSkeleton() {
    return (
        <div className="container mx-auto max-w-5xl py-12">
            <Skeleton className="h-12 w-1/2 mx-auto mb-8" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
                <Skeleton className="h-64 w-full" />
                <Skeleton className="h-96 w-full" />
            </div>
        </div>
    )
}
