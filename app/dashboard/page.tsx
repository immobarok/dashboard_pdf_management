import { ProcessingChart } from "@/components/processing-chart"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ArrowUpRight,
  TrendingUp,
  Users,
  FileText,
  Upload,
  History,
} from "lucide-react"
import Link from "next/link"

const stats = [
  {
    title: "Total Documents",
    value: "1,284",
    change: "+12.5%",
    icon: FileText,
  },
  { title: "Active Users", value: "24", change: "+2", icon: Users },
  { title: "Processed Today", value: "48", change: "+18.3%", icon: TrendingUp },
  { title: "Storage Used", value: "68%", change: "+4.1%", icon: Upload },
]

const quickActions = [
  {
    title: "Upload PDF",
    description: "Process new documents",
    href: "/dashboard/upload",
    icon: Upload,
  },
  {
    title: "View History",
    description: "Access past uploads",
    href: "/dashboard/history",
    icon: History,
  },
  {
    title: "Manage Users",
    description: "Team & permissions",
    href: "/dashboard/users",
    icon: Users,
  },
]

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Dashboard
        </h1>
        <p className="mt-1 text-neutral-400">
          Overview of your system performance
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card
            key={stat.title}
            className="group relative overflow-hidden border-white/5 bg-gradient-to-br from-neutral-900 to-black transition-all hover:border-white/10"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-medium tracking-wider text-neutral-500 uppercase">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-neutral-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="mt-1 flex items-center text-xs text-emerald-400">
                <ArrowUpRight className="mr-1 h-3 w-3" />
                {stat.change}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        {quickActions.map((action) => (
          <Link key={action.title} href={action.href}>
            <Card className="group h-full cursor-pointer border-white/5 bg-gradient-to-br from-neutral-900 to-black transition-all hover:border-white/10 hover:shadow-[0_0_20px_-5px_rgba(255,255,255,0.05)]">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10 transition-colors group-hover:bg-white/10">
                  <action.icon className="h-5 w-5 text-neutral-300" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">{action.title}</h3>
                  <p className="text-sm text-neutral-500">
                    {action.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Spline Area Chart */}
      <ProcessingChart />
    </div>
  )
}
