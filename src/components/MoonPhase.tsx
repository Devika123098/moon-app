import { useEffect, useState } from "react"
import { fetchMoonData } from "../services/moonApi"
import type { MoonPhaseInfo } from "../types/moon"

export default function MoonPhase() {
  const today = new Date()
  const year = today.getFullYear()
  const month = today.getMonth() + 1
  const day = today.getDate()  
  const newDate = `${year}-${String(month).padStart(2,'0')}-${day}`

  const [data, setData] = useState<MoonPhaseInfo | null>(null) 

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetchMoonData(newDate)
        setData(res)
      } catch (error) {
        console.error("Failed to fetch moon data", error)
      }
    }

    fetchData()
  }, [])

  return (
    <div className="animate-fade-in">
      {data ? (
        <div className="flex flex-col items-center gap-3 p-6 bg-gradient-to-b from-purple-900/50 to-indigo-900/70 border border-pink-500 rounded-xl backdrop-blur-xl shadow-2xl max-w-sm w-full text-white">

          <div className="text-[7rem] drop-shadow-[0_0_25px_rgba(255,192,203,0.8)]">
            {data.phaseEmoji}
          </div>

        
          <p className="text-pink-300 text-xl font-bold tracking-wide uppercase">
            {data.phase} Moon
          </p>
        </div>
      ) : (
        <p className="text-white animate-pulse text-lg">Loading...</p>
      )}
    </div>
  )
}