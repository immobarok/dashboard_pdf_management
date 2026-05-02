import { LoginForm } from "./login-form"

export default function LoginPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-neutral-950 px-4">
      {/* Animated gradient mesh background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-neutral-900 to-neutral-950" />
      <div className="absolute -top-[40%] -left-[20%] h-[800px] w-[800px] rounded-full bg-white/[0.02] blur-[120px]" />
      <div className="absolute -right-[20%] -bottom-[40%] h-[800px] w-[800px] rounded-full bg-white/[0.02] blur-[120px]" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 w-full max-w-md">
        {/* Glass card */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 shadow-[0_0_40px_-10px_rgba(255,255,255,0.1)] backdrop-blur-xl md:p-10">
          <div className="mb-8 space-y-2 text-center">
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Welcome back
            </h1>
            <p className="text-sm text-neutral-400">
              Enter your credentials to access the dashboard
            </p>
          </div>

          <LoginForm />

          <div className="mt-6 rounded-lg border border-white/5 bg-white/[0.02] p-3 text-center">
            <p className="text-xs text-neutral-500">
              Demo credentials:{" "}
              <span className="font-mono text-neutral-300">admin@demo.com</span>{" "}
              / <span className="font-mono text-neutral-300">admin123</span>
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
