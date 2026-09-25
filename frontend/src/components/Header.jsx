import { useEffect, useState } from "react"

function Header({ onLogout }) {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  )

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode)
    localStorage.setItem("theme", darkMode ? "dark" : "light")
  }, [darkMode])

  const handleLogout = () => {
    localStorage.removeItem("access_token")
    localStorage.removeItem("refresh_token")

    onLogout?.()
  }

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/75 text-hult-black backdrop-blur-xl dark:border-white/10 dark:bg-[#121212]/85 dark:text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Hult Prize Logo */}
        <div className="flex h-10 items-center">
          <img
            src="/Hult Prize Logo 2026-27.png"
            alt="Hult Prize"
            className="h-10 w-auto object-contain"
          />
        </div>

        {/* College + Cohort + Logout */}
        <div className="flex items-center gap-4">

          <div className="hidden text-right sm:block">
            <p className="text-sm font-semibold text-hult-black dark:text-white">
              Khwopa Engineering College
            </p>
            <p className="text-xs text-black/45 dark:text-white/45">
              Organizing Committee
            </p>
          </div>

          <div className="rounded-full border border-hult-pink/15 bg-hult-pink/5 px-3 py-1.5">
            <span className="text-xs font-semibold tracking-wide text-hult-pink">
              2026 / 27
            </span>
          </div>

          <button
            onClick={() => setDarkMode((current) => !current)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-black/60 transition hover:border-hult-pink/30 hover:bg-hult-pink/5 hover:text-hult-pink dark:border-white/10 dark:bg-white/5 dark:text-white/70 dark:hover:border-hult-pink/30 dark:hover:bg-hult-pink/10 dark:hover:text-hult-pink"
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            title={darkMode ? "Light mode" : "Dark mode"}
          >
            {darkMode ? "☀" : "☾"}
          </button>

          <button
            onClick={handleLogout}
            className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-black/60 transition hover:border-hult-pink/30 hover:bg-hult-pink/5 hover:text-hult-pink dark:border-white/10 dark:bg-white/5 dark:text-white/70 dark:hover:border-hult-pink/30 dark:hover:bg-hult-pink/10 dark:hover:text-hult-pink"
          >
            Logout
          </button>

        </div>

      </div>
    </header>
  )
}

export default Header