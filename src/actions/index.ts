
"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import type { OrderDetails } from "@/lib/types";

// Note: Product-related server actions (addProduct, updateProduct, deleteProduct) are no longer used.
// The logic has been moved to the client-side ProductForm.tsx to correctly handle Firebase authentication.

const orderSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  address: z.string().min(1, "Address is required"),
  apartment: z.string().optional(),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  pinCode: z.string().min(6, "Valid PIN code is required"),
  phone: z.string().min(10, "Valid phone number is required"),
});

export async function placeOrder(
  orderDetails: OrderDetails,
  product: any,
  color: string,
  size: string
) {
  const validatedFields = orderSchema.safeParse(orderDetails);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  console.log("Placing order:", { orderDetails, product, color, size });
  
  revalidatePath("/admin/orders"); 
  return { success: true, orderId: `MV-${Date.now()}` };
}
