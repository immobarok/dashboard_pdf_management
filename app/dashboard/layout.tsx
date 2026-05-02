"use client"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { useAuth } from "@/components/providers/auth-provider"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  SidebarRail,
} from "@/components/ui/sidebar"
import {
  LayoutDashboard,
  Users,
  LogOut,
  Command,
  Upload,
  History,
  UserCircle,
  Menu,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/upload", label: "Upload & Process", icon: Upload },
  { href: "/dashboard/history", label: "History", icon: History },
  { href: "/dashboard/users", label: "User Management", icon: Users },
  { href: "/dashboard/profile", label: "Profile", icon: UserCircle },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { isAuthenticated, logout } = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    if (!isAuthenticated) router.push("/")
  }, [isAuthenticated, router])

  if (!isAuthenticated) return null

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-neutral-950">
        {/* Mobile Overlay */}
        {mobileOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
        )}

        {/* Sidebar */}
        <Sidebar
          className={cn(
            "border-r border-white/5 bg-black lg:translate-x-0",
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <SidebarHeader className="border-b border-white/5 px-6 py-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-white to-neutral-400 text-black">
                  <Command className="h-4 w-4" />
                </div>
                <span className="text-lg font-bold tracking-tight text-white">
                  Nexus
                </span>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                className="text-neutral-400 hover:text-white lg:hidden"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </SidebarHeader>

          <SidebarContent className="px-3 py-4">
            <SidebarMenu>
              {navItems.map((item) => {
                const isActive = pathname === item.href
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      className={cn(
                        "transition-all duration-200",
                        isActive
                          ? "bg-white/10 text-white shadow-[0_0_10px_-2px_rgba(255,255,255,0.1)]"
                          : "text-neutral-400 hover:bg-white/5 hover:text-white"
                      )}
                    >
                      <a href={item.href} onClick={() => setMobileOpen(false)}>
                        <item.icon className="h-4 w-4" />
                        <span>{item.label}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarContent>

          <SidebarFooter className="border-t border-white/5 p-3">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  onClick={() => {
                    logout()
                    setMobileOpen(false)
                  }}
                  className="text-neutral-400 transition-colors hover:bg-red-500/10 hover:text-red-400"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Log out</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>

        {/* Main Content */}
        <main className="relative flex-1 overflow-y-auto">
          {/* Top bar */}
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-white/5 bg-neutral-950/80 px-4 backdrop-blur-xl md:px-6">
            <button
              onClick={() => setMobileOpen(true)}
              className="text-neutral-400 hover:text-white lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <SidebarTrigger className="hidden text-neutral-400 hover:text-white lg:flex" />

            <div className="ml-auto flex items-center gap-3">
              <div className="hidden text-right md:block">
                <p className="text-sm font-medium text-white">Admin User</p>
                <p className="text-xs text-neutral-500">admin@demo.com</p>
              </div>
              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-neutral-600 to-neutral-900 ring-2 ring-white/10" />
            </div>
          </header>

          <div className="p-4 md:p-8">{children}</div>
        </main>
      </div>
    </SidebarProvider>
  )
}
