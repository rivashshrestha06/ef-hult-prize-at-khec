import { useState } from "react"
import api from "../api"
function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  
  const handleSubmit = async (e) => {
  e.preventDefault()

  setError("")
  setLoading(true)

  try {
    const response = await api.post("auth/token/", {
      email,
      password,
    })

    localStorage.setItem("access_token", response.data.access)
    localStorage.setItem("refresh_token", response.data.refresh)

    onLogin?.()
  } catch (err) {
    setError("Invalid email or password.")
  } finally {
    setLoading(false)
  }
}

  return (
    <div className="min-h-screen bg-white text-hult-black relative overflow-hidden">
      {/* Ambient background */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-hult-pink/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-hult-purple/10 rounded-full blur-3xl" />

      <div className="relative min-h-screen flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-12 items-center">

          {/* Welcome section */}
          <div className="max-w-xl">
            <img
              src="/Hult Prize Logo 2026-27.png"
              alt="Hult Prize"
              className="w-36 mb-10"
            />

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-hult-purple mb-4">
              EF Hult Prize at KhEC
            </p>

            <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.05]">
              Welcome to the
              <span className="block text-hult-pink">
                OC Portal.
              </span>
            </h1>

            <p className="mt-6 text-lg text-gray-500 max-w-lg leading-relaxed">
              A unified workspace for the Organizing Committee to
coordinate people, activities, and the EF Hult Prize program.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="px-4 py-2 rounded-full bg-gray-100 text-sm text-gray-600">
                2026/27 Cohort
              </span>

              <span className="px-4 py-2 rounded-full bg-gray-100 text-sm text-gray-600">
                OC Management
              </span>
            </div>
          </div>

          {/* Login card */}
          <div className="lg:justify-self-end w-full max-w-md">
            <div className="bg-white/80 backdrop-blur-xl border border-gray-200/80 rounded-3xl p-8 md:p-10 shadow-xl shadow-black/5">

              <div className="mb-8">
                <p className="text-sm font-medium text-gray-400 mb-2">
                  OC Management Portal
                </p>

                <h2 className="text-3xl font-bold tracking-tight">
                  Welcome back.
                </h2>

                <p className="mt-2 text-gray-500">
                  Sign in to continue to your workspace.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/70 outline-none transition focus:border-hult-pink focus:ring-4 focus:ring-hult-pink/10"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>

                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/70 outline-none transition focus:border-hult-pink focus:ring-4 focus:ring-hult-pink/10"
                    required
                  />
                </div>

                {error && (
  <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600">
    {error}
  </div>
)}

                <button
  type="submit"
  disabled={loading}
  className="w-full py-3.5 rounded-xl bg-hult-pink text-white font-semibold transition hover:opacity-90 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
>
  {loading ? "Signing In..." : "Sign In"}
</button>

              </form>

              <div className="mt-8 pt-6 border-t border-gray-100 text-center">
                <p className="text-xs text-gray-400">
                  EF Hult Prize at KhEC · 2026/27
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default LoginPage