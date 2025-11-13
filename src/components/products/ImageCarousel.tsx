
"use client"

import * as React from "react"
import Autoplay from "embla-carousel-autoplay"

import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"
import Image from "next/image"

type ImageCarouselProps = {
  images: string[],
  alt: string
}

// Function to check for a valid image URL
const isValidImageUrl = (url: string) => {
    if (!url || typeof url !== 'string') return false;
    // Simple check for common image extensions or base64 data, plus known good hosts
    return /\.(jpeg|jpg|gif|png|webp)$/i.test(url) || url.startsWith('data:image') || url.includes('images.unsplash.com') || url.includes('picsum.photos') || url.includes('firebasestorage.googleapis.com');
};

const getSafeImage = (url: string) => {
    return isValidImageUrl(url) ? url : "https://picsum.photos/seed/placeholder/400/500";
}

export function ImageCarousel({ images, alt }: ImageCarouselProps) {
  const [api, setApi] = React.useState<CarouselApi>()
  const [current, setCurrent] = React.useState(0)

  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  )

  React.useEffect(() => {
    if (!api) {
      return
    }

    setCurrent(api.selectedScrollSnap())

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap())
    })
  }, [api])

  const safeImages = images.map(getSafeImage);

  return (
    <div>
      <Carousel
        setApi={setApi}
        plugins={[plugin.current]}
        className="w-full"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
      >
        <CarouselContent>
          {safeImages.map((src, index) => (
            <CarouselItem key={index}>
                <AspectRatioCard>
                    <Image 
                        src={src} 
                        alt={`${alt} - view ${index + 1}`} 
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </AspectRatioCard>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className="py-2 flex justify-center gap-2">
        {safeImages.map((_, i) => (
          <button
            key={i}
            onClick={() => api?.scrollTo(i)}
            className={`h-2 w-2 rounded-full transition-all ${current === i ? 'w-4 bg-primary' : 'bg-muted'}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

function AspectRatioCard({ children, className }: {children: React.ReactNode, className?: string}) {
    return (
        <Card className={className}>
            <CardContent className="p-0">
                <div className="aspect-[4/5] relative">
                    {children}
                </div>
            </CardContent>
        </Card>
    )
}
