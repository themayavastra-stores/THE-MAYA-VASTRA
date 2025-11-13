

"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { mockSiteSettings } from '@/lib/mock-data';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import MatrixBackground from '@/components/MatrixBackground';
import OpeningAnimation from '@/components/OpeningAnimation';

export default function Home() {
  const { hero } = mockSiteSettings;
  const [animationDone, setAnimationDone] = useState(false);
  
  if (!animationDone) {
    return <OpeningAnimation onAnimationComplete={() => setAnimationDone(true)} />;
  }

  return (
    <>
      <MatrixBackground />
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
                  Access The Latest Drop
                  <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
              </Button>
          </div>
        </section>
      </div>
    </>
  );
}
