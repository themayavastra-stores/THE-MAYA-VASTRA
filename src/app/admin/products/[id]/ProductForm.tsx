"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

const formSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  description: z.string().min(10, "Description is too short"),
  price: z.coerce.number().positive("Price must be positive"),
  category: z.string().min(2, "Category is required"),
  colors: z.array(z.string().min(1, "Color name cannot be empty")).min(1, "At least one color is required"),
  sizes: z.array(z.string().min(1, "Size cannot be empty")).min(1, "At least one size is required"),
});

export default function ProductForm({ product }: { product: Product | null }) {
  const router = useRouter();
  const { toast } = useToast();
  const isNew = product === null;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: product?.name ?? "",
      description: product?.description ?? "",
      price: product?.price ?? 0,
      category: product?.category ?? "",
      colors: product?.colors ?? [""],
      sizes: product?.sizes ?? [""],
    },
  });

  const { fields: colorFields, append: appendColor, remove: removeColor } = useFieldArray({
    control: form.control,
    name: "colors"
  });

  const { fields: sizeFields, append: appendSize, remove: removeSize } = useFieldArray({
    control: form.control,
    name: "sizes"
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const result = isNew ? await addProduct(values) : await updateProduct(product.id, values);

    if (result.success) {
      toast({
        title: `Product ${isNew ? 'Added' : 'Updated'}`,
        description: `The product "${values.name}" has been saved.`,
      });
      router.push("/admin/products");
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Something went wrong. Please try again.",
      });
    }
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
                    <CardTitle>Images</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Image upload will be available here. For each color, you can add multiple images.</p>
                    {/* Image upload fields would go here */}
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
