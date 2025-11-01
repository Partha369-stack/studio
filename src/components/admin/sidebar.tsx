'use client';
import Link from 'next/link';
import {
  Home,
  Package,
  Settings,
  Users,
  Store,
  PanelLeft,
  Wrench,
} from 'lucide-react';
import Logo from '../logo';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  useSidebar,
} from '../ui/sidebar';
import { AdminHeader } from './admin-header';

const menuItems = [
  { href: '/admin', icon: Home, label: 'Dashboard' },
  { href: '/admin/machines', icon: Store, label: 'Machines' },
  { href: '/admin/setup', icon: Wrench, label: 'Machine Setup' },
  { href: '#', icon: Package, label: 'Inventory' },
  { href: '#', icon: Users, label: 'Users' },
];

const settingsItem = { href: '#', icon: Settings, label: 'Settings' };

export function AdminSidebar({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <Sidebar collapsible="icon">
          <SidebarHeader>
            <div
              className="flex h-12 items-center justify-center gap-2 group-data-[collapsible=icon]:h-12 
              group-data-[state=expanded]:w-full group-data-[state=expanded]:justify-start 
              group-data-[state=expanded]:px-4"
            >
              <Logo />
            </div>
          </SidebarHeader>
          <SidebarContent className="p-2">
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    href={item.href}
                    asChild
                    tooltip={{ children: item.label }}
                    className="w-full"
                  >
                    <Link href={item.href} className="flex items-center gap-3">
                      <item.icon />
                      <span className="group-data-[state=collapsed]:hidden">
                        {item.label}
                      </span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="p-2">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  href={settingsItem.href}
                  asChild
                  tooltip={{ children: settingsItem.label }}
                   className="w-full"
                >
                  <Link href={settingsItem.href} className="flex items-center gap-3">
                    <settingsItem.icon />
                    <span className="group-data-[state=collapsed]:hidden">
                      {settingsItem.label}
                    </span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <div className="flex flex-1 flex-col">
          <AdminHeader />
          {children}
        </div>
      </div>
    </SidebarProvider>
  );
}
