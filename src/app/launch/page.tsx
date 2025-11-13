import EarlyAccessClient from "./EarlyAccessClient";
import { mockProducts, mockSiteSettings } from "@/lib/mock-data";

export default function LaunchPage() {
  const earlyAccessProducts = mockProducts.filter(p => p.isEarlyAccess);
  const { earlyAccess } = mockSiteSettings;

  return <EarlyAccessClient products={earlyAccessProducts} settings={earlyAccess} />;
}
