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
    <div className="rounded-3xl border border-black/5 bg-white/70 p-5 shadow-[0_12px_40px_rgba(41,37,99,0.05)] backdrop-blur-xl dark:border-white/10 dark:bg-[#202226]">
      <div className="grid gap-4 md:grid-cols-4">

        {/* Search */}
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-black/40 dark:text-white/45">
            Search
          </label>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, roll number..."
            className="w-full rounded-2xl border border-black/10 bg-white/80 px-4 py-3 text-sm text-hult-black outline-none transition placeholder:text-black/30 focus:border-hult-pink/40 focus:ring-4 focus:ring-hult-pink/10 dark:border-white/10 dark:bg-[#18191B] dark:text-white dark:placeholder:text-white/30"
          />
        </div>

        {/* Position */}
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-black/40 dark:text-white/45">
            Position
          </label>

          <select
            value={positionFilter}
            onChange={(e) => setPositionFilter(e.target.value)}
            className="w-full rounded-2xl border border-black/10 bg-white/80 px-4 py-3 text-sm text-hult-black outline-none transition focus:border-hult-pink/40 focus:ring-4 focus:ring-hult-pink/10 dark:border-white/10 dark:bg-[#18191B] dark:text-white"
          >
            <option value="all" className="bg-white text-hult-black dark:bg-[#18191B] dark:text-white">All Positions</option>

            {positions.map((position) => (
              <option key={position} value={position} className="bg-white text-hult-black dark:bg-[#18191B] dark:text-white">
                {position}
              </option>
            ))}
          </select>
        </div>

        {/* Status */}
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-black/40 dark:text-white/45">
            Status
          </label>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full rounded-2xl border border-black/10 bg-white/80 px-4 py-3 text-sm text-hult-black outline-none transition focus:border-hult-pink/40 focus:ring-4 focus:ring-hult-pink/10 dark:border-white/10 dark:bg-[#18191B] dark:text-white"
          >
            <option
  value="all"
  className="bg-white text-hult-black dark:bg-[#18191B] dark:text-white"
>
  All Statuses
</option>

<option
  value="pending"
  className="bg-white text-hult-black dark:bg-[#18191B] dark:text-white"
>
  Pending
</option>

<option
  value="shortlisted"
  className="bg-white text-hult-black dark:bg-[#18191B] dark:text-white"
>
  Shortlisted
</option>

<option
  value="interviewed"
  className="bg-white text-hult-black dark:bg-[#18191B] dark:text-white"
>
  Interviewed
</option>

<option
  value="selected"
  className="bg-white text-hult-black dark:bg-[#18191B] dark:text-white"
>
  Selected
</option>

<option
  value="rejected"
  className="bg-white text-hult-black dark:bg-[#18191B] dark:text-white"
>
  Rejected
</option>
          </select>
        </div>

        {/* Sort */}
<div>
  <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-black/40 dark:text-white/45">
    Sort By
  </label>

  <select
    value={sortBy}
    onChange={(e) => setSortBy(e.target.value)}
    className="w-full rounded-2xl border border-black/10 bg-white/80 px-4 py-3 text-sm text-hult-black outline-none transition focus:border-hult-pink/40 focus:ring-4 focus:ring-hult-pink/10 dark:border-white/10 dark:bg-[#18191B] dark:text-white"
  >
    <option
  value="newest"
  className="bg-white text-hult-black dark:bg-[#18191B] dark:text-white"
>
  Newest First
</option>

<option
  value="oldest"
  className="bg-white text-hult-black dark:bg-[#18191B] dark:text-white"
>
  Oldest First
</option>

<option
  value="name-az"
  className="bg-white text-hult-black dark:bg-[#18191B] dark:text-white"
>
  Name (A–Z)
</option>

<option
  value="name-za"
  className="bg-white text-hult-black dark:bg-[#18191B] dark:text-white"
>
  Name (Z–A)
</option>

<option
  value="semester"
  className="bg-white text-hult-black dark:bg-[#18191B] dark:text-white"
>
  Semester
</option>
  </select>
</div>

      </div>
    </div>
  )
}

export default ApplicantFilters