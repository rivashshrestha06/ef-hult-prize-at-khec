// function StatCard({ label, value, description, accent, valueColor = "text-hult-black" }) {
//   return (
//     <div className="group relative overflow-hidden rounded-3xl border border-black/5 bg-white/70 p-6 shadow-[0_12px_40px_rgba(41,37,99,0.06)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(41,37,99,0.10)]">
      
//       {/* Accent glow */}
//       <div
//         className={`absolute -right-10 -top-10 h-24 w-24 rounded-full opacity-20 blur-2xl ${accent}`}
//       />

//       <div className="relative">
//         <p className="text-sm font-medium text-black/50">
//           {label}
//         </p>

//         <p className={`mt-2 text-3xl font-bold tracking-tight ${valueColor}`}>
//           {value}
//         </p>

//         {description && (
//           <p className="mt-1 text-xs text-black/40">
//             {description}
//           </p>
//         )}
//       </div>
//     </div>
//   )
// }

// export default StatCard

import { useEffect, useState } from "react"

function StatCard({
  label,
  value,
  description,
  accent,
  valueColor = "text-hult-black",
}) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (value === 0) {
      setDisplayValue(0)
      return
    }

    const duration = 800
    const startTime = performance.now()

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)

      // Ease-out: starts fast and slows down near the final number
      const easedProgress = 1 - Math.pow(1 - progress, 3)

      setDisplayValue(Math.round(value * easedProgress))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)

    return () => {
      // Animation naturally stops when the component unmounts
    }
  }, [value])

  return (
    <div className="group relative overflow-hidden rounded-3xl border border-black/5 bg-white/70 p-6 shadow-[0_12px_40px_rgba(41,37,99,0.06)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(41,37,99,0.10)]">

      {/* Accent glow */}
      <div
        className={`absolute -right-10 -top-10 h-24 w-24 rounded-full opacity-20 blur-2xl ${accent}`}
      />

      <div className="relative">
        <p className="text-sm font-medium text-black/50">
          {label}
        </p>

        <p className={`mt-2 text-3xl font-bold tracking-tight ${valueColor}`}>
          {displayValue}
        </p>

        {description && (
          <p className="mt-1 text-xs text-black/40">
            {description}
          </p>
        )}
      </div>
    </div>
  )
}

export default StatCard