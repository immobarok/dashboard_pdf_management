"use client"

import { useState } from "react"
import { useAuth } from "@/components/providers/auth-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Eye, EyeOff, ArrowRight, Shield } from "lucide-react"

export function LoginForm() {
  const { login } = useAuth()
  const [email, setEmail] = useState("admin@demo.com")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    setTimeout(() => {
      const success = login(email, password)
      if (!success) setError("Invalid email or password")
      setLoading(false)
    }, 600)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label
          htmlFor="email"
          className="text-xs font-medium tracking-wider text-neutral-400 uppercase"
        >
          Email
        </Label>
        <div className="relative">
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-11 border-white/10 bg-white/5 text-white placeholder:text-neutral-600 focus:border-white/20 focus:ring-white/10"
            placeholder="admin@demo.com"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label
          htmlFor="password"
          className="text-xs font-medium tracking-wider text-neutral-400 uppercase"
        >
          Password
        </Label>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-11 border-white/10 bg-white/5 pr-10 text-white placeholder:text-neutral-600 focus:border-white/20 focus:ring-white/10"
            placeholder="••••••••"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute top-1/2 right-3 -translate-y-1/2 text-neutral-500 hover:text-neutral-300"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-md border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs text-red-400">
          {error}
        </div>
      )}

      <Button
        type="submit"
        disabled={loading}
        className="group relative h-11 w-full overflow-hidden rounded-lg bg-gradient-to-r from-white to-neutral-200 font-semibold text-black transition-all hover:shadow-[0_0_20px_-5px_rgba(255,255,255,0.3)] disabled:opacity-70"
      >
        <span className="relative z-10 flex items-center justify-center gap-2">
          {loading ? "Authenticating..." : "Sign in"}
          {!loading && (
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          )}
        </span>
      </Button>

      <div className="flex items-center justify-center gap-2 pt-2">
        <Shield className="h-3 w-3 text-neutral-600" />
        <span className="text-[10px] text-neutral-600">
          Secured with 256-bit encryption
        </span>
      </div>
    </form>
  )
}
