import { useEffect, useMemo, useState } from "react"
import api from "./api"

import Header from "./components/Header"
import StatCard from "./components/StatCard"
import ApplicantFilters from "./components/ApplicantFilters"
import ApplicantTable from "./components/ApplicantTable"
import ApplicantPanel from "./components/ApplicantPanel"
import LoginPage from "./components/LoginPage"
import OrganizingCommittee from "./components/OrganizingCommittee"
// import GraphicsDesign from "./components/GraphicsDesign"

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
  Boolean(localStorage.getItem("access_token"))
  )
  const [currentPage, setCurrentPage] = useState("dashboard")
  const [applicants, setApplicants] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [search, setSearch] = useState("")
  const [positionFilter, setPositionFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [sortBy, setSortBy] = useState("newest")
  const [selectedApplicant, setSelectedApplicant] = useState(null)
  const handleLogout = () => {
  localStorage.removeItem("access_token")
  localStorage.removeItem("refresh_token")
  setIsAuthenticated(false)
}
 
  // Fetch applicants
  useEffect(() => {
  api
    .get("applicants/")
    .then((response) => {
      setApplicants(response.data)
      setError("")
    })
    .catch((error) => {
      console.error("Error fetching applicants:", error)
      setError("Unable to load applications. Please try again.")
    })
    .finally(() => {
      setLoading(false)
    })
}, [])

  // Statistics
  const pendingCount = applicants.filter(
    (applicant) => applicant.status === "pending"
  ).length

  const shortlistedCount = applicants.filter(
    (applicant) => applicant.status === "shortlisted"
  ).length

  const interviewedCount = applicants.filter(
  (applicant) => applicant.status === "interviewed"
  ).length

  const selectedCount = applicants.filter(
    (applicant) => applicant.status === "selected"
  ).length

  // Get unique positions
  const positions = useMemo(() => {
    const positionSet = new Set()

    applicants.forEach((applicant) => {
      applicant.positions?.forEach((position) => {
        positionSet.add(position.position_name)
      })
    })

    return [...positionSet].sort()
  }, [applicants])

  // Filter applicants
  const filteredApplicants = useMemo(() => {
  const filtered = applicants.filter((applicant) => {
    const searchValue = search.toLowerCase().trim()

    const matchesSearch =
  applicant.name?.toLowerCase().includes(searchValue) ||
  applicant.email?.toLowerCase().includes(searchValue) ||
  applicant.phone_number?.toLowerCase().includes(searchValue) ||
  applicant.college_roll_number?.toLowerCase().includes(searchValue) ||
  applicant.department?.toLowerCase().includes(searchValue) ||
  applicant.semester?.toLowerCase().includes(searchValue)

    const matchesPosition =
      positionFilter === "all" ||
      applicant.positions?.some(
        (position) => position.position_name === positionFilter
      )

    const matchesStatus =
      statusFilter === "all" ||
      applicant.status === statusFilter

    return matchesSearch && matchesPosition && matchesStatus
  })

  return [...filtered].sort((a, b) => {
    if (sortBy === "newest") {
      return b.id - a.id
    }

    if (sortBy === "oldest") {
      return new Date(a.timestamp) - new Date(b.timestamp)
    }

    if (sortBy === "name-az") {
      return a.name.localeCompare(b.name)
    }

    if (sortBy === "name-za") {
      return b.name.localeCompare(a.name)
    }

    if (sortBy === "semester") {
      return String(a.semester || "").localeCompare(
        String(b.semester || ""),
        undefined,
        { numeric: true }
      )
    }

    return 0
  })
}, [applicants, search, positionFilter, statusFilter, sortBy])

  // Clear all filters
  const clearFilters = () => {
  setSearch("")
  setPositionFilter("all")
  setStatusFilter("all")
  setSortBy("newest")
}

  // Close applicant panel
  const closeApplicant = () => {
    setSelectedApplicant(null)
  }

  const updateApplicantStatus = (applicantId, newStatus) => {
    setApplicants((currentApplicants) =>
      currentApplicants.map((applicant) =>
        applicant.id === applicantId
          ? { ...applicant, status: newStatus }
          : applicant
      )
    )

    setSelectedApplicant((currentApplicant) =>
      currentApplicant
        ? { ...currentApplicant, status: newStatus }
        : currentApplicant
    )
  }

   if (!isAuthenticated) {
  return (
    <LoginPage
      onLogin={() => setIsAuthenticated(true)}
    />
  )
}

  if (currentPage === "committee") {
  return (
    <div className="min-h-screen bg-white text-hult-black dark:bg-[#121212] dark:text-white">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-hult-pink/10 blur-3xl" />

        <div className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-hult-purple/10 blur-3xl" />
      </div>

      <Header onLogout={handleLogout} />

      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-8">

        <div className="mb-10">
          <button
            onClick={() => setCurrentPage("dashboard")}
            className="mb-6 text-sm font-semibold text-black/45 transition hover:text-hult-pink dark:text-white/50"
          >
            ← Back to Dashboard
          </button>

          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-hult-pink">
            Finalized Committee
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-hult-black dark:text-white sm:text-5xl">
            Organizing Committee
          </h1>

          <p className="mt-3 max-w-2xl text-base text-black/50 dark:text-white/55">
            Manage the finalized Organizing Committee and assign members to their respective positions.
          </p>
        </div>

        <OrganizingCommittee />
      </main>
    </div>
  )
}

if (currentPage === "graphics") {
  return (
    <div className="min-h-screen bg-white text-hult-black dark:bg-[#121212] dark:text-white">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-hult-pink/10 blur-3xl" />

        <div className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-hult-purple/10 blur-3xl" />
      </div>

      <Header onLogout={handleLogout} />

      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <div className="mb-10">
          <button
            onClick={() => setCurrentPage("dashboard")}
            className="mb-6 text-sm font-semibold text-black/45 transition hover:text-hult-pink dark:text-white/50"
          >
            ← Back to Dashboard
          </button>

          <GraphicsDesign />
        </div>
      </main>
    </div>
  )
}

  return (
      <div className="min-h-screen bg-white text-hult-black dark:bg-[#121212] dark:text-white">

      {/* Ambient Background */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-hult-pink/10 blur-3xl" />

        <div className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-hult-purple/10 blur-3xl" />
      </div>

      {/* Header */}
      <Header onLogout={handleLogout} />

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-8">

        {/* Heading */}
        <section className="mb-10">
  <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-hult-pink">
        Recruitment Dashboard
      </p>

      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Organizing Committee
      </h1>

      <p className="mt-3 max-w-2xl text-base text-black/50 dark:text-white/55">
        Review, evaluate, and manage applications for the Hult Prize at
        Khwopa Engineering College.
      </p>
    </div>

    <button
      onClick={() => setCurrentPage("committee")}
      className="shrink-0 rounded-xl bg-hult-pink px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-hult-purple"
    >
      View Organizing Committee
    </button>
     <button
    onClick={() => setCurrentPage("graphics")}
    className="rounded-xl border border-black/10 bg-white px-5 py-3 text-sm font-semibold text-hult-black shadow-sm transition hover:border-hult-pink/30 hover:bg-hult-pink/5 hover:text-hult-pink dark:border-white/10 dark:bg-[#202226] dark:text-white dark:hover:border-hult-pink/30 dark:hover:bg-hult-pink/10 dark:hover:text-hult-pink"
  >
    Graphics Design
  </button>
  </div>
</section>

        {/* Statistics */}
        <section className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
  {loading ? (
    <>
      {[1, 2, 3, 4, 5].map((card) => (
        <div
          key={card}
          className="relative overflow-hidden rounded-3xl border border-black/5 bg-white/70 p-6 shadow-[0_12px_40px_rgba(41,37,99,0.06)] backdrop-blur-xl dark:border-white/10 dark:bg-[#202226]"
        >
          <div className="h-4 w-28 animate-pulse rounded-full bg-black/5 dark:bg-white/10" />

          <div className="mt-3 h-9 w-16 animate-pulse rounded-xl bg-black/5 dark:bg-white/10"/>

          <div className="mt-2 h-3 w-32 animate-pulse rounded-full bg-black/5 dark:bg-white/10" />
        </div>
      ))}
    </>
  ) : (
    <>
      <StatCard
        label="Total Applicants"
        value={applicants.length}
        description="Applications received"
        accent="bg-hult-pink"
        valueColor="text-hult-black dark:text-white"
      />

      <StatCard
        label="Pending Review"
        value={pendingCount}
        description="Awaiting evaluation"
        accent="bg-hult-pink"
        valueColor="text-hult-pink"
      />

      <StatCard
        label="Shortlisted"
        value={shortlistedCount}
        description="Candidates shortlisted"
        accent="bg-hult-purple"
        valueColor="text-hult-purple"
      />
      
      <StatCard
        label="Interviewed"
        value={interviewedCount}
        description="Applicants interviewed"
        accent="bg-hult-blue"
        valueColor="text-hult-blue"
      />

      <StatCard
        label="Selected"
        value={selectedCount}
        description="Final selections"
        accent="bg-green-500"
        valueColor="text-green-600"
      />
    </>
  )}
</section>

        {/* Applicants */}
        <section>

          <div className="mb-5">
            <h2 className="text-2xl font-bold tracking-tight">
              Applicants
            </h2>

            <p className="mt-3 max-w-2xl text-base text-black/50 dark:text-white/55">
              Review applications and candidate information.
            </p>
          </div>

          {/* Filters */}
          <div className="mb-5">
            <ApplicantFilters
  search={search}
  setSearch={setSearch}
  positionFilter={positionFilter}
  setPositionFilter={setPositionFilter}
  statusFilter={statusFilter}
  setStatusFilter={setStatusFilter}
  sortBy={sortBy}
  setSortBy={setSortBy}
  positions={positions}
/>

            {/* Filter Summary */}
            <div className="mt-3 flex items-center justify-between px-1">

              <p className="text-xs text-black/40 dark:text-white/40">
                Showing{" "}
                <span className="font-semibold text-black/60 dark:text-white/70">
                  {filteredApplicants.length}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-black/60 dark:text-white/70">
                  {applicants.length}
                </span>{" "}
                applicants
              </p>

              {(search ||
  positionFilter !== "all" ||
  statusFilter !== "all" ||
  sortBy !== "newest") && (
                <button
                  onClick={clearFilters}
                  className="text-xs font-semibold text-hult-pink transition hover:text-hult-purple"
                >
                  Clear filters
                </button>
              )}

            </div>
          </div>

          {/* Applicant Table */}
          {loading ? (
  <div className="overflow-hidden rounded-3xl border border-black/5 bg-white/70 shadow-[0_12px_40px_rgba(41,37,99,0.05)] backdrop-blur-xl dark:border-white/10 dark:bg-[#202226]">
    <div className="border-b border-black/5 px-6 py-5">
      <div className="h-5 w-28 animate-pulse rounded-full bg-black/5 dark:bg-white/10" />
      <div className="mt-2 h-3 w-72 animate-pulse rounded-full bg-black/5 dark:bg-white/10" />
    </div>

    <div className="divide-y divide-black/5">
      {[1, 2, 3, 4, 5].map((row) => (
        <div
          key={row}
          className="flex items-center gap-6 px-6 py-5"
        >
          <div className="flex-1">
            <div className="h-4 w-32 animate-pulse rounded-full bg-black/5 dark:bg-white/10" />
            <div className="mt-2 h-3 w-44 animate-pulse rounded-full bg-black/5 dark:bg-white/10" />
          </div>

          <div className="hidden w-56 gap-2 md:flex">
            <div className="h-6 w-24 animate-pulse rounded-full bg-black/5 dark:bg-white/10" />
            <div className="h-6 w-20 animate-pulse rounded-full bg-black/5 dark:bg-white/10" />
          </div>

          <div className="hidden w-24 md:block">
            <div className="h-3 w-16 animate-pulse rounded-full bg-black/5 dark:bg-white/10" />
          </div>

          <div className="hidden w-16 md:block">
            <div className="h-3 w-10 animate-pulse rounded-full bg-black/5 dark:bg-white/10" />
          </div>

          <div className="w-20">
            <div className="h-7 w-20 animate-pulse rounded-full bg-black/5 dark:bg-white/10" />
          </div>

          <div className="w-28">
            <div className="h-8 w-28 animate-pulse rounded-xl bg-black/5 dark:bg-white/10" />
          </div>
        </div>
      ))}
    </div>
  </div>
) : error ? (
  <div className="rounded-3xl border border-hult-red/10 bg-white/70 p-10 text-center shadow-[0_12px_40px_rgba(41,37,99,0.05)] backdrop-blur-xl dark:border-hult-red/20 dark:bg-[#202226]">
    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-hult-red/10">
      <span className="text-xl text-hult-red">!</span>
    </div>

    <h3 className="mt-4 text-base font-semibold text-hult-black dark:text-white">
      Something went wrong
    </h3>

    <p className="mx-auto mt-2 max-w-md text-sm text-black/45 dark:text-white/50">
      {error}
    </p>

    <button
      onClick={() => window.location.reload()}
      className="mt-5 rounded-xl bg-hult-pink px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-hult-purple"
    >
      Try again
    </button>
  </div>
) : (
  <ApplicantTable
    applicants={filteredApplicants}
    onViewApplicant={setSelectedApplicant}
  />
)}

        </section>

      </main>

      {/* Applicant Detail Panel */}
      <ApplicantPanel
        applicant={selectedApplicant}
        onClose={closeApplicant}
        onStatusUpdated={updateApplicantStatus}
      />

    </div>
  )
}

export default App

