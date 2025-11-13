import SettingsForm from "./SettingsForm";
import { mockSiteSettings } from "@/lib/mock-data";

export default function AdminSettingsPage() {
  // In a real app, you would fetch this from a 'settings' collection in Firestore
  const settings = mockSiteSettings;

  return (
    <div>
      <h1 className="text-3xl font-headline text-primary mb-6">Site Settings</h1>
      <SettingsForm settings={settings} />
    </div>
  );
}
