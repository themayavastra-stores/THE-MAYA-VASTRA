
"use client";

import React from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { v4 as uuidv4 } from 'uuid';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import type { Product } from "@/lib/types";
import { addProduct, updateProduct } from "@/actions";
import { PlusCircle, Trash2 } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const formSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  description: z.string().min(10, "Description is too short"),
  price: z.coerce.number().positive("Price must be positive"),
  category: z.string().min(2, "Category is required"),
  code: z.string().min(1, "Product code is required"),
  colors: z.array(z.string().min(1, "Color name cannot be empty")).min(1, "At least one color is required"),
  sizes: z.array(z.string().min(1, "Size cannot be empty")).min(1, "At least one size is required"),
  images: z.record(z.array(z.string().url("Must be a valid URL")).min(1, "At least one image per color is required")),
});

export default function ProductForm({ product }: { product: Product | null }) {
  const router = useRouter();
  const { toast } = useToast();
  const isNew = product === null;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: product ? {
        name: product.name,
        description: product.description,
        price: product.price,
        category: product.category,
        code: product.code,
        colors: product.colors,
        sizes: product.sizes,
        images: product.images,
    } : {
      name: "",
      description: "",
      price: 0,
      category: "",
      code: "", // Will be set in useEffect for new products
      colors: ["Black"],
      sizes: ["S", "M", "L"],
      images: { "Black": [""] }
    },
  });
  
  const [initialCode] = React.useState(isNew ? `MV-${Date.now().toString().slice(-4)}` : '');

  React.useEffect(() => {
    if (isNew && !form.getValues('code')) {
      form.setValue('code', initialCode);
    }
  }, [isNew, form, initialCode]);


  const { fields: colorFields, append: appendColor, remove: removeColor } = useFieldArray({
    control: form.control,
    name: "colors"
  });

  const { fields: sizeFields, append: appendSize, remove: removeSize } = useFieldArray({
    control: form.control,
    name: "sizes"
  });
  
  const watchedColors = form.watch("colors");

  React.useEffect(() => {
    const currentImages = { ...(form.getValues("images") || {}) };
    const newImages: Record<string, string[]> = {};
    let isChanged = false;

    // Ensure all watched colors have an entry
    watchedColors.forEach(color => {
        newImages[color] = Array.isArray(currentImages[color]) && currentImages[color].length > 0 ? currentImages[color] : [""];
    });

    // Remove entries for colors that no longer exist
    Object.keys(currentImages).forEach(color => {
        if (!watchedColors.includes(color)) {
            delete currentImages[color];
            isChanged = true;
        }
    });
    
    // Compare keys and values to see if an update is needed
    const currentKeys = Object.keys(currentImages);
    const newKeys = Object.keys(newImages);

    if (currentKeys.length !== newKeys.length || !currentKeys.every(k => newKeys.includes(k))) {
      isChanged = true;
    } else {
      for(const key of newKeys) {
        if (JSON.stringify(newImages[key]) !== JSON.stringify(currentImages[key])) {
          isChanged = true;
          break;
        }
      }
    }

    if (isChanged) {
        form.setValue("images", newImages);
    }

  }, [watchedColors, form]);


  async function onSubmit(values: z.infer<typeof formSchema>) {
    const dataToSave = {
        ...values,
        id: isNew ? uuidv4() : product!.id,
    };

    const result = isNew ? await addProduct(dataToSave) : await updateProduct(product!.id, dataToSave);

    if (result.success) {
      toast({
        title: `Product ${isNew ? 'Added' : 'Updated'}`,
        description: `The product "${values.name}" has been saved.`,
      });
      router.push("/admin/products");
      router.refresh(); // to reflect changes
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Something went wrong. Please try again.",
      });
    }
  }

  function addImageToColor(color: string) {
    const images = form.getValues(`images.${color}`) || [];
    form.setValue(`images.${color}`, [...images, ""]);
  }

  function removeImageFromColor(color: string, index: number) {
    const images = form.getValues(`images.${color}`) || [];
    if (images.length > 1) {
        const newImages = [...images];
        newImages.splice(index, 1);
        form.setValue(`images.${color}`, newImages);
    }
  }

  const getImagesForColor = (color: string): string[] => {
    const images = form.getValues(`images.${color}`);
    return Array.isArray(images) ? images : [];
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Product Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Product Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Vedic Glitch Tee" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea placeholder="A fusion of ancient text and modern digital decay..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Product Images</CardTitle>
                    <CardDescription>Add image URLs for each product color. The first image will be the main display image.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {watchedColors.map((color, colorIndex) => (
                      <div key={colorIndex} className="space-y-4 rounded-md border p-4">
                          <h3 className="font-medium text-lg">{color} Images</h3>
                          {getImagesForColor(color).map((_, imgIndex) => (
                              <FormField
                                  key={`${color}-${imgIndex}`}
                                  control={form.control}
                                  name={`images.${color}.${imgIndex}`}
                                  render={({ field }) => (
                                      <FormItem>
                                          <FormLabel>Image URL {imgIndex + 1}</FormLabel>
                                          <div className="flex items-center gap-2">
                                              <FormControl>
                                                  <Input placeholder="https://..." {...field} />
                                              </FormControl>
                                              <Button type="button" variant="ghost" size="icon" onClick={() => removeImageFromColor(color, imgIndex)} disabled={getImagesForColor(color).length <= 1}>
                                                  <Trash2 className="h-4 w-4 text-destructive"/>
                                              </Button>
                                          </div>
                                          <FormMessage />
                                      </FormItem>
                                  )}
                              />
                          ))}
                          <Button type="button" variant="outline" size="sm" onClick={() => addImageToColor(color)}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Another Image
                          </Button>
                      </div>
                    ))}
                </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Organization</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Price (INR)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="1499" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="code"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Product Code</FormLabel>
                      <FormControl>
                        <Input placeholder="MV-TS-001" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                      <FormControl>
                        <Input placeholder="T-Shirts" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Variants</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <FormLabel>Colors</FormLabel>
                        {colorFields.map((field, index) => (
                            <FormField
                                control={form.control}
                                key={field.id}
                                name={`colors.${index}`}
                                render={({ field }) => (
                                    <FormItem className="flex items-center gap-2 mt-2">
                                        <FormControl>
                                            <Input {...field} placeholder="e.g., Black" />
                                        </FormControl>
                                        <Button type="button" variant="ghost" size="icon" onClick={() => removeColor(index)} disabled={colorFields.length <= 1}>
                                            <Trash2 className="h-4 w-4 text-destructive"/>
                                        </Button>
                                    </FormItem>
                                )}
                            />
                        ))}
                         <Button type="button" variant="outline" size="sm" className="mt-2" onClick={() => appendColor("")}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Color
                        </Button>
                    </div>

                     <Separator />

                     <div>
                        <FormLabel>Sizes</FormLabel>
                        {sizeFields.map((field, index) => (
                            <FormField
                                control={form.control}
                                key={field.id}
                                name={`sizes.${index}`}
                                render={({ field }) => (
                                    <FormItem className="flex items-center gap-2 mt-2">
                                        <FormControl>
                                            <Input {...field} placeholder="e.g., L" />
                                        </FormControl>
                                        <Button type="button" variant="ghost" size="icon" onClick={() => removeSize(index)} disabled={sizeFields.length <= 1}>
                                            <Trash2 className="h-4 w-4 text-destructive"/>
                                        </Button>
                                    </FormItem>
                                )}
                            />
                        ))}
                         <Button type="button" variant="outline" size="sm" className="mt-2" onClick={() => appendSize("")}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Size
                        </Button>
                    </div>
                </CardContent>
            </Card>
          </div>
        </div>
        <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
            <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? "Saving..." : "Save Product"}
            </Button>
        </div>
      </form>
    </Form>
  );
}
