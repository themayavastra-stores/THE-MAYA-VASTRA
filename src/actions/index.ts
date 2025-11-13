
"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import type { Product, OrderDetails } from "@/lib/types";
import { addDocumentNonBlocking, deleteDocumentNonBlocking, setDocumentNonBlocking, updateDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { collection, doc } from "firebase/firestore";
import { getSdks } from "@/firebase";
import { initializeApp } from "firebase/app";
import { firebaseConfig } from "@/firebase/config";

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
  product: Product,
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
  // In a real app, you would:
  // 1. Save the order to your Firestore 'orders' collection.
  // 2. Associate the order with the user.
  // 3. Update the user's profile with their latest address info.
  // await db.collection('users').doc(userId).update({ lastOrderDetails: orderDetails });

  // For now, we simulate success.
  revalidatePath("/admin/orders"); // If there was an admin orders page
  return { success: true, orderId: `MV-${Date.now()}` };
}

const productSchema = z.object({
    id: z.string(),
    name: z.string().min(3),
    description: z.string().min(10),
    price: z.coerce.number().positive(),
    category: z.string().min(2),
    colors: z.array(z.string()).min(1),
    sizes: z.array(z.string()).min(1),
    images: z.record(z.array(z.string().url()).min(1)),
    code: z.string().min(1),
    isEarlyAccess: z.boolean().optional(),
    launchDate: z.string().optional(),
});


export async function addProduct(productData: unknown) {
    const validatedFields = productSchema.safeParse(productData);

    if (!validatedFields.success) {
        console.error("Validation errors:", validatedFields.error.flatten().fieldErrors);
        return { errors: validatedFields.error.flatten().fieldErrors };
    }
    
    const { firestore } = getSdks(initializeApp(firebaseConfig));
    const { id, ...data } = validatedFields.data;
    const productDoc = doc(firestore, 'products', id);

    // For a new product, we use setDoc which creates the document.
    // The `id` is used to create the reference, and the rest of the `data` is saved.
    await setDocumentNonBlocking(productDoc, data, { merge: false });

    revalidatePath("/admin/products");
    revalidatePath("/");
    return { success: true };
}

export async function updateProduct(productId: string, productData: unknown) {
    const validatedFields = productSchema.safeParse(productData);

    if (!validatedFields.success) {
        console.error("Validation errors:", validatedFields.error.flatten().fieldErrors);
        return { errors: validatedFields.error.flatten().fieldErrors };
    }
    
    const { firestore } = getSdks(initializeApp(firebaseConfig));
    const productDoc = doc(firestore, 'products', productId);
    
    // The 'id' should not be part of the data being updated in the document itself
    const { id, ...dataToUpdate } = validatedFields.data;

    await updateDocumentNonBlocking(productDoc, dataToUpdate);
    
    revalidatePath("/admin/products");
    revalidatePath(`/product/${productId}`);
    revalidatePath("/");
    return { success: true };
}

export async function deleteProduct(productId: string) {
    const { firestore } = getSdks(initializeApp(firebaseConfig));
    const productDoc = doc(firestore, 'products', productId);
    
    await deleteDocumentNonBlocking(productDoc);
    
    revalidatePath("/admin/products");
    revalidatePath("/");
    return { success: true };
}
