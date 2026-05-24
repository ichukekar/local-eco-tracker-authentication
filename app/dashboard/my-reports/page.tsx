"use client"

import { useAuth } from "@/lib/auth-context"
import { useEcoIssues, CATEGORY_LABELS, STATUS_LABELS, type IssueStatus } from "@/lib/eco-issues-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  FileWarning,
  Wind,
  Droplets,
  Trash2,
  TreeDeciduous,
  Volume2,
  HelpCircle,
  ArrowLeft,
  Eye,
  Calendar,
  MapPin,
} from "lucide-react"
import Link from "next/link"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { useState } from "react"
import type { EcoIssue } from "@/lib/eco-issues-context"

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

export default function MyReportsPage() {
  const { user } = useAuth()
  const { getIssuesByUser } = useEcoIssues()
  const [selectedIssue, setSelectedIssue] = useState<EcoIssue | null>(null)

  const userIssues = user ? getIssuesByUser(user.id) : []

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <Link
            href="/dashboard"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-2"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Link>
          <h1 className="text-2xl font-bold text-foreground">My Reports</h1>
          <p className="text-muted-foreground">
            Track the status of your submitted environmental reports
          </p>
        </div>
        <Link href="/dashboard/report">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <FileWarning className="w-4 h-4 mr-2" />
            New Report
          </Button>
        </Link>
      </div>

      {/* Reports List */}
      {userIssues.length === 0 ? (
        <Card className="bg-card border-border">
          <CardContent className="py-16 text-center">
            <FileWarning className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">
              No Reports Yet
            </h2>
            <p className="text-muted-foreground mb-6">
              You haven&apos;t submitted any environmental reports yet.
            </p>
            <Link href="/dashboard/report">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Create Your First Report
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {userIssues.map((issue) => {
            const CategoryIcon = categoryIcons[issue.category]
            return (
              <Card
                key={issue.id}
                className="bg-card border-border hover:border-primary/30 transition-colors cursor-pointer"
                onClick={() => setSelectedIssue(issue)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <CategoryIcon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-semibold text-foreground">
                          {issue.title}
                        </h3>
                        <Badge
                          variant="outline"
                          className={statusColors[issue.status]}
                        >
                          {STATUS_LABELS[issue.status]}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {issue.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {issue.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(issue.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="flex-shrink-0">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      {/* Issue Detail Dialog */}
      <Dialog open={!!selectedIssue} onOpenChange={() => setSelectedIssue(null)}>
        <DialogContent className="bg-card border-border max-w-lg">
          {selectedIssue && (
            <>
              <DialogHeader>
                <DialogTitle className="text-foreground">
                  {selectedIssue.title}
                </DialogTitle>
                <DialogDescription>
                  {CATEGORY_LABELS[selectedIssue.category]}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Status</span>
                  <Badge
                    variant="outline"
                    className={statusColors[selectedIssue.status]}
                  >
                    {STATUS_LABELS[selectedIssue.status]}
                  </Badge>
                </div>

                <div>
                  <span className="text-sm text-muted-foreground">Location</span>
                  <p className="text-foreground mt-1">{selectedIssue.location}</p>
                </div>

                <div>
                  <span className="text-sm text-muted-foreground">Description</span>
                  <p className="text-foreground mt-1">{selectedIssue.description}</p>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Reported on</span>
                  <span className="text-foreground">
                    {new Date(selectedIssue.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Last updated</span>
                  <span className="text-foreground">
                    {new Date(selectedIssue.updatedAt).toLocaleDateString()}
                  </span>
                </div>

                {selectedIssue.adminNotes && (
                  <div className="bg-secondary/50 rounded-lg p-4">
                    <span className="text-sm font-medium text-foreground">
                      Admin Notes
                    </span>
                    <p className="text-sm text-muted-foreground mt-1">
                      {selectedIssue.adminNotes}
                    </p>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
