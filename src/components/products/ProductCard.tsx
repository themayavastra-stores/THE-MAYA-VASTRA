
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Product } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { Badge } from '../ui/badge';
import { ArrowRight } from 'lucide-react';
import { ImageCarousel } from './ImageCarousel';

type ProductCardProps = {
  product: Product;
};

// Function to check for a valid image URL
const isValidImageUrl = (url: string) => {
    if (!url || typeof url !== 'string') return false;
    // Simple check for common image extensions or base64 data
    return /\.(jpeg|jpg|gif|png|webp)$/i.test(url) || url.startsWith('data:image') || url.includes('images.unsplash.com')  || url.includes('picsum.photos') || url.includes('firebasestorage.googleapis.com');
};


export default function ProductCard({ product }: ProductCardProps) {
  const allImages = Object.values(product.images).flat();
  const safeImages = allImages.length > 0 ? allImages.map(img => isValidImageUrl(img) ? img : "https://picsum.photos/seed/placeholder/400/500") : ["https://picsum.photos/seed/placeholder/400/500"];


  return (
    <Card className="w-full overflow-hidden group border-muted hover:border-primary transition-all duration-300 transform hover:-translate-y-1">
      <Link href={`/product/${product.id}`} aria-label={product.name}>
        <CardContent className="p-0">
          <div className="aspect-[4/5] relative overflow-hidden">
            <ImageCarousel images={safeImages} alt={product.name} />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-all duration-300 pointer-events-none"></div>
             <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Badge variant="secondary" className="bg-primary/80 text-primary-foreground backdrop-blur-sm">View <ArrowRight className="h-3 w-3 ml-1"/></Badge>
             </div>
          </div>
        </CardContent>
        <CardHeader>
          <CardTitle className="truncate font-headline text-lg">{product.name}</CardTitle>
        </CardHeader>
        <CardFooter>
          <p className="text-primary font-semibold text-xl">{formatPrice(product.price)}</p>
        </CardFooter>
      </Link>
    </Card>
  );
}
