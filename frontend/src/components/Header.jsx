function Header({ onLogout }) {
  const handleLogout = () => {
    localStorage.removeItem("access_token")
    localStorage.removeItem("refresh_token")

    onLogout?.()
  }

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/75 backdrop-blur-xl">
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
            <p className="text-sm font-semibold text-hult-black">
              Khwopa Engineering College
            </p>
            <p className="text-xs text-black/45">
              Organizing Committee
            </p>
          </div>

          <div className="rounded-full border border-hult-pink/15 bg-hult-pink/5 px-3 py-1.5">
            <span className="text-xs font-semibold tracking-wide text-hult-pink">
              2026 / 27
            </span>
          </div>

          <button
            onClick={handleLogout}
            className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-black/60 transition hover:border-hult-pink/30 hover:bg-hult-pink/5 hover:text-hult-pink"
          >
            Logout
          </button>

        </div>

      </div>
    </header>
  )
}

export default Header