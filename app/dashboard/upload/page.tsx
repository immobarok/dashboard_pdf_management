"use client"

import { useState, useCallback, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent } from "@/components/ui/card"
import {
  Upload,
  File,
  X,
  Download,
  Loader2,
  CheckCircle2,
  FileText,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface UploadedFile {
  id: string
  name: string
  size: string
  progress: number
  status: "uploading" | "processing" | "completed" | "error"
  url?: string
}

export default function UploadPage() {
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 B"
    const k = 1024
    const sizes = ["B", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i]
  }

  const simulateUpload = (file: File) => {
    const id = Math.random().toString(36).substring(7)
    const newFile: UploadedFile = {
      id,
      name: file.name,
      size: formatSize(file.size),
      progress: 0,
      status: "uploading",
    }

    setFiles((prev) => [...prev, newFile])

    // Simulate upload progress
    let progress = 0
    const uploadInterval = setInterval(() => {
      progress += Math.random() * 15
      if (progress >= 100) {
        progress = 100
        clearInterval(uploadInterval)

        // Switch to processing
        setFiles((prev) =>
          prev.map((f) =>
            f.id === id ? { ...f, progress: 100, status: "processing" } : f
          )
        )

        // Simulate processing time
        setTimeout(() => {
          setFiles((prev) =>
            prev.map((f) =>
              f.id === id ? { ...f, status: "completed", url: "#" } : f
            )
          )
        }, 2500)
      } else {
        setFiles((prev) =>
          prev.map((f) =>
            f.id === id ? { ...f, progress: Math.round(progress) } : f
          )
        )
      }
    }, 300)
  }

  const handleFiles = useCallback((fileList: FileList | null) => {
    if (!fileList) return
    Array.from(fileList).forEach((file) => {
      if (file.type === "application/pdf" || file.name.endsWith(".pdf")) {
        simulateUpload(file)
      }
    })
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      handleFiles(e.dataTransfer.files)
    },
    [handleFiles]
  )

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id))
  }

  return (
    <div className="mx-auto w-full space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Upload & Process
        </h1>
        <p className="mt-1 text-neutral-400">
          Drag and drop PDF files to upload and process
        </p>
      </div>

      {/* Drop Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "group relative cursor-pointer rounded-2xl border-2 border-dashed p-12 text-center transition-all duration-300",
          isDragging
            ? "border-white/30 bg-white/5 shadow-[0_0_30px_-5px_rgba(255,255,255,0.1)]"
            : "border-white/10 bg-gradient-to-b from-white/[0.02] to-transparent hover:border-white/20 hover:bg-white/[0.03]"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,application/pdf"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-neutral-800 to-black ring-1 ring-white/10">
          <Upload className="h-7 w-7 text-neutral-300" />
        </div>
        <h3 className="text-lg font-semibold text-white">
          Click to upload or drag and drop
        </h3>
        <p className="mt-1 text-sm text-neutral-500">
          PDF files only, up to 50MB
        </p>
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-medium tracking-wider text-neutral-500 uppercase">
            Processing Queue
          </h3>
          <div className="space-y-3">
            {files.map((file) => (
              <Card
                key={file.id}
                className="group border-white/5 bg-gradient-to-r from-neutral-900 to-black backdrop-blur-sm"
              >
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/5">
                    <FileText className="h-5 w-5 text-neutral-400" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="truncate text-sm font-medium text-white">
                        {file.name}
                      </p>
                      <span className="text-xs text-neutral-500">
                        {file.size}
                      </span>
                    </div>

                    <div className="mt-2">
                      {file.status === "uploading" && (
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="text-neutral-400">
                              Uploading...
                            </span>
                            <span className="text-neutral-500">
                              {file.progress}%
                            </span>
                          </div>
                          <Progress
                            value={file.progress}
                            className="h-1.5 bg-white/5"
                          />
                        </div>
                      )}

                      {file.status === "processing" && (
                        <div className="flex items-center gap-2 text-xs text-amber-400">
                          <Loader2 className="h-3 w-3 animate-spin" />
                          Processing document...
                        </div>
                      )}

                      {file.status === "completed" && (
                        <div className="flex items-center gap-2 text-xs text-emerald-400">
                          <CheckCircle2 className="h-3 w-3" />
                          Ready for download
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {file.status === "completed" && (
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-8 text-neutral-300 hover:bg-white/10 hover:text-white"
                        onClick={(e) => {
                          e.stopPropagation()
                          // Simulate download
                          const a = document.createElement("a")
                          a.href = "#"
                          a.download = file.name
                          a.click()
                        }}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-8 text-neutral-500 hover:bg-red-500/10 hover:text-red-400"
                      onClick={(e) => {
                        e.stopPropagation()
                        removeFile(file.id)
                      }}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
