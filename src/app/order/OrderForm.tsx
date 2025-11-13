"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useApp } from "@/providers/AppProvider";
import { placeOrder } from "@/actions";
import { useToast } from "@/hooks/use-toast";
import type { Product, OrderDetails } from "@/lib/types";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";

const orderSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  address: z.string().min(1, "Address is required"),
  apartment: z.string().optional(),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  pinCode: z.string().length(6, "PIN code must be 6 digits"),
  phone: z.string().min(10, "A valid 10-digit phone number is required"),
});

type OrderFormProps = {
  product: Product;
  selectedColor: string;
  selectedSize: string;
};

export default function OrderForm({ product, selectedColor, selectedSize }: OrderFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const { user, updateUserOrderDetails } = useApp();

  const form = useForm<z.infer<typeof orderSchema>>({
    resolver: zodResolver(orderSchema),
    defaultValues: user?.lastOrderDetails ?? {
      firstName: "",
      lastName: "",
      address: "",
      apartment: "",
      city: "",
      state: "",
      pinCode: "",
      phone: "",
    },
  });

  async function onSubmit(values: z.infer<typeof orderSchema>) {
    // In a real scenario, we might use a server action to save the order
    // and then get a redirect URL, but for WhatsApp, we can do it client-side.
    
    // Save details for next time
    if (user) {
        updateUserOrderDetails(values);
    }
    
    const message = `
New Order from THE MAYA VASTRA Website!
-----------------------------------
Product: ${product.name} (${product.code})
Color: ${selectedColor}
Size: ${selectedSize}
Price: ${formatPrice(product.price)}
-----------------------------------
Customer Details:
Name: ${values.firstName} ${values.lastName}
Phone: ${values.phone}
Address: ${values.address}, ${values.apartment ? values.apartment + ", " : ""}${values.city}, ${values.state} - ${values.pinCode}
-----------------------------------
Please send the payment QR code to this customer.
    `.trim();

    const whatsappUrl = `https://wa.me/917497810643?text=${encodeURIComponent(message)}`;

    toast({
        title: "Redirecting to WhatsApp",
        description: "Confirm your order details with us on WhatsApp to receive the payment QR.",
        duration: 8000,
    });

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');

    // Redirect user back to home page after a delay
    setTimeout(() => {
        router.push('/');
    }, 2000);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Shipping Details</CardTitle>
        <CardDescription>Enter your address to complete the order.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField name="firstName" control={form.control} render={({ field }) => (
                  <FormItem><FormLabel>First Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField name="lastName" control={form.control} render={({ field }) => (
                  <FormItem><FormLabel>Last Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
            </div>
            <FormField name="address" control={form.control} render={({ field }) => (
                <FormItem><FormLabel>Address</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField name="apartment" control={form.control} render={({ field }) => (
                <FormItem><FormLabel>Apartment, suite, etc. (optional)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormField name="city" control={form.control} render={({ field }) => (
                    <FormItem><FormLabel>City</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField name="state" control={form.control} render={({ field }) => (
                    <FormItem><FormLabel>State</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField name="pinCode" control={form.control} render={({ field }) => (
                    <FormItem><FormLabel>PIN Code</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
            </div>
            <FormField name="phone" control={form.control} render={({ field }) => (
                <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input {...field} type="tel" /></FormControl><FormMessage /></FormItem>
            )} />
            <Button type="submit" disabled={form.formState.isSubmitting} className="w-full font-bold" size="lg">
              {form.formState.isSubmitting ? "Processing..." : "Confirm Order on WhatsApp"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
