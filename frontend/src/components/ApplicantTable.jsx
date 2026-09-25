function ApplicantTable({ applicants, onViewApplicant }) {
  const getStatusStyles = (status) => {
    const styles = {
      pending: "bg-hult-yellow/15 text-[#9A7600] dark:text-hult-yellow",
      shortlisted: "bg-hult-purple/10 text-hult-purple dark:text-[#C66AD0]",
      interviewed: "bg-hult-blue/10 text-[#087FA5] dark:text-hult-blue",
      selected: "bg-green-500/10 text-green-700 dark:text-green-400",
      rejected: "bg-hult-red/10 text-hult-red dark:text-red-400",
}

    return styles[status] || "bg-black/5 text-black/50"
  }

  const formatStatus = (status) => {
    if (!status) return "Unknown"

    return status.charAt(0).toUpperCase() + status.slice(1)
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-black/5 bg-white/70 shadow-[0_12px_40px_rgba(41,37,99,0.05)] backdrop-blur-xl dark:border-white/10 dark:bg-[#202226]">
      
      {/* Table Header */}
      <div className="border-b border-black/5 px-6 py-5 dark:border-white/10">
        <h2 className="text-lg font-semibold text-hult-black dark:text-white">
          Applicants
        </h2>

        <p className="mt-1 text-sm text-black/40 dark:text-white/45">
          Review and manage organizing committee applications.
        </p>
      </div>

      {/* Empty State */}
      {applicants.length === 0 ? (
        <div className="px-6 py-16 text-center">
  <p className="text-sm font-medium text-black/50 dark:text-white/60">
    No applicants found.
  </p>

  <p className="mt-1 text-xs text-black/30 dark:text-white/40">
    Try changing your search or filters.
  </p>
</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px]">
            <thead>
              <tr className="border-b border-black/5 text-left dark:border-white/10">
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-black/35 dark:text-white/40">
                  Applicant
                </th>

                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-black/35 dark:text-white/40">
                  Preferences
                </th>

                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-black/35 dark:text-white/40">
                  Department
                </th>

                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-black/35 dark:text-white/40">
                  Semester
                </th>

                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-black/35 dark:text-white/40">
                  Status
                </th>

                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-black/35 dark:text-white/40">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {applicants.map((applicant) => (
                <tr
                  key={applicant.id}
                   className="border-b border-black/5 last:border-b-0 transition hover:bg-white/60 dark:border-white/10 dark:hover:bg-white/5"
                >
                  {/* Applicant */}
                  <td className="px-6 py-5">
                    <div>
                      <p className="font-semibold text-hult-black dark:text-white">
                        {applicant.name}
                      </p>

                      <p className="mt-1 text-xs text-black/40 dark:text-white/45">
                        {applicant.email}
                      </p>
                    </div>
                  </td>

                  {/* Position Preferences */}
                  <td className="px-6 py-5">
                    <div className="flex max-w-[320px] flex-wrap gap-1.5">
                      {applicant.positions?.map((position) => (
                        <span
                          key={`${applicant.id}-${position.preference_order}`}
                          className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                            position.preference_order === 1
                              ? "bg-hult-pink/10 text-hult-pink"
                               : "bg-black/5 text-black/50 dark:bg-white/10 dark:text-white/55"
                          }`}
                        >
                          {position.preference_order}.{" "}
                          {position.position_name}
                        </span>
                      ))}
                    </div>
                  </td>

                  {/* Department */}
                  <td className="px-6 py-5 text-sm text-black/60 dark:text-white/65">
                    {applicant.department || "—"}
                  </td>

                  {/* Semester */}
                  <td className="px-6 py-5 text-sm text-black/60 dark:text-white/65">
                    {applicant.semester || "—"}
                  </td>

                  {/* Status */}
                  <td className="px-6 py-5">
                    <span
                      className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyles(
                        applicant.status
                      )}`}
                    >
                      {formatStatus(applicant.status)}
                    </span>
                  </td>

                  {/* Action */}
                  <td className="px-6 py-5">
                    <button
                      onClick={() => onViewApplicant(applicant)}
                      className="rounded-xl border border-hult-pink/15 bg-hult-pink/5 px-3.5 py-2 text-xs font-semibold text-hult-pink transition hover:bg-hult-pink hover:text-white dark:border-hult-pink/25 dark:bg-hult-pink/10 dark:text-hult-pink"
                    >
                      View Application
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default ApplicantTable