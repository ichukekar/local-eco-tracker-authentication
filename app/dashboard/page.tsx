"use client"

import { useAuth } from "@/lib/auth-context"
import { useEcoIssues, CATEGORY_LABELS, STATUS_LABELS, type IssueStatus } from "@/lib/eco-issues-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  FileWarning,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Wind,
  Droplets,
  Trash2,
  TreeDeciduous,
  Volume2,
  HelpCircle,
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const categoryIcons = {
  "air-pollution": Wind,
  "water-pollution": Droplets,
  "waste-dumping": Trash2,
  "deforestation": TreeDeciduous,
  "noise-pollution": Volume2,
  "other": HelpCircle,
}

const statusColors: Record<IssueStatus, string> = {
  pending: "bg-yellow-500/20 text-yellow-500 border-yellow-500/30",
  "in-progress": "bg-blue-500/20 text-blue-500 border-blue-500/30",
  resolved: "bg-green-500/20 text-green-500 border-green-500/30",
}

export default function DashboardPage() {
  const { user } = useAuth()
  const { issues, getIssuesByUser } = useEcoIssues()

  const isAdmin = user?.role === "admin"
  const userIssues = user ? getIssuesByUser(user.id) : []
  const displayIssues = isAdmin ? issues : userIssues

  // Calculate statistics
  const stats = {
    total: displayIssues.length,
    pending: displayIssues.filter((i) => i.status === "pending").length,
    inProgress: displayIssues.filter((i) => i.status === "in-progress").length,
    resolved: displayIssues.filter((i) => i.status === "resolved").length,
  }

  const recentIssues = displayIssues.slice(0, 5)

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Welcome back, {user?.fullName?.split(" ")[0]}!
          </h1>
          <p className="text-muted-foreground">
            {isAdmin
              ? "Manage and monitor all environmental reports"
              : "Track and report environmental issues in your community"}
          </p>
        </div>
        {!isAdmin && (
          <Link href="/dashboard/report">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <FileWarning className="w-4 h-4 mr-2" />
              Report New Issue
            </Button>
          </Link>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Reports
            </CardTitle>
            <FileWarning className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{stats.total}</div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Pending
            </CardTitle>
            <AlertTriangle className="w-4 h-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-500">{stats.pending}</div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              In Progress
            </CardTitle>
            <Clock className="w-4 h-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-500">{stats.inProgress}</div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Resolved
            </CardTitle>
            <CheckCircle2 className="w-4 h-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">{stats.resolved}</div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Reports */}
      <Card className="bg-card border-border">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-foreground">Recent Reports</CardTitle>
          <Link
            href={isAdmin ? "/dashboard/all-reports" : "/dashboard/my-reports"}
            className="text-sm text-primary hover:underline"
          >
            View all
          </Link>
        </CardHeader>
        <CardContent>
          {recentIssues.length === 0 ? (
            <div className="text-center py-8">
              <FileWarning className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No reports yet</p>
              {!isAdmin && (
                <Link href="/dashboard/report">
                  <Button variant="outline" className="mt-4">
                    Create your first report
                  </Button>
                </Link>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {recentIssues.map((issue) => {
                const CategoryIcon = categoryIcons[issue.category]
                return (
                  <div
                    key={issue.id}
                    className="flex items-start gap-4 p-4 rounded-lg bg-secondary/50 border border-border"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <CategoryIcon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-medium text-foreground truncate">
                          {issue.title}
                        </h3>
                        <Badge
                          variant="outline"
                          className={statusColors[issue.status]}
                        >
                          {STATUS_LABELS[issue.status]}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {CATEGORY_LABELS[issue.category]} - {issue.location}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {new Date(issue.createdAt).toLocaleDateString()}
                        {isAdmin && ` - Reported by ${issue.reporterName}`}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
