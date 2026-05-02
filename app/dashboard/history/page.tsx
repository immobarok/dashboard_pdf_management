"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Download,
  Search,
  FileText,
  Calendar,
  Clock,
  Trash2,
} from "lucide-react"

interface HistoryItem {
  id: string
  filename: string
  date: string
  size: string
  status: "completed" | "processing" | "failed"
  processedBy: string
}

const mockHistory: HistoryItem[] = [
  {
    id: "1",
    filename: "Q4_Financial_Report.pdf",
    date: "2026-05-02",
    size: "2.4 MB",
    status: "completed",
    processedBy: "Admin",
  },
  {
    id: "2",
    filename: "Contract_Draft_v2.pdf",
    date: "2026-05-01",
    size: "1.1 MB",
    status: "completed",
    processedBy: "Admin",
  },
  {
    id: "3",
    filename: "Invoice_March_2026.pdf",
    date: "2026-04-28",
    size: "856 KB",
    status: "processing",
    processedBy: "System",
  },
  {
    id: "4",
    filename: "Employee_Handbook.pdf",
    date: "2026-04-25",
    size: "4.2 MB",
    status: "completed",
    processedBy: "Admin",
  },
  {
    id: "5",
    filename: "Tax_Documentation_2025.pdf",
    date: "2026-04-20",
    size: "3.7 MB",
    status: "failed",
    processedBy: "Admin",
  },
  {
    id: "6",
    filename: "Project_Proposal_Alpha.pdf",
    date: "2026-04-18",
    size: "1.8 MB",
    status: "completed",
    processedBy: "Editor",
  },
]

const statusConfig = {
  completed: {
    label: "Completed",
    variant: "outline" as const,
    className: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10",
  },
  processing: {
    label: "Processing",
    variant: "outline" as const,
    className: "border-amber-500/30 text-amber-400 bg-amber-500/10",
  },
  failed: {
    label: "Failed",
    variant: "outline" as const,
    className: "border-red-500/30 text-red-400 bg-red-500/10",
  },
}

export default function HistoryPage() {
  const [search, setSearch] = useState("")
  const [history, setHistory] = useState(mockHistory)

  const filtered = history.filter((item) =>
    item.filename.toLowerCase().includes(search.toLowerCase())
  )

  const deleteItem = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <div className="mx-auto w-full space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">
            History
          </h1>
          <p className="mt-1 text-neutral-400">
            View and download previously processed documents
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-neutral-500" />
          <Input
            placeholder="Search files..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border-white/10 bg-white/5 pl-10 text-white placeholder:text-neutral-600 focus:border-white/20"
          />
        </div>
      </div>

      <Card className="border-white/5 bg-gradient-to-b from-neutral-900 to-black">
        <CardHeader className="border-b border-white/5">
          <CardTitle className="text-sm font-medium text-neutral-300">
            Recent Documents
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5 text-left">
                  <th className="px-6 py-4 text-xs font-medium tracking-wider text-neutral-500 uppercase">
                    Document
                  </th>
                  <th className="hidden px-6 py-4 text-xs font-medium tracking-wider text-neutral-500 uppercase md:table-cell">
                    Date
                  </th>
                  <th className="hidden px-6 py-4 text-xs font-medium tracking-wider text-neutral-500 uppercase sm:table-cell">
                    Size
                  </th>
                  <th className="px-6 py-4 text-xs font-medium tracking-wider text-neutral-500 uppercase">
                    Status
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-medium tracking-wider text-neutral-500 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filtered.map((item) => (
                  <tr
                    key={item.id}
                    className="group transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5">
                          <FileText className="h-4 w-4 text-neutral-400" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-white">
                            {item.filename}
                          </p>
                          <p className="text-xs text-neutral-600">
                            by {item.processedBy}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="hidden px-6 py-4 md:table-cell">
                      <div className="flex items-center gap-2 text-sm text-neutral-400">
                        <Calendar className="h-3.5 w-3.5" />
                        {item.date}
                      </div>
                    </td>
                    <td className="hidden px-6 py-4 text-sm text-neutral-500 sm:table-cell">
                      {item.size}
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        variant={statusConfig[item.status].variant}
                        className={statusConfig[item.status].className}
                      >
                        {statusConfig[item.status].label}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                        {item.status === "completed" && (
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-8 text-neutral-300 hover:bg-white/10 hover:text-white"
                          >
                            <Download className="mr-2 h-3.5 w-3.5" />
                            Download
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-8 text-neutral-500 hover:bg-red-500/10 hover:text-red-400"
                          onClick={() => deleteItem(item.id)}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Clock className="mb-3 h-8 w-8 text-neutral-700" />
              <p className="text-sm text-neutral-500">No documents found</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
