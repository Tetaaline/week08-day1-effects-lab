import { useState } from "react"
import TitleMirror from "./components/TitleMirror.jsx"
import SavedNote from "./components/SavedNote.jsx"
import LiveClock from "./components/LiveClock.jsx"
import WindowWidth from "./components/WindowWidth.jsx"

function App() {
  const [showClock, setShowClock] = useState(true)

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
      <h1 className="text-3xl font-bold">Effects Lab</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <TitleMirror />
        <SavedNote />
        <section className="rounded-lg bg-white p-5 shadow">
          <h2 className="mb-3 text-lg font-semibold text-blue-700">Live clock</h2>
          <button
            type="button"
            onClick={() => setShowClock((current) => !current)}
            className="mb-3 rounded bg-blue-600 px-3 py-1 text-sm text-white"
          >
            {showClock ? "Hide clock" : "Show clock"}
          </button>
          {showClock && <LiveClock />}
        </section>
        <WindowWidth />
      </div>
    </main>
  )
}

export default App
