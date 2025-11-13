import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Link from "next/link";
import { Instagram } from "lucide-react";

const faqItems = [
  {
    title: "Return & Exchange Policy",
    content: "Returns are not available and exchanges are not acceptable at this time. We are working to provide these services in the future. We appreciate your understanding."
  },
  {
    title: "How to Cancel an Order",
    content: "You can cancel your order within 2 hours of placing it. To do so, please follow these steps: 1. Go to our WhatsApp. 2. Send the message 'Cancel Order' along with your order ID. 3. Your order will be automatically canceled and a confirmation will be sent."
  },
  {
    title: "Shipping Information",
    content: "Your order will be delivered in a minimum of 5-6 business days. We strive to deliver as fast as possible. If your delivery takes more than 15 days, you will receive a 30% discount on your next purchase."
  },
  {
    title: "How to Pay",
    content: "After you confirm your order, we will send a QR code to your WhatsApp number within 1-2 hours. Complete the payment using the QR code. Once payment is confirmed, your order is successful. If you cancel an order, any refund will be automatically processed."
  }
];

export default function Footer() {
  return (
    <footer className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <h3 className="font-display text-2xl text-primary mb-4">THE MAYA VASTRA</h3>
            <p className="text-muted-foreground mb-4">Embrace the paradox. Ancient roots, cybernetic future.</p>
            <Link href="https://instagram.com/themayavastra" target="_blank" rel="noopener noreferrer" className="inline-block">
                <Instagram className="h-6 w-6 text-primary hover:text-primary/80 transition-colors" />
            </Link>
          </div>
          <div className="md:col-span-2">
            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((item, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger className="font-headline text-lg hover:text-primary">
                    {item.title}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {item.content}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} THE MAYA VASTRA. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
