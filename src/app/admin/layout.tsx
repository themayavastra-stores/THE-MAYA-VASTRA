import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarProvider,
  SidebarFooter
} from "@/components/ui/sidebar"
import { Home, Package, Settings, UserCircle } from "lucide-react"
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { PlaceHolderImages } from "@/lib/placeholder-images";

// In a real app, you'd protect this route by checking user roles.
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const adminAvatar = PlaceHolderImages.find(img => img.id === 'admin-avatar');

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Avatar>
              <AvatarImage src={adminAvatar?.imageUrl} />
              <AvatarFallback>A</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-sidebar-foreground">Admin</p>
              <p className="text-xs text-sidebar-foreground/70">THE MAYA VASTRA</p>
            </div>
          </div>
        </SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Dashboard">
                <Link href="/admin"><Home /> <span>Dashboard</span></Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
             <SidebarMenuButton asChild tooltip="Products">
                <Link href="/admin/products"><Package /> <span>Products</span></Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
             <SidebarMenuButton asChild tooltip="Settings">
                <Link href="/admin/settings"><Settings /> <span>Settings</span></Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarFooter>
             <SidebarMenuButton asChild tooltip="Return to Site">
                <Link href="/"><UserCircle /><span>Return to Site</span></Link>
            </SidebarMenuButton>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 md:p-8">
            {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
