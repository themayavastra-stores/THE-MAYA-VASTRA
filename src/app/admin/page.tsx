import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Package, Settings, DollarSign, Users } from "lucide-react";
import Link from "next/link";
import { mockProducts } from "@/lib/mock-data";

export default function AdminDashboard() {

  const totalProducts = mockProducts.length;
  // These would be calculated from real data
  const totalSales = 4498; 
  const totalCustomers = 25;

  return (
    <div>
      <h1 className="text-3xl font-headline text-primary mb-6">Admin Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{totalSales.toLocaleString('en-IN')}</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProducts}</div>
            <p className="text-xs text-muted-foreground">{mockProducts.filter(p => p.isEarlyAccess).length} in early access</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{totalCustomers}</div>
            <p className="text-xs text-muted-foreground">+5 from last month</p>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="text-2xl font-headline text-primary mb-4">Quick Actions</h2>
        <div className="flex gap-4">
            <Button asChild>
                <Link href="/admin/products?action=add">Add New Product</Link>
            </Button>
            <Button asChild variant="secondary">
                <Link href="/admin/settings">Manage Site Settings</Link>
            </Button>
        </div>
      </div>
    </div>
  );
}
