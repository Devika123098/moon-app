import { useEffect, useState } from "react";
import type { MoonPhaseInfo } from "../types/moon";
import { fetchMoonData } from "../services/moonApi";

type Props = {
  data: boolean;
};

function nextDays(): string[] {
  const dates: string[] = [];
  const today = new Date();

  for (let i = 0; i < 7; i++) {
    const nextDate = new Date(today);
    nextDate.setDate(today.getDate() + i);

    const year = nextDate.getFullYear();
    const month = String(nextDate.getMonth() + 1).padStart(2, "0");
    const day = nextDate.getDate();

    dates.push(`${year}-${month}-${day}`);
  }

  return dates;
}

function MoonForCast({ data }: Props) {
  const [moonData, setMoonData] = useState<MoonPhaseInfo[]>([]);
  const [dates, setDates] = useState<string[]>([])

  useEffect(() => {
    const fetchData = async () => {
      const days = nextDays();
      setDates(days)
      try {
        const results = await Promise.all(days.map((date) => fetchMoonData(date)));
        const allPhases = results.map((r) => r);
        setMoonData(allPhases);
      } catch (err) {
        console.error("Failed to get moon data for next 7 days", err);
      }
    };

    fetchData();
  }, []);

  if (!data) return null;

  return (
  <div className="mt-8 w-full max-w-6xl px-4">
    <h3 className="text-pink-400 text-3xl font-bold mb-6 text-center animate__animated animate__fadeInDown">
      🌙 Moon Phases for the Next 7 Days
    </h3>

    <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6 text-white">
      {moonData.map((info, index) => (
        <li
          key={index}
          className="bg-gradient-to-b from-indigo-900 via-purple-800 to-indigo-700 border-2 border-pink-500 rounded-2xl shadow-2xl p-4 flex flex-col items-center text-center transition-transform duration-300 hover:scale-105 hover:shadow-pink-500/50"
        >
          <h2 className="text-pink-300 text-sm mb-2 font-semibold">
            {dates[index]}
          </h2>

          <div className="text-5xl mb-2 drop-shadow-xl">{info.phaseEmoji}</div>

          <p className="text-md font-semibold text-white tracking-wide capitalize">
            {info.phase} Moon
          </p>
        </li>
      ))}
    </ul>
  </div>
);
}

export default MoonForCast;