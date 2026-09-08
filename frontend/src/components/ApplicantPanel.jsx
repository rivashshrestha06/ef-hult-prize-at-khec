import { useEffect, useState } from "react"
import api from "../api"

function ApplicantPanel({ applicant, onClose, onStatusUpdated }) {
  const [status, setStatus] = useState("")
  const [updatingStatus, setUpdatingStatus] = useState(false)

  useEffect(() => {
    if (applicant) {
      setStatus(applicant.status)
    }
  }, [applicant])
  
  const updateStatus = async (newStatus) => {
    setUpdatingStatus(true)

    try {
      await api.patch(`applicants/${applicant.id}/`, {
        status: newStatus,
      })

      setStatus(newStatus)
      onStatusUpdated(applicant.id, newStatus)
    } catch (error) {
      console.error("Error updating applicant status:", error)
    } finally {
      setUpdatingStatus(false)
    }
  }

  if (!applicant) return null

  const getStatusStyles = (currentStatus) => {
  const styles = {
    pending:
      "border-hult-yellow/30 bg-hult-yellow/10 text-[#9A7600]",
    shortlisted:
      "border-hult-purple/20 bg-hult-purple/10 text-hult-purple",
    interviewed:
      "border-hult-blue/20 bg-hult-blue/10 text-[#087FA5]",
    selected:
      "border-green-500/20 bg-green-500/10 text-green-700",
    rejected:
      "border-hult-red/20 bg-hult-red/10 text-hult-red",
  }

  return styles[currentStatus] || "border-black/10 bg-white text-black/60"
  }

  const SectionTitle = ({ children }) => (
    <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-hult-purple">
      {children}
    </h3>
  )

  const InfoItem = ({ label, value }) => (
    <div>
      <p className="text-xs font-medium text-black/35">{label}</p>
      <p className="mt-1 break-words text-sm font-medium text-hult-black">
        {value || "—"}
      </p>
    </div>
  )

  const Answer = ({ label, value }) => (
    <div className="rounded-2xl border border-black/5 bg-white/60 p-4">
      <p className="text-xs font-semibold text-black/40">{label}</p>
      <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-black/70">
        {value || "—"}
      </p>
    </div>
  )

  const DocumentLink = ({ label, url }) => {
    if (!url) {
      return (
        <div className="rounded-2xl border border-black/5 bg-white/50 p-4">
          <p className="text-xs font-semibold text-black/40">{label}</p>
          <p className="mt-1 text-sm text-black/35">
            Not provided
          </p>
        </div>
      )
    }

    return (
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="block rounded-2xl border border-hult-pink/10 bg-hult-pink/5 p-4 transition hover:border-hult-pink/20 hover:bg-hult-pink/10"
      >
        <p className="text-xs font-semibold text-black/40">
          {label}
        </p>

        <p className="mt-1 text-sm font-semibold text-hult-pink">
          Open Document →
        </p>
      </a>
    )
  }

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close application panel"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-hult-navy/20 backdrop-blur-sm"
      />

      {/* Panel */}
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-2xl flex-col border-l border-black/5 bg-white/90 shadow-[-20px_0_60px_rgba(41,37,99,0.12)] backdrop-blur-2xl">
        
        {/* Header */}
        <div className="flex items-start justify-between border-b border-black/5 px-6 py-5">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-hult-pink">
              Application
            </p>

            <h2 className="mt-1 truncate text-xl font-bold text-hult-black">
              {applicant.name}
            </h2>

            <p className="mt-1 truncate text-sm text-black/40">
              {applicant.email}
            </p>

            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-black/40">Status</label>
              <select
                value={status}
                onChange={(e) => updateStatus(e.target.value)}
                disabled={updatingStatus}
                className={`rounded-xl border px-3 py-2 text-sm font-semibold outline-none transition focus:ring-4 focus:ring-hult-pink/10 disabled:cursor-not-allowed disabled:opacity-50 ${getStatusStyles(status)}`}
              >
              <option value="pending">Pending</option>
              <option value="shortlisted">Shortlisted</option>
              <option value="interviewed">Interviewed</option>
              <option value="selected">Selected</option>
              <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>

          <button
            onClick={onClose}
            className="ml-4 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/5 bg-white text-lg text-black/50 transition hover:bg-black/5 hover:text-black"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">

          {/* Contact & Academic Information */}
          <section>
            <SectionTitle>
              Contact & Academic Information
            </SectionTitle>

            <div className="grid gap-5 sm:grid-cols-2">
              <InfoItem label="Email" value={applicant.email} />
              <InfoItem label="Phone Number" value={applicant.phone_number} />
              <InfoItem label="Department" value={applicant.department} />
              <InfoItem label="Semester" value={applicant.semester} />
              <InfoItem
                label="College Roll Number"
                value={applicant.college_roll_number}
              />

              <InfoItem
                label="LinkedIn"
                value={applicant.linkedin_url}
              />
            </div>
          </section>

          <div className="my-8 h-px bg-black/5" />

          {/* Position Preferences */}
          <section>
            <SectionTitle>
              Position Preferences
            </SectionTitle>

            <div className="space-y-3">
              {applicant.positions?.length > 0 ? (
                applicant.positions.map((position) => (
                  <div
                    key={`${applicant.id}-${position.preference_order}`}
                    className="flex items-center justify-between rounded-2xl border border-black/5 bg-white/60 p-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-hult-black">
                        {position.position_name}
                      </p>

                      <p className="mt-1 text-xs text-black/40">
                        Preference {position.preference_order}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        position.preference_order === 1
                          ? "bg-hult-pink/10 text-hult-pink"
                          : "bg-black/5 text-black/45"
                      }`}
                    >
                      {position.preference_order === 1
                        ? "First choice"
                        : `Choice ${position.preference_order}`}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-black/40">
                  No position preferences provided.
                </p>
              )}
            </div>
          </section>

          <div className="my-8 h-px bg-black/5" />

          {/* Motivation & Experience */}
          <section>
            <SectionTitle>
              Motivation & Experience
            </SectionTitle>

            <div className="space-y-4">
              <Answer
                label="Why are you interested in joining the Organizing Committee?"
                value={applicant.motivation}
              />

              <Answer
                label="Relevant Experience / Skills"
                value={applicant.relevant_experience}
              />
            </div>
          </section>

          <div className="my-8 h-px bg-black/5" />

          {/* Assessment Responses */}
          <section>
            <SectionTitle>
              Assessment Responses
            </SectionTitle>

            <div className="space-y-4">
              <Answer
                label="Handling Criticism & Feedback"
                value={applicant.criticism_feedback}
              />

              <Answer
                label="Handling Disagreement"
                value={applicant.disagreement_approach}
              />

              <Answer
                label="Personal Improvement"
                value={applicant.personal_improvement}
              />

              <Answer
                label="Helping a Struggling Team Member"
                value={applicant.helping_team_member}
              />

              <Answer
                label="Assigned Role Not First Choice"
                value={applicant.assigned_role_response}
              />

              <Answer
                label="Disagreement With Campus Director"
                value={applicant.disagreement_with_director}
              />
            </div>
          </section>

          <div className="my-8 h-px bg-black/5" />

          {/* Commitment & Impact */}
          <section>
            <SectionTitle>
              Commitment & Impact
            </SectionTitle>

            <div className="space-y-4">
              <Answer
                label="Availability & Commitment"
                value={applicant.available_consistently}
              />

              <Answer
                label="Expected Impact on Students"
                value={applicant.expected_impact}
              />

              <Answer
                label="Improvement Suggestions"
                value={applicant.improvement_suggestions}
              />

              <Answer
                label="Questions / Suggestions"
                value={applicant.questions_suggestions}
              />
            </div>
          </section>

          <div className="my-8 h-px bg-black/5" />

          {/* Documents */}
          <section>
            <SectionTitle>
              Documents & Portfolios
            </SectionTitle>

            <div className="space-y-3">
              <DocumentLink
                label="CV"
                url={applicant.cv_url}
              />

              <DocumentLink
                label="Graphics Design Portfolio"
                url={applicant.graphics_portfolio_url}
              />

              <DocumentLink
                label="Photography / Videography Portfolio"
                url={applicant.photography_portfolio_url}
              />

              <DocumentLink
                label="Content Creator Portfolio"
                url={applicant.content_portfolio_url}
              />
            </div>
          </section>

          <div className="h-8" />
        </div>
      </aside>
    </div>
  )
}

export default ApplicantPanel