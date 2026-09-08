function ApplicantFilters({
  search,
  setSearch,
  positionFilter,
  setPositionFilter,
  statusFilter,
  setStatusFilter,
  sortBy,
  setSortBy,
  positions,
}) {
  return (
    <div className="rounded-3xl border border-black/5 bg-white/70 p-5 shadow-[0_12px_40px_rgba(41,37,99,0.05)] backdrop-blur-xl">
      <div className="grid gap-4 md:grid-cols-4">

        {/* Search */}
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-black/40">
            Search
          </label>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, roll number..."
            className="w-full rounded-2xl border border-black/10 bg-white/80 px-4 py-3 text-sm text-hult-black outline-none transition placeholder:text-black/30 focus:border-hult-pink/40 focus:ring-4 focus:ring-hult-pink/10"
          />
        </div>

        {/* Position */}
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-black/40">
            Position
          </label>

          <select
            value={positionFilter}
            onChange={(e) => setPositionFilter(e.target.value)}
            className="w-full rounded-2xl border border-black/10 bg-white/80 px-4 py-3 text-sm text-hult-black outline-none transition focus:border-hult-pink/40 focus:ring-4 focus:ring-hult-pink/10"
          >
            <option value="all">All Positions</option>

            {positions.map((position) => (
              <option key={position} value={position}>
                {position}
              </option>
            ))}
          </select>
        </div>

        {/* Status */}
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-black/40">
            Status
          </label>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full rounded-2xl border border-black/10 bg-white/80 px-4 py-3 text-sm text-hult-black outline-none transition focus:border-hult-pink/40 focus:ring-4 focus:ring-hult-pink/10"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="shortlisted">Shortlisted</option>
            <option value="interviewed">Interviewed</option>
            <option value="selected">Selected</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        {/* Sort */}
<div>
  <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-black/40">
    Sort By
  </label>

  <select
    value={sortBy}
    onChange={(e) => setSortBy(e.target.value)}
    className="w-full rounded-2xl border border-black/10 bg-white/80 px-4 py-3 text-sm text-hult-black outline-none transition focus:border-hult-pink/40 focus:ring-4 focus:ring-hult-pink/10"
  >
    <option value="newest">Newest First</option>
    <option value="oldest">Oldest First</option>
    <option value="name-az">Name (A–Z)</option>
    <option value="name-za">Name (Z–A)</option>
    <option value="semester">Semester</option>
  </select>
</div>

      </div>
    </div>
  )
}

export default ApplicantFilters