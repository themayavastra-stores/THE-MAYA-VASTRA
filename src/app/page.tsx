
"use client";

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { mockSiteSettings, mockCategories } from '@/lib/mock-data';
import Link from 'next/link';
import ProductGrid from '@/components/products/ProductGrid';
import { ArrowRight, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import type { Product } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const { hero } = mockSiteSettings;
  const firestore = useFirestore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const allProductsQuery = useMemoFirebase(() => {
      if (!firestore) return null;
      // Query for products that are NOT early access
      return query(collection(firestore, "products"), where("isEarlyAccess", "==", false));
  }, [firestore]);

  const { data: allProducts, isLoading } = useCollection<Product>(allProductsQuery);

  const filteredProducts = useMemo(() => {
    if (!allProducts) return [];
    return allProducts.filter(product => {
      // The query already filters for non-early access, but this is a good safeguard
      if (product.isEarlyAccess) return false; 
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [allProducts, searchTerm, selectedCategory]);
  

  const ProductList = ({ products, isLoading }: { products: Product[] | null, isLoading: boolean }) => {
    if (isLoading) {
      return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {[...Array(4)].map((_, i) => (
             <CardSkeleton key={i} />
          ))}
        </div>
      )
    }
    return <ProductGrid products={products || []} />;
  }

  const CardSkeleton = () => (
    <div className="space-y-4">
        <Skeleton className="h-[350px] w-full" />
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-8 w-1/2" />
    </div>
  )


  return (
    <div className="container mx-auto px-4 pt-8 pb-16">
      <section className="text-center py-20 lg:py-32 relative isolate overflow-hidden rounded-lg">
        <div className="absolute inset-0 bg-grid-purple-500/[0.2] [mask-image:linear-gradient(to_bottom,white_20%,transparent_100%)] -z-10"></div>
        <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-primary animate-fade-in-down">
          {hero.title}
        </h1>
        <p className="mt-6 text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto animate-fade-in-up">
          {hero.description}
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button asChild size="lg" className="font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform duration-300">
            <Link href="/launch">
              Access The Drop
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <section id="access-drop" className="py-16">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
            <h2 className="font-headline text-4xl text-purple-400">Latest Collection</h2>
            <div className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative w-full md:max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                    placeholder="Search products..." 
                    className="pl-10 bg-input border-muted"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className='border-muted'>
                  {selectedCategory}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {mockCategories.map(category => (
                   <DropdownMenuItem key={category.id} onSelect={() => setSelectedCategory(category.name)}>{category.name}</DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        <ProductList products={filteredProducts} isLoading={isLoading} />
      </section>
    </div>
  );
}


