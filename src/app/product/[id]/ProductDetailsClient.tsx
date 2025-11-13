"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ImageCarousel } from "@/components/products/ImageCarousel";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

export default function ProductDetailsClient({ product }: { product: Product }) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(product.sizes[0]);
  const router = useRouter();
  const { toast } = useToast();

  const handleOrderNow = () => {
    if (!selectedSize) {
      toast({
        variant: "destructive",
        title: "Select a Size",
        description: "You must select a size before proceeding.",
      });
      return;
    }
    const orderUrl = `/order?productId=${product.id}&color=${encodeURIComponent(selectedColor)}&size=${encodeURIComponent(selectedSize)}`;
    router.push(orderUrl);
  };

  const imagesForSelectedColor = product.images[selectedColor] || [];

  return (
    <div className="container mx-auto py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        <div className="lg:sticky top-24">
           <ImageCarousel images={imagesForSelectedColor} alt={product.name} />
        </div>
        
        <div className="flex flex-col h-full">
            <div className="flex-grow">
                <h1 className="font-headline text-4xl md:text-5xl text-primary">{product.name}</h1>
                <p className="text-2xl font-semibold text-foreground mt-2 mb-4">{formatPrice(product.price)}</p>
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                
                <div className="mt-8">
                    <Label className="text-lg font-headline">Color: <span className="text-primary font-sans font-bold">{selectedColor}</span></Label>
                    <RadioGroup
                        value={selectedColor}
                        onValueChange={setSelectedColor}
                        className="flex flex-wrap gap-2 mt-2"
                    >
                        {product.colors.map((color) => (
                        <RadioGroupItem
                            key={color}
                            value={color}
                            id={`color-${color}`}
                            className="sr-only"
                        />
                        ))}
                        {product.colors.map(color => (
                            <Label 
                                key={color} 
                                htmlFor={`color-${color}`}
                                className={cn(
                                    "cursor-pointer rounded-md border-2 px-4 py-2 transition-colors",
                                    selectedColor === color
                                    ? "border-primary bg-primary/10 text-primary"
                                    : "border-muted hover:border-primary/50"
                                )}
                            >
                                {color}
                            </Label>
                        ))}
                    </RadioGroup>
                </div>

                <div className="mt-8">
                    <Label className="text-lg font-headline">Size</Label>
                    <RadioGroup
                        value={selectedSize}
                        onValueChange={setSelectedSize}
                        className="flex flex-wrap gap-2 mt-2"
                    >
                        {product.sizes.map((size) => (
                        <div key={size} className="flex items-center">
                            <RadioGroupItem value={size} id={`size-${size}`} className="sr-only" />
                            <Label
                            htmlFor={`size-${size}`}
                            className={cn(
                                "cursor-pointer rounded-md border-2 px-4 py-2 transition-colors flex items-center justify-center aspect-square w-14 h-14",
                                selectedSize === size
                                ? "border-primary bg-primary/10 text-primary font-bold"
                                : "border-muted hover:border-primary/50"
                            )}
                            >
                            {size}
                            </Label>
                        </div>
                        ))}
                    </RadioGroup>
                </div>
            </div>

            <div className="mt-10 pt-8 border-t border-border">
                <Button onClick={handleOrderNow} size="lg" className="w-full font-bold text-lg">
                    Order Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
            </div>
        </div>
      </div>
    </div>
  );
}
