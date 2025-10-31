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
import { VendingMachine, Package, Receipt, Users, DollarSign } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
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
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Machines</CardTitle>
            <VendingMachine className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">52</div>
            <p className="text-xs text-muted-foreground">
              +2 since last month
            </p>
          </CardContent>
        </Card>
        <Card>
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
        <Card>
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
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>
            A list of recent orders from all machines.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Machine ID</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">#3210</TableCell>
                <TableCell>BB-007</TableCell>
                <TableCell>Classic Chips</TableCell>
                <TableCell>
                  <Badge variant="outline">Fulfilled</Badge>
                </TableCell>
                <TableCell className="text-right">2 minutes ago</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">#3209</TableCell>
                <TableCell>BB-002</TableCell>
                <TableCell>Energy Drink</TableCell>
                <TableCell>
                  <Badge variant="outline">Fulfilled</Badge>
                </TableCell>
                <TableCell className="text-right">5 minutes ago</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">#3208</TableCell>
                <TableCell>BB-015</TableCell>
                <TableCell>Chocolate Bar</TableCell>
                <TableCell>
                  <Badge variant="destructive">Failed</Badge>
                </TableCell>
                <TableCell className="text-right">10 minutes ago</TableCell>
              </TableRow>
               <TableRow>
                <TableCell className="font-medium">#3207</TableCell>
                <TableCell>BB-007</TableCell>
                <TableCell>Soda Can</TableCell>
                <TableCell>
                  <Badge variant="outline">Fulfilled</Badge>
                </TableCell>
                <TableCell className="text-right">12 minutes ago</TableCell>
              </TableRow>
                 <TableRow>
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
    </>
  );
}
