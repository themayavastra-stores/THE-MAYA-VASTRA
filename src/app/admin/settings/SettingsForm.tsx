"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import type { SiteSettings } from "@/lib/types";

const formSchema = z.object({
  heroTitle: z.string().min(3, "Title is too short"),
  heroDescription: z.string().min(10, "Description is too short"),
  earlyAccessPassword: z.string().min(4, "Password must be at least 4 characters"),
  earlyAccessLaunchDate: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "Invalid date format",
  }),
});

export default function SettingsForm({ settings }: { settings: SiteSettings }) {
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      heroTitle: settings.hero.title,
      heroDescription: settings.hero.description,
      earlyAccessPassword: settings.earlyAccess.password,
      earlyAccessLaunchDate: settings.earlyAccess.launchDate.toISOString().split('T')[0],
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    // In a real app, this would be a server action that updates Firestore
    console.log("Updating settings:", values);
    toast({
      title: "Settings Updated",
      description: "Site settings have been saved successfully.",
    });
    router.refresh();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Hero Section</CardTitle>
            <CardDescription>
              Manage the content of the main hero section on the home page.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="heroTitle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Hero Title</FormLabel>
                  <FormControl>
                    <Input placeholder="DROP 1: CYBER-VEDA" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="heroDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Hero Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Ancient wisdom meets dystopian future..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Early Access Drop</CardTitle>
            <CardDescription>
              Configure the password and launch date for exclusive product drops.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="earlyAccessPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Access Password</FormLabel>
                  <FormControl>
                    <Input placeholder="MAYA" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="earlyAccessLaunchDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Launch Date</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>
        
        <div className="flex justify-end">
            <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? "Saving..." : "Save Settings"}
            </Button>
        </div>
      </form>
    </Form>
  );
}
