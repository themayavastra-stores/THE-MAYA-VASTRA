
"use client";

import { useState, useEffect } from "react";
import type { Product, SiteSettings } from "@/lib/types";
import ProductGrid from "@/components/products/ProductGrid";
import AccessedAnimation from "@/components/AccessedAnimation";
import { Lock } from "lucide-react";

type EarlyAccessClientProps = {
  products: Product[];
  settings: SiteSettings["earlyAccess"];
};

export default function EarlyAccessClient({ products, settings }: EarlyAccessClientProps) {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showAnimation, setShowAnimation] = useState(false);

  useEffect(() => {
    // Show animation as soon as the component loads
    setShowAnimation(true);
  }, []);


  if (showAnimation && !isUnlocked) {
    return <AccessedAnimation onAnimationComplete={() => {
        setShowAnimation(false);
        setIsUnlocked(true);
    }} />;
  }

  if (isUnlocked) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
            <h1 className="font-headline text-4xl md:text-6xl text-primary">Drop Unlocked</h1>
            <p className="text-muted-foreground mt-2">You have accessed the latest collection.</p>
        </div>
        <ProductGrid products={products} />
      </div>
    );
  }

  // This part will be briefly visible before the animation starts
  return (
     <div className="container mx-auto flex flex-col items-center justify-center min-h-[calc(100vh-20rem)] py-16">
      <div className="w-full max-w-md text-center">
        <Lock className="mx-auto h-12 w-12 text-primary mb-4 animate-pulse" />
        <h1 className="font-headline text-4xl text-primary">Accessing Drop...</h1>
      </div>
    </div>
  );
}
