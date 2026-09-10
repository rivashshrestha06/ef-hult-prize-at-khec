import { useEffect, useState } from "react"
import api from "../api"

function OrganizingCommittee() {
  const [positions, setPositions] = useState([])
  const [members, setMembers] = useState([])
  const [applicants, setApplicants] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [selectedApplicants, setSelectedApplicants] = useState({})
  const [addingPosition, setAddingPosition] = useState(null)

  useEffect(() => {
    Promise.all([
      api.get("positions/"),
      api.get("oc-members/"),
      api.get("applicants/"),
    ])
      .then(([positionsResponse, membersResponse, applicantsResponse]) => {
        setPositions(positionsResponse.data)
        setMembers(membersResponse.data)
        setApplicants(applicantsResponse.data)
        setError("")
      })
      .catch((error) => {
        console.error("Error loading organizing committee:", error)
        setError("Unable to load the Organizing Committee.")
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  const getMembersForPosition = (positionId) => {
    return members.filter(
      (member) => member.position === positionId
    )
  }

  const addMember = async (positionId, applicantId) => {
    if (!applicantId) return

    setAddingPosition(positionId)

    try {
      const response = await api.post("oc-members/", {
        applicant: Number(applicantId),
        position: positionId,
      })

      setMembers((currentMembers) => [
        ...currentMembers,
        response.data,
      ])
    } catch (error) {
      console.error("Error adding OC member:", error)
    } finally {
      setSelectedApplicants((current) => ({
        ...current,
        [positionId]: "",
      }))

      setAddingPosition(null)
    }
  }

  const removeMember = async (memberId) => {
    try {
      await api.delete(`oc-members/${memberId}/`)

      setMembers((currentMembers) =>
        currentMembers.filter((member) => member.id !== memberId)
      )
    } catch (error) {
      console.error("Error removing OC member:", error)
    }
  }

  const orderedPositions = [...positions].sort((a, b) => {
    if (a.name === "Campus Director") return -1
    if (b.name === "Campus Director") return 1
    return a.id - b.id
  })

  if (loading) {
    return (
      <div className="rounded-3xl border border-black/5 bg-white/70 p-10 text-center shadow-sm backdrop-blur-xl">
        <p className="text-sm text-black/45">
          Loading Organizing Committee...
        </p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-hult-red/10 bg-white/70 p-10 text-center shadow-sm backdrop-blur-xl">
        <p className="text-sm text-hult-red">{error}</p>
      </div>
    )
  }

  return (
    <section className="space-y-4">
      {orderedPositions.map((position) => {
        const positionMembers = getMembersForPosition(position.id)

        return (
          <div
            key={position.id}
            className="rounded-3xl border border-black/5 bg-white/70 p-6 shadow-[0_12px_40px_rgba(41,37,99,0.05)] backdrop-blur-xl"
          >
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-hult-black">
                  {position.name}
                </h2>

                <div className="mt-3 flex flex-wrap gap-2">
                  {position.name === "Campus Director" ? (
                    <span className="inline-flex items-center rounded-full bg-hult-pink/8 px-3 py-1.5 text-sm font-medium text-hult-black">
                      Rivash Shrestha
                    </span>
                  ) : positionMembers.length > 0 ? (
                    positionMembers.map((member) => (
                      <span
                        key={member.id}
                        className="inline-flex items-center gap-2 rounded-full bg-hult-pink/8 px-3 py-1.5 text-sm font-medium text-hult-black"
                      >
                        {member.applicant_name}

                        <button
                          onClick={() => removeMember(member.id)}
                          className="text-black/30 transition hover:text-hult-red"
                          title="Remove member"
                        >
                          ×
                        </button>
                      </span>
                    ))
                  ) : (
                    <span className="text-sm text-black/35">
                      No members assigned yet.
                    </span>
                  )}
                </div>
              </div>

              {position.name !== "Campus Director" && (
                <select
                  value={selectedApplicants[position.id] || ""}
                  onChange={(e) => {
                    const applicantId = e.target.value

                    setSelectedApplicants((current) => ({
                      ...current,
                      [position.id]: applicantId,
                    }))

                    if (applicantId) {
                      addMember(position.id, applicantId)
                    }
                  }}
                  disabled={addingPosition === position.id}
                  className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-hult-pink focus:ring-4 focus:ring-hult-pink/10 disabled:cursor-not-allowed disabled:opacity-60 lg:w-64"
                >
                  <option value="">
                    {addingPosition === position.id
                      ? "Adding Member..."
                      : "+ Add Member"}
                  </option>

                  {applicants
                    .filter(
                      (applicant) =>
                        !positionMembers.some(
                          (member) => member.applicant === applicant.id
                        )
                    )
                    .map((applicant) => (
                      <option key={applicant.id} value={applicant.id}>
                        {applicant.name}
                      </option>
                    ))}
                </select>
              )}
            </div>
          </div>
        )
      })}
    </section>
  )
}

export default OrganizingCommittee