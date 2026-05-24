"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type IssueCategory = 
  | "air-pollution"
  | "water-pollution"
  | "waste-dumping"
  | "deforestation"
  | "noise-pollution"
  | "other"

export type IssueStatus = "pending" | "in-progress" | "resolved"

export interface EcoIssue {
  id: string
  title: string
  description: string
  category: IssueCategory
  location: string
  latitude?: number
  longitude?: number
  imageUrl?: string
  status: IssueStatus
  reportedBy: string
  reporterName: string
  reporterEmail: string
  createdAt: string
  updatedAt: string
  adminNotes?: string
}

interface EcoIssuesContextType {
  issues: EcoIssue[]
  addIssue: (issue: Omit<EcoIssue, "id" | "createdAt" | "updatedAt" | "status">) => void
  updateIssueStatus: (id: string, status: IssueStatus, adminNotes?: string) => void
  getIssuesByUser: (userId: string) => EcoIssue[]
  getIssueById: (id: string) => EcoIssue | undefined
  deleteIssue: (id: string) => void
}

const EcoIssuesContext = createContext<EcoIssuesContextType | undefined>(undefined)

// Demo issues for initial data
const DEMO_ISSUES: EcoIssue[] = [
  {
    id: "issue-1",
    title: "Illegal Garbage Dumping Near River",
    description: "Large amounts of garbage being dumped near the riverbank. This is affecting water quality and wildlife.",
    category: "waste-dumping",
    location: "Riverside Park, Main Street",
    status: "pending",
    reportedBy: "demo-user-1",
    reporterName: "John Doe",
    reporterEmail: "john@example.com",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "issue-2",
    title: "Factory Smoke Emission",
    description: "The factory on Industrial Road is emitting black smoke throughout the day, causing respiratory issues for nearby residents.",
    category: "air-pollution",
    location: "Industrial Road, Sector 5",
    status: "in-progress",
    reportedBy: "demo-user-2",
    reporterName: "Jane Smith",
    reporterEmail: "jane@example.com",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    adminNotes: "Inspection team dispatched. Investigation ongoing.",
  },
  {
    id: "issue-3",
    title: "Water Contamination in Local Pond",
    description: "The pond water has turned green and smells bad. Dead fish have been spotted floating.",
    category: "water-pollution",
    location: "Green Park Lake",
    status: "resolved",
    reportedBy: "demo-user-1",
    reporterName: "John Doe",
    reporterEmail: "john@example.com",
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    adminNotes: "Water treatment completed. Regular monitoring initiated.",
  },
  {
    id: "issue-4",
    title: "Illegal Tree Cutting",
    description: "Multiple trees being cut down illegally in the forest reserve area.",
    category: "deforestation",
    location: "Forest Reserve, North Zone",
    status: "pending",
    reportedBy: "demo-user-3",
    reporterName: "Mike Wilson",
    reporterEmail: "mike@example.com",
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "issue-5",
    title: "Construction Noise at Night",
    description: "Construction work continuing late into the night causing disturbance to residents.",
    category: "noise-pollution",
    location: "Building Site, Oak Avenue",
    status: "in-progress",
    reportedBy: "demo-user-2",
    reporterName: "Jane Smith",
    reporterEmail: "jane@example.com",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    adminNotes: "Notice issued to construction company.",
  },
]

export function EcoIssuesProvider({ children }: { children: ReactNode }) {
  const [issues, setIssues] = useState<EcoIssue[]>([])

  useEffect(() => {
    // Load issues from localStorage or use demo data
    const stored = localStorage.getItem("eco-tracker-issues")
    if (stored) {
      setIssues(JSON.parse(stored))
    } else {
      setIssues(DEMO_ISSUES)
      localStorage.setItem("eco-tracker-issues", JSON.stringify(DEMO_ISSUES))
    }
  }, [])

  const saveIssues = (newIssues: EcoIssue[]) => {
    setIssues(newIssues)
    localStorage.setItem("eco-tracker-issues", JSON.stringify(newIssues))
  }

  const addIssue = (issueData: Omit<EcoIssue, "id" | "createdAt" | "updatedAt" | "status">) => {
    const newIssue: EcoIssue = {
      ...issueData,
      id: `issue-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      status: "pending",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    saveIssues([newIssue, ...issues])
  }

  const updateIssueStatus = (id: string, status: IssueStatus, adminNotes?: string) => {
    const updatedIssues = issues.map((issue) =>
      issue.id === id
        ? {
            ...issue,
            status,
            adminNotes: adminNotes || issue.adminNotes,
            updatedAt: new Date().toISOString(),
          }
        : issue
    )
    saveIssues(updatedIssues)
  }

  const getIssuesByUser = (userId: string) => {
    return issues.filter((issue) => issue.reportedBy === userId)
  }

  const getIssueById = (id: string) => {
    return issues.find((issue) => issue.id === id)
  }

  const deleteIssue = (id: string) => {
    const filteredIssues = issues.filter((issue) => issue.id !== id)
    saveIssues(filteredIssues)
  }

  return (
    <EcoIssuesContext.Provider
      value={{
        issues,
        addIssue,
        updateIssueStatus,
        getIssuesByUser,
        getIssueById,
        deleteIssue,
      }}
    >
      {children}
    </EcoIssuesContext.Provider>
  )
}

export function useEcoIssues() {
  const context = useContext(EcoIssuesContext)
  if (context === undefined) {
    throw new Error("useEcoIssues must be used within an EcoIssuesProvider")
  }
  return context
}

export const CATEGORY_LABELS: Record<IssueCategory, string> = {
  "air-pollution": "Air Pollution",
  "water-pollution": "Water Pollution",
  "waste-dumping": "Waste Dumping",
  "deforestation": "Deforestation",
  "noise-pollution": "Noise Pollution",
  "other": "Other",
}

export const STATUS_LABELS: Record<IssueStatus, string> = {
  pending: "Pending",
  "in-progress": "In Progress",
  resolved: "Resolved",
}
