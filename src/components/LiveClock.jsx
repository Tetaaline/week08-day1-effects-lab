import { useEffect, useState } from "react"

function LiveClock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    console.log("LiveClock: interval started")
    const intervalId = setInterval(() => setNow(new Date()), 1000)

    // Runs when the clock is hidden, so the timer doesn't keep going in the background
    return () => {
      clearInterval(intervalId)
      console.log("LiveClock: interval cleared")
    }
  }, [])

  return <p className="text-4xl font-bold tabular-nums">{now.toLocaleTimeString()}</p>
}

export default LiveClock
