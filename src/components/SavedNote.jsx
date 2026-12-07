import { useEffect, useState } from "react"

const STORAGE_KEY = "effects-lab-note"

function SavedNote() {
  // The function only runs on the first render, so localStorage is read once
  const [note, setNote] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || ""
    } catch {
      return ""
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, note)
  }, [note])

  return (
    <section className="rounded-lg bg-white p-5 shadow">
      <h2 className="mb-3 text-lg font-semibold text-blue-700">Saved note</h2>
      <label htmlFor="note" className="mb-1 block text-sm">
        Your note (refresh the page, it stays)
      </label>
      <textarea
        id="note"
        rows={4}
        value={note}
        onChange={(event) => setNote(event.target.value)}
        className="w-full rounded border p-2"
      />
      <button type="button" onClick={() => setNote("")} className="mt-2 rounded bg-gray-200 px-3 py-1 text-sm">
        Clear saved note
      </button>
    </section>
  )
}

export default SavedNote
