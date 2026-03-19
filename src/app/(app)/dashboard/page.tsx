import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import {
  RiFlashlightLine,
  RiBarChartLine,
  RiTimeLine,
  RiArrowRightLine,
} from "@remixicon/react"

export default async function DashboardPage() {
  const session = await auth()
  if (!session?.user) redirect("/")

  const firstName = session.user.name?.split(" ")[0] ?? "there"

  return (
    <>
      <h1 className="text-xl font-bold mb-6">Welcome back, {firstName}!</h1>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: "Stat One", value: "—", icon: RiFlashlightLine, color: "text-blue-600 bg-blue-50" },
          { label: "Stat Two", value: "—", icon: RiBarChartLine,   color: "text-emerald-600 bg-emerald-50" },
          { label: "Stat Three", value: "—", icon: RiTimeLine,     color: "text-amber-600 bg-amber-50" },
        ].map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label} className="flex items-center gap-4 p-5">
              <div className={`w-10 h-10 shrink-0 flex items-center justify-center ${stat.color}`}>
                <Icon size={20} />
              </div>
              <div>
                <div className="text-2xl font-bold leading-none">{stat.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent activity */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-1">
              {["Replace this with real data", "Add your Prisma query above", "Render items here"].map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between p-3 bg-muted/50 hover:bg-muted transition-colors"
                >
                  <span className="text-sm text-muted-foreground">{item}</span>
                  <RiArrowRightLine size={14} className="text-muted-foreground/50 shrink-0" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick actions */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-1">
              {["Action one", "Action two", "Action three"].map((action) => (
                <button
                  key={action}
                  className="w-full flex items-center justify-between p-3 bg-muted/50 hover:bg-muted transition-colors text-left"
                >
                  <span className="text-sm">{action}</span>
                  <RiArrowRightLine size={14} className="text-muted-foreground/50 shrink-0" />
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
