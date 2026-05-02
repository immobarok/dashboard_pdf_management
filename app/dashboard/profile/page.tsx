"use client"

import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Camera, Lock, Mail, User, Shield, Activity, Save } from "lucide-react"

interface ActivityItem {
  action: string
  date: string
  icon: React.ElementType
}

const activities: ActivityItem[] = [
  { action: "Updated profile picture", date: "2 hours ago", icon: Camera },
  { action: "Changed password", date: "3 days ago", icon: Lock },
  { action: "Logged in from new device", date: "1 week ago", icon: Shield },
  { action: "Updated email preferences", date: "2 weeks ago", icon: Mail },
]

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@demo.com",
    role: "System Administrator",
    bio: "Managing digital assets and team operations since 2024.",
    location: "Paris, France",
    website: "https://nexus.dev",
  })

  const handleSave = async () => {
    setSaving(true)
    await new Promise((r) => setTimeout(r, 800))
    setSaving(false)
    setIsEditing(false)
  }

  return (
    <div className="mx-auto w-full space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Profile
        </h1>
        <p className="mt-1 text-neutral-400">
          Manage your personal information and security
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        {/* Left Column - Avatar Card */}
        <Card className="h-fit border-white/5 bg-gradient-to-b from-neutral-900 to-black">
          <CardContent className="flex flex-col items-center p-6 text-center">
            <div className="relative">
              <Avatar className="h-24 w-24 ring-4 ring-white/5">
                <AvatarImage src="" />
                <AvatarFallback className="bg-gradient-to-br from-neutral-600 to-neutral-900 text-2xl font-bold text-white">
                  AU
                </AvatarFallback>
              </Avatar>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="absolute -right-1 -bottom-1 flex h-8 w-8 items-center justify-center rounded-full bg-white text-black shadow-lg transition-transform hover:scale-110"
              >
                <Camera className="h-4 w-4" />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
              />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-white">
              {profile.name}
            </h3>
            <p className="text-sm text-neutral-500">{profile.role}</p>
            <div className="mt-4 flex w-full flex-col gap-2">
              <Button
                variant="outline"
                className="w-full border-white/10 bg-white/5 text-white hover:bg-white/10"
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? "Cancel Editing" : "Edit Profile"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Right Column - Forms */}
        <div className="space-y-6">
          {/* Profile Info */}
          <Card className="border-white/5 bg-gradient-to-b from-neutral-900 to-black">
            <CardHeader className="border-b border-white/5">
              <CardTitle className="flex items-center gap-2 text-sm font-medium text-neutral-300">
                <User className="h-4 w-4" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-xs tracking-wider text-neutral-500 uppercase">
                    Full Name
                  </Label>
                  <Input
                    disabled={!isEditing}
                    value={profile.name}
                    onChange={(e) =>
                      setProfile({ ...profile, name: e.target.value })
                    }
                    className="border-white/10 bg-white/5 text-white disabled:opacity-50"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs tracking-wider text-neutral-500 uppercase">
                    Email
                  </Label>
                  <Input
                    disabled={!isEditing}
                    value={profile.email}
                    onChange={(e) =>
                      setProfile({ ...profile, email: e.target.value })
                    }
                    className="border-white/10 bg-white/5 text-white disabled:opacity-50"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs tracking-wider text-neutral-500 uppercase">
                    Location
                  </Label>
                  <Input
                    disabled={!isEditing}
                    value={profile.location}
                    onChange={(e) =>
                      setProfile({ ...profile, location: e.target.value })
                    }
                    className="border-white/10 bg-white/5 text-white disabled:opacity-50"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs tracking-wider text-neutral-500 uppercase">
                    Website
                  </Label>
                  <Input
                    disabled={!isEditing}
                    value={profile.website}
                    onChange={(e) =>
                      setProfile({ ...profile, website: e.target.value })
                    }
                    className="border-white/10 bg-white/5 text-white disabled:opacity-50"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-xs tracking-wider text-neutral-500 uppercase">
                  Bio
                </Label>
                <textarea
                  disabled={!isEditing}
                  value={profile.bio}
                  onChange={(e) =>
                    setProfile({ ...profile, bio: e.target.value })
                  }
                  rows={3}
                  className="w-full rounded-md border border-white/10 bg-white/5 p-3 text-sm text-white placeholder:text-neutral-600 focus:border-white/20 focus:ring-1 focus:ring-white/10 focus:outline-none disabled:opacity-50"
                />
              </div>

              {isEditing && (
                <div className="flex justify-end">
                  <Button
                    onClick={handleSave}
                    disabled={saving}
                    className="bg-white text-black hover:bg-neutral-200"
                  >
                    <Save className="mr-2 h-4 w-4" />
                    {saving ? "Saving..." : "Save Changes"}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Security */}
          <Card className="border-white/5 bg-gradient-to-b from-neutral-900 to-black">
            <CardHeader className="border-b border-white/5">
              <CardTitle className="flex items-center gap-2 text-sm font-medium text-neutral-300">
                <Lock className="h-4 w-4" />
                Security
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-xs tracking-wider text-neutral-500 uppercase">
                    Current Password
                  </Label>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    className="border-white/10 bg-white/5 text-white placeholder:text-neutral-700"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs tracking-wider text-neutral-500 uppercase">
                    New Password
                  </Label>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    className="border-white/10 bg-white/5 text-white placeholder:text-neutral-700"
                  />
                </div>
              </div>
              <Button
                variant="outline"
                className="border-white/10 bg-white/5 text-white hover:bg-white/10"
              >
                Update Password
              </Button>
            </CardContent>
          </Card>

          {/* Activity Log */}
          <Card className="border-white/5 bg-gradient-to-b from-neutral-900 to-black">
            <CardHeader className="border-b border-white/5">
              <CardTitle className="flex items-center gap-2 text-sm font-medium text-neutral-300">
                <Activity className="h-4 w-4" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-white/5">
                {activities.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 px-6 py-4 transition-colors hover:bg-white/[0.02]"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5">
                      <item.icon className="h-4 w-4 text-neutral-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-white">{item.action}</p>
                      <p className="text-xs text-neutral-500">{item.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
