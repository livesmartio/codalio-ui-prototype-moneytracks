import { useMemo, useState } from "react";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "./ui/breadcrumb";
import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";
import { Sidebar, SidebarContent, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarRail, SidebarTrigger } from "./ui/sidebar";

import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { BarChart3, FileText, Home, Landmark, LayoutDashboard, Receipt, Search, Settings, TrendingUp, Wallet } from "lucide-react";
const navigationItems = [
  { href: "/", label: "Overview", icon: Home },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/income", label: "Income", icon: TrendingUp },
  { href: "/expenses", label: "Expenses", icon: Receipt },
  { href: "/invoices", label: "Invoices", icon: FileText },
  { href: "/reports", label: "Reports", icon: BarChart3 },
  { href: "/bank-accounts", label: "Bank Accounts", icon: Landmark },
  { href: "/settings", label: "Settings", icon: Settings },
]

export default function Layout() {
  const [searchQuery, setSearchQuery] = useState("")
  const location = useLocation()

  const currentPageLabel = useMemo(() => {
    const match = navigationItems.find((item) => item.href === location.pathname)
    if (match) return match.label

    if (location.pathname.startsWith("/reports/")) {
      if (location.pathname.endsWith("profit-loss")) return "Profit & Loss"
      if (location.pathname.endsWith("balance-sheet")) return "Balance Sheet"
      if (location.pathname.endsWith("cash-flow")) return "Cash Flow"
    }

    return "Overview"
  }, [location.pathname])

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" variant="inset" className="border-r border-sidebar-border bg-sidebar">
        <SidebarHeader>
          <Link
            to="/"
            className="flex items-center gap-2 px-2 py-1 text-lg font-bold tracking-tight text-sidebar-foreground group-data-[collapsible=icon]:justify-center"
          >
            <Wallet className="h-5 w-5 shrink-0" />
            <span className="group-data-[collapsible=icon]:hidden">MoneyTracks</span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navigationItems.map((item) => (
              <SidebarMenuItem key={item.href} className="group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center">
                <SidebarMenuButton
                  asChild
                  tooltip={item.label}
                  isActive={location.pathname === item.href}
                  className="group-data-[collapsible=icon]:justify-center"
                >
                  <NavLink to={item.href}>
                    <item.icon className="h-4 w-4 shrink-0" />
                    <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarRail />
      </Sidebar>

      <SidebarInset className="w-full min-w-0 bg-muted/30">
        <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur">
          <div className="flex h-14 items-center gap-3 px-4">
            <SidebarTrigger />
            <Separator orientation="vertical" className="h-6" />
            <div className="hidden md:block">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link to="/">Home</Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>{currentPageLabel}</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>
            <div className="relative ml-auto hidden w-full max-w-sm md:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search transactions, invoices, reports..."
                className="pl-9"
              />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-9 rounded-full p-0">
                  <Avatar className="h-9 w-9">
                    <AvatarFallback>MT</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-popover text-popover-foreground">
                <DropdownMenuItem>Workspace</DropdownMenuItem>
                <DropdownMenuItem>Account</DropdownMenuItem>
                <DropdownMenuItem>Sign out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <div className="flex w-full min-w-0 flex-1 flex-col p-4">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}