
"use client";

import { useState, useMemo } from 'react';
import ProductGrid from '@/components/products/ProductGrid';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query } from 'firebase/firestore';
import type { Product } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { mockCategories, mockSiteSettings } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import MatrixBackground from '@/components/MatrixBackground';

export default function ProductsPage() {
  const firestore = useFirestore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const allProductsQuery = useMemoFirebase(() => {
      if (!firestore) return null;
      return query(collection(firestore, "products"));
  }, [firestore]);

  const { data: allProducts, isLoading } = useCollection<Product>(allProductsQuery);

  const filteredProducts = useMemo(() => {
    if (!allProducts) return [];
    return allProducts.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || product.code.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [allProducts, searchTerm, selectedCategory]);

  const latestProducts = useMemo(() => {
    return filteredProducts.filter(p => p.stockStatus === 'latest' || !p.stockStatus);
  }, [filteredProducts]);

  const restockedProducts = useMemo(() => {
    return filteredProducts.filter(p => p.stockStatus === 'restocked');
  }, [filteredProducts]);
  

  const ProductList = ({ products, isLoading }: { products: Product[] | null, isLoading: boolean }) => {
    if (isLoading) {
      return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {[...Array(8)].map((_, i) => (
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
    <>
      <MatrixBackground />
      <div className="container mx-auto px-4 pt-8 pb-16">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
              <h2 className="font-display text-3xl md:text-5xl text-primary">{mockSiteSettings.hero.title}</h2>
              <div className="flex items-center gap-2 w-full md:w-auto">
                  <div className="relative w-full md:max-w-xs">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <Input 
                          placeholder="Search by name or code..." 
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

        <section id="drop-collection" className="py-8">
              <p className="text-center text-muted-foreground mb-8">limited pieces are made</p>
              <ProductList products={latestProducts} isLoading={isLoading} />
          </section>

        {latestProducts.length > 0 && restockedProducts.length > 0 && (
            <Separator className="my-12"/>
        )}

        {restockedProducts.length > 0 && (
          <section id="restocked-collection" className="py-8">
            <h2 className="font-headline text-4xl text-purple-400 mb-8">Restocked</h2>
            <ProductList products={restockedProducts} isLoading={isLoading} />
          </section>
        )}

      </div>
    </>
  );
}
