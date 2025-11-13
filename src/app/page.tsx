import { Button } from '@/components/ui/button';
import { mockProducts, mockSiteSettings, mockCategories } from '@/lib/mock-data';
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
import { Badge } from '@/components/ui/badge';

export default function Home() {
  const { hero } = mockSiteSettings;
  const regularProducts = mockProducts.filter(p => !p.isEarlyAccess);
  const earlyAccessProducts = mockProducts.filter(p => p.isEarlyAccess);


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
      
      <section id="products" className="py-16">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <h2 className="font-headline text-4xl text-primary">Our Collection</h2>
          <div className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative w-full md:max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search products..." className="pl-10 bg-input border-muted"/>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className='border-muted'>
                  Categories
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {mockCategories.map(category => (
                   <DropdownMenuItem key={category.id}>{category.name}</DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        <ProductGrid products={regularProducts} />
      </section>

      {earlyAccessProducts.length > 0 && (
        <section id="early-access" className="py-16">
          <div className="text-center mb-8">
            <h2 className="font-headline text-4xl text-purple-400">Early Access</h2>
            <p className="text-muted-foreground mt-2">Get exclusive access to our upcoming drops.</p>
          </div>
          <ProductGrid products={earlyAccessProducts} />
        </section>
      )}
    </div>
  );
}
