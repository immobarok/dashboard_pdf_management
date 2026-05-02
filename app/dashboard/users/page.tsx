"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Search,
  Plus,
  MoreHorizontal,
  Mail,
  Shield,
  UserX,
  UserCheck,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface User {
  id: string
  name: string
  email: string
  role: "Admin" | "Editor" | "Viewer"
  status: "active" | "inactive"
  lastActive: string
  initials: string
  gradient: string
}

const mockUsers: User[] = [
  {
    id: "1",
    name: "Sarah Chen",
    email: "sarah@company.com",
    role: "Admin",
    status: "active",
    lastActive: "2m ago",
    initials: "SC",
    gradient: "from-neutral-600 to-neutral-800",
  },
  {
    id: "2",
    name: "Marcus Johnson",
    email: "marcus@company.com",
    role: "Editor",
    status: "active",
    lastActive: "15m ago",
    initials: "MJ",
    gradient: "from-neutral-500 to-neutral-700",
  },
  {
    id: "3",
    name: "Emily Davis",
    email: "emily@company.com",
    role: "Viewer",
    status: "active",
    lastActive: "1h ago",
    initials: "ED",
    gradient: "from-neutral-700 to-neutral-900",
  },
  {
    id: "4",
    name: "James Wilson",
    email: "james@company.com",
    role: "Editor",
    status: "inactive",
    lastActive: "3d ago",
    initials: "JW",
    gradient: "from-neutral-600 to-black",
  },
  {
    id: "5",
    name: "Anna Kim",
    email: "anna@company.com",
    role: "Viewer",
    status: "active",
    lastActive: "5h ago",
    initials: "AK",
    gradient: "from-neutral-500 to-neutral-800",
  },
]

const roleConfig = {
  Admin: "bg-white/10 text-white border-white/10",
  Editor: "bg-neutral-800 text-neutral-300 border-white/5",
  Viewer: "bg-neutral-900 text-neutral-500 border-white/5",
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>(mockUsers)
  const [search, setSearch] = useState("")

  const toggleStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === "active" ? "inactive" : "active" }
          : u
      )
    )
  }

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="mx-auto w-full space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">
            User Management
          </h1>
          <p className="mt-1 text-neutral-400">
            Manage team members and their access levels
          </p>
        </div>
        <div className="flex gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-neutral-500" />
            <Input
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border-white/10 bg-white/5 pl-10 text-white placeholder:text-neutral-600 focus:border-white/20"
            />
          </div>
          <Button className="bg-white text-black hover:bg-neutral-200">
            <Plus className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Add User</span>
          </Button>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="grid gap-3 lg:hidden">
        {filtered.map((user) => (
          <Card
            key={user.id}
            className="border-white/5 bg-gradient-to-r from-neutral-900 to-black"
          >
            <CardContent className="flex items-center gap-4 p-4">
              <Avatar
                className={`h-10 w-10 bg-gradient-to-br ${user.gradient}`}
              >
                <AvatarFallback className="text-xs font-medium text-white">
                  {user.initials}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-white">{user.name}</p>
                  <Badge
                    variant="outline"
                    className={
                      user.status === "active"
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                        : "border-neutral-700 bg-transparent text-neutral-500"
                    }
                  >
                    {user.status}
                  </Badge>
                </div>
                <p className="text-xs text-neutral-500">{user.email}</p>
                <div className="mt-2 flex items-center gap-2">
                  <Badge variant="outline" className={roleConfig[user.role]}>
                    {user.role}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Desktop Table */}
      <Card className="hidden border-white/5 bg-gradient-to-b from-neutral-900 to-black lg:block">
        <CardHeader className="border-b border-white/5">
          <CardTitle className="text-sm font-medium text-neutral-300">
            Team Members
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5 text-left">
                <th className="px-6 py-4 text-xs font-medium tracking-wider text-neutral-500 uppercase">
                  User
                </th>
                <th className="px-6 py-4 text-xs font-medium tracking-wider text-neutral-500 uppercase">
                  Role
                </th>
                <th className="px-6 py-4 text-xs font-medium tracking-wider text-neutral-500 uppercase">
                  Status
                </th>
                <th className="px-6 py-4 text-xs font-medium tracking-wider text-neutral-500 uppercase">
                  Last Active
                </th>
                <th className="px-6 py-4 text-right text-xs font-medium tracking-wider text-neutral-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((user) => (
                <tr
                  key={user.id}
                  className="transition-colors hover:bg-white/[0.02]"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar
                        className={`h-9 w-9 bg-gradient-to-br ${user.gradient}`}
                      >
                        <AvatarFallback className="text-xs font-medium text-white">
                          {user.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium text-white">
                          {user.name}
                        </p>
                        <p className="text-xs text-neutral-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="outline" className={roleConfig[user.role]}>
                      {user.role}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <Badge
                      variant="outline"
                      className={
                        user.status === "active"
                          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                          : "border-neutral-700 bg-transparent text-neutral-500"
                      }
                    >
                      {user.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-sm text-neutral-400">
                    {user.lastActive}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 text-neutral-400 hover:text-white"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="w-48 border-white/10 bg-neutral-900 text-white"
                      >
                        <DropdownMenuItem className="focus:bg-white/10 focus:text-white">
                          <Mail className="mr-2 h-4 w-4" />
                          Send Email
                        </DropdownMenuItem>
                        <DropdownMenuItem className="focus:bg-white/10 focus:text-white">
                          <Shield className="mr-2 h-4 w-4" />
                          Edit Permissions
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => toggleStatus(user.id)}
                          className="focus:bg-white/10 focus:text-white"
                        >
                          {user.status === "active" ? (
                            <>
                              <UserX className="mr-2 h-4 w-4" />
                              Deactivate
                            </>
                          ) : (
                            <>
                              <UserCheck className="mr-2 h-4 w-4" />
                              Activate
                            </>
                          )}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
