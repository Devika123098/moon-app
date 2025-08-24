import { useState } from "react"
import MoonPhase from "./components/MoonPhase"
import MoonForCast from "./components/MoonForCast"



function App() {
const [showData, setShowData] = useState<boolean>(false)

  return (
    <main className="min-h-screen flex flex-col gap-6 justify-center items-center bg-gradient-to-br from-black via-indigo-950 to-purple-900 px-4 py-12">
  <h1 className="text-pink-500 font-extrabold text-4xl shadow-pink-300 drop-shadow-md tracking-widest text-center">
    🌙 Today's Moon Phase
  </h1>

  <MoonPhase />

  <button
    className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-lg font-bold shadow-lg transition transform hover:scale-105"
    onClick={() => setShowData(!showData)}
  >
    {showData ? "Hide Forecast" : "See Next 7 Days"}
  </button>

  <MoonForCast data={showData} />
</main>
  )
}

export default App
