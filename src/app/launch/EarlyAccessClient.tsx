"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import type { Product, SiteSettings } from "@/lib/types";
import ProductGrid from "@/components/products/ProductGrid";
import AccessedAnimation from "@/components/AccessedAnimation";
import { Lock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const passwordSchema = z.object({
  password: z.string().min(1, "Password is required"),
});

type EarlyAccessClientProps = {
  products: Product[];
  settings: SiteSettings["earlyAccess"];
};

export default function EarlyAccessClient({ products, settings }: EarlyAccessClientProps) {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showAnimation, setShowAnimation] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof passwordSchema>>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { password: "" },
  });

  function onSubmit(values: z.infer<typeof passwordSchema>) {
    if (values.password === settings.password) {
      setShowAnimation(true);
    } else {
      toast({
        variant: "destructive",
        title: "Access Denied",
        description: "The password you entered is incorrect.",
      });
      form.reset();
    }
  }

  if (showAnimation) {
    return <AccessedAnimation onAnimationComplete={() => setIsUnlocked(true)} />;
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

  return (
    <div className="container mx-auto flex flex-col items-center justify-center min-h-[calc(100vh-20rem)] py-16">
      <div className="w-full max-w-md text-center">
        <Lock className="mx-auto h-12 w-12 text-primary mb-4" />
        <h1 className="font-headline text-4xl text-primary">Early Access</h1>
        <p className="text-muted-foreground mt-2 mb-8">Enter the password to access the drop.</p>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="sr-only">Password</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="········" {...field} className="text-center text-lg h-12" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" size="lg" className="w-full font-bold">
              Unlock
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
