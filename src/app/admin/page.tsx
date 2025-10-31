import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Store, Package, Receipt, Users, DollarSign } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card className="border-gray-800 rounded-xl shadow-md hover:shadow-gray-700/50 transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹45,231.89</div>
            <p className="text-xs text-muted-foreground">
              +20.1% from last month
            </p>
          </CardContent>
        </Card>
        <Card className="border-gray-800 rounded-xl shadow-md hover:shadow-gray-700/50 transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Machines</CardTitle>
            <Store className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">52</div>
            <p className="text-xs text-muted-foreground">
              +2 since last month
            </p>
          </CardContent>
        </Card>
        <Card className="border-gray-800 rounded-xl shadow-md hover:shadow-gray-700/50 transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <Receipt className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+12,234</div>
            <p className="text-xs text-muted-foreground">
              +19% from last month
            </p>
          </CardContent>
        </Card>
        <Card className="border-gray-800 rounded-xl shadow-md hover:shadow-gray-700/50 transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+573</div>
            <p className="text-xs text-muted-foreground">
              +201 since last hour
            </p>
          </CardContent>
        </Card>
      </div>
      <Card className="border-gray-800 rounded-xl shadow-md">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>
            A list of recent orders from all machines.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-gray-800">
                <TableHead>Order ID</TableHead>
                <TableHead>Machine ID</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow className="border-gray-800">
                <TableCell className="font-medium">#3210</TableCell>
                <TableCell>BB-007</TableCell>
                <TableCell>Classic Chips</TableCell>
                <TableCell>
                  <Badge variant="outline">Fulfilled</Badge>
                </TableCell>
                <TableCell className="text-right">2 minutes ago</TableCell>
              </TableRow>
              <TableRow className="border-gray-800">
                <TableCell className="font-medium">#3209</TableCell>
                <TableCell>BB-002</TableCell>
                <TableCell>Energy Drink</TableCell>
                <TableCell>
                  <Badge variant="outline">Fulfilled</Badge>
                </TableCell>
                <TableCell className="text-right">5 minutes ago</TableCell>
              </TableRow>
              <TableRow className="border-gray-800">
                <TableCell className="font-medium">#3208</TableCell>
                <TableCell>BB-015</TableCell>
                <TableCell>Chocolate Bar</TableCell>
                <TableCell>
                  <Badge variant="destructive">Failed</Badge>
                </TableCell>
                <TableCell className="text-right">10 minutes ago</TableCell>
              </TableRow>
              <TableRow className="border-gray-800">
                <TableCell className="font-medium">#3207</TableCell>
                <TableCell>BB-007</TableCell>
                <TableCell>Soda Can</TableCell>
                <TableCell>
                  <Badge variant="outline">Fulfilled</Badge>
                </TableCell>
                <TableCell className="text-right">12 minutes ago</TableCell>
              </TableRow>
              <TableRow className="border-gray-800">
                <TableCell className="font-medium">#3206</TableCell>
                <TableCell>BB-003</TableCell>
                <TableCell>Cookies Pack</TableCell>
                <TableCell>
                  <Badge variant="outline">Fulfilled</Badge>
                </TableCell>
                <TableCell className="text-right">30 minutes ago</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
