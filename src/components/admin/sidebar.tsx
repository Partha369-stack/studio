'use client';
import Link from 'next/link';
import {
  Home,
  Package,
  Settings,
  Users,
  Store,
  PanelLeft,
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
  SidebarTrigger,
  useSidebar,
} from '../ui/sidebar';
import { AdminHeader } from './admin-header';

const menuItems = [
  { href: '/admin', icon: Home, label: 'Dashboard' },
  { href: '#', icon: Store, label: 'Machines' },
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
              className="flex items-center gap-2 [&_span]:opacity-100 
              group-data-[collapsible=icon]:w-8 
              group-data-[collapsible=icon]:[justify-content:center] 
              group-data-[collapsible=icon]:[&_span]:opacity-0 
              group-data-[collapsible=icon]:[&_svg]:mr-0 
              transition-all duration-300 ease-in-out"
            >
              <Logo />
              <span className="font-headline text-lg font-bold uppercase tracking-wider text-primary">
                Black Box
              </span>
            </div>
            <SidebarTrigger className="hidden md:flex" />
          </SidebarHeader>
          <SidebarContent className="p-2">
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    href={item.href}
                    asChild
                    tooltip={{ children: item.label }}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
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
                >
                  <Link href={settingsItem.href}>
                    <settingsItem.icon />
                    <span>{settingsItem.label}</span>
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
